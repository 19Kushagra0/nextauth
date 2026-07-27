import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function middleware(request) {
  console.log("middleware is working...");

  const token = (await cookies()).get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// dont forget to export the config else it will work weirdly
export const config = {
  matcher: ["/dashboard/:path*", "/shop/:path*"],
};
