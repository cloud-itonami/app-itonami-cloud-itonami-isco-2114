import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagGeologicalAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyId: {
      displayName: 'AnomalyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    anomalyType: {
      displayName: 'AnomalyType';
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
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    detectionMethod: {
      displayName: 'DetectionMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    locationCoordinates: {
      displayName: 'LocationCoordinates';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHazardReview: {
      displayName: 'RequiresHazardReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Flags a detected geological anomaly as requiring human-in-the-loop hazard review and escalation.
   */
  export interface Params {
    readonly anomalyId: ActionParam.PrimitiveType<'string'>;

    readonly anomalyType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly detectionMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationCoordinates: ActionParam.PrimitiveType<'string'>;

    readonly measurementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHazardReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a detected geological anomaly as requiring human-in-the-loop hazard review and escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagGeologicalAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagGeologicalAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a detected geological anomaly as requiring human-in-the-loop hazard review and escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anomalyId
 * @param {ActionParam.PrimitiveType<"string">} anomalyType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"string">} [detectionMethod]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationCoordinates
 * @param {ActionParam.PrimitiveType<"string">} [measurementId]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHazardReview]
 * @param {ActionParam.PrimitiveType<"double">} severityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagGeologicalAnomaly extends ActionDefinition<flagGeologicalAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagGeologicalAnomaly';
    description: 'Flags a detected geological anomaly as requiring human-in-the-loop hazard review and escalation.';
    displayName: 'Flag Geological Anomaly';
    modifiedEntities: {
      GeologicalAnomaly: {
        created: true;
        modified: false;
      };
    };
    parameters: flagGeologicalAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-geological-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-geological-anomaly';

    signatures: flagGeologicalAnomaly.Signatures;
  };
  apiName: 'flagGeologicalAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-geological-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagGeologicalAnomaly: flagGeologicalAnomaly = {
  apiName: 'flagGeologicalAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-geological-anomaly',
  osdkMetadata: $osdkMetadata,
};
