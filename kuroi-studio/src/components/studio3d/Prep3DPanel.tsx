import React, { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowRight,
  Bone,
  Check,
  ChevronDown,
  Crosshair,
  Download,
  Eye,
  EyeOff,
  FileUp,
  FlipHorizontal2,
  Focus,
  Move,
  Paintbrush,
  Palette,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Scaling,
  Scissors,
  Shirt,
  Sparkles,
  Trash2,
  Undo2,
  User,
  Wand2,
} from 'lucide-react';
import type { MixamoMarkerKey } from '../../engine/rig3dSolver';
import type { UVBrushPattern } from '../../engine/modeling3dEngine';
import type { ModularSlotId, WeightPaintMode } from '../../engine/sculpt3dEngine';
import type {
  AnchorGripPreset,
  AssetRole3D,
  ImportedAssetItem,
  PrepSubTab,
  WeaponAnchorConfig,
} from './types';

export const PREP_MODULAR_SLOTS: { id: ModularSlotId; label: string }[] = [
  { id: 'torso', label: 'Camisa / Casaco' },
  { id: 'pernas', label: 'Calça / Saia' },
  { id: 'botas', label: 'Botas / Sapatos' },
  { id: 'luvas', label: 'Luvas' },
  { id: 'capa', label: 'Capa' },
  { id: 'cabeca', label: 'Chapéu / Elmo' },
  { id: 'cabelo_topo', label: 'Cabelo Topo' },
  { id: 'franja', label: 'Franja' },
  { id: 'cabelo_tras', label: 'Cabelo Trás' },
  { id: 'olhos', label: 'Olhos' },
  { id: 'orelhas', label: 'Orelhas' },
  { id: 'sobrancelhas', label: 'Sobrancelhas' },
  { id: 'boca', label: 'Boca' },
  { id: 'costas', label: 'Costas / Mochila' },
  { id: 'arma', label: 'Arma / Prop' },
  { id: 'generico', label: 'Outro Acessório' },
];

const QUICK_SLOT_PILLS: { id: ModularSlotId; label: string }[] = [
  { id: 'torso', label: 'Camisa / Casaco' },
  { id: 'pernas', label: 'Calça / Saia' },
  { id: 'botas', label: 'Botas' },
  { id: 'luvas', label: 'Luvas' },
  { id: 'cabeca', label: 'Chapéu / Cabeça' },
  { id: 'capa', label: 'Capa' },
];

export const ROLE_LABELS: Record<AssetRole3D, string> = {
  character: 'Personagem',
  garment: 'Roupa',
  weapon: 'Arma / Prop',
  scenario: 'Cenário',
};

const QUICK_SWATCHES = [
  '#f5d0b5',
  '#b87a56',
  '#1e293b',
  '#3b82f6',
  '#dc2626',
  '#eab308',
  '#f8fafc',
  '#64748b',
];

interface Prep3DPanelProps {
  subTab: PrepSubTab;
  onChangeSubTab: (t: PrepSubTab) => void;
  importedAssets: ImportedAssetItem[];
  selectedAssetId: string | null;
  onSelectAsset: (id: string) => void;
  onImportGLBClick: () => void;
  onSpawnModularTestPart: (slot: ModularSlotId, colorHex: string) => void;
  onSpawnTestSword: () => void;
  onRemoveAsset: (id: string) => void;
  onUpdateAssetRole: (id: string, role: AssetRole3D) => void;
  onUpdateAssetSlot: (id: string, slot: ModularSlotId) => void;
  onSendAllToStageAndGo: () => void;
  assetTransformMode: 'translate' | 'rotate' | 'scale';
  onChangeTransformMode: (m: 'translate' | 'rotate' | 'scale') => void;
  onUpdateAssetScaleMult: (id: string, mult: number) => void;
  onResetAssetTransform: (id: string) => void;
  preserveBlenderScale: boolean;
  onTogglePreserveBlenderScale: (val: boolean) => void;
  showGuideCharInPrep: boolean;
  onToggleShowGuideCharInPrep: (v: boolean) => void;
  useMannequinFallbackInPrep: boolean;
  onToggleUseMannequinFallbackInPrep: (v: boolean) => void;
  onFrameScene: () => void;

  // UV Texture Paint
  uvPaintActive: boolean;
  onToggleUvPaintActive: (v: boolean) => void;
  uvPaintColor: string;
  onChangeUvPaintColor: (c: string) => void;
  uvPaintRadius: number;
  onChangeUvPaintRadius: (r: number) => void;
  uvPaintOpacity: number;
  onChangeUvPaintOpacity: (o: number) => void;
  uvPaintPattern: UVBrushPattern;
  onChangeUvPaintPattern: (p: UVBrushPattern) => void;
  uvPaintSymmetry: boolean;
  onToggleUvPaintSymmetry: (v: boolean) => void;
  uvPaintUndoCount: number;
  onUndoUvPaint: () => void;
  onDownloadAssetTexture: () => void;

