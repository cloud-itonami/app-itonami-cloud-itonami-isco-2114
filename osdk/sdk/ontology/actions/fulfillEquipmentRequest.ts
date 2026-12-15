import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillEquipmentRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentSite: {
      displayName: 'DeploymentSite';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    equipmentCategory: {
      displayName: 'EquipmentCategory';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requestedByProposalId: {
      displayName: 'RequestedByProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedQuantity: {
      displayName: 'RequestedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestId: {
      displayName: 'RequestId';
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
   * Marks an equipment request as fulfilled after allocation and deployment verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentSite: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentCategory: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requestedByProposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an equipment request as fulfilled after allocation and deployment verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillEquipmentRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillEquipmentRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an equipment request as fulfilled after allocation and deployment verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentSite
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentCategory
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} [requestedByProposalId]
 * @param {ActionParam.PrimitiveType<"integer">} requestedQuantity
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillEquipmentRequest extends ActionDefinition<fulfillEquipmentRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillEquipmentRequest';
    description: 'Marks an equipment request as fulfilled after allocation and deployment verification.';
    displayName: 'Fulfill Equipment Request';
    modifiedEntities: {
      SurveyEquipmentRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillEquipmentRequest.ParamsDefinition;
    rid: 'ri.action.fulfill-equipment-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-equipment-request';

    signatures: fulfillEquipmentRequest.Signatures;
  };
  apiName: 'fulfillEquipmentRequest';
  type: 'action';
  unsanitizedApiName: 'fulfill-equipment-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillEquipmentRequest: fulfillEquipmentRequest = {
  apiName: 'fulfillEquipmentRequest',
  type: 'action',
  unsanitizedApiName: 'fulfill-equipment-request',
  osdkMetadata: $osdkMetadata,
};
