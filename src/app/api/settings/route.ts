import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Settings } from "@/models";
import { settingsSchema } from "@/lib/validations";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await dbConnect();
    let settings = await Settings.findOne().lean();
    if (!settings) {
      settings = await Settings.create({
        businessName: "LORE LUX",
        whatsappNumber: "",
        email: "hello@loreluxhair.com",
        phone: "",
        address: "",
        socialLinks: {},
        homepageContent: {},
      });
    }
    return NextResponse.json(settings);
  } catch (error) {
    return apiErrorResponse(error, 503);
  }
}

export async function PUT(req: Request) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    const data = settingsSchema.parse(body);
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(data);
    } else {
      Object.assign(settings, data);
      await settings.save();
    }
    return NextResponse.json(settings);
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}
