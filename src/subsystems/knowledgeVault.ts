import Database, { Database as DB } from "better-sqlite3";
import fs from "fs";
import path from "path";
import {
  KnowledgeVault,
  IngestedItem,
  EvidenceLedger,
  EvidenceEntry,
} from "../core/ports";

const DB_PATH = path.join(process.cwd(), "data", "vault.db");
const FILES_DIR = path.join(process.cwd(), "data", "files");

interface DBIngestedItem {
  id: string;
  original_filename: string;
  stored_path: string;
  mime_type: string;
  text_content: string;
  metadata_json: string;
  created_at: string;
  content_hash?: string;
  legal_type?: string;
}

export function createEvidenceLedger(db: DB): EvidenceLedger {
  return {
    async log(entry: EvidenceEntry): Promise<void> {
      const stmt = db.prepare(`
        INSERT INTO evidence_log (
          id, scenario_id, item_id, legal_type, relevance, notes, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        entry.id,
        entry.scenarioId,
        entry.itemId,
        entry.legalType || null,
        entry.relevance || null,
        entry.notes || null,
        entry.createdAt.toISOString()
      );
    },

    async listByScenario(scenarioId: string): Promise<EvidenceEntry[]> {
      const rows = db
        .prepare(
          `SELECT * FROM evidence_log WHERE scenario_id = ? ORDER BY created_at ASC`
        )
        .all(scenarioId);

      return rows.map((r: any) => ({
        id: r.id,
        scenarioId: r.scenario_id,
        itemId: r.item_id,
        legalType: r.legal_type || undefined,
        relevance: r.relevance || undefined,
        notes: r.notes || undefined,
        createdAt: new Date(r.created_at),
      }));
    },
  };
}

export function createKnowledgeVault(): {
  vault: KnowledgeVault;
  evidence: EvidenceLedger;
} {
  // Ensure directories exist
  if (!fs.existsSync("data")) fs.mkdirSync("data");
  if (!fs.existsSync(FILES_DIR)) fs.mkdirSync(FILES_DIR);

  const db = new Database(DB_PATH);

  // Create tables if not exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS ingested_items (
      id TEXT PRIMARY KEY,
      original_filename TEXT,
      stored_path TEXT,
      mime_type TEXT,
      text_content TEXT,
      metadata_json TEXT,
      created_at TEXT,
      content_hash TEXT,
      legal_type TEXT
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS evidence_log (
      id TEXT PRIMARY KEY,
      scenario_id TEXT,
      item_id TEXT,
      legal_type TEXT,
      relevance TEXT,
      notes TEXT,
      created_at TEXT
    );
  `);

  const vault: KnowledgeVault = {
    async saveIngested(item: IngestedItem): Promise<void> {
      const stmt = db.prepare(`
        INSERT INTO ingested_items (
          id, original_filename, stored_path, mime_type,
          text_content, metadata_json, created_at, content_hash, legal_type
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      stmt.run(
        item.id,
        item.originalFilename,
        item.sourcePath,
        item.mimeType,
        item.text || "",
        JSON.stringify(item.metadata || {}),
        item.createdAt.toISOString(),
        item.contentHash || null,
        item.legalType || null
      );
    },

    async findById(id: string): Promise<IngestedItem | null> {
      const row = db
        .prepare(`SELECT * FROM ingested_items WHERE id = ?`)
        .get(id) as DBIngestedItem | undefined;

      if (!row) return null;

      return {
        id: row.id,
        originalFilename: row.original_filename,
        sourcePath: row.stored_path,
        mimeType: row.mime_type,
        text: row.text_content,
        metadata: JSON.parse(row.metadata_json),
        createdAt: new Date(row.created_at),
        contentHash: row.content_hash,
        legalType: row.legal_type,
      };
    },

    async search(query: string): Promise<IngestedItem[]> {
      const rows = db
        .prepare(
          `SELECT * FROM ingested_items WHERE text_content LIKE ? OR original_filename LIKE ? OR legal_type LIKE ?`
        )
        .all(`%${query}%`, `%${query}%`, `%${query}%`) as DBIngestedItem[];

      return rows.map((row) => ({
        id: row.id,
        originalFilename: row.original_filename,
        sourcePath: row.stored_path,
        mimeType: row.mime_type,
        text: row.text_content,
        metadata: JSON.parse(row.metadata_json),
        createdAt: new Date(row.created_at),
        contentHash: row.content_hash,
        legalType: row.legal_type,
      }));
    },
  };

  const evidence = createEvidenceLedger(db);

  return { vault, evidence };
}
