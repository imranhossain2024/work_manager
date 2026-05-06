import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string; postId: string }> },
) {
  const { userId, postId } = await params;
  return NextResponse.json({userId, postId});
}
