import { readFile } from "node:fs/promises";
 
 export async function readFileContent(filepath){
   return  await readFile(filepath,"utf-8");
    // console.log(data.toString());

}