import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateSafetyCriticalDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    isSafetyCritical: {
      displayName: 'IsSafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safetyAssessment: {
      displayName: 'SafetyAssessment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetArtifactId: {
      displayName: 'TargetArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetArtifactType: {
      displayName: 'TargetArtifactType';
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
   * Escalates a governor decision involving safety-critical geological findings to mandatory human review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safetyAssessment: ActionParam.PrimitiveType<'string'>;

    readonly targetArtifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetArtifactType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a governor decision involving safety-critical geological findings to mandatory human review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateSafetyCriticalDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateSafetyCriticalDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a governor decision involving safety-critical geological findings to mandatory human review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCritical]
 * @param {ActionParam.PrimitiveType<"string">} safetyAssessment
 * @param {ActionParam.PrimitiveType<"string">} [targetArtifactId]
 * @param {ActionParam.PrimitiveType<"string">} targetArtifactType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateSafetyCriticalDecision extends ActionDefinition<escalateSafetyCriticalDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateSafetyCriticalDecision';
    description: 'Escalates a governor decision involving safety-critical geological findings to mandatory human review.';
    displayName: 'Escalate Safety-Critical Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateSafetyCriticalDecision.ParamsDefinition;
    rid: 'ri.action.escalate-safety-critical-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-safety-critical-decision';

    signatures: escalateSafetyCriticalDecision.Signatures;
  };
  apiName: 'escalateSafetyCriticalDecision';
  type: 'action';
  unsanitizedApiName: 'escalate-safety-critical-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateSafetyCriticalDecision: escalateSafetyCriticalDecision = {
  apiName: 'escalateSafetyCriticalDecision',
  type: 'action',
  unsanitizedApiName: 'escalate-safety-critical-decision',
  osdkMetadata: $osdkMetadata,
};
