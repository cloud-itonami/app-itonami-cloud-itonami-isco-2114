import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SurveyProposal } from './SurveyProposal.js';
import type { PhysicalMeasurement } from './PhysicalMeasurement.js';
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

export namespace GeologicalAnomaly {
  export type PropertyKeys =
    | 'anomalyId'
    | 'anomalyType'
    | 'createdAt'
    | 'detectedAt'
    | 'detectionMethod'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'locationCoordinates'
    | 'measurementId'
    | 'proposalId'
    | 'requiresHazardReview'
    | 'severityScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingMeasurements: $SingleLinkAccessor<PhysicalMeasurement>;
    readonly triggeringProposals: $SingleLinkAccessor<SurveyProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyId'
     */
    readonly anomalyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnomalyType'
     */
    readonly anomalyType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectionMethod'
     */
    readonly detectionMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'LocationCoordinates'
     */
    readonly locationCoordinates: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHazardReview'
     */
    readonly requiresHazardReview: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityScore'
     */
    readonly severityScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GeologicalAnomaly, GeologicalAnomaly.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GeologicalAnomaly.Props = keyof GeologicalAnomaly.Props,
  > = $Osdk.Instance<GeologicalAnomaly, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GeologicalAnomaly.Props = keyof GeologicalAnomaly.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GeologicalAnomaly extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GeologicalAnomaly';
  primaryKeyApiName: 'anomalyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GeologicalAnomaly.ObjectSet;
    props: GeologicalAnomaly.Props;
    linksType: GeologicalAnomaly.Links;
    strictProps: GeologicalAnomaly.StrictProps;
    requiredProps: 'anomalyId';
    apiName: 'GeologicalAnomaly';
    description: 'A detected deviation from expected geological patterns or physical measurements that requires human review and potential hazard assessment.';
    displayName: 'Geological Anomaly';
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
      supportingMeasurements: $ObjectMetadata.Link<PhysicalMeasurement, false>;
      triggeringProposals: $ObjectMetadata.Link<SurveyProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'anomalyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyId'
       */
      anomalyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnomalyType'
       */
      anomalyType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectionMethod'
       */
      detectionMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LocationCoordinates'
       */
      locationCoordinates: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHazardReview'
       */
      requiresHazardReview: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityScore'
       */
      severityScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.GeologicalAnomaly';
    status: 'ACTIVE';
    titleProperty: 'anomalyId';
    type: 'object';
    visibility: undefined;
  };
}

export const GeologicalAnomaly = {
  type: 'object',
  apiName: 'GeologicalAnomaly',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'anomalyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GeologicalAnomaly',
  },
} satisfies GeologicalAnomaly & { internalDoNotUseMetadata: { rid: string } } as GeologicalAnomaly;
