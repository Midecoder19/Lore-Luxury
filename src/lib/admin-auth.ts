import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(process.env.AUTH_COOKIE_NAME || "admin_token")?.value;
  if (!token) return null;
  return token;
}

export async function verifyAdminAuth() {
  const token = await getAdminSession();
  if (!token) {
    return { authenticated: false };
  }

  let payload;
  try {
    payload = await verifyToken(token);
  } catch {
    return { authenticated: false };
  }

  if (payload.role !== "admin" || typeof payload.id !== "string") {
    return { authenticated: false };
  }

  return { authenticated: true, token, admin: { _id: payload.id, role: payload.role, isActive: true } };
}
