import React from 'react';
import {
  Bone,
  Check,
  Eye,
  EyeOff,
  Focus,
  Move,
  RotateCcw,
  RotateCw,
  Scaling,
  Shirt,
  Sword,
  Trees,
  User,
  Wrench,
} from 'lucide-react';
import type { ModularSlotId } from '../../engine/sculpt3dEngine';
import { PREP_MODULAR_SLOTS } from './Prep3DPanel';
import type { ImportedAssetItem } from './types';

interface AssemblePanelProps {
  importedAssets: ImportedAssetItem[];
  selectedAssetId: string | null;
  onSelectAsset: (id: string) => void;
  assetTransformMode: 'translate' | 'rotate' | 'scale';
  onChangeTransformMode: (m: 'translate' | 'rotate' | 'scale') => void;
  showMannequinMesh: boolean;
  onToggleMannequinMesh: () => void;
  showGlbSkeleton: boolean;
  onToggleGlbSkeleton: () => void;
  onOpenPrepWorkspace: (subTab?: 'library' | 'texture' | 'weights' | 'anchor', assetId?: string) => void;
  onToggleAssetVisible: (id: string) => void;
  onSelectCharacterForStage: (id: string) => void;
  onEquipSlotVariant: (slot: ModularSlotId, assetId: string | null) => void;
  onEquipWeaponVariant: (assetId: string | null) => void;
  onUpdateAssetScaleMult: (id: string, mult: number) => void;
  onResetAssetTransform: (id: string) => void;
  onFrameScene: () => void;
}

