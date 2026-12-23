import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Enquiry } from "@/models";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";
import { z } from "zod";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const data = z.object({
      status: z.enum(["New", "Read", "Resolved"]),
    }).parse(body);
    const enquiry = await Enquiry.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!enquiry) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json(enquiry);
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const { id } = await params;
    const enquiry = await Enquiry.findByIdAndDelete(id);
    if (!enquiry) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Enquiry deleted" });
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}
