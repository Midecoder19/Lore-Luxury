import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function apiErrorResponse(error: unknown, fallbackStatus = 500) {
  if (error instanceof ZodError) {
    return NextResponse.json(
      { error: error.issues[0]?.message || "Invalid request" },
      { status: 400 }
    );
  }

  if (
    error instanceof Error &&
    (error.name === "MongoServerSelectionError" ||
      error.name === "MongoNetworkError" ||
      error.name === "MongoParseError" ||
      /querySrv|ENOTFOUND|ECONNREFUSED|server selection/i.test(error.message))
  ) {
    return NextResponse.json(
      { error: "Database temporarily unavailable" },
      { status: 503 }
    );
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  ) {
    return NextResponse.json(
      { error: "A record with that value already exists" },
      { status: 409 }
    );
  }

  return NextResponse.json(
    { error: fallbackStatus === 400 ? "Invalid request" : "Request failed" },
    { status: fallbackStatus }
  );
}
