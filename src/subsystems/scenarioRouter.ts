import { ScenarioRouter } from "../core/ports";
import { ScenarioContext, ScenarioType } from "../core/types";
import { randomUUID } from "crypto";

export function createScenarioRouter(): ScenarioRouter {
  return {
    async detectScenario(description: string): Promise<ScenarioContext> {
      const lower = description.toLowerCase();

      let type: ScenarioType = "GENERAL_RESEARCH";

      if (
        lower.includes("property tax") ||
        lower.includes("exemption") ||
        lower.includes("homestead") ||
        lower.includes("assessor")
      ) {
        type = "PROPERTY_TAX_EXEMPTION";
      }

      if (
        lower.includes("trust") ||
        lower.includes("estate") ||
        lower.includes("grantor") ||
        lower.includes("beneficiary")
      ) {
        type = "TRUST_CREATION";
      }

      if (
        lower.includes("county") ||
        lower.includes("dispute") ||
        lower.includes("letter") ||
        lower.includes("notice")
      ) {
        type = "COUNTY_DISPUTE";
      }

      if (
        lower.includes("grave") ||
        lower.includes("cemetery") ||
        lower.includes("burial") ||
        lower.includes("heritage")
      ) {
        type = "GRAVEYARD_STEWARDSHIP";
      }

      if (
        lower.includes("heritage") ||
        lower.includes("family history") ||
        lower.includes("lineage")
      ) {
        type = "HERITAGE_CHAIN";
      }

      if (
        lower.includes("administrative") ||
        lower.includes("process") ||
        lower.includes("affidavit") ||
        lower.includes("notice of")
      ) {
        type = "ADMIN_PROCESS";
      }

      return {
        id: randomUUID(),
        type,
        description,
        createdAt: new Date(),
      };
    },
  };
}
