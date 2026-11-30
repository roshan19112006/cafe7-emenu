import { NextResponse } from 'next/server';
import { getOrders, createOrder } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/auth';

// Public POST: customers place orders
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      customerName,
      customerPhone,
      orderType,
      tableNumber,
      specialInstructions,
      items,
    } = body;

    if (!customerName || !customerPhone || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Customer name, phone and at least one item are required' },
        { status: 400 }
      );
    }

    if (!['dine-in', 'takeaway'].includes(orderType)) {
      return NextResponse.json(
        { error: 'Order type must be either dine-in or takeaway' },
        { status: 400 }
      );
    }

    // Calculate subtotal, 5% GST, and grand total safely
    const subtotal = items.reduce((sum: number, it: any) => sum + (Number(it.itemTotal) || 0), 0);
    const taxAmount = Math.round(subtotal * 0.05 * 100) / 100;
    const totalAmount = Math.round((subtotal + taxAmount) * 100) / 100;

    const newOrder = await createOrder({
      customerName,
      customerPhone,
      orderType,
      tableNumber: orderType === 'dine-in' ? (tableNumber || 'Table 1') : undefined,
      specialInstructions,
      items,
      subtotal,
      taxAmount,
      totalAmount,
    });

    return NextResponse.json({
      success: true,
      order: newOrder,
    }, { status: 201 });
  } catch (err: any) {
    console.error('Order creation error:', err);
    return NextResponse.json(
      { error: 'Failed to place order' },
      { status: 500 }
    );
  }
}

// Protected GET: Admin can view all orders
export async function GET(req: Request) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required' },
      { status: 401 }
    );
  }

  try {
    const orders = await getOrders();
    return NextResponse.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err: any) {
    console.error('Fetch orders error:', err);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
