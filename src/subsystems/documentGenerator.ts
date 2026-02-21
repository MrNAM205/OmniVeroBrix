import { DocumentGenerator, IngestedItem } from "../core/ports";
import { ScenarioContext, GuidanceStep, DocumentBlueprint } from "../core/types";
import { randomUUID } from "crypto";

export function createDocumentGenerator(): DocumentGenerator {
  return {
    async generateFromGuidance(
      context: ScenarioContext,
      steps: GuidanceStep[],
      items: IngestedItem[]
    ): Promise<DocumentBlueprint[]> {
      const docs: DocumentBlueprint[] = [];

      const summaryBody = [
        `Document: Scenario Summary`,
        `Scenario Type: ${context.type}`,
        `Description: ${context.description}`,
        ``,
        `Guidance Steps:`,
        ...steps.map(
          (s) => `- (${s.order}) ${s.title}: ${s.description}`
        ),
        ``,
        `Legal Document Types Detected:`,
        ...items.map(i => `- ${i.originalFilename}: ${i.legalType}`),
        ``,
        `This is a placeholder document. Future versions will generate real filings.`,
      ].join("\n");

      docs.push({
        id: randomUUID(),
        type: "SCENARIO_SUMMARY",
        title: "Scenario Summary Document",
        body: summaryBody,
        placeholders: {},
      });

      return docs;
    },
  };
}
