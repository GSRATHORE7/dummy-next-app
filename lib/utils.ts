import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper conflict resolution
 * Uses clsx for conditional classes and tailwind-merge for deduplication
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Utility function to create responsive class variants
 */
export function responsiveClass(
  baseClass: string,
  variants: Record<string, string>
): string {
  return Object.entries(variants)
    .map(([breakpoint, variant]) => {
      if (breakpoint === 'default') return variant;
      return `${breakpoint}:${variant}`;
    })
    .join(' ');
}

/**
 * Utility function to create hover/focus state classes
 */
export function stateClass(
  baseClass: string,
  states: Record<string, string>
): string {
  return Object.entries(states)
    .map(([state, variant]) => `${state}:${variant}`)
    .join(' ');
}
