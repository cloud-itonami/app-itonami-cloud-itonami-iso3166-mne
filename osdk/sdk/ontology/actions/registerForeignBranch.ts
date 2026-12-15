import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerForeignBranch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
      nullable: false;
      type: 'string';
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
    missingForeignBranchFlag: {
      displayName: 'MissingForeignBranchFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentEntityName: {
      displayName: 'ParentEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentJurisdictionIso3166: {
      displayName: 'ParentJurisdictionIso3166';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: true;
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
   * Initiates CRPS registration of a foreign company's Montenegrin branch, creating a new registration record and triggering initial compliance obligations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missingForeignBranchFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentEntityName: ActionParam.PrimitiveType<'string'>;

    readonly parentJurisdictionIso3166: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates CRPS registration of a foreign company's Montenegrin branch, creating a new registration record and triggering initial compliance obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerForeignBranch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerForeignBranch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates CRPS registration of a foreign company's Montenegrin branch, creating a new registration record and triggering initial compliance obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [missingForeignBranchFlag]
 * @param {ActionParam.PrimitiveType<"string">} parentEntityName
 * @param {ActionParam.PrimitiveType<"string">} parentJurisdictionIso3166
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [registrationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerForeignBranch extends ActionDefinition<registerForeignBranch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerForeignBranch';
    description: "Initiates CRPS registration of a foreign company's Montenegrin branch, creating a new registration record and triggering initial compliance obligations.";
    displayName: 'Register Foreign Branch';
    modifiedEntities: {
      ForeignBranchRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerForeignBranch.ParamsDefinition;
    rid: 'ri.action.register-foreign-branch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-foreign-branch';

    signatures: registerForeignBranch.Signatures;
  };
  apiName: 'registerForeignBranch';
  type: 'action';
  unsanitizedApiName: 'register-foreign-branch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerForeignBranch: registerForeignBranch = {
  apiName: 'registerForeignBranch',
  type: 'action',
  unsanitizedApiName: 'register-foreign-branch',
  osdkMetadata: $osdkMetadata,
};
