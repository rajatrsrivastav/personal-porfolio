"use client";
import {useEffect,useState} from "react";
import Markdown from "../../src/components/Markdown";
export default function Article(){
  const [post,setPost]=useState(null);
  useEffect(()=>{
    const slug=location.pathname.split("/").filter(Boolean).pop();
    fetch("/api/posts/"+encodeURIComponent(slug)).then(async r=>{
      if(!r.ok) throw new Error(r.status===404?"Post not found":"Please try again later");
      return r.json();
    }).then(data=>{
      document.title=data.title+" — Rajat Srivastav";
      setPost(data);
    }).catch(e=>setPost({title:e.message}));
  },[]);
  return <main id="main-content" className="document"><a href="/blog/">All writing</a>
    <h1>{post?.title || "Loading…"}</h1>
    {post?.content && <Markdown content={post.content} linkPreviews={false}/>}</main>;
}
