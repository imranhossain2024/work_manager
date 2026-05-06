
import { NextResponse } from "next/server";

export function GET() {
     return NextResponse.json({
        message: " Get api is working perfectly....yesh"
     })
}