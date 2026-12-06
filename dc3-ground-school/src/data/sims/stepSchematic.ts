// Data model for generic step-through schematics (box-and-line diagrams whose
// highlighted elements and captions change step by step).
import type { SourceRef } from '../../types';

export interface SNode { id: string; label: string; x: number; y: number; w?: number; h?: number; }
export interface SEdge { id: string; points: [number, number][]; label?: string; }
export interface SStep {
  caption: string;
  active: string[]; // node or edge ids highlighted (flowing)
  status?: Record<string, string>; // node id -> state text shown under its label
  alert?: string[]; // node ids shown in warning color
}
export interface StepSchematicDef {
  id: string;
  title: string;
  caveat: string;
  source: SourceRef;
  width?: number;
  height?: number;
  nodes: SNode[];
  edges: SEdge[];
  steps: SStep[];
}

export const STEP_SCHEMATICS: Record<string, StepSchematicDef> = {};
export const defineStepSchematic = (d: StepSchematicDef) => (STEP_SCHEMATICS[d.id] = d);
