import {
  IngestionEngine,
  KnowledgeVault,
  CorpusEngine,
  LocalLLMEngine,
  DocumentGenerator,
  ScenarioRouter,
  IntegrationBus,
} from "./ports";

export function createIntegrationBus(deps: {
  ingestion: IngestionEngine;
  vault: KnowledgeVault;
  corpus: CorpusEngine;
  llm: LocalLLMEngine;
  docs: DocumentGenerator;
  router: ScenarioRouter;
}): IntegrationBus {
  return {
    async runScenario(description) {
      const context = await deps.router.detectScenario(description);

      // For now, just search everything in the vault as "context"
      const items = await deps.vault.search(description);

      const statutes = await deps.corpus.findRelevantStatutes(context, items);
      const guidance = await deps.llm.generateGuidance(context, items, statutes);
      const documents = await deps.docs.generateFromGuidance(context, guidance);

      return { context, guidance, documents };
    },
  };
}
