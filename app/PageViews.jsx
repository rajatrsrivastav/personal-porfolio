"use client";
import {usePathname} from "next/navigation";
import {useEffect,useRef} from "react";
export default function PageViews(){
  const pathname=usePathname();
  const previous=useRef(null);
  useEffect(()=>{
    const path=window.location.pathname;
    if(path.startsWith("/admin")||previous.current===path)return;
    previous.current=path;
    fetch("/api/views",{method:"POST",body:path,keepalive:true}).catch(()=>{});
  },[pathname]);
  return null;
}
