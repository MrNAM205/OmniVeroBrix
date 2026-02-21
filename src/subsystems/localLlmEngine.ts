import { LocalLLMEngine } from "../core/ports";
import {
  ScenarioContext,
  IngestedItem,
  StatuteReference,
  GuidanceStep,
  DocumentBlueprint,
} from "../core/types";

export function createLocalLLMEngine(): LocalLLMEngine {
  return {
    async generateGuidance(
      context: ScenarioContext,
      items: IngestedItem[],
      statutes: StatuteReference[]
    ): Promise<GuidanceStep[]> {
      const steps: GuidanceStep[] = [];

      steps.push({
        id: "step-1",
        order: 1,
        title: "Review Scenario",
        description: `Scenario type: ${context.type}. Description: ${context.description}`,
        relatedStatutes: [],
      });

      steps.push({
        id: "step-2",
        order: 2,
        title: "Analyze Ingested Items",
        description: `Found ${items.length} relevant items in the Knowledge Vault.\n` +
             `Types: ${items.map(i => i.legalType).join(", ")}`,
        relatedStatutes: [],
      });

      steps.push({
        id: "step-3",
        order: 3,
        title: "Statute Detection",
        description: `Detected ${statutes.length} statute references.`,
        relatedStatutes: statutes,
      });

      steps.push({
        id: "step-4",
        order: 4,
        title: "Next Actions",
        description: "Further reasoning will be added once the LLM is integrated.",
        relatedStatutes: [],
      });

      return steps;
    },

    async refineDocument(
      blueprint: DocumentBlueprint,
      context: ScenarioContext
    ): Promise<DocumentBlueprint> {
      return {
        ...blueprint,
        body: blueprint.body + `

[Context: ${context.description}]`,
      };
    },
  };
}
