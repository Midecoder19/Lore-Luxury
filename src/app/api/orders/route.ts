import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Order, Product } from "@/models";
import { generateOrderReference } from "@/lib/utils";
import { orderSchema } from "@/lib/validations";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";
import { checkRateLimit, getRequestIp } from "@/lib/rate-limit";
import mongoose from "mongoose";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(orders);
  } catch (error) {
    return apiErrorResponse(error, 503);
  }
}

export async function POST(req: Request) {
  try {
    const ip = getRequestIp(req);
    if (!checkRateLimit(`order:${ip}`, 10, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();
    const data = orderSchema.parse(body);
    await dbConnect();

    const products = [];
    for (const requestedProduct of data.products) {
      const product = await Product.findOne({
        _id: requestedProduct.productId,
        isPublished: true,
      }).lean();

      if (!product || !product.isAvailable) {
        return NextResponse.json(
          { error: "One or more products are unavailable" },
          { status: 400 }
        );
      }
      if (requestedProduct.quantity > product.stockQuantity) {
        return NextResponse.json(
          { error: `Only ${product.stockQuantity} units are available for ${product.name}` },
          { status: 400 }
        );
      }

      products.push({
        productId: new mongoose.Types.ObjectId(product._id.toString()),
        name: product.name,
        price: product.price,
        quantity: requestedProduct.quantity,
      });
    }

    let orderReference = "";
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const candidate = generateOrderReference();
      if (!(await Order.exists({ orderReference: candidate }))) {
        orderReference = candidate;
        break;
      }
    }
    if (!orderReference) {
      return NextResponse.json({ error: "Unable to generate order reference" }, { status: 503 });
    }

    const order = await Order.create({
      ...data,
      orderReference,
      quantity: products.reduce((acc, product) => acc + product.quantity, 0),
      products,
    });
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}
