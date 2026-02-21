import { randomUUID } from "crypto";
import {
  IngestionEngine,
  KnowledgeVault,
  CorpusEngine,
  LocalLLMEngine,
  DocumentGenerator,
  ScenarioRouter,
  IntegrationBus,
  EvidenceLedger,
} from "../core/ports";

export function createIntegrationBus(deps: {
  ingestion: IngestionEngine;
  vault: KnowledgeVault;
  corpus: CorpusEngine;
  llm: LocalLLMEngine;
  docs: DocumentGenerator;
  router: ScenarioRouter;
  evidence: EvidenceLedger;
}): IntegrationBus {
  return {
    async runScenario(description: string) {
      // 1. Detect scenario
      const context = await deps.router.detectScenario(description);

      // 2. Search vault for relevant items
      const items = await deps.vault.search(description);

      // Log each as evidence for this scenario
      for (const item of items) {
        await deps.evidence.log({
          id: randomUUID(),
          scenarioId: context.id,
          itemId: item.id,
          legalType: item.legalType,
          relevance: "auto-detected",
          notes: `Matched search for: ${description}`,
          createdAt: new Date(),
        });
      }

      // 3. Find statutes
      const statutes = await deps.corpus.findRelevantStatutes(context, items);

      // 4. Generate guidance
      const guidance = await deps.llm.generateGuidance(context, items, statutes);

      // 5. Generate documents
      const documents = await deps.docs.generateFromGuidance(
        context,
        guidance,
        items
      );

      return { context, guidance, documents };
    },
  };
}
