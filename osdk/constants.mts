export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-deu-bankenverband" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.assoc6419deubankenverband" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419DeuBa" as const;
export const ONTOLOGY_DISPLAY_NAME = "ASSOC-6419-DEU-BANKENVERBAND Canonical Taxonomy" as const;
export const ONTOLOGY_SUMMARY = "ASSOC-6419-DEU-BANKENVERBAND: cloud-itonami-assoc-6419-deu-bankenverband" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.BunruiTaikeiScheme" as const;
export const CANONICAL_PARENT_INTERFACE = "oac.ContentAddressedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.BunruiTaikeiScheme)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "assoc6419DeuBankenverbandToRepositoryAnchor",
    "fromObject": "Assoc6419DeuBankenverbandSchemeEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "assoc6419DeuBankenverbandToCanonicalParent",
    "fromObject": "Assoc6419DeuBankenverbandSchemeEntry",
    "targetObject": "oac.BunruiTaikeiScheme",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/assoc-6419-deu-bankenverband-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Assoc6419DeuBankenverbandSchemeEntry": "schemeEntryId",
  "Assoc6419DeuBankenverbandConceptNode": "conceptNodeId",
  "Assoc6419DeuBankenverbandCrosswalkEdge": "crosswalkEdgeId",
  "Assoc6419DeuBankenverbandReceipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-taxonomy-scheme": {
    "objectType": "Assoc6419DeuBankenverbandSchemeEntry",
    "primaryKey": "schemeEntryId"
  },
  "register-concept-node": {
    "objectType": "Assoc6419DeuBankenverbandConceptNode",
    "primaryKey": "conceptNodeId"
  },
  "record-crosswalk-edge": {
    "objectType": "Assoc6419DeuBankenverbandCrosswalkEdge",
    "primaryKey": "crosswalkEdgeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
