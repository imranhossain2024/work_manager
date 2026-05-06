import { connectDb } from "@/helper/db";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user";
connectDb();

export async function GET() {
  await connectDb();
  try {
    const users = await User.find({});
    return NextResponse.json(users);
  } catch (err) {
    console.error("Something went wrong!", err);
    return NextResponse.json({
      message: "Failed to fetch...",
      status: false,
    });
  }
}

export async function POST(request: NextRequest) {
  await connectDb();

  const { name, email, password, about, profileURL } = await request.json();

  const user = new User({ name, email, password, about, profileURL });
  try {
    const createdUser = await user.save();
    return NextResponse.json(createdUser, { status: 201 });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { message: "Failed to create user!!" },
      { status: 500 },
    );
  }
}


