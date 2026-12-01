import { NextResponse } from 'next/server';
import { getProducts, createProduct } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { MenuCategoryType } from '@/types/cafe7';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Public GET: customers & admin can view products
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') as MenuCategoryType | null;

    const admin = getAuthenticatedAdmin(req);
    let products = await getProducts(category || undefined);

    // If not admin, only show available products
    if (!admin) {
      products = products.filter(p => p.isAvailable);
    }

    return NextResponse.json(
      {
        success: true,
        count: products.length,
        products,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (err: any) {
    console.error('API menu GET error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch menu items' },
      { status: 500 }
    );
  }
}

// Protected POST: only admin can create products
export async function POST(req: Request) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    if (!body.name || body.price === undefined) {
      return NextResponse.json(
        { error: 'Product name and price are required' },
        { status: 400 }
      );
    }

    const newProduct = await createProduct(body);
    return NextResponse.json({
      success: true,
      product: newProduct,
    }, { status: 201 });
  } catch (err: any) {
    console.error('API menu POST error:', err);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
