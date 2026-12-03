/* Which existing prompts belong to which guide unit: a prompt belongs to a unit when someone who studied the unit's
   cards could reasonably get on its board. New prompts written for a unit carry their own `units` field instead.
   lib/questions/index.ts adds these to the prompts, so the bank files themselves are not edited. */
export const UNIT_TAGS: Record<string, string[]> = {
  "set-pmk": ["MKT-01", "POB-02", "MKT-12", "SEL-07", "MKTE-35", "MKTE-13", "PROM-01", "MKTE-45", "MKR-01", "MKR-11", "MKTE-37", "MKTE-48"],
  "set-pht": ["HT-01", "HT-02", "HT-03", "HT-04", "HT-05", "HT-09", "HT-11", "LDG-01", "LDG-02", "LDG-04", "LDG-08", "RFS-01", "RFS-02", "RFS-03", "TRV-03", "TRV-07", "HTE-17", "HTE-23", "HTE-24", "HTE-27", "HTE-29", "HTE-31", "HTE-32", "HTE-41"],
  "set-pfn": ["FIN-05", "FINE-45", "FINE-24", "FIN-03", "BNK-01", "BNK-03", "FINE-11", "FINE-41", "FINE-42", "CRD-01", "FIN-10", "PFL-01", "FINE-43", "INS-01", "FIN-01", "FINE-47"],
  "set-pbm": ["BMA-01", "BA-01", "BA-05", "BA-09", "HRM-07", "BA-03", "BA-04", "BMAE-04", "BMAE-16", "BMAE-43"],
  "set-pen": ["ENT-07", "ENT-08", "ENT-02", "SUP-02", "SBM-05", "SBM-07", "SBM-01", "SBM-09", "ENTE-04", "ENTE-05", "ENTE-37", "ENTE-38", "ENTE-40", "ENTE-43", "ENTE-44", "ENTE-47", "ENTE-48"],
  "core-emotional-intelligence-1": ["POB-08", "BMAE-21", "BMAE-25", "ENTE-23", "MKTE-32"],
  "core-emotional-intelligence-2": ["BMAE-24", "BMAE-27", "BMAE-37", "ENTE-33", "MKTE-39"],
  "core-emotional-intelligence-3": ["BMAE-19", "BMAE-20", "BMAE-22", "BMAE-23", "BMAE-26", "BMAE-29", "BMAE-30", "BMAE-31", "ENTE-32", "ENTE-35", "ENTE-36", "FINE-25"],
  "core-financial-analysis-1": ["PFL-03", "PFL-04", "PFL-05", "PFL-08", "PFL-11", "BNK-03", "BNK-05", "BNK-06", "BNK-09", "FINE-04", "FINE-06", "FINE-08", "FINE-11", "FINE-26", "FINE-27", "FINE-31", "FINE-32", "FINE-41", "FINE-48", "ENTE-39", "HRM-05", "ECO-04"],
  "core-financial-analysis-2": ["FINE-23", "FINE-42", "CRD-01", "CRD-04", "CRD-08", "CRD-09", "CRD-11", "PFL-02", "CRD-03", "PFL-06", "FINE-27", "FINE-34", "PFL-09", "INV-06", "BNK-01", "BNK-08", "FIN-03", "FIN-01", "PFL-01", "FINE-43", "INS-01", "FIN-10"],
  "core-communication-1": ["BCM-03", "BCM-08", "BMAE-18", "FINE-39", "HTE-28", "MKTE-26", "HTE-32", "MKTE-31", "SBM-11"],
  "core-communication-2": ["BCM-01", "BCM-04", "BCM-05", "BMAE-35", "BMAE-39", "BMAE-40"],
  "core-operations": ["OPM-01", "OPM-06", "OPM-07", "BMAE-41", "BA-06", "LDG-11", "FINE-27", "FINE-34", "OPM-08", "OPM-05", "MKT-06", "OPM-04"],
  "core-professional-development": ["POB-08", "BMAE-42", "BMAE-37", "BMAE-36", "ENTE-27", "HTE-33", "SBM-11", "BCM-10", "BMAE-06", "BMAE-32", "BMAE-33", "BMAE-34", "ENTE-21", "BA-03"],
  "core-information-management": ["BA-04", "BMAE-35", "BMAE-36", "BMAE-40"],
  "core-economics": ["ECO-01", "POB-01", "BMAE-46", "BMAE-48", "BA-01", "POB-03", "ECO-04", "POB-07", "ECO-08", "ENT-09", "SBM-07", "FINE-48", "PRC-01"],
  "core-customer-relations": ["ENTE-20", "ENTE-26", "ENTE-31", "ENTE-33", "FINE-25", "FINE-33", "FINE-39", "HT-05", "HTE-24", "HTE-27", "HTE-31", "HTE-32", "MKTE-22", "MKTE-23", "MKTE-31", "MKTE-32", "MKTE-39"],
  "core-foundations": ["POB-02", "BMA-01", "HRM-07", "BMAE-16", "BMAE-43", "BMAE-23", "ENT-01", "FRN-08", "FRN-09", "POB-10", "BA-01"],
  "fmt-roleplay": [],
};
