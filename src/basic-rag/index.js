import { readFile } from "node:fs/promises";
const data = await readFile("./src/docs/01_company_information.txt");
console.log(data.toString());