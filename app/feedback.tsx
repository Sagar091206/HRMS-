"use client";
import { useEffect, useState } from "react";

export function Feedback({notify}:{notify:(message:string)=>void}) {
  const [posts,setPosts]=useState<any[]>([]),[body,setBody]=useState(""),[anonymous,setAnonymous]=useState(false);
  const load=()=>fetch("/api/feedback").then(r=>r.json()).then(x=>Array.isArray(x)&&setPosts(x)).catch(()=>{});
  useEffect(()=>{load()},[]);
  const submit=async()=>{if(!body.trim())return;const response=await fetch("/api/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body,anonymous})});if(response.ok){setBody("");load();notify("Feedback published")}else notify("Sign in is required to post feedback")};
  const heart=async(id:string)=>{const response=await fetch(`/api/feedback/${id}/react`,{method:"POST"});if(response.ok)load();else notify("Sign in is required to react")};
  return <section className="feedback-layout"><article className="surface feedback-compose"><h2>Share feedback</h2><p>Share a question, recognition, or workplace improvement idea.</p><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="What would make work better?"/><label><input type="checkbox" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/> Post anonymously</label><button className="primary" onClick={submit}>Publish feedback</button></article><article className="feedback-stream">{posts.length===0?<div className="surface"><h2>No feedback yet</h2><p>Be the first person to start a constructive conversation.</p></div>:posts.map(post=><div className="surface feedback-post" key={post.id}><div className="feedback-author"><span>{String(post.author||"A").slice(0,2).toUpperCase()}</span><div><b>{post.visibility==="anonymous"?"Anonymous employee":post.author}</b><small>{new Date(post.createdAt).toLocaleString()}</small></div></div><p>{post.body}</p><button onClick={()=>heart(post.id)}>♡ {post.hearts||0} hearts</button><button onClick={()=>notify("Reply support is available for the admin moderation workflow")}>Reply · {post.comments||0}</button></div>)}</article></section>;
}
