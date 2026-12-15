import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMeasurementCalibration {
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measurementUnit: {
      displayName: 'MeasurementUnit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorType: {
      displayName: 'SensorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveySiteId: {
      displayName: 'SurveySiteId';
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
   * Verifies that a physical measurement has passed calibration checks and is fit for anomaly analysis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly measurementUnit: ActionParam.PrimitiveType<'string'>;

    readonly sensorType: ActionParam.PrimitiveType<'string'>;

    readonly surveySiteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that a physical measurement has passed calibration checks and is fit for anomaly analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMeasurementCalibration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMeasurementCalibration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that a physical measurement has passed calibration checks and is fit for anomaly analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} measurementUnit
 * @param {ActionParam.PrimitiveType<"string">} sensorType
 * @param {ActionParam.PrimitiveType<"string">} [surveySiteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMeasurementCalibration extends ActionDefinition<verifyMeasurementCalibration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMeasurementCalibration';
    description: 'Verifies that a physical measurement has passed calibration checks and is fit for anomaly analysis.';
    displayName: 'Verify Measurement Calibration';
    modifiedEntities: {
      PhysicalMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMeasurementCalibration.ParamsDefinition;
    rid: 'ri.action.verify-measurement-calibration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-measurement-calibration';

    signatures: verifyMeasurementCalibration.Signatures;
  };
  apiName: 'verifyMeasurementCalibration';
  type: 'action';
  unsanitizedApiName: 'verify-measurement-calibration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMeasurementCalibration: verifyMeasurementCalibration = {
  apiName: 'verifyMeasurementCalibration',
  type: 'action',
  unsanitizedApiName: 'verify-measurement-calibration',
  osdkMetadata: $osdkMetadata,
};
