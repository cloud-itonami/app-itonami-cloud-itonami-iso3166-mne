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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mne under ADR-2608130100 and ADR-0093.",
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

export const objForeignBranchRegistration = defineObject({
  apiName: "ForeignBranchRegistration",
  displayName: "Foreign Branch Registration",
  pluralDisplayName: "Foreign Branch Registrations",
  description: "A CRPS-registered Montenegrin branch of a foreign-incorporated legal entity, tracked under Zakon o privrednim društvima čl. 1.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parentEntityName: str(),
    parentJurisdictionIso3166: str(),
    registrationDate: ts(),
    registrationStatus: str(),
    missingForeignBranchFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicProcurementTender = defineObject({
  apiName: "PublicProcurementTender",
  displayName: "Public Procurement Tender",
  pluralDisplayName: "Public Procurement Tenders",
  description: "A public-sector tender published through CEJN under Zakon o javnim nabavkama, representing an opportunity for market entry.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    estimatedValueEur: dbl(),
    publicationDate: ts(),
    deadlineDate: ts(),
    procedureType: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A statutory or regulatory obligation imposed on a market entrant, derived from Montenegrin procurement and company law.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    obligationDescription: str(),
    severity: str(),
    deadlineDays: int(),
    isSatisfied: bool(),
    entityId: str(),
    authorityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market Entry Phase",
  pluralDisplayName: "Market Entry Phases",
  description: "A sequential phase in the market-entry lifecycle, modeled after the phase module in the source codebase.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startDate: ts(),
    endDate: ts(),
    isCurrent: bool(),
    authorityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAuthority = defineObject({
  apiName: "RegulatoryAuthority",
  displayName: "Regulatory Authority",
  pluralDisplayName: "Regulatory Authoritys",
  description: "A Montenegrin governmental body with jurisdiction over market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "authorityId",
  titlePropertyApiName: "authorityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authorityId: str(),
    authorityName: str(),
    parentMinistry: str(),
    jurisdictionScope: str(),
    contactUrl: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a compliance-relevant event in the market-entry lifecycle.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentifier: str(),
    payloadHash: str(),
    isImmutable: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasComplianceObligation = defineLink({
  apiName: "hasComplianceObligation",
  one: {
    object: objForeignBranchRegistration,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "branchRegistrations",
      displayName: "branchRegistrations",
      pluralDisplayName: "branchRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipatesInTender = defineLink({
  apiName: "participatesInTender",
  one: {
    object: objForeignBranchRegistration,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicProcurementTender,
    metadata: {
      apiName: "branchRegistrations",
      displayName: "branchRegistrations",
      pluralDisplayName: "branchRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsPhase = defineLink({
  apiName: "governsPhase",
  one: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "authorities",
      displayName: "authorities",
      pluralDisplayName: "authorities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authorityId",
});

export const linkRecordsAuditEvent = defineLink({
  apiName: "recordsAuditEvent",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkImposesObligationOnPhase = defineLink({
  apiName: "imposesObligationOnPhase",
  one: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "authorities",
      displayName: "authorities",
      pluralDisplayName: "authorities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authorityId",
});

export const actionRegisterForeignBranch = defineCreateObjectAction({
  objectType: objForeignBranchRegistration,
  apiName: "register-foreign-branch",
  displayName: "Register Foreign Branch",
  description: "Initiates CRPS registration of a foreign company's Montenegrin branch, creating a new registration record and triggering initial compliance obligations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parentEntityName: reqStr(),
    parentJurisdictionIso3166: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitBidToTender = defineCreateObjectAction({
  objectType: objPublicProcurementTender,
  apiName: "submit-bid-to-tender",
  displayName: "Submit Bid to Tender",
  description: "Records a bid submission by a registered foreign branch against a specific CEJN tender, validating eligibility and creating an audit entry.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    estimatedValueEur: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market Entry Phase",
  description: "Transitions the market-entry lifecycle to the next sequential phase, closing the current phase and opening the next.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Applies an immutability seal to an audit ledger entry, computing and verifying the payload hash for tamper-evidence.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkObligationSatisfied = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "mark-obligation-satisfied",
  displayName: "Mark Obligation Satisfied",
  description: "Records fulfillment of a compliance obligation, updating the satisfaction flag and generating an audit trail entry.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    legalBasis: reqStr(),
    obligationDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
