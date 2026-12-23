import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Category } from "@/models";
import { categorySchema } from "@/lib/validations";
import { slugify } from "@/lib/utils";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const isAdminRequest = new URL(req.url).searchParams.get("admin") === "true";
    if (isAdminRequest) {
      const auth = await verifyAdminAuth();
      if (!auth.authenticated) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    await dbConnect();
    const query = isAdminRequest ? Category.find() : Category.find({ isActive: true });
    const categories = await query.sort({ createdAt: -1 }).lean();
    return NextResponse.json(categories);
  } catch (error) {
    return apiErrorResponse(error, 503);
  }
}

export async function POST(req: Request) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    const data = categorySchema.parse(body);
    const slug = data.slug || slugify(data.name);
    const existing = await Category.findOne({ slug });
    if (existing) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
    }
    const category = await Category.create({ ...data, slug });
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}
