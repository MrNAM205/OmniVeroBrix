import { CorpusEngine } from "../core/ports";
import { ScenarioContext, IngestedItem, StatuteReference } from "../core/types";

export function createCorpusEngine(): CorpusEngine {
  return {
    async findRelevantStatutes(
      context: ScenarioContext,
      items: IngestedItem[]
    ): Promise<StatuteReference[]> {
      const statutes: StatuteReference[] = [];

      for (const item of items) {
        if (!item.text) continue;

        // Simple pattern matching for statute-like citations
        const matches = item.text.match(/(\d+\s+U\.?S\.?C\.?\s+\d+)/gi) || [];

        for (const citation of matches) {
          statutes.push({
            id: citation,
            citation,
            title: "Unknown Statute",
            jurisdiction: "Federal",
            summary: "Statute detected via pattern matching.",
          });
        }
      }

      return statutes;
    },
  };
}
