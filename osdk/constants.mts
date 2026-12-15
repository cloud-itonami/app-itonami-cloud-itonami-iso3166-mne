export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mne" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mnemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mne" as const;
export const ONTOLOGY_DISPLAY_NAME = "Montenegro Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry and procurement-compliance service governing foreign-branch registration and public-contract participation in Montenegro (ISO 3166 MNE)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mne-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForeignBranchRegistration": "entityId",
  "PublicProcurementTender": "tenderId",
  "ComplianceObligation": "obligationId",
  "MarketEntryPhase": "phaseId",
  "RegulatoryAuthority": "authorityId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-foreign-branch": {
    "objectType": "ForeignBranchRegistration",
    "primaryKey": "entityId"
  },
  "submit-bid-to-tender": {
    "objectType": "PublicProcurementTender",
    "primaryKey": "tenderId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "mark-obligation-satisfied": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
