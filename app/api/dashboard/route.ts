import { NextResponse } from "next/server";
import { getDb, isDatabaseConfigured } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(){
  const fallback={healthScore:82,burnout:34,attrition:6.8,engagement:8.4,productivity:87,updatedAt:"just now",insights:["Engineering workload increased 21% across the last two weeks. Reassigning two developers is predicted to reduce Project Atlas delivery risk by 28%."],source:"demo"};
  if(!isDatabaseConfigured()) return NextResponse.json(fallback);
  try { const db=await getDb(); const [employees]=await db.query<any[]>("SELECT AVG(risk_score) risk, AVG(engagement) engagement FROM `nexushr_ai`.employees"); const [insights]=await db.query<any[]>("SELECT business_impact FROM `nexushr_ai`.ai_insights WHERE status='Open' ORDER BY created_at DESC LIMIT 1"); const risk=Number(employees[0]?.risk||34); return NextResponse.json({...fallback,burnout:Math.round(risk),attrition:Number((risk/5).toFixed(1)),engagement:Number(employees[0]?.engagement||8.4),healthScore:Math.max(0,Math.round(100-risk*.55)),insights:[insights[0]?.business_impact||fallback.insights[0]],source:"mysql"}); } catch(error){return NextResponse.json({...fallback,connection:"unavailable"});}
}
