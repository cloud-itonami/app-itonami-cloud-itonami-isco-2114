export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-211-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.geologysurveysupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2114" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2114 Geology Survey Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for autonomous geology and geophysics survey operations where an advisor proposes analysis pipelines, report drafts, and equipment requests under a governor-gated actor ensuring geol" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/geology-survey-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyProposal": "proposalId",
  "GeologicalAnomaly": "anomalyId",
  "SurveyEquipmentRequest": "requestId",
  "FieldReportDraft": "reportId",
  "GovernorDecision": "decisionId",
  "PhysicalMeasurement": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "approve-survey-proposal": {
    "objectType": "SurveyProposal",
    "primaryKey": "proposalId"
  },
  "flag-geological-anomaly": {
    "objectType": "GeologicalAnomaly",
    "primaryKey": "anomalyId"
  },
  "fulfill-equipment-request": {
    "objectType": "SurveyEquipmentRequest",
    "primaryKey": "requestId"
  },
  "submit-report-for-review": {
    "objectType": "FieldReportDraft",
    "primaryKey": "reportId"
  },
  "escalate-safety-critical-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "verify-measurement-calibration": {
    "objectType": "PhysicalMeasurement",
    "primaryKey": "measurementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
