import type { Princess } from '@/store/types';

export interface Option {
  id: string;
  label: string;
  need: number; // stars needed to unlock (never spent)
  swatch?: string;
}

export type Category = 'dress' | 'dressColor' | 'hairStyle' | 'hairColor' | 'crown' | 'accessory' | 'skin';

export const CATALOG: Record<Category, Option[]> = {
  dress: [
    { id: 'gown', label: 'Ball gown', need: 0 },
    { id: 'puff', label: 'Puffy dress', need: 0 },
    { id: 'petal', label: 'Petal dress', need: 5 },
    { id: 'star', label: 'Starry dress', need: 12 },
    { id: 'mermaid', label: 'Mermaid dress', need: 20 },
  ],
  dressColor: [
    { id: '#f2577a', label: 'Rose', need: 0, swatch: '#f2577a' },
    { id: '#18a999', label: 'Lagoon', need: 0, swatch: '#18a999' },
    { id: '#a78bfa', label: 'Lilac', need: 0, swatch: '#a78bfa' },
    { id: '#fbbf3c', label: 'Sunshine', need: 0, swatch: '#fbbf3c' },
    { id: '#5aa9e6', label: 'Sky', need: 3, swatch: '#5aa9e6' },
    { id: '#ff9a52', label: 'Tangerine', need: 6, swatch: '#ff9a52' },
    { id: '#ffb3c4', label: 'Candy', need: 9, swatch: '#ffb3c4' },
    { id: '#3a2a6b', label: 'Midnight', need: 15, swatch: '#3a2a6b' },
  ],
  hairStyle: [
    { id: 'long', label: 'Long', need: 0 },
    { id: 'pigtails', label: 'Pigtails', need: 0 },
    { id: 'bob', label: 'Bob', need: 0 },
    { id: 'curly', label: 'Curly', need: 4 },
    { id: 'braid', label: 'Braid', need: 8 },
    { id: 'bun', label: 'Bun', need: 10 },
  ],
  hairColor: [
    { id: '#7a4a2a', label: 'Brown', need: 0, swatch: '#7a4a2a' },
    { id: '#e0a84a', label: 'Golden', need: 0, swatch: '#e0a84a' },
    { id: '#3b2418', label: 'Dark', need: 0, swatch: '#3b2418' },
    { id: '#c8552e', label: 'Copper', need: 0, swatch: '#c8552e' },
    { id: '#ff9fc0', label: 'Pink magic', need: 7, swatch: '#ff9fc0' },
    { id: '#9b87f5', label: 'Lavender', need: 14, swatch: '#9b87f5' },
  ],
  skin: [
    { id: '#f6d2b8', label: 'Peach', need: 0, swatch: '#f6d2b8' },
    { id: '#e8b48f', label: 'Honey', need: 0, swatch: '#e8b48f' },
    { id: '#c68a62', label: 'Caramel', need: 0, swatch: '#c68a62' },
    { id: '#8d5a3b', label: 'Cocoa', need: 0, swatch: '#8d5a3b' },
  ],
  crown: [
    { id: 'none', label: 'No crown', need: 0 },
    { id: 'tiara', label: 'Tiara', need: 0 },
    { id: 'flowers', label: 'Flower crown', need: 0 },
    { id: 'star', label: 'Star crown', need: 6 },
    { id: 'big', label: 'Queen crown', need: 16 },
    { id: 'moon', label: 'Moon crown', need: 24 },
  ],
  accessory: [
    { id: 'none', label: 'Nothing', need: 0 },
    { id: 'bow', label: 'Bow', need: 0 },
    { id: 'necklace', label: 'Heart necklace', need: 3 },
    { id: 'wand', label: 'Magic wand', need: 6 },
    { id: 'bunny', label: 'Bunny friend', need: 10 },
    { id: 'cape', label: 'Velvet cape', need: 14 },
    { id: 'wings', label: 'Fairy wings', need: 22 },
  ],
};

export const TABS: { id: Category; label: string }[] = [
  { id: 'dress', label: 'Dress' },
  { id: 'dressColor', label: 'Colour' },
  { id: 'hairStyle', label: 'Hair' },
  { id: 'hairColor', label: 'Hair colour' },
  { id: 'crown', label: 'Crown' },
  { id: 'accessory', label: 'Sparkles' },
  { id: 'skin', label: 'Me' },
];

export function previewWith(p: Princess, cat: Category, id: string): Princess {
  return { ...p, [cat]: id };
}
