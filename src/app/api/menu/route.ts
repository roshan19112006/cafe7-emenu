import { NextResponse } from 'next/server';
import { getProducts, createProduct, updateProduct, deleteProduct, bulkUpdateAddonOption, getLastSupabaseReadError } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { isSupabaseConfigured, hasSupabaseServiceRole, getSupabaseDiagnostics, sanitizeSupabaseError } from '@/lib/supabase';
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

    const storageMode = isSupabaseConfigured
      ? 'supabase'
      : process.env.VERCEL
      ? 'vercel-ephemeral'
      : 'local-file';

    return NextResponse.json(
      {
        success: true,
        storageMode,
        serviceRoleConfigured: hasSupabaseServiceRole,
        supabaseDiagnostics: {
          ...getSupabaseDiagnostics(),
          lastReadError: getLastSupabaseReadError(),
        },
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
    console.error('API menu POST error:', sanitizeSupabaseError(err?.message));
    return NextResponse.json(
      { error: sanitizeSupabaseError(err?.message) || 'Failed to create product' },
      { status: 500 }
    );
  }
}

// Protected PUT: only admin can update products (co-located on /api/menu so Vercel lambdas share store)
export async function PUT(req: Request) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();

    if (body.action === 'bulk-remove-addon' || body.action === 'bulk-edit-addon') {
      if (!body.optionName) {
        return NextResponse.json({ error: 'Add-on optionName is required' }, { status: 400 });
      }
      const updatedCount = await bulkUpdateAddonOption({
        action: body.action === 'bulk-remove-addon' ? 'remove' : 'edit',
        optionName: String(body.optionName),
        category: body.category,
        newName: body.newName,
        newPrice: body.newPrice,
      });
      return NextResponse.json({ success: true, updatedCount });
    }

    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const updated = await updateProduct(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      product: updated,
    });
  } catch (err: any) {
    console.error('API menu PUT error:', sanitizeSupabaseError(err?.message));
    return NextResponse.json(
      { error: sanitizeSupabaseError(err?.message) || 'Failed to update product' },
      { status: 500 }
    );
  }
}

// Protected DELETE: only admin can delete products
export async function DELETE(req: Request) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required' },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get('id');
    if (!id) {
      try {
        const body = await req.json();
        id = body?.id;
      } catch {}
    }

    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    const success = await deleteProduct(id);
    if (!success) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Product deleted' });
  } catch (err: any) {
    console.error('API menu DELETE error:', sanitizeSupabaseError(err?.message));
    return NextResponse.json(
      { error: sanitizeSupabaseError(err?.message) || 'Failed to delete product' },
      { status: 500 }
    );
  }
}
