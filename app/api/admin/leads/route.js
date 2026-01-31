import { connectDB } from "@/lib/db";
import Lead from "@/models/Lead";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const leads = await Lead.find().sort({ createdAt: -1 });
  return NextResponse.json(leads);
}

export async function DELETE(req) {
  await connectDB();
  const { id } = await req.json();
  await Lead.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
