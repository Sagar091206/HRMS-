import crypto from "crypto";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";

const SESSION_COOKIE="nexushr_session";
export const hashPassword=(password:string,salt=crypto.randomBytes(16).toString("hex"))=>({salt,hash:crypto.pbkdf2Sync(password,salt,150000,64,"sha512").toString("hex")});
export const hashToken=(token:string)=>crypto.createHash("sha256").update(token).digest("hex");
export const isStrongPassword=(password:string)=>/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
export async function currentUser(){const token=(await cookies()).get(SESSION_COOKIE)?.value;if(!token)return null;const db=await getDb();const [rows]=await db.query<any[]>("SELECT u.id,u.employee_id,u.email,u.role_name,e.name FROM `nexushr_ai`.sessions s JOIN `nexushr_ai`.users u ON u.id=s.user_id LEFT JOIN `nexushr_ai`.employees e ON e.id=u.employee_id WHERE s.token_hash=? AND s.expires_at>NOW()",[hashToken(token)]);return rows[0]||null;}
export function sessionCookie(token:string){return {name:SESSION_COOKIE,value:token,options:{httpOnly:true,sameSite:"lax" as const,secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*12}};}
export function clearSessionCookie(){return {name:SESSION_COOKIE,value:"",options:{httpOnly:true,path:"/",maxAge:0}};}
export function requireRole(user:Awaited<ReturnType<typeof currentUser>>,roles:string[]){if(!user)throw new Error("Sign in required");if(!roles.includes(user.role_name))throw new Error("Insufficient permissions");return user;}
