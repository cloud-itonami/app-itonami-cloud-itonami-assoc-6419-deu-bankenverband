import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BankenverbandComplianceObligation } from './BankenverbandComplianceObligation.js';
import type { BankenverbandGovernanceBody } from './BankenverbandGovernanceBody.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BankenverbandMemberBank {
  export type PropertyKeys =
    | 'bafinNumber'
    | 'bankName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSavingsBank'
    | 'membershipDate'
    | 'membershipStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly monitoringBody: $SingleLinkAccessor<BankenverbandGovernanceBody>;
    readonly subjectObligations: BankenverbandComplianceObligation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BafinNumber'
     */
    readonly bafinNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BankName'
     */
    readonly bankName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSavingsBank'
     */
    readonly isSavingsBank: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipDate'
     */
    readonly membershipDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipStatus'
     */
    readonly membershipStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BankenverbandMemberBank, BankenverbandMemberBank.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BankenverbandMemberBank.Props = keyof BankenverbandMemberBank.Props,
  > = $Osdk.Instance<BankenverbandMemberBank, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BankenverbandMemberBank.Props = keyof BankenverbandMemberBank.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BankenverbandMemberBank extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BankenverbandMemberBank';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BankenverbandMemberBank.ObjectSet;
    props: BankenverbandMemberBank.Props;
    linksType: BankenverbandMemberBank.Links;
    strictProps: BankenverbandMemberBank.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BankenverbandMemberBank';
    description: 'A credit institution that is a member of the Association of German Banks.';
    displayName: 'Member Bank';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      monitoringBody: $ObjectMetadata.Link<BankenverbandGovernanceBody, false>;
      subjectObligations: $ObjectMetadata.Link<BankenverbandComplianceObligation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BafinNumber'
       */
      bafinNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BankName'
       */
      bankName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSavingsBank'
       */
      isSavingsBank: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipDate'
       */
      membershipDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipStatus'
       */
      membershipStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BankenverbandMemberBank';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BankenverbandMemberBank = {
  type: 'object',
  apiName: 'BankenverbandMemberBank',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BankenverbandMemberBank',
  },
} satisfies BankenverbandMemberBank & { internalDoNotUseMetadata: { rid: string } } as BankenverbandMemberBank;
