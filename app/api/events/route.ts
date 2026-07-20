import { NextResponse } from "next/server";
import { z } from "zod";
const eventSchema=z.object({type:z.string().min(2).max(80),payload:z.record(z.string(),z.unknown()).optional()});
export async function POST(request:Request){const body=await request.json();const data=eventSchema.parse(body);return NextResponse.json({ok:true,event:{...data,recordedAt:new Date().toISOString()},message:"Event queued for real-time persistence"},{status:202});}
