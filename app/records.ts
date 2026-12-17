import { mkdir, writeFile, readFile, readdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const root = process.env.AGENCY_DATA_DIR || join(homedir(), ".theunlockedagency");
export async function save(group:"callbacks"|"feedback", id:string, data:object) {
  const directory = join(root, group);
  await mkdir(directory, {recursive:true,mode:0o700});
  const file = join(directory, id+".json");
  try {
    await writeFile(file, JSON.stringify({...data,submitted_at:new Date().toISOString()},null,2),{mode:0o600,flag:"wx"});
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
    const saved = JSON.parse(await readFile(file,"utf8"));
    if (saved.id !== id) throw e;
  }
}
export async function reviews() {
  const dir=join(root,"feedback");
  const files=await readdir(dir).catch(()=>[] as string[]);
  const rows=[];
  for (const file of files.filter(name=>name.endsWith(".json"))) {
    try {
      const {approved,permission,id,author,business,quote,submitted_at}=JSON.parse(await readFile(join(dir,file),"utf8"));
      if(approved===true && permission===true) rows.push({id,author,business,quote,submitted_at});
    } catch {continue}
  }
  return rows.sort((a,b)=>b.submitted_at.localeCompare(a.submitted_at)).map(({id,author,business,quote})=>({id,author,business,quote}));
}
