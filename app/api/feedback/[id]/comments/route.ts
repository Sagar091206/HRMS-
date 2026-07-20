import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

const schema=z.object({body:z.string().min(1).max(1500),parentId:z.string().uuid().nullable().optional()});
export const runtime="nodejs";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){try{const db=await getDb(),id=(await params).id;const [rows]=await db.query("SELECT c.id,c.parent_id AS parentId,c.body,c.created_at AS createdAt,COALESCE(e.name,'Anonymous') AS author FROM `nexushr_ai`.feedback_comments c LEFT JOIN `nexushr_ai`.employees e ON e.id=c.author_id WHERE c.post_id=? AND c.moderation_status='published' ORDER BY c.created_at ASC",[id]);return NextResponse.json(rows)}catch(error){return NextResponse.json({error:(error as Error).message},{status:400})}}
export async function POST(request:Request,{params}:{params:Promise<{id:string}>}){try{const user=await currentUser();if(!user?.employee_id)return NextResponse.json({error:"Sign in required"},{status:401});const input=schema.parse(await request.json()),db=await getDb(),postId=(await params).id,id=randomUUID();await db.query("INSERT INTO `nexushr_ai`.feedback_comments (id,post_id,author_id,parent_id,body) VALUES (?,?,?,?,?)",[id,postId,user.employee_id,input.parentId||null,input.body]);return NextResponse.json({id,ok:true},{status:201})}catch(error){return NextResponse.json({error:(error as Error).message},{status:400})}}