  // Rigging (Auto-Rig, Manual Joint Pins, Strip Bones) & Garment Fitting/Weights
  activeTargetCharName: string | null;
  activeTargetCharHasBones: boolean;
  onAutoRigSelectedCharacter: () => void;
  onAutoRigTargetCharacter: () => void;
  onStripBonesFromSelected: () => void;
  rigMarkersActive: boolean;
  onToggleRigMarkersMode: (v: boolean) => void;
  selectedRigMarkerKey: MixamoMarkerKey | null;
  onSelectRigMarkerKey: (k: MixamoMarkerKey) => void;
  rigMarkerSymmetry: boolean;
  onToggleRigMarkerSymmetry: (v: boolean) => void;
  onResetRigMarkersAuto: () => void;
  onApplyManualMarkersRig: () => void;
  onAutoFitGarmentToCharacter: () => void;
  onAutoTransferWeights: () => void;
  onAutoRigCharacterAndFitWear: () => void;
  onUnbindGarmentWeights: () => void;
  weightPaintActive: boolean;
  onToggleWeightPaintActive: (v: boolean) => void;
  weightPaintMode: WeightPaintMode;
  onChangeWeightPaintMode: (m: WeightPaintMode) => void;
  weightPaintRadius: number;
  onChangeWeightPaintRadius: (r: number) => void;
  weightPaintStrength: number;
  onChangeWeightPaintStrength: (s: number) => void;
  weightPaintSymmetry: boolean;
  onToggleWeightPaintSymmetry: (v: boolean) => void;
  weightBones: { index: number; name: string; label: string }[];
  selectedWeightBoneIdx: number;
  onSelectWeightBoneIdx: (idx: number) => void;
  weightTestBendDeg: number;
  onChangeWeightTestBendDeg: (deg: number) => void;
  onResetWeightTestPose: () => void;

  // Weapon Anchors
  anchorBones: { id: string; label: string }[];
  onUpdateAnchorConfig: (id: string, patch: Partial<WeaponAnchorConfig>) => void;
  onApplyAnchorPreset: (id: string, preset: AnchorGripPreset) => void;
  onRotateAnchor90: (id: string, axis: 'x' | 'y' | 'z') => void;
  previewMountedAnchor: boolean;
  onTogglePreviewMountedAnchor: (v: boolean) => void;
}

