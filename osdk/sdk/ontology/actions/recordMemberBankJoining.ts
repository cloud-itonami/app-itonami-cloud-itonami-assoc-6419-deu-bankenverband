import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMemberBankJoining {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bafinNumber: {
      displayName: 'BafinNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bankName: {
      displayName: 'BankName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isSavingsBank: {
      displayName: 'IsSavingsBank';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membershipDate: {
      displayName: 'MembershipDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    membershipStatus: {
      displayName: 'MembershipStatus';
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
   * Records a new credit institution joining the Association of German Banks with its BaFin number and membership date.
   */
  export interface Params {
    readonly bafinNumber: ActionParam.PrimitiveType<'string'>;

    readonly bankName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSavingsBank?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membershipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly membershipStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new credit institution joining the Association of German Banks with its BaFin number and membership date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMemberBankJoining.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMemberBankJoining.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new credit institution joining the Association of German Banks with its BaFin number and membership date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bafinNumber
 * @param {ActionParam.PrimitiveType<"string">} bankName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSavingsBank]
 * @param {ActionParam.PrimitiveType<"timestamp">} membershipDate
 * @param {ActionParam.PrimitiveType<"string">} [membershipStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMemberBankJoining extends ActionDefinition<recordMemberBankJoining.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMemberBankJoining';
    description: 'Records a new credit institution joining the Association of German Banks with its BaFin number and membership date.';
    displayName: 'Record Member Bank Joining';
    modifiedEntities: {
      BankenverbandMemberBank: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMemberBankJoining.ParamsDefinition;
    rid: 'ri.action.record-member-bank-joining';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-member-bank-joining';

    signatures: recordMemberBankJoining.Signatures;
  };
  apiName: 'recordMemberBankJoining';
  type: 'action';
  unsanitizedApiName: 'record-member-bank-joining';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMemberBankJoining: recordMemberBankJoining = {
  apiName: 'recordMemberBankJoining',
  type: 'action',
  unsanitizedApiName: 'record-member-bank-joining',
  osdkMetadata: $osdkMetadata,
};
