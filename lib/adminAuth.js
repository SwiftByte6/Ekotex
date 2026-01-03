import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// Admin credentials - Change these to your desired credentials
const ADMIN_CREDENTIALS = {
  email: "ekotexelectrificient@gmail.com",
  password: "Ankesh@2025"
};

const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "your-secret-key-change-this-in-production"
);

// Verify admin credentials
export function verifyAdminCredentials(email, password) {
  return (
    email === ADMIN_CREDENTIALS.email && 
    password === ADMIN_CREDENTIALS.password
  );
}

// Create session token
export async function createAdminSession(email) {
  const token = await new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(JWT_SECRET);

  return token;
}

// Verify session token
export async function verifyAdminSession(token) {
  try {
    const verified = await jwtVerify(token, JWT_SECRET);
    return verified.payload;
  } catch (err) {
    return null;
  }
}

// Get current admin from cookies
export async function getAdminFromCookies() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  
  if (!token) return null;
  
  return await verifyAdminSession(token);
}

// Set admin session cookie
export async function setAdminSessionCookie(token) {
  const cookieStore = await cookies();
  cookieStore.set("admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 // 24 hours
  });
}

// Clear admin session
export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}
