import { NextResponse } from "next/server";
import { 
  verifyAdminCredentials, 
  createAdminSession,
  setAdminSessionCookie 
} from "@/lib/adminAuth";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const isValid = verifyAdminCredentials(email, password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = await createAdminSession(email);
    await setAdminSessionCookie(token);

    return NextResponse.json({ 
      success: true,
      message: "Login successful" 
    });

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed" },
      { status: 500 }
    );
  }
}
