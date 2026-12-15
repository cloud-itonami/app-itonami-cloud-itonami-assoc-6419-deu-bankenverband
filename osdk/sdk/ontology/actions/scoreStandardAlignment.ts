import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreStandardAlignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alignmentScore: {
      displayName: 'AlignmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standardCode: {
      displayName: 'StandardCode';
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
   * Updates the alignment score for a regulatory standard against the current Bankenverband rule set.
   */
  export interface Params {
    readonly alignmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly standardCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the alignment score for a regulatory standard against the current Bankenverband rule set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreStandardAlignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreStandardAlignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the alignment score for a regulatory standard against the current Bankenverband rule set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [alignmentScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"string">} standardCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreStandardAlignment extends ActionDefinition<scoreStandardAlignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreStandardAlignment';
    description: 'Updates the alignment score for a regulatory standard against the current Bankenverband rule set.';
    displayName: 'Score Standard Alignment';
    modifiedEntities: {
      BankenverbandRegulatoryStandard: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreStandardAlignment.ParamsDefinition;
    rid: 'ri.action.score-standard-alignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-standard-alignment';

    signatures: scoreStandardAlignment.Signatures;
  };
  apiName: 'scoreStandardAlignment';
  type: 'action';
  unsanitizedApiName: 'score-standard-alignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreStandardAlignment: scoreStandardAlignment = {
  apiName: 'scoreStandardAlignment',
  type: 'action',
  unsanitizedApiName: 'score-standard-alignment',
  osdkMetadata: $osdkMetadata,
};
