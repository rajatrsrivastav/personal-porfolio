import { pair } from "./pair.js";
import {views} from "./views.js";
import * as login from './login.js';
import * as verify from './verify.js';
import * as logout from './logout.js';
import * as posts from './posts.js';
import * as item from './item.js';
import {GET as rss} from '../app/rss.xml/route.js';
import sitemap from '../app/sitemap.ts';

const routes = new Map([
  ['/api/admin/login',login],['/api/admin/logout',logout],['/api/admin/verify',verify],['/api/posts',posts]
]);
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(url.hostname==='www.rajatsrivastav.dev'||url.protocol==='http:'){
      url.protocol='https:';
      url.hostname='rajatsrivastav.dev';
      return Response.redirect(url.href,308);
    }
    const path=url.pathname.replace(/\/$/,'');
    if (path === "/share") return Response.redirect(url.origin + "/terminal/?session=termrent", 302);
    if (path === "" || path === "/index.html" || path === "/terminal" || path === "/terminal/index.html") {
      const asset = await env.ASSETS.fetch(request);
      const response = new Response(asset.body, asset);
      response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
      response.headers.set("Cross-Origin-Embedder-Policy", "require-corp");
      return response;
    }
    if (path.startsWith("/api/pair/")) return pair(request, env);
    if(path==="/api/views")return views(request,env);
    if(path.startsWith('/api/')){
      const id=path.match(/^\/api\/posts\/([a-zA-Z0-9_-]+)$/)?.[1];
      const handler=id?item:routes.get(path);
      if(!handler)return Response.json({error:'Not found'},{status:404});
      if(request.headers.has('Origin')&&request.headers.get('Origin')!==url.origin)return new Response(null,{status:403});
      if(!Object.hasOwn(handler,request.method))return new Response(null,{status:405});
      const response=await handler[request.method](request,{params:{id}});
      response.headers.set('Cache-Control','private, no-store');
      return response;
    }
    if(path==='/rss.xml')return rss();
    if(path==='/sitemap.xml'){
      const pages=await sitemap();
      const xml=pages.map(p=>'<url><loc>'+p.url.replaceAll('&','&amp;')+'</loc></url>').join('');
      return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+xml+'</urlset>',{headers:{'Content-Type':'application/xml','Cache-Control':'no-store'}});
    }
    if(/^\/blog\/[^/]+$/.test(path))url.pathname='/article/';
    return env.ASSETS.fetch(new Request(url,request));
  }
};
