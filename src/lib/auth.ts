import { jwtVerify, SignJWT, type JWTPayload } from "jose";

function getSecret(): Uint8Array {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    throw new Error("Please define the JWT_SECRET environment variable");
  }
  return new TextEncoder().encode(JWT_SECRET);
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, getSecret());
  return payload;
}

export function getTokenCookie(name = "admin_token"): string {
  return `${name}=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict`;
}

export function setTokenCookie(token: string, name = "admin_token"): string {
  return `${name}=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Strict`;
}

export function authOptions() {
  return {
    cookieName: process.env.AUTH_COOKIE_NAME || "admin_token",
  };
}
