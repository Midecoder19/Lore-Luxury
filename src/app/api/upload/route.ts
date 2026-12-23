import { NextResponse } from "next/server";
import { cloudinary, uploadToCloudinary } from "@/lib/cloudinary";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { apiErrorResponse } from "@/lib/api-errors";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { fileBuffer, folder, fileName, mimeType } = await req.json();
    if (!fileBuffer) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    if (
      typeof mimeType !== "string" ||
      !["image/jpeg", "image/png", "image/webp"].includes(mimeType)
    ) {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }

    const buffer = Buffer.from(fileBuffer, "base64");
    if (buffer.length > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File exceeds 5 MB limit" }, { status: 400 });
    }
    if (buffer.length === 0) {
      return NextResponse.json({ error: "Invalid file" }, { status: 400 });
    }

    const result = await uploadToCloudinary(buffer, folder || "products", fileName);
    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    return apiErrorResponse(error, 500);
  }
}

export async function DELETE(req: Request) {
  try {
    const auth = await verifyAdminAuth();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { publicId } = await req.json();
    if (!publicId) {
      return NextResponse.json({ error: "No public ID provided" }, { status: 400 });
    }
    const result = await cloudinary.uploader.destroy(publicId);
    return NextResponse.json(result);
  } catch (error) {
    return apiErrorResponse(error, 500);
  }
}
