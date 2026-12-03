/* Every guide unit that has been written, in path order. Importing this file loads all the lesson cards, so the game
   engine uses lib/guides/path.ts (ids only) instead. */
import type { GuideUnit } from "../types";
import { unit as setPmk } from "./set-pmk";
import { unit as setPht } from "./set-pht";
import { unit as setPfn } from "./set-pfn";
import { unit as setPbm } from "./set-pbm";
import { unit as setPen } from "./set-pen";
import { unit as coreEmotionalIntelligence1 } from "./core-emotional-intelligence-1";
import { unit as coreEmotionalIntelligence2 } from "./core-emotional-intelligence-2";
import { unit as coreEmotionalIntelligence3 } from "./core-emotional-intelligence-3";
import { unit as coreFinancialAnalysis1 } from "./core-financial-analysis-1";
import { unit as coreFinancialAnalysis2 } from "./core-financial-analysis-2";
import { unit as coreCommunication1 } from "./core-communication-1";
import { unit as coreCommunication2 } from "./core-communication-2";
import { unit as coreOperations } from "./core-operations";
import { unit as coreProfessionalDevelopment } from "./core-professional-development";
import { unit as coreInformationManagement } from "./core-information-management";
import { unit as coreEconomics } from "./core-economics";
import { unit as coreCustomerRelations } from "./core-customer-relations";
import { unit as coreFoundations } from "./core-foundations";
import { unit as fmtRoleplay } from "./fmt-roleplay";

export const UNITS: GuideUnit[] = [setPmk, setPht, setPfn, setPbm, setPen, coreEmotionalIntelligence1, coreEmotionalIntelligence2, coreEmotionalIntelligence3, coreFinancialAnalysis1, coreFinancialAnalysis2, coreCommunication1, coreCommunication2, coreOperations, coreProfessionalDevelopment, coreInformationManagement, coreEconomics, coreCustomerRelations, coreFoundations, fmtRoleplay];

export function unitById(id: string): GuideUnit | undefined {
  return UNITS.find((u) => u.id === id);
}
