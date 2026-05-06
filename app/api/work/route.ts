import { connectDb } from "@/helper/db";
import Work from "@/models/work";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDb();
    const works = await Work.find({});
    return NextResponse.json({ success: true, data: works });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Something went wrong!" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDb();
    const { title, description, status, priority, deadline } =
      await request.json();
    if (!title) {
      return NextResponse.json(
        { success: false, message: "Title আবশ্যক" },
        { status: 400 },
      );
    }
    const work = new Work({ title, description, status, priority, deadline });
    const createdWork = await work.save();
    return NextResponse.json(createdWork, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Something went wrong!" },
      { status: 500 },
    );
  }
}
