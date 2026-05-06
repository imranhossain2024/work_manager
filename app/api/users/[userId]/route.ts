import User from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

// get user by id
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  const user = await User.findById(userId);
  return NextResponse.json(user);
}

// delete user
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  try {
    await User.deleteOne({
      _id: userId,
    });
    return NextResponse.json({
      message: "User Deleted !!",
      status: true,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      message: "Something went wrong when deleting User!",
      success: false,
    });
  }
}

// update user

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  const { name, email, password, about, profileURL } = await request.json();

  try {
    const updateUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        email,
        password,
        about,
        profileURL,
      },
      { new: true },
    );

    if (!updateUser) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }
    return NextResponse.json(updateUser);
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message: "User Update failed",
      success: false,
    });
  }
}
