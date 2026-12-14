import fs from "fs";

const files = [
  "src/data/projects.ts",
  "src/data/aiProjects.ts",
  "src/data/academic.ts",
];

const ids = new Set();
for (const file of files) {
  const txt = fs.readFileSync(file, "utf8");
  for (const match of txt.matchAll(/^\s*id:\s*"([^"]+)"/gm)) {
    ids.add(`${file}::${match[1]}`);
  }
}

const projectIds = [...ids]
  .filter((x) => x.startsWith("src/data/projects.ts::") || x.startsWith("src/data/aiProjects.ts::"))
  .map((x) => x.split("::")[1]);
const uniqueProjects = [...new Set(projectIds)];

console.log("PROJECT_COUNT=" + uniqueProjects.length);
console.log(uniqueProjects.sort().join("\n"));
