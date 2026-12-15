import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
// The GitHub connector cannot upload this 7.4 MB PDF in one call. Four verified binary
// parts are kept in the project; the public asset is reconstructed byte-for-byte, never recompressed.
const root=join(dirname(fileURLToPath(import.meta.url)),"..");
const parts=[0,1,2,3].map(i=>readFileSync(join(root,"src/app/vizitka/document-parts",`kulturistika-${i}.bin`)));
const pdf=Buffer.concat(parts);
const hash=createHash("sha256").update(pdf).digest("hex");
if(pdf.length!==7435647 || hash!=="961cfa070edff7eeb4e52cc66908de89d5a914b81ca904af21d163c2091ce362")throw new Error("Vizitka bodybuilding PDF integrity failure");
const dir=join(root,"public/vizitka-assets");mkdirSync(dir,{recursive:true});
writeFileSync(join(dir,"drobek_kulturistika_2024_optimized.pdf"),pdf);
console.log("Vizitka PDF: verified original SHA-256, 7,435,647 bytes");
