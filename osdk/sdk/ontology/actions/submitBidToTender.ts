import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitBidToTender {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValueEur: {
      displayName: 'EstimatedValueEur';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureType: {
      displayName: 'ProcedureType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a bid submission by a registered foreign branch against a specific CEJN tender, validating eligibility and creating an audit entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueEur: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procedureType?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a bid submission by a registered foreign branch against a specific CEJN tender, validating eligibility and creating an audit entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitBidToTender.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitBidToTender.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a bid submission by a registered foreign branch against a specific CEJN tender, validating eligibility and creating an audit entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadlineDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueEur
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [procedureType]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitBidToTender extends ActionDefinition<submitBidToTender.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitBidToTender';
    description: 'Records a bid submission by a registered foreign branch against a specific CEJN tender, validating eligibility and creating an audit entry.';
    displayName: 'Submit Bid to Tender';
    modifiedEntities: {
      PublicProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: submitBidToTender.ParamsDefinition;
    rid: 'ri.action.submit-bid-to-tender';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-bid-to-tender';

    signatures: submitBidToTender.Signatures;
  };
  apiName: 'submitBidToTender';
  type: 'action';
  unsanitizedApiName: 'submit-bid-to-tender';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitBidToTender: submitBidToTender = {
  apiName: 'submitBidToTender',
  type: 'action',
  unsanitizedApiName: 'submit-bid-to-tender',
  osdkMetadata: $osdkMetadata,
};
