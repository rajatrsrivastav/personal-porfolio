import {verifySession} from "../lib/posts.js";

export async function views(request,env){
  const now = new Date(Date.now()+19800000).toISOString().slice(0,10);
  const key = env.POSTS_REDIS_KEY+":analytics";
  let commands;
  if(request.method==="POST"){
    if(request.headers.get("Origin")!==new URL(request.url).origin)return new Response(null,{status:403});
    const path=(await request.text()).replace(/\/$/,"")||"/";
    if(!/^\/(?:writing|blog(?:\/[a-z0-9-]+)?|work\/[a-z0-9-]+|open-source|resume|contributions)?$/.test(path)||path.length>220)return new Response(null,{status:204});
    commands=[["HINCRBY",key,"total",1],["HINCRBY",key,now,1],["HINCRBY",key,path,1]];
  }else{
    const token=request.headers.get("Cookie")?.match(/(?:^|; *)admin_session=([^;]+)/)?.[1];
    if(!verifySession(token))return new Response(null,{status:401});
    commands=[["HGETALL",key]];
  }
  const response=await fetch(new URL("/multi-exec",env.UPSTASH_REDIS_REST_URL),{
    method:"POST",headers:{Authorization:"Bearer "+env.UPSTASH_REDIS_REST_TOKEN,"Content-Type":"application/json"},body:JSON.stringify(commands)
  });
  if(!response.ok)return new Response(null,{status:503});
  const results=await response.json();
  if(results.some(r=>r.error))return new Response(null,{status:503});
  if(request.method==="POST")return new Response(null,{status:204});
  const rows=results[0].result;
  const counts=new Map();
  for(let i=0;i<rows.length;i+=2)counts.set(rows[i],Number(rows[i+1]));
  return Response.json({total:counts.get("total")||0,today:counts.get(now)||0,pages:[...counts].filter(([k])=>k.startsWith("/")).sort((a,b)=>b[1]-a[1])},{headers:{"Cache-Control":"private,no-store"}});
}
