import { createKnowledgeVault } from "./subsystems/knowledgeVault";
import { createIngestionEngine } from "./subsystems/ingestionEngine";
import { createTextCollector } from "./subsystems/textCollector";
import { createCorpusEngine } from "./subsystems/corpusEngine";
import { createLocalLLMEngine } from "./subsystems/localLlmEngine";
import { createScenarioRouter } from "./subsystems/scenarioRouter";
import { createDocumentGenerator } from "./subsystems/documentGenerator";
import { createIntegrationBus } from "./subsystems/integrationBus";

async function main() {
  const { vault, evidence } = createKnowledgeVault();
  const ingest = createIngestionEngine(vault);
  const collector = createTextCollector(ingest);
  const corpus = createCorpusEngine();
  const llm = createLocalLLMEngine();
  const router = createScenarioRouter();
  const docs = createDocumentGenerator();

  const bus = createIntegrationBus({
    ingestion: ingest,
    vault,
    corpus,
    llm,
    docs,
    router,
    evidence,
  });

  // Test the full pipeline
  const result = await bus.runScenario("Test scenario for full pipeline");

  console.log("Full pipeline result:", result);

  const entries = await evidence.listByScenario(result.context.id);
  console.log("Evidence for scenario:", entries);
}

main().catch(console.error);
