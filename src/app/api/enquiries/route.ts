import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Enquiry } from "@/models";
import { enquirySchema } from "@/lib/validations";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";
import { checkRateLimit, getRequestIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await dbConnect();
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(enquiries);
  } catch (error) {
    return apiErrorResponse(error, 503);
  }
}

export async function POST(req: Request) {
  try {
    const ip = getRequestIp(req);
    if (!checkRateLimit(`enquiry:${ip}`, 10, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();
    const data = enquirySchema.parse(body);
    await dbConnect();
    const enquiry = await Enquiry.create(data);
    return NextResponse.json(enquiry, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}
