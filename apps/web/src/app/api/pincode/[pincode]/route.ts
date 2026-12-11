import type { NextRequest } from "next/server";
import { PINCODE_REGEX } from "@zimple/shared";
import { lookupPincode } from "@/lib/server/lookupPincode";

export async function GET(_request: NextRequest, ctx: RouteContext<"/api/pincode/[pincode]">) {
  const { pincode } = await ctx.params;
  if (!PINCODE_REGEX.test(pincode)) {
    return Response.json({ error: "Invalid pincode" }, { status: 400 });
  }

  try {
    const lookup = await lookupPincode(pincode);
    return lookup ? Response.json(lookup) : Response.json({ error: "Pincode not found" }, { status: 404 });
  } catch {
    return Response.json({ error: "Pincode lookup is unavailable" }, { status: 502 });
  }
}
