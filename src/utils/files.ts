import fs from "fs";
import path from "path";
import url from "url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function getFile(filePath: string): string {
  const resolvedPath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(__dirname, "..", filePath);
  return fs.readFileSync(resolvedPath, "utf-8");
}

export function writeFile(filePath: string, content: string): void {
  const resolvedPath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(__dirname, "..", filePath);
  fs.writeFileSync(resolvedPath, content);
}
