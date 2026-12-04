import { NextRequest, NextResponse } from "next/server";
import { commerce } from "../../../lib/commerce";

export async function GET(request: NextRequest) {
  try {
    const cartId = request.nextUrl.searchParams.get("cartId");
    if (!cartId) {
      return NextResponse.json({ cart: null }, { status: 400 });
    }
    const cart = await commerce.getCart(cartId);
    return NextResponse.json({ cart });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, cartId, lines, lineIds } = body;

    if (action === "create") {
      const cart = await commerce.createCart(lines || []);
      return NextResponse.json({ cart });
    }
    if (action === "add" && cartId) {
      const cart = await commerce.addCartLines(cartId, lines || []);
      return NextResponse.json({ cart });
    }
    if (action === "update" && cartId) {
      const cart = await commerce.updateCartLines(cartId, lines || []);
      return NextResponse.json({ cart });
    }
    if (action === "remove" && cartId) {
      const cart = await commerce.removeCartLines(cartId, lineIds || []);
      return NextResponse.json({ cart });
    }

    return NextResponse.json({ error: "Invalid cart action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Cart operation failed" },
      { status: 500 }
    );
  }
}
