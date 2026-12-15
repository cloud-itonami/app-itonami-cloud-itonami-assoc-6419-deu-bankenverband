export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-deu-bankenverband" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.deubankenverbandrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419DeuBa" as const;
export const ONTOLOGY_DISPLAY_NAME = "German Banking Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "A read-only reference ontology cataloguing the self-regulatory rules, governance bodies, and compliance obligations published by the Association of German Banks (Bundesverband deutscher Banken e.V.) u" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/deu-bankenverband-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BankenverbandRule": "entityId",
  "BankenverbandGovernanceBody": "entityId",
  "BankenverbandMemberBank": "entityId",
  "BankenverbandComplianceObligation": "entityId",
  "BankenverbandRegulatoryStandard": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-bankenverband-rule": {
    "objectType": "BankenverbandRule",
    "primaryKey": "entityId"
  },
  "update-rule-revision-status": {
    "objectType": "BankenverbandRule",
    "primaryKey": "entityId"
  },
  "record-member-bank-joining": {
    "objectType": "BankenverbandMemberBank",
    "primaryKey": "entityId"
  },
  "flag-compliance-violation": {
    "objectType": "BankenverbandComplianceObligation",
    "primaryKey": "entityId"
  },
  "score-standard-alignment": {
    "objectType": "BankenverbandRegulatoryStandard",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
