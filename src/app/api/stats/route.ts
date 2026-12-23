import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Product, Order, Enquiry } from "@/models";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const [
      totalProducts,
      availableProducts,
      soldOutProducts,
      totalOrders,
      pendingOrders,
      totalEnquiries,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ isAvailable: true }),
      Product.countDocuments({ isAvailable: false }),
      Order.countDocuments(),
      Order.countDocuments({ status: "Pending" }),
      Enquiry.countDocuments(),
    ]);
    return NextResponse.json({
      totalProducts,
      availableProducts,
      soldOutProducts,
      totalOrders,
      pendingOrders,
      totalEnquiries,
    });
  } catch (error) {
    return apiErrorResponse(error, 503);
  }
}
