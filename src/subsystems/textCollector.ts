import fs from "fs";
import path from "path";
import { IngestionEngine } from "../core/ports";
import { IngestedItem } from "../core/types";
import fetch from "node-fetch";

export function createTextCollector(ingest: IngestionEngine) {
  return {
    async collectFromFolder(folderPath: string): Promise<IngestedItem[]> {
      const results: IngestedItem[] = [];

      const walk = async (dir: string) => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });

        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);

          if (entry.isDirectory()) {
            await walk(fullPath);
          } else {
            const item = await ingest.ingestFile(fullPath);
            results.push(item);
          }
        }
      };

      await walk(folderPath);
      return results;
    },

    async collectFromUrl(url: string): Promise<IngestedItem> {
      const res = await fetch(url);
      const text = await res.text();

      return ingest.ingestText(text, { sourceUrl: url });
    }
  };
}