export const Prep3DPanel: React.FC<Prep3DPanelProps> = ({
  subTab,
  onChangeSubTab,
  importedAssets,
  selectedAssetId,
  onSelectAsset,
  onImportGLBClick,
  onSpawnModularTestPart,
  onSpawnTestSword,
  onRemoveAsset,
  onUpdateAssetRole,
  onUpdateAssetSlot,
  onSendAllToStageAndGo,
  assetTransformMode,
  onChangeTransformMode,
  onUpdateAssetScaleMult,
  onResetAssetTransform,
  preserveBlenderScale,
  onTogglePreserveBlenderScale,
  showGuideCharInPrep,
  onToggleShowGuideCharInPrep,
  useMannequinFallbackInPrep,
  onToggleUseMannequinFallbackInPrep,
  onFrameScene,
  uvPaintActive,
  onToggleUvPaintActive,
  uvPaintColor,
  onChangeUvPaintColor,
  uvPaintRadius,
  onChangeUvPaintRadius,
  uvPaintOpacity,
  onChangeUvPaintOpacity,
  uvPaintPattern,
  onChangeUvPaintPattern,
  uvPaintSymmetry,
  onToggleUvPaintSymmetry,
  uvPaintUndoCount,
  onUndoUvPaint,
  onDownloadAssetTexture,
  activeTargetCharName,
  activeTargetCharHasBones,
  onAutoRigSelectedCharacter,
  onAutoRigTargetCharacter,
  onStripBonesFromSelected,
  rigMarkersActive,
  onToggleRigMarkersMode,
  selectedRigMarkerKey,
  onSelectRigMarkerKey,
  rigMarkerSymmetry,
  onToggleRigMarkerSymmetry,
  onResetRigMarkersAuto,
  onApplyManualMarkersRig,
  onAutoFitGarmentToCharacter,
  onAutoTransferWeights,
  onAutoRigCharacterAndFitWear,
  onUnbindGarmentWeights,
  weightPaintActive,
  onToggleWeightPaintActive,
  weightPaintMode,
  onChangeWeightPaintMode,
  weightPaintRadius,
  onChangeWeightPaintRadius,
  weightPaintStrength,
  onChangeWeightPaintStrength,
  weightPaintSymmetry,
  onToggleWeightPaintSymmetry,
  weightBones,
  selectedWeightBoneIdx,
  onSelectWeightBoneIdx,
  weightTestBendDeg,
  onChangeWeightTestBendDeg,
  onResetWeightTestPose,
  anchorBones,
  onUpdateAnchorConfig,
  onApplyAnchorPreset,
  onRotateAnchor90,
  previewMountedAnchor,
  onTogglePreviewMountedAnchor,
}) => {
  const [boneFilter, setBoneFilter] = useState('');
  const [showAdvancedTransform, setShowAdvancedTransform] = useState(false);

  const selectedAsset = importedAssets.find((a) => a.id === selectedAssetId) || null;
  const activeTab: PrepSubTab = subTab === 'anchor' ? 'library' : subTab;

  const filteredWeightBones = useMemo(() => {
    const q = boneFilter.trim().toLowerCase();
    if (!q) return weightBones;
    return weightBones.filter(
      (b) => b.label.toLowerCase().includes(q) || b.name.toLowerCase().includes(q)
    );
  }, [weightBones, boneFilter]);

  // Suggest friendly limb bones for the instant "Testar Dobra" slider
  const quickTestBones = useMemo(() => {
    const picked = weightBones.filter((b) =>
      /(upperarm|leftarm|rightarm|forearm|thigh|upleg|shin|neck|head|spine2|chest|braco|braço|coxa|cabeca|cabeça)/i.test(
        `${b.name} ${b.label}`
      )
    );
    return picked.length > 0 ? picked : weightBones.slice(0, 12);
  }, [weightBones]);

  const slotLabel = (slot: ModularSlotId) =>
    PREP_MODULAR_SLOTS.find((s) => s.id === slot)?.label || slot;

  // Dynamic, plain-language next step coach for the user
  const coachGuide = useMemo(() => {
    if (importedAssets.length === 0) {
      return {
        tone: 'sky' as const,
        title: '1. Traga seu modelo do Blender (.GLB)',
        desc: 'Importe seu personagem primeiro e depois roupas ou armas. O manequim padrão sai da frente automaticamente.',
      };
    }
    const chars = importedAssets.filter((a) => a.role === 'character');
    const garments = importedAssets.filter((a) => a.role === 'garment');
    if (chars.length > 0 && !chars.some((c) => c.bones.length > 0)) {
      return {
        tone: 'amber' as const,
        title: `Passo 1: Criar ossos em "${chars[0].name}"`,
        desc: 'Seu boneco ainda está estático. Clique nele e aperte Auto-Rig (1 clique) ou use Pinos Manuais.',
      };
    }
    const unboundGarment = garments.find((g) => !g.transferredMeshes?.length);
    if (unboundGarment) {
      return {
        tone: 'sky' as const,
        title: `Passo 2: Vestir "${unboundGarment.name}"`,
        desc: 'Selecione a roupa, aperte "1. Encaixar no Corpo" e depois "2. Vestir nos Ossos" para ela dobrar com o boneco.',
      };
    }
    return {
      tone: 'emerald' as const,
      title: 'Tudo pronto para animar!',
      desc: 'Teste dobrar um braço abaixo ou clique em "Ir para Animação →" para posar e fazer cenas.',
    };
  }, [importedAssets]);

  const renderTransformControls = (asset: ImportedAssetItem) => (
    <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#161a24] p-2">
      <div className="flex items-center justify-between text-[10px] text-slate-300">
        <span>Ajuste Manual (Posição / Tamanho)</span>
        <button
          onClick={() => onResetAssetTransform(asset.id)}
          className="flex items-center gap-1 text-[#38bdf8] hover:underline"
        >
          <RotateCcw className="h-3 w-3" /> Zerar
        </button>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {(
          [
            ['translate', 'Mover', Move],
            ['rotate', 'Girar', RotateCw],
            ['scale', 'Escala', Scaling],
          ] as const
        ).map(([m, lbl, Icon]) => (
          <button
            key={m}
            onClick={() => onChangeTransformMode(m)}
            className={`flex items-center justify-center gap-1 rounded border py-1 text-[10px] ${
              assetTransformMode === m
                ? 'border-[#38bdf8] bg-[#4f8ff7]/25 text-white'
                : 'border-white/10 bg-[#1e222d] text-slate-300'
            }`}
          >
            <Icon className="h-3 w-3" /> {lbl}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-slate-400">Escala</span>
        <input
          type="range"
          min={20}
          max={250}
          value={Math.round(asset.scaleMult * 100)}
          onChange={(e) => onUpdateAssetScaleMult(asset.id, Number(e.target.value) / 100)}
          className="flex-1 accent-[#4f8ff7]"
        />
        <span className="font-mono-num text-[10px] text-[#38bdf8] w-9 text-right">
          {Math.round(asset.scaleMult * 100)}%
        </span>
      </div>
    </div>
  );

  const renderQuickBendTester = (label: string) => {
    if (weightBones.length === 0) return null;
    return (
      <div className="space-y-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-2">
        <div className="flex items-center justify-between text-[10px] font-semibold text-emerald-200">
          <span>🧪 {label}</span>
          <button
            onClick={onResetWeightTestPose}
            className="text-[10px] text-sky-300 hover:underline"
          >
            Zerar ({weightTestBendDeg}°)
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          <select
            value={selectedWeightBoneIdx}
            onChange={(e) => onSelectWeightBoneIdx(Number(e.target.value))}
            className="w-36 shrink-0 rounded border border-white/15 bg-[#121620] px-1.5 py-1 text-[10px] text-white"
          >
            {quickTestBones.map((b) => (
              <option key={b.index} value={b.index}>
                {b.label}
              </option>
            ))}
          </select>
          <input
            type="range"
            min={-110}
            max={110}
            value={weightTestBendDeg}
            onChange={(e) => onChangeWeightTestBendDeg(Number(e.target.value))}
            className="flex-1 accent-emerald-400"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto p-3.5 space-y-3">
      {/* Clean 3 Focused Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#12141a] p-1">
        {(
          [
            ['library', '1. Montar & Rig'],
            ['texture', '2. Pintar 3D'],
            ['weights', '3. Pesos (Fino)'],
          ] as [PrepSubTab, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            onClick={() => onChangeSubTab(id)}
            className={`rounded-lg py-1.5 text-[10px] font-semibold transition-colors ${
              activeTab === id
                ? 'bg-[#4f8ff7] text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* TAB 1: CONTEXTUAL GUIDED WORKFLOW */}
      {activeTab === 'library' && (
        <div className="space-y-3">
          {/* Guided Coach Banner */}
          <div
            className={`rounded-lg border p-2.5 text-[11px] leading-relaxed ${
              coachGuide.tone === 'amber'
                ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                : coachGuide.tone === 'emerald'
                ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                : 'border-sky-400/30 bg-sky-500/10 text-sky-100'
            }`}
          >
            <div className="font-semibold text-white">{coachGuide.title}</div>
            <p className="mt-0.5 text-[10px] opacity-90">{coachGuide.desc}</p>
          </div>

          {/* Import + Frame row */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={onImportGLBClick}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#4f8ff7] py-2 text-xs font-semibold text-white hover:bg-[#3b7be3]"
            >
              <FileUp className="h-4 w-4" /> + Importar .GLB / .glTF
            </button>
            <button
              onClick={onFrameScene}
              className="flex h-9 shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-[#1e222d] px-2.5 text-[10px] text-sky-200 hover:border-[#4f8ff7]"
              title="Enquadrar modelo na câmera (F)"
            >
              <Focus className="h-3.5 w-3.5" /> Focar
            </button>
          </div>

          {/* Guide visibility option only when relevant */}
          {importedAssets.length > 0 && (
            activeTargetCharName ? (
              <label className="flex items-center justify-between rounded-lg border border-white/10 bg-[#12141a] px-2.5 py-1.5 text-[10px] text-slate-200 cursor-pointer">
                <span className="flex items-center gap-1.5 truncate">
                  <User className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
                  <span className="truncate">
                    Ver <strong>{activeTargetCharName}</strong> ao ajustar roupa/arma
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={showGuideCharInPrep}
                  onChange={(e) => onToggleShowGuideCharInPrep(e.target.checked)}
                  className="accent-[#4f8ff7] shrink-0"
                />
              </label>
            ) : (
              <label className="flex items-center justify-between rounded-lg border border-white/10 bg-[#12141a] px-2.5 py-1.5 text-[10px] text-slate-300 cursor-pointer">
                <span>Mostrar Boneco Guia (sem personagem importado)</span>
                <input
                  type="checkbox"
                  checked={useMannequinFallbackInPrep}
                  onChange={(e) => onToggleUseMannequinFallbackInPrep(e.target.checked)}
                  className="accent-[#4f8ff7] shrink-0"
                />
              </label>
            )
          )}

          {/* Imported Assets List with clear live status badges */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-200">
              Peças carregadas ({importedAssets.length})
            </div>

            {importedAssets.length === 0 ? (
              <div className="rounded-lg border border-dashed border-white/15 bg-[#12141a] p-3 text-center text-[11px] text-slate-400">
                Arraste arquivos <strong>.GLB</strong> aqui para começar, ou gere peças de teste lá embaixo.
              </div>
            ) : (
              <div className="space-y-1.5 max-h-44 overflow-y-auto pr-0.5">
                {importedAssets.map((asset) => {
                  const isSel = asset.id === selectedAssetId;
                  const statusBadge =
                    asset.role === 'character'
                      ? asset.bones.length > 0
                        ? { text: `${asset.bones.length} ossos`, ok: true }
                        : { text: 'Sem ossos', ok: false }
                      : asset.role === 'garment'
                      ? asset.transferredMeshes && asset.transferredMeshes.length > 0
                        ? { text: 'Vestida', ok: true }
                        : { text: 'Solta', ok: false }
                      : asset.role === 'weapon'
                      ? { text: 'Âncora', ok: true }
                      : { text: 'Cenário', ok: true };

                  return (
                    <div
                      key={asset.id}
                      onClick={() => onSelectAsset(asset.id)}
                      className={`cursor-pointer rounded-lg border p-2 transition-colors ${
                        isSel
                          ? 'border-[#4f8ff7] bg-[#4f8ff7]/15'
                          : 'border-white/10 bg-[#12141a] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-xs font-medium text-white">
                              {asset.name}
                            </span>
                            <span
                              className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-semibold border ${
                                statusBadge.ok
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
                                  : 'bg-amber-500/20 text-amber-200 border-amber-400/35'
                              }`}
                            >
                              {statusBadge.text}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {ROLE_LABELS[asset.role]}
                            {asset.role === 'garment' ? ` · ${slotLabel(asset.slot)}` : ''}
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveAsset(asset.id);
                          }}
                          className="rounded p-1 text-slate-400 hover:text-rose-300"
                          title="Remover peça"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CONTEXTUAL ACTION CARD FOR SELECTED PIECE */}
          {selectedAsset && (
            <div className="space-y-2.5 rounded-lg border border-white/15 bg-[#12141a] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[11px] font-semibold text-white">
                  {selectedAsset.name}
                </span>
                <button
                  onClick={() => onChangeSubTab('texture')}
                  className="shrink-0 rounded border border-white/15 bg-[#1e222d] px-2 py-0.5 text-[10px] text-sky-200 hover:border-[#38bdf8]"
                >
                  Pintar Textura →
                </button>
              </div>

              {/* 1. Role picker */}
              <div className="grid grid-cols-4 gap-1">
                {(['character', 'garment', 'weapon', 'scenario'] as AssetRole3D[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => onUpdateAssetRole(selectedAsset.id, r)}
                    className={`rounded border py-1 text-[10px] font-medium ${
                      selectedAsset.role === r
                        ? 'border-[#38bdf8] bg-[#4f8ff7]/25 text-white'
                        : 'border-white/10 bg-[#1e222d] text-slate-300'
                    }`}
                  >
                    {ROLE_LABELS[r]}
                  </button>
                ))}
              </div>

              {/* === CHARACTER WORKFLOW === */}
              {selectedAsset.role === 'character' && (
                <div className="space-y-2 border-t border-white/10 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-white">
                      <Bone className="h-3.5 w-3.5 text-[#38bdf8]" /> Esqueleto (Rigging)
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                        selectedAsset.bones.length > 0
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                          : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      }`}
                    >
                      {selectedAsset.bones.length > 0
                        ? `${selectedAsset.bones.length} ossos prontos`
                        : 'Sem ossos'}
                    </span>
                  </div>

                  {selectedAsset.bones.length === 0 ? (
                    <div className="space-y-1.5">
                      <p className="text-[10px] leading-snug text-slate-400">
                        Crie os ossos para mover braços, pernas e prender roupas no personagem.
                      </p>
                      <button
                        onClick={onAutoRigSelectedCharacter}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 py-2 text-[11px] font-bold text-slate-950 hover:bg-amber-400"
                      >
                        <Wand2 className="h-3.5 w-3.5" /> Auto-Rig Automático (1 Clique)
                      </button>
                      <button
                        onClick={() => onToggleRigMarkersMode(!rigMarkersActive)}
                        className={`flex w-full items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[11px] font-medium ${
                          rigMarkersActive
                            ? 'border-[#38bdf8] bg-[#4f8ff7]/25 text-white'
                            : 'border-white/15 bg-[#1a1e28] text-slate-200 hover:border-[#38bdf8]'
                        }`}
                      >
                        <Crosshair className="h-3.5 w-3.5 text-[#38bdf8]" />
                        {rigMarkersActive
                          ? 'Fechar Pinos Manuais'
                          : 'Rig Manual (Ajustar 12 Pinos nas Juntas)'}
                      </button>

                      {rigMarkersActive && (
                        <div className="space-y-2 rounded-lg border border-[#38bdf8]/40 bg-[#171c28] p-2">
                          <p className="text-[10px] leading-snug text-sky-100">
                            Clique em um <strong>pino colorido</strong> na tela (ou escolha abaixo) e arraste as setas até a junta do boneco:
                          </p>
                          <label className="flex items-center justify-between text-[10px] text-slate-200 cursor-pointer">
                            <span>Simetria X (Esq ↔ Dir juntos)</span>
                            <input
                              type="checkbox"
                              checked={rigMarkerSymmetry}
                              onChange={(e) => onToggleRigMarkerSymmetry(e.target.checked)}
                              className="accent-[#38bdf8]"
                            />
                          </label>
                          <div className="grid grid-cols-3 gap-1">
                            {(
                              [
                                ['chin', 'Pescoço'],
                                ['groin', 'Quadril'],
                                ['shoulderL', 'Ombro E'],
                                ['elbowL', 'Cotov. E'],
                                ['wristL', 'Pulso E'],
                                ['kneeL', 'Joelho E'],
                                ['ankleL', 'Tornoz. E'],
                                ['shoulderR', 'Ombro D'],
                                ['elbowR', 'Cotov. D'],
                                ['wristR', 'Pulso D'],
                                ['kneeR', 'Joelho D'],
                                ['ankleR', 'Tornoz. D'],
                              ] as [MixamoMarkerKey, string][]
                            ).map(([k, lbl]) => (
                              <button
                                key={k}
                                onClick={() => onSelectRigMarkerKey(k)}
                                className={`rounded border py-1 text-[9px] font-medium ${
                                  selectedRigMarkerKey === k
                                    ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                                    : 'border-white/10 bg-[#12141a] text-slate-300'
                                }`}
                              >
                                {lbl}
                              </button>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                            <button
                              onClick={onResetRigMarkersAuto}
                              className="flex items-center justify-center gap-1 rounded border border-white/15 bg-[#12141a] py-1.5 text-[10px] text-slate-300 hover:text-white"
                            >
                              <RefreshCw className="h-3 w-3" /> Auto-Detectar
                            </button>
                            <button
                              onClick={onApplyManualMarkersRig}
                              className="flex items-center justify-center gap-1 rounded bg-emerald-600 py-1.5 text-[10px] font-bold text-white hover:bg-emerald-500"
                            >
                              <Check className="h-3 w-3" /> Criar Ossos
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {renderQuickBendTester('Testar Movimento Agora!')}
                      <button
                        onClick={onStripBonesFromSelected}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 py-1.5 text-[10px] font-medium text-rose-200 hover:bg-rose-500/20"
                      >
                        <Scissors className="h-3.5 w-3.5" /> Tirar Ossos (Refazer / Malha Limpa)
                      </button>
                    </div>
                  )}

                  {renderTransformControls(selectedAsset)}
                </div>
              )}

              {/* === GARMENT WORKFLOW === */}
              {selectedAsset.role === 'garment' && (
                <div className="space-y-2 border-t border-white/10 pt-2">
                  {/* Slot pills + Other dropdown */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400">Onde veste no corpo?</span>
                    <div className="grid grid-cols-3 gap-1">
                      {QUICK_SLOT_PILLS.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => onUpdateAssetSlot(selectedAsset.id, s.id)}
                          className={`rounded border py-1 text-[9px] font-medium ${
                            selectedAsset.slot === s.id
                              ? 'border-[#38bdf8] bg-[#4f8ff7]/25 text-white'
                              : 'border-white/10 bg-[#1a1e28] text-slate-300'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <select
                      value={selectedAsset.slot}
                      onChange={(e) =>
                        onUpdateAssetSlot(selectedAsset.id, e.target.value as ModularSlotId)
                      }
                      className="w-full rounded border border-white/10 bg-[#181c26] px-2 py-1 text-[10px] text-slate-300"
                    >
                      {PREP_MODULAR_SLOTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          Slot: {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Strip stray bones if garment GLB has bones */}
                  {selectedAsset.bones.length > 0 && (
                    <button
                      onClick={onStripBonesFromSelected}
                      className="flex w-full items-center justify-center gap-1 rounded border border-rose-400/40 bg-rose-500/15 py-1.5 text-[10px] font-medium text-rose-200 hover:bg-rose-500/25"
                    >
                      <Scissors className="h-3 w-3" /> Limpar Ossos Antigos da Roupa ({selectedAsset.bones.length})
                    </button>
                  )}

                  {/* Target character warning if unrigged */}
                  {activeTargetCharName && !activeTargetCharHasBones && (
                    <div className="space-y-1 rounded border border-amber-400/35 bg-amber-500/10 p-2 text-[10px] text-amber-100">
                      <div>
                        <strong>{activeTargetCharName}</strong> ainda não tem ossos para a roupa acompanhar.
                      </div>
                      <button
                        onClick={onAutoRigTargetCharacter}
                        className="flex w-full items-center justify-center gap-1 rounded bg-amber-500 py-1.5 text-[10px] font-bold text-slate-950 hover:bg-amber-400"
                      >
                        <Wand2 className="h-3 w-3" /> Criar Ossos em {activeTargetCharName}
                      </button>
                    </div>
                  )}

                  {/* Dressed vs Undressed steps */}
                  {selectedAsset.transferredMeshes && selectedAsset.transferredMeshes.length > 0 ? (
                    <div className="space-y-2 border-t border-white/10 pt-2">
                      <div className="flex items-center gap-1.5 rounded bg-emerald-500/20 px-2 py-1.5 text-[10px] font-medium text-emerald-200 border border-emerald-400/35">
                        <Check className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          Vestida em <strong>{activeTargetCharName || 'Manequim Guia'}</strong>!
                        </span>
                      </div>

                      {renderQuickBendTester('Testar Roupa (Dobrar Osso)!')}

                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={onUnbindGarmentWeights}
                          className="rounded border border-white/15 bg-[#1a1e28] py-1.5 text-[10px] text-slate-200 hover:border-amber-400"
                        >
                          Soltar / Reposicionar
                        </button>
                        <button
                          onClick={() => onChangeSubTab('weights')}
                          className="rounded border border-white/15 bg-[#1a1e28] py-1.5 text-[10px] text-sky-200 hover:border-[#38bdf8]"
                        >
                          Pintar Pesos →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 border-t border-white/10 pt-2">
                      <div className="text-[10px] font-semibold text-slate-200">
                        Vestir em <span className="text-[#38bdf8]">{activeTargetCharName || 'Manequim Guia'}</span>:
                      </div>

                      <button
                        onClick={onAutoFitGarmentToCharacter}
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#38bdf8]/50 bg-[#4f8ff7]/20 py-2 text-[11px] font-semibold text-sky-100 hover:bg-[#4f8ff7]/35"
                      >
                        <Crosshair className="h-3.5 w-3.5" /> 1. Encaixar no Corpo (Auto-Fit)
                      </button>

                      {/* Inline Mover/Escala so user can nudge fit before binding */}
                      {renderTransformControls(selectedAsset)}

                      <button
                        onClick={
                          activeTargetCharName && !activeTargetCharHasBones
                            ? onAutoRigCharacterAndFitWear
                            : onAutoTransferWeights
                        }
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#4f8ff7] py-2 text-[11px] font-bold text-white hover:bg-[#3b7be3] shadow"
                      >
                        <Shirt className="h-4 w-4" />
                        {activeTargetCharName && !activeTargetCharHasBones
                          ? '2. Rigar Boneco + Vestir Roupa'
                          : '2. Vestir & Grudar nos Ossos'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* === WEAPON / PROP WORKFLOW (Anchor built right in!) === */}
              {selectedAsset.role === 'weapon' && (
                <div className="space-y-2 border-t border-white/10 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                      <Anchor className="h-3.5 w-3.5 text-amber-300" /> Pega / Ponto de Âncora
                    </span>
                    <button
                      onClick={() => onTogglePreviewMountedAnchor(!previewMountedAnchor)}
                      className={`flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-medium ${
                        previewMountedAnchor
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                          : 'border-white/15 bg-[#1a1e28] text-slate-300'
                      }`}
                    >
                      {previewMountedAnchor ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      {previewMountedAnchor ? 'Na Mão' : 'Testar na Mão'}
                    </button>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400">Prender em qual osso?</span>
                    <select
                      value={selectedAsset.anchorConfig.targetBone}
                      onChange={(e) =>
                        onUpdateAnchorConfig(selectedAsset.id, { targetBone: e.target.value })
                      }
                      className="w-full rounded border border-white/15 bg-[#1a1e28] px-2 py-1.5 text-[11px] text-white"
                    >
                      {anchorBones.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400">
                      Onde segura? (Esfera laranja mostra o ponto)
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ['start', 'Início (Cabo)'],
                          ['center', 'Meio'],
                          ['end', 'Fim (Ponta)'],
                        ] as [AnchorGripPreset, string][]
                      ).map(([p, lbl]) => (
                        <button
                          key={p}
                          onClick={() => onApplyAnchorPreset(selectedAsset.id, p)}
                          className={`rounded border py-1.5 text-[10px] font-medium ${
                            selectedAsset.anchorConfig.preset === p
                              ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                              : 'border-white/10 bg-[#1a1e28] text-slate-300'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1">
                    <button
                      onClick={() =>
                        onUpdateAnchorConfig(selectedAsset.id, {
                          flip180: !selectedAsset.anchorConfig.flip180,
                        })
                      }
                      className={`flex items-center justify-center gap-1 rounded border py-1 text-[10px] font-medium ${
                        selectedAsset.anchorConfig.flip180
                          ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                          : 'border-white/10 bg-[#1a1e28] text-slate-300'
                      }`}
                    >
                      <RefreshCw className="h-3 w-3" /> 180°
                    </button>
                    {(['x', 'y', 'z'] as const).map((ax) => (
                      <button
                        key={ax}
                        onClick={() => onRotateAnchor90(selectedAsset.id, ax)}
                        className="rounded border border-white/10 bg-[#1a1e28] py-1 text-[10px] text-slate-200 hover:border-[#38bdf8]"
                      >
                        {ax.toUpperCase()} +90°
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="w-8 text-[10px] text-slate-300">Tam.</span>
                    <input
                      type="range"
                      min={20}
                      max={250}
                      value={Math.round(selectedAsset.scaleMult * 100)}
                      onChange={(e) =>
                        onUpdateAssetScaleMult(selectedAsset.id, Number(e.target.value) / 100)
                      }
                      className="flex-1 accent-[#4f8ff7]"
                    />
                    <span className="font-mono-num w-10 text-right text-[10px] text-[#38bdf8]">
                      {Math.round(selectedAsset.scaleMult * 100)}%
                    </span>
                  </div>
                </div>
              )}

              {/* === SCENARIO WORKFLOW === */}
              {selectedAsset.role === 'scenario' && (
                <div className="space-y-2 border-t border-white/10 pt-2">
                  <p className="text-[10px] text-slate-300">
                    Ajuste o tamanho e posição do cenário. Ele entrará como fundo quando você for animar.
                  </p>
                  {renderTransformControls(selectedAsset)}
                </div>
              )}
            </div>
          )}

          {/* Primary CTA to move to Animation */}
          {importedAssets.length > 0 && (
            <button
              onClick={onSendAllToStageAndGo}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-lg"
            >
              Ir para Animação <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {/* Subtle Collapsed Extras (Blender Scale + Test Parts) */}
          <details
            open={showAdvancedTransform}
            onToggle={(e) => setShowAdvancedTransform((e.target as HTMLDetailsElement).open)}
            className="rounded-lg border border-white/10 bg-[#12141a] px-2.5 py-2"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-medium text-slate-400 hover:text-slate-200">
              <span>Mais opções &amp; Peças de Teste</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </summary>
            <div className="mt-2 space-y-2 border-t border-white/10 pt-2">
              <label className="flex items-center justify-between text-[10px] text-slate-300 cursor-pointer">
                <span>Manter escala original do Blender entre peças</span>
                <input
                  type="checkbox"
                  checked={preserveBlenderScale}
                  onChange={(e) => onTogglePreserveBlenderScale(e.target.checked)}
                  className="accent-[#4f8ff7]"
                />
              </label>

              <div className="text-[10px] font-medium text-slate-400">
                Gerar peça rápida para teste:
              </div>
              <div className="grid grid-cols-2 gap-1">
                {(
                  [
                    ['torso', 'Camisa', '#3b82f6'],
                    ['pernas', 'Calça', '#334155'],
                    ['botas', 'Botas', '#78350f'],
                    ['capa', 'Capa', '#dc2626'],
                  ] as [ModularSlotId, string, string][]
                ).map(([slot, label, col]) => (
                  <button
                    key={slot}
                    onClick={() => onSpawnModularTestPart(slot, col)}
                    className="rounded border border-white/10 bg-[#1a1e28] px-1.5 py-1 text-[10px] text-slate-200 hover:border-[#38bdf8]"
                  >
                    + {label}
                  </button>
                ))}
                <button
                  onClick={onSpawnTestSword}
                  className="col-span-2 rounded border border-amber-400/35 bg-amber-500/15 px-1.5 py-1 text-[10px] font-medium text-amber-200 hover:bg-amber-500/25"
                >
                  + Espada Teste (testar Âncora)
                </button>
              </div>
            </div>
          </details>
        </div>
      )}

      {/* TAB 2: SYMMETRIC 3D UV TEXTURE PAINTING */}
      {activeTab === 'texture' && (
        <div className="space-y-3">
          <div className="rounded-lg border border-sky-400/25 bg-sky-500/10 p-2.5 text-[11px] leading-relaxed text-sky-100">
            <div className="font-semibold text-white">Pintar Textura Direto no Modelo 3D</div>
            <p className="mt-0.5 text-[10px] text-sky-200/90">
              Funciona no personagem, roupa, arma ou cenário. Se o .GLB vier sem UV, o Kuroi cria na hora!
            </p>
          </div>

          <button
            onClick={() => onToggleUvPaintActive(!uvPaintActive)}
            className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors ${
              uvPaintActive
                ? 'bg-emerald-500 text-slate-950 shadow-lg'
                : 'bg-[#4f8ff7] text-white hover:bg-[#3b7be3]'
            }`}
          >
            <Paintbrush className="h-4 w-4" />
            {uvPaintActive ? 'Pincel 3D ATIVO (Pinte no modelo)' : 'Ativar Pincel de Textura 3D'}
          </button>

          {uvPaintActive && (
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] text-emerald-200">
              Arraste com o botão esquerdo sobre o modelo para pintar. Botão direito gira a câmera.
            </div>
          )}

          <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#12141a] p-2.5">
            <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer">
              <span className="flex items-center gap-1.5 font-medium">
                <FlipHorizontal2 className="h-3.5 w-3.5 text-[#38bdf8]" />
                Simetria X (Espelhar E ↔ D)
              </span>
              <input
                type="checkbox"
                checked={uvPaintSymmetry}
                onChange={(e) => onToggleUvPaintSymmetry(e.target.checked)}
                className="accent-[#38bdf8]"
              />
            </label>

            {/* Color Picker + Swatches */}
            <div className="space-y-1.5 border-t border-white/10 pt-2">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span className="flex items-center gap-1">
                  <Palette className="h-3.5 w-3.5 text-[#38bdf8]" /> Cor do Pincel
                </span>
                <input
                  type="color"
                  value={uvPaintColor}
                  onChange={(e) => onChangeUvPaintColor(e.target.value)}
                  className="h-7 w-10 cursor-pointer rounded border border-white/15 bg-transparent"
                />
              </div>
              <div className="grid grid-cols-8 gap-1">
                {QUICK_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    onClick={() => onChangeUvPaintColor(hex)}
                    style={{ backgroundColor: hex }}
                    className={`h-6 rounded border ${
                      uvPaintColor.toLowerCase() === hex.toLowerCase()
                        ? 'border-white ring-2 ring-[#38bdf8]'
                        : 'border-white/20'
                    }`}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            {/* Brush Pattern */}
            <div className="space-y-1 border-t border-white/10 pt-2">
              <span className="text-[10px] text-slate-400">Textura do Traço</span>
              <select
                value={uvPaintPattern}
                onChange={(e) => onChangeUvPaintPattern(e.target.value as UVBrushPattern)}
                className="w-full rounded border border-white/15 bg-[#1a1e28] px-2 py-1.5 text-[11px] text-white"
              >
                <option value="solid">Cor Lisa (Anime / Pele)</option>
                <option value="fabric">Tecido / Roupa</option>
                <option value="metal">Metal / Armadura</option>
                <option value="wood">Madeira</option>
                <option value="stone">Pedra / Rocha</option>
                <option value="brick">Tijolos (Cenário)</option>
                <option value="grass_leaf">Folhagem / Grama</option>
              </select>
            </div>

            {/* Radius & Opacity */}
            <div className="space-y-2 border-t border-white/10 pt-2">
              <div>
                <div className="flex justify-between text-[10px] text-slate-300">
                  <span>Tamanho</span>
                  <span className="font-mono-num text-[#38bdf8]">{uvPaintRadius}px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={uvPaintRadius}
                  onChange={(e) => onChangeUvPaintRadius(Number(e.target.value))}
                  className="w-full accent-[#4f8ff7]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-slate-300">
                  <span>Opacidade</span>
                  <span className="font-mono-num text-[#38bdf8]">
                    {Math.round(uvPaintOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={Math.round(uvPaintOpacity * 100)}
                  onChange={(e) => onChangeUvPaintOpacity(Number(e.target.value) / 100)}
                  className="w-full accent-[#4f8ff7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 border-t border-white/10 pt-2">
              <button
                onClick={onUndoUvPaint}
                disabled={uvPaintUndoCount === 0}
                className="flex items-center justify-center gap-1 rounded border border-white/15 bg-[#1a1e28] py-1.5 text-[11px] text-slate-200 hover:border-[#38bdf8] disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" /> Desfazer ({uvPaintUndoCount})
              </button>
              <button
                onClick={onDownloadAssetTexture}
                className="flex items-center justify-center gap-1 rounded border border-white/15 bg-[#1a1e28] py-1.5 text-[11px] text-sky-200 hover:border-[#38bdf8]"
              >
                <Download className="h-3.5 w-3.5" /> Baixar .PNG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADVANCED FINE-TUNING WEIGHT PAINT HEATMAP (NO DUPLICATES!) */}
      {activeTab === 'weights' && (
        <div className="space-y-3">
          <div className="rounded-lg border border-white/10 bg-[#12141a] p-2.5 text-[11px] leading-relaxed text-slate-200">
            <div className="font-semibold text-white">Ajuste Fino de Pesos (Opcional)</div>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Use só se alguma manga ou barra estiver puxando errado ao dobrar. Vermelho = acompanha 100% o osso · Azul = 0%.
            </p>
          </div>

          <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#12141a] p-2.5">
            <button
              onClick={() => onToggleWeightPaintActive(!weightPaintActive)}
              disabled={weightBones.length === 0}
              className={`flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors disabled:opacity-40 ${
                weightPaintActive
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-[#4f8ff7] text-white hover:bg-[#3b7be3]'
              }`}
            >
              <Bone className="h-4 w-4" />
              {weightPaintActive
                ? 'Heatmap ATIVO (Pinte na malha)'
                : 'Ativar Mapa de Peso (Heatmap)'}
            </button>

            {weightBones.length === 0 ? (
              <div className="rounded border border-amber-400/25 bg-amber-500/10 p-2 text-[10px] text-amber-100">
                Primeiro crie os ossos no personagem ou vista a roupa na aba{' '}
                <button
                  onClick={() => onChangeSubTab('library')}
                  className="underline font-semibold text-white"
                >
                  1. Montar &amp; Rig
                </button>
                .
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <input
                    type="text"
                    value={boneFilter}
                    onChange={(e) => setBoneFilter(e.target.value)}
                    placeholder="Buscar osso (ex: Arm, Leg, Hand)..."
                    className="w-full rounded border border-white/10 bg-[#1a1e28] px-2 py-1 text-[10px] text-white placeholder-slate-500 outline-none focus:border-[#4f8ff7]"
                  />
                  <select
                    value={selectedWeightBoneIdx}
                    onChange={(e) => onSelectWeightBoneIdx(Number(e.target.value))}
                    className="w-full rounded border border-white/15 bg-[#1a1e28] px-2 py-1.5 text-[11px] text-white"
                  >
                    {filteredWeightBones.map((b) => (
                      <option key={b.index} value={b.index}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-1">
                  {(
                    [
                      ['add', '+ Pintar'],
                      ['sub', '- Tirar'],
                      ['smooth', '≈ Suavizar'],
                    ] as [WeightPaintMode, string][]
                  ).map(([pm, lbl]) => (
                    <button
                      key={pm}
                      onClick={() => onChangeWeightPaintMode(pm)}
                      className={`rounded border py-1 text-[10px] font-medium ${
                        weightPaintMode === pm
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-white/10 bg-[#1a1e28] text-slate-300'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <label className="flex items-center justify-between text-[11px] text-slate-200 cursor-pointer">
                  <span>Simetria X (Esq ↔ Dir juntos)</span>
                  <input
                    type="checkbox"
                    checked={weightPaintSymmetry}
                    onChange={(e) => onToggleWeightPaintSymmetry(e.target.checked)}
                    className="accent-amber-400"
                  />
                </label>

                <div className="space-y-1.5">
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>Raio do Pincel</span>
                      <span className="font-mono-num text-[#38bdf8]">
                        {Math.round(weightPaintRadius * 100)} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={65}
                      value={Math.round(weightPaintRadius * 100)}
                      onChange={(e) => onChangeWeightPaintRadius(Number(e.target.value) / 100)}
                      className="w-full accent-amber-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>Força</span>
                      <span className="font-mono-num text-[#38bdf8]">
                        {Math.round(weightPaintStrength * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={Math.round(weightPaintStrength * 100)}
                      onChange={(e) => onChangeWeightPaintStrength(Number(e.target.value) / 100)}
                      className="w-full accent-amber-400"
                    />
                  </div>
                </div>

                {renderQuickBendTester('Testar Dobra do Osso')}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