export const AssemblePanel: React.FC<AssemblePanelProps> = ({
  importedAssets,
  selectedAssetId,
  onSelectAsset,
  assetTransformMode,
  onChangeTransformMode,
  showMannequinMesh,
  onToggleMannequinMesh,
  showGlbSkeleton,
  onToggleGlbSkeleton,
  onOpenPrepWorkspace,
  onToggleAssetVisible,
  onSelectCharacterForStage,
  onEquipSlotVariant,
  onEquipWeaponVariant,
  onUpdateAssetScaleMult,
  onResetAssetTransform,
  onFrameScene,
}) => {
  const stageAssets = importedAssets.filter((a) => a.sentToStage);
  const stageCharacters = stageAssets.filter((a) => a.role === 'character');
  const stageGarments = stageAssets.filter((a) => a.role === 'garment');
  const stageWeapons = stageAssets.filter((a) => a.role === 'weapon');
  const stageScenarios = stageAssets.filter((a) => a.role === 'scenario');

  const selectedAsset = stageAssets.find((a) => a.id === selectedAssetId) || null;

  // Group garments by slot preserving readable order
  const garmentSlotsPresent = Array.from(
    new Set(stageGarments.map((g) => g.slot))
  );

  const slotLabel = (slot: ModularSlotId) =>
    PREP_MODULAR_SLOTS.find((s) => s.id === slot)?.label || slot;

  return (
    <div className="space-y-3">
      <button
        onClick={() => onOpenPrepWorkspace('library')}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4f8ff7] py-2 text-xs font-semibold text-white hover:bg-[#3b7be3]"
      >
        <Wrench className="h-4 w-4" /> + Tratar / Trazer Modelos do Blender
      </button>

      <div className="grid grid-cols-3 gap-1">
        <button
          onClick={onToggleMannequinMesh}
          className={`flex items-center justify-center gap-1 rounded border py-1.5 text-[10px] ${
            showMannequinMesh
              ? 'border-[#38bdf8] bg-[#4f8ff7]/20 text-white'
              : 'border-white/10 bg-[#12141a] text-slate-300'
          }`}
          title="Exibir ou ocultar o manequim padrão (só aparece quando não há personagem importado)"
        >
          {showMannequinMesh ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
          Manequim
        </button>
        <button
          onClick={onToggleGlbSkeleton}
          className={`flex items-center justify-center gap-1 rounded border py-1.5 text-[10px] ${
            showGlbSkeleton
              ? 'border-[#38bdf8] bg-[#4f8ff7]/20 text-white'
              : 'border-white/10 bg-[#12141a] text-slate-300'
          }`}
          title="Exibir ou ocultar ossos"
        >
          <Bone className="h-3 w-3" /> Ossos
        </button>
        <button
          onClick={onFrameScene}
          className="flex items-center justify-center gap-1 rounded border border-white/15 bg-[#12141a] py-1.5 text-[10px] text-sky-200 hover:border-[#4f8ff7]"
          title="Enquadrar câmera (F)"
        >
          <Focus className="h-3 w-3" /> Focar
        </button>
      </div>

      {/* CHARACTERS IN ANIMATION */}
      <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#12141a] p-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
          <User className="h-3.5 w-3.5 text-[#38bdf8]" /> Personagem na Cena
        </div>
        {stageCharacters.length === 0 ? (
          <p className="text-[10px] leading-snug text-slate-400">
            Usando o Manequim padrão. Importe seu personagem em <strong>Tratamento 3D</strong>, gere os ossos se precisar e clique em &ldquo;Levar para Animação&rdquo;.
          </p>
        ) : (
          <div className="space-y-1">
            {stageCharacters.map((ch) => {
              const isSelected = ch.id === selectedAssetId || ch.visible;
              return (
                <div
                  key={ch.id}
                  onClick={() => onSelectCharacterForStage(ch.id)}
                  className={`flex cursor-pointer items-center justify-between rounded border px-2 py-1.5 text-[11px] ${
                    isSelected
                      ? 'border-[#38bdf8] bg-[#4f8ff7]/20 text-white'
                      : 'border-white/10 bg-[#1a1e28] text-slate-300'
                  }`}
                >
                  <div className="min-w-0 flex-1 truncate font-medium">{ch.name}</div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {ch.bones.length > 0 ? (
                      <span className="text-[10px] text-emerald-300">{ch.bones.length} ossos</span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPrepWorkspace('library', ch.id);
                        }}
                        className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] text-amber-200 underline"
                      >
                        Sem ossos (Rigar)
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleAssetVisible(ch.id);
                      }}
                      className="rounded p-0.5 text-slate-300 hover:bg-white/10"
                    >
                      {ch.visible ? <Eye className="h-3.5 w-3.5 text-[#38bdf8]" /> : <EyeOff className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODULAR WARDROBE SWAPPER */}
      <div className="space-y-2 rounded-lg border border-emerald-400/25 bg-[#12141a] p-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Shirt className="h-3.5 w-3.5 text-emerald-300" /> Guarda-Roupa Modular
          </span>
          <span className="text-[10px] text-emerald-200/80">1 por slot</span>
        </div>

        {garmentSlotsPresent.length === 0 ? (
          <p className="text-[10px] leading-snug text-slate-400">
            Nenhuma roupa/cabelo/olho enviada do Tratamento 3D ainda. Traga camisas, calças, cabelos ou olhos e envie para cá para trocar com 1 clique.
          </p>
        ) : (
          <div className="space-y-2">
            {garmentSlotsPresent.map((slot) => {
              const itemsInSlot = stageGarments.filter((g) => g.slot === slot);
              const anyEquipped = itemsInSlot.some((g) => g.equippedInStage);
              return (
                <div key={slot} className="space-y-1 border-t border-white/10 pt-1.5 first:border-t-0 first:pt-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    {slotLabel(slot)}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => onEquipSlotVariant(slot, null)}
                      className={`rounded border px-2 py-1 text-[10px] font-medium ${
                        !anyEquipped
                          ? 'border-slate-400 bg-slate-600/40 text-white'
                          : 'border-white/10 bg-[#1a1e28] text-slate-400 hover:text-white'
                      }`}
                    >
                      Nenhum
                    </button>
                    {itemsInSlot.map((item) => {
                      const hasWeights =
                        item.bones.length > 0 ||
                        (item.transferredMeshes && item.transferredMeshes.length > 0);
                      return (
                        <button
                          key={item.id}
                          onClick={() => onEquipSlotVariant(slot, item.id)}
                          className={`flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-medium ${
                            item.equippedInStage
                              ? 'border-emerald-400 bg-emerald-500/25 text-emerald-100'
                              : 'border-white/10 bg-[#1a1e28] text-slate-300 hover:border-white/30'
                          }`}
                          title={
                            hasWeights
                              ? 'Equipar no personagem'
                              : 'Equipar (dica: copie os pesos no Tratamento 3D se quiser que dobre com os ossos)'
                          }
                        >
                          {item.equippedInStage && <Check className="h-3 w-3 text-emerald-300" />}
                          <span>{item.name}</span>
                          {!hasWeights && (
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenPrepWorkspace('weights', item.id);
                              }}
                              className="ml-0.5 rounded bg-amber-500/20 px-1 text-[9px] text-amber-300 underline"
                              title="Clique para copiar pesos do corpo no Tratamento 3D"
                            >
                              +Peso
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* WEAPONS / PROPS */}
      {stageWeapons.length > 0 && (
        <div className="space-y-1.5 rounded-lg border border-amber-400/25 bg-[#12141a] p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Sword className="h-3.5 w-3.5 text-amber-300" /> Armas & Props
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => onEquipWeaponVariant(null)}
              className={`rounded border px-2 py-1 text-[10px] font-medium ${
                !stageWeapons.some((w) => w.equippedInStage)
                  ? 'border-slate-400 bg-slate-600/40 text-white'
                  : 'border-white/10 bg-[#1a1e28] text-slate-400 hover:text-white'
              }`}
            >
              Desarmado
            </button>
            {stageWeapons.map((w) => (
              <button
                key={w.id}
                onClick={() => onEquipWeaponVariant(w.id)}
                className={`flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-medium ${
                  w.equippedInStage
                    ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                    : 'border-white/10 bg-[#1a1e28] text-slate-300 hover:border-white/30'
                }`}
              >
                {w.equippedInStage && <Check className="h-3 w-3 text-amber-300" />}
                <span>{w.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SCENARIOS */}
      {stageScenarios.length > 0 && (
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#12141a] p-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Trees className="h-3.5 w-3.5 text-sky-300" /> Cenários na Cena ({stageScenarios.length})
          </div>
          <div className="space-y-1">
            {stageScenarios.map((sc) => {
              const isSel = sc.id === selectedAssetId;
              return (
                <div
                  key={sc.id}
                  onClick={() => onSelectAsset(sc.id)}
                  className={`flex cursor-pointer items-center justify-between rounded border px-2 py-1.5 text-[11px] ${
                    isSel
                      ? 'border-[#4f8ff7] bg-[#4f8ff7]/15 text-white'
                      : 'border-white/10 bg-[#1a1e28] text-slate-300'
                  }`}
                >
                  <span className="truncate font-medium">{sc.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleAssetVisible(sc.id);
                    }}
                    className="rounded p-0.5 text-slate-300 hover:bg-white/10"
                  >
                    {sc.visible ? <Eye className="h-3.5 w-3.5 text-[#38bdf8]" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Gizmo when Scenario or Asset selected */}
      {selectedAsset && (selectedAsset.role === 'scenario' || selectedAsset.role === 'character') && (
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#12141a] p-2">
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Mover / Escalar ({selectedAsset.name})</span>
            <button
              onClick={() => onResetAssetTransform(selectedAsset.id)}
              className="flex items-center gap-1 text-[10px] text-[#38bdf8] hover:underline"
            >
              <RotateCcw className="h-3 w-3" /> Zerar
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {(
              [
                ['translate', 'Mover (G)', Move],
                ['rotate', 'Girar (R)', RotateCw],
                ['scale', 'Escala (S)', Scaling],
              ] as const
            ).map(([m, lbl, Icon]) => (
              <button
                key={m}
                onClick={() => onChangeTransformMode(m)}
                className={`flex items-center justify-center gap-1 rounded border py-1 text-[10px] font-medium ${
                  assetTransformMode === m
                    ? 'border-[#38bdf8] bg-[#4f8ff7]/25 text-white'
                    : 'border-white/10 bg-[#1e222d] text-slate-300'
                }`}
              >
                <Icon className="h-3 w-3" /> {lbl}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-[10px] text-slate-400">Escala</span>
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
          </div>
        </div>
      )}
    </div>
  );
};
