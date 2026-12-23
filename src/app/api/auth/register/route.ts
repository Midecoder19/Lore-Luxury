import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Admin } from "@/models";
import { timingSafeEqual } from "crypto";
import { z } from "zod";

export const dynamic = "force-dynamic";

const createAdminSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: Request) {
  try {
    const setupSecret = process.env.ADMIN_SETUP_SECRET;
    const suppliedSecret = req.headers.get("x-admin-setup-secret") || "";
    if (
      !setupSecret ||
      suppliedSecret.length !== setupSecret.length ||
      !timingSafeEqual(Buffer.from(suppliedSecret), Buffer.from(setupSecret))
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();
    const data = createAdminSchema.parse(body);
    const existing = await Admin.findOne({ email: data.email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }
    const admin = await Admin.create({
      name: data.name,
      email: data.email.toLowerCase(),
      passwordHash: data.password,
      role: "admin",
      isActive: true,
    });
    return NextResponse.json(
      { id: admin._id, email: admin.email, name: admin.name },
      { status: 201 }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create admin" },
      { status: 400 }
    );
  }
}
