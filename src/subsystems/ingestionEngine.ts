import fs from "fs";
import path from "path";
import { randomUUID, createHash } from "crypto";
import { IngestionEngine, KnowledgeVault } from "../core/ports";
import { IngestedItem } from "../core/types";
import mime from "mime-types";
import { detectLegalType } from "./legalClassifier";

const FILES_DIR = path.join(process.cwd(), "data", "files");

export function createIngestionEngine(vault: KnowledgeVault): IngestionEngine {
  return {
    async ingestFile(filePath: string): Promise<IngestedItem> {
      const originalFilename = path.basename(filePath);
      const mimeType = mime.lookup(originalFilename) || "application/octet-stream";

      // Copy file into vault storage
      const id = randomUUID();
      const storedPath = path.join(FILES_DIR, `${id}-${originalFilename}`);

      fs.copyFileSync(filePath, storedPath);

      // Extract text (basic version)
      const text = await extractTextBasic(storedPath, mimeType);
      const legalType = detectLegalType(text, originalFilename);

      const fileBuffer = fs.readFileSync(storedPath);
      const hash = createHash('sha256').update(fileBuffer).digest('hex');

      const item: IngestedItem = {
        id,
        originalFilename,
        sourcePath: storedPath,
        mimeType: mimeType.toString(),
        text,
        metadata: {
          size: fs.statSync(storedPath).size,
          ingestedFrom: filePath,
          legalType,
        },
        createdAt: new Date(),
        contentHash: hash,
        legalType,
      };

      await vault.saveIngested(item);
      return item;
    },

    async ingestText(text: string, metadata = {}): Promise<IngestedItem> {
      const id = randomUUID();
      const legalType = detectLegalType(text, "inline-text");

      const item: IngestedItem = {
        id,
        originalFilename: "inline-text",
        sourcePath: "inline",
        mimeType: "text/plain",
        text,
        metadata: {
          ...metadata,
          legalType
        },
        createdAt: new Date(),
        legalType
      };

      await vault.saveIngested(item);
      return item;
    },
  };
}

async function extractTextBasic(filePath: string, mimeType: string): Promise<string> {
    if (mimeType.startsWith("text/")) {
        return fs.readFileSync(filePath, "utf8");
    }
    try {
        const buffer = fs.readFileSync(filePath);
        for (let i = 0; i < Math.min(buffer.length, 8000); i++) {
            if (buffer[i] === 0) {
                console.log(`Skipping text extraction for likely binary file: ${filePath}`);
                return "";
            }
        }
        return buffer.toString("utf8");
    } catch (err) {
        console.error(`Error reading file for text extraction: ${filePath}`, err);
        return "";
    }
}
