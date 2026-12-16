import {cp, mkdtemp, rm, symlink, writeFile, readFile} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {execFileSync} from "node:child_process";

const stage = await mkdtemp(join(tmpdir(), "portfolio-"));
try {
  for (const entry of ["app","components","content","data","lib","public","src","package.json","tsconfig.json","postcss.config.mjs"]) {
    await cp(entry, join(stage,entry), {recursive:true});
  }
  await symlink(join(process.cwd(),"node_modules"),join(stage,"node_modules"),"dir");
  for(const route of ["api","blog/[slug]","rss.xml","sitemap.ts"]) {
    await rm(join(stage,"app",route),{recursive:true,force:true});
  }
  await cp("edge/blog-page.txt",join(stage,"app/blog/page.tsx"));
  for(const file of ["robots.ts","opengraph-image.tsx"]) {
    const path=join(stage,"app",file);
    await writeFile(path,await readFile(path,"utf8")+'\nexport const dynamic = "force-static";\n');
  }
  await writeFile(join(stage,"next.config.mjs"),'export default {output:"export", images:{unoptimized:true}, trailingSlash:true}');
  execFileSync(join(process.cwd(),"node_modules/.bin/next"),["build","--webpack"],{cwd:stage,stdio:"inherit"});
  await rm("out",{recursive:true,force:true});
  await cp(join(stage,"out"),"out",{recursive:true});
} finally {
  await rm(stage,{recursive:true,force:true});
}
