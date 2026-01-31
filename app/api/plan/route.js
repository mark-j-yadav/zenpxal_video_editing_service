import { connectDB } from "@/lib/db";
import Plan from "@/models/Plan";
import { NextResponse } from "next/server";

/**
 * GET → Frontend pricing page ke liye plans
 * POST → Admin ke liye new plan add (future)
 */

// GET ALL PLANS
export async function GET() {
  await connectDB();
  const plans = await Plan.find().sort({ price: 1 });
  return NextResponse.json(plans);
}

// CREATE PLAN (ADMIN ONLY - future use)
export async function POST(req) {
  await connectDB();
  const data = await req.json();

  const plan = await Plan.create(data);
  return NextResponse.json(plan, { status: 201 });
}
