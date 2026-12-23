import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import { Admin } from "@/models";
import { signToken } from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";
import { checkRateLimit, getRequestIp } from "@/lib/rate-limit";
import { apiErrorResponse } from "@/lib/api-errors";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const ip = getRequestIp(req);
    if (!checkRateLimit(`login:${ip}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many login attempts" }, { status: 429 });
    }

    const body = await req.json();
    const data = adminLoginSchema.parse(body);
    await dbConnect();
    const admin = await Admin.findOne({ email: data.email.toLowerCase() });
    if (!admin || !admin.isActive) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const isValid = await bcrypt.compare(data.password, admin.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const token = await signToken({
      id: admin._id.toString(),
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });
    await Admin.findByIdAndUpdate(admin._id, { lastLogin: new Date() });
    const cookieStore = await cookies();
    cookieStore.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 604800,
    });
    return NextResponse.json({ message: "Logged in" });
  } catch (error) {
    return apiErrorResponse(error, 400);
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set("admin_token", "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return NextResponse.json({ message: "Logged out" });
}
