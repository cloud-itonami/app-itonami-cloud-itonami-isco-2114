import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSurveyProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisType: {
      displayName: 'AnalysisType';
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
    decisionId: {
      displayName: 'DecisionId';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalTitle: {
      displayName: 'ProposalTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedPipeline: {
      displayName: 'ProposedPipeline';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a survey proposal after governor safety review, enabling execution of the proposed analysis pipeline.
   */
  export interface Params {
    readonly analysisType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposalTitle: ActionParam.PrimitiveType<'string'>;

    readonly proposedPipeline: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a survey proposal after governor safety review, enabling execution of the proposed analysis pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSurveyProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSurveyProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a survey proposal after governor safety review, enabling execution of the proposed analysis pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} proposalTitle
 * @param {ActionParam.PrimitiveType<"string">} proposedPipeline
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSurveyProposal extends ActionDefinition<approveSurveyProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSurveyProposal';
    description: 'Approves a survey proposal after governor safety review, enabling execution of the proposed analysis pipeline.';
    displayName: 'Approve Survey Proposal';
    modifiedEntities: {
      SurveyProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSurveyProposal.ParamsDefinition;
    rid: 'ri.action.approve-survey-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-survey-proposal';

    signatures: approveSurveyProposal.Signatures;
  };
  apiName: 'approveSurveyProposal';
  type: 'action';
  unsanitizedApiName: 'approve-survey-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSurveyProposal: approveSurveyProposal = {
  apiName: 'approveSurveyProposal',
  type: 'action',
  unsanitizedApiName: 'approve-survey-proposal',
  osdkMetadata: $osdkMetadata,
};
