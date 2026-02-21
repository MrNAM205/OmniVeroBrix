export type ScenarioType =
  | "PROPERTY_TAX_EXEMPTION"
  | "TRUST_CREATION"
  | "COUNTY_DISPUTE"
  | "GRAVEYARD_STEWARDSHIP"
  | "HERITAGE_CHAIN"
  | "ADMIN_PROCESS"
  | "GENERAL_RESEARCH";

export interface ScenarioContext {
  id: string;
  type: ScenarioType;
  description: string;
  createdAt: Date;
  metadata?: Record<string, unknown>;
}

export interface IngestedItem {
  id: string;
  originalFilename: string;
  sourcePath: string;
  mimeType: string;
  text: string;
  metadata: Record<string, any>;
  createdAt: Date;
  contentHash?: string;
  legalType?: string;
}

export interface StatuteReference {
  id: string;
  citation: string;
  title: string;
  jurisdiction: string;
  url?: string;
  summary?: string;
}

export interface GuidanceStep {
  id: string;
  order: number;
  title: string;
  description: string;
  relatedStatutes?: StatuteReference[];
}

export interface DocumentBlueprint {
  id: string;
  type: string;
  title: string;
  body: string;
  placeholders: Record<string, string>;
}

export interface EvidenceEntry {
  id: string;
  scenarioId: string;
  itemId: string;
  legalType?: string;
  relevance?: string;
  notes?: string;
  createdAt: Date;
}
