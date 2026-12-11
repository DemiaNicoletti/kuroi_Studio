import * as THREE from 'three';
import type { BoneId3D } from '../../engine/rig3dSolver';
import type { ModularSlotId } from '../../engine/sculpt3dEngine';

export type WorkspacePhase3D = 'prep' | 'stage';
export type PrepSubTab = 'library' | 'texture' | 'weights' | 'anchor';
export type AssetRole3D = 'character' | 'garment' | 'weapon' | 'scenario';
export type AnchorGripPreset = 'start' | 'center' | 'end';

export interface WeaponAnchorConfig {
  targetBone: string;
  preset: AnchorGripPreset;
  flip180: boolean;
  offset: [number, number, number];
  rotDeg: [number, number, number];
}

export type ViewerMode = 'assemble' | 'rig' | 'look' | 'vfx';
export type CamViewId = 'front' | 'diag' | 'side' | 'back' | 'top' | 'low';

export interface RigAttachmentItem {
  id: string;
  label: string;
  boneId: string;
  scale: number;
  object: THREE.Object3D;
}

export type GLBTransformMode = 'rotate' | 'ik' | 'translate';

export interface ImportedAssetItem {
  id: string;
  name: string;
  role: AssetRole3D;
  slot: ModularSlotId;
  sentToStage: boolean;
  equippedInStage: boolean;
  visible: boolean;
  scaleMult: number;
  baseScale: number;
  boxMinY: number;
  center: THREE.Vector3;
  object: THREE.Object3D;
  anchorWrapper?: THREE.Group;
  anchorConfig: WeaponAnchorConfig;
  longestAxis?: 'x' | 'y' | 'z';
  rawBounds?: {
    min: [number, number, number];
    max: [number, number, number];
    center: [number, number, number];
  };
  transferredMeshes?: THREE.SkinnedMesh[];
  boundCharacterId?: string | null;
  bones: { name: string; bone: THREE.Bone }[];
  boneGroups?: Record<string, string>;
  boneLabels?: Record<string, string>;
  clips: THREE.AnimationClip[];
  mixer: THREE.AnimationMixer | null;
  skeletonHelper: THREE.SkeletonHelper | null;
  restPose: Record<
    string,
    {
      pos: [number, number, number];
      quat: [number, number, number, number];
    }
  >;
  rawGlbBase64?: string;
  vertexCount: number;
  triangleCount: number;
}

export interface RefOverlay3DState {
  src: string | null;
  frames: string[];
  syncWithTimeline: boolean;
  name: string;
  visible: boolean;
  mode: 'behind' | 'front';
  opacity: number;
  scale: number;
  x: number;
  y: number;
  flipped: boolean;
  locked: boolean;
}

export type HandPresetId = 'open' | 'relaxed' | 'fist' | 'point';

export interface CustomBoneTargetInfo {
  boneId: BoneId3D;
}
