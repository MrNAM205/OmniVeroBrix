import {
  ScenarioContext,
  IngestedItem,
  StatuteReference,
  GuidanceStep,
  DocumentBlueprint,
  EvidenceEntry,
} from "./types";

export type {
  ScenarioContext,
  IngestedItem,
  StatuteReference,
  GuidanceStep,
  DocumentBlueprint,
  EvidenceEntry,
};

export interface IngestionEngine {
  ingestFile(path: string): Promise<IngestedItem>;
  ingestText(text: string, metadata?: Record<string, unknown>): Promise<IngestedItem>;
}

export interface KnowledgeVault {
  saveIngested(item: IngestedItem): Promise<void>;
  findById(id: string): Promise<IngestedItem | null>;
  search(query: string): Promise<IngestedItem[]>;
}

export interface CorpusEngine {
  findRelevantStatutes(
    context: ScenarioContext,
    items: IngestedItem[]
  ): Promise<StatuteReference[]>;
}

export interface LocalLLMEngine {
  generateGuidance(
    context: ScenarioContext,
    items: IngestedItem[],
    statutes: StatuteReference[]
  ): Promise<GuidanceStep[]>;

  refineDocument(
    blueprint: DocumentBlueprint,
    context: ScenarioContext
  ): Promise<DocumentBlueprint>;
}

export interface DocumentGenerator {
  generateFromGuidance(
    context: ScenarioContext,
    steps: GuidanceStep[],
    items: IngestedItem[]
  ): Promise<DocumentBlueprint[]>;
}

export interface ScenarioRouter {
  detectScenario(description: string): Promise<ScenarioContext>;
}

export interface IntegrationBus {
  runScenario(description: string): Promise<{
    context: ScenarioContext;
    guidance: GuidanceStep[];
    documents: DocumentBlueprint[];
  }>;
}

export interface EvidenceLedger {
  log(entry: EvidenceEntry): Promise<void>;
  listByScenario(scenarioId: string): Promise<EvidenceEntry[]>;
}
