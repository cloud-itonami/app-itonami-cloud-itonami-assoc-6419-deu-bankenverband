import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-deu-bankenverband under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBankenverbandRule = defineObject({
  apiName: "BankenverbandRule",
  displayName: "Bankenverband Rule",
  pluralDisplayName: "Bankenverband Rules",
  description: "A single self-regulatory rule or code-of-conduct provision published by the Association of German Banks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBankenverbandGovernanceBody = defineObject({
  apiName: "BankenverbandGovernanceBody",
  displayName: "Bankenverband Governance Body",
  pluralDisplayName: "Bankenverband Governance Bodys",
  description: "An internal committee, board, or working group within the Association of German Banks that oversees rule-making or compliance monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    bodyType: str(),
    foundingYear: int(),
    memberCount: int(),
    lastMeetingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBankenverbandMemberBank = defineObject({
  apiName: "BankenverbandMemberBank",
  displayName: "Member Bank",
  pluralDisplayName: "Member Banks",
  description: "A credit institution that is a member of the Association of German Banks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bankName: str(),
    bafinNumber: str(),
    membershipDate: ts(),
    membershipStatus: str(),
    isSavingsBank: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBankenverbandComplianceObligation = defineObject({
  apiName: "BankenverbandComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance duty or reporting requirement imposed on member banks by a Bankenverband rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    reportingFrequency: str(),
    penaltyTier: str(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBankenverbandRegulatoryStandard = defineObject({
  apiName: "BankenverbandRegulatoryStandard",
  displayName: "Regulatory Standard",
  pluralDisplayName: "Regulatory Standards",
  description: "An external regulatory standard (e.g., Basel, EBA, or BaFin circular) that the Bankenverband aligns its self-regulatory rules against.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    issuingAuthority: str(),
    jurisdiction: str(),
    alignmentScore: dbl(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleGovernsObligation = defineLink({
  apiName: "ruleGovernsObligation",
  one: {
    object: objBankenverbandRule,
    metadata: {
      apiName: "governedObligations",
      displayName: "governedObligations",
      pluralDisplayName: "governedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBankenverbandComplianceObligation,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyOverseesRule = defineLink({
  apiName: "governanceBodyOverseesRule",
  one: {
    object: objBankenverbandGovernanceBody,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBankenverbandRule,
    metadata: {
      apiName: "overseeingBody",
      displayName: "overseeingBody",
      pluralDisplayName: "overseeingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberBankSubjectToObligation = defineLink({
  apiName: "memberBankSubjectToObligation",
  one: {
    object: objBankenverbandMemberBank,
    metadata: {
      apiName: "subjectObligations",
      displayName: "subjectObligations",
      pluralDisplayName: "subjectObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBankenverbandComplianceObligation,
    metadata: {
      apiName: "subjectBank",
      displayName: "subjectBank",
      pluralDisplayName: "subjectBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleAlignedWithStandard = defineLink({
  apiName: "ruleAlignedWithStandard",
  one: {
    object: objBankenverbandRule,
    metadata: {
      apiName: "alignedStandards",
      displayName: "alignedStandards",
      pluralDisplayName: "alignedStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBankenverbandRegulatoryStandard,
    metadata: {
      apiName: "alignedRule",
      displayName: "alignedRule",
      pluralDisplayName: "alignedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyMonitorsMember = defineLink({
  apiName: "governanceBodyMonitorsMember",
  one: {
    object: objBankenverbandGovernanceBody,
    metadata: {
      apiName: "monitoredMembers",
      displayName: "monitoredMembers",
      pluralDisplayName: "monitoredMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBankenverbandMemberBank,
    metadata: {
      apiName: "monitoringBody",
      displayName: "monitoringBody",
      pluralDisplayName: "monitoringBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBankenverbandRule = defineCreateObjectAction({
  objectType: objBankenverbandRule,
  apiName: "register-bankenverband-rule",
  displayName: "Register Bankenverband Rule",
  description: "Registers a new self-regulatory rule into the Bankenverband rule catalog with its code, category, and effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRuleRevisionStatus = defineCreateObjectAction({
  objectType: objBankenverbandRule,
  apiName: "update-rule-revision-status",
  displayName: "Update Rule Revision Status",
  description: "Marks a Bankenverband rule as revised or inactive, incrementing the revision count and updating the active flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMemberBankJoining = defineCreateObjectAction({
  objectType: objBankenverbandMemberBank,
  apiName: "record-member-bank-joining",
  displayName: "Record Member Bank Joining",
  description: "Records a new credit institution joining the Association of German Banks with its BaFin number and membership date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bankName: reqStr(),
    bafinNumber: reqStr(),
    membershipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceViolation = defineCreateObjectAction({
  objectType: objBankenverbandComplianceObligation,
  apiName: "flag-compliance-violation",
  displayName: "Flag Compliance Violation",
  description: "Flags a compliance obligation as violated for a specific member bank, recording the penalty tier and audit date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    reportingFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreStandardAlignment = defineCreateObjectAction({
  objectType: objBankenverbandRegulatoryStandard,
  apiName: "score-standard-alignment",
  displayName: "Score Standard Alignment",
  description: "Updates the alignment score for a regulatory standard against the current Bankenverband rule set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardCode: reqStr(),
    issuingAuthority: reqStr(),
    jurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
