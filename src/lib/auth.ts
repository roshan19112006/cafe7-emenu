import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'cafe7_default_super_secret_jwt_token_2026';
const COOKIE_NAME = 'cafe7_admin_token';

export interface AdminPayload {
  username: string;
  role: 'admin';
  iat?: number;
  exp?: number;
}

// Hash password
export async function hashPassword(plainText: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainText, salt);
}

// Compare password
export async function comparePassword(plainText: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plainText, hashed);
}

// Generate JWT token
export function signAdminToken(username: string): string {
  return jwt.sign(
    { username, role: 'admin' },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Verify JWT token
export function verifyAdminToken(token: string): AdminPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminPayload;
    if (decoded && decoded.role === 'admin') {
      return decoded;
    }
    return null;
  } catch {
    return null;
  }
}

// Server-side session verification from request cookies or Authorization header
export function getAuthenticatedAdmin(req?: Request): AdminPayload | null {
  try {
    // 1. Try Authorization Bearer header if passed
    if (req) {
      const authHeader = req.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        const valid = verifyAdminToken(token);
        if (valid) return valid;
      }
    }

    // 2. Try cookie
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (token) {
      return verifyAdminToken(token);
    }
  } catch {
    // In contexts where cookies() is not available
  }
  return null;
}

export { COOKIE_NAME };
