"use client";
import {useEffect,useState} from "react";
export default function Feed({omit=[]}){
  const [posts,setPosts]=useState(null);
  useEffect(()=>{
    fetch("/api/posts").then(r=>r.ok?r.json():Promise.reject()).then(setPosts).catch(()=>setPosts(false));
  },[]);
  if(posts===null)return <p>Loading…</p>;
  if(!posts)return <p>Writing is temporarily unavailable. Please reload.</p>;
  return posts.filter(p=>!omit.includes("/blog/"+p.slug)).map(p=><article className="document" key={p.id}>
    <h2><a href={"/blog/"+p.slug}>{p.title}</a></h2><p>{p.excerpt}</p>
  </article>);
}
