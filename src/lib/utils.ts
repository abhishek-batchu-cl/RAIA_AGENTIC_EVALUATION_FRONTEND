import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as a percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format a number with commas
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format currency
 */
export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value);
}

/**
 * Format latency/time in milliseconds
 */
export function formatLatency(ms: number): string {
  if (ms < 1000) {
    return `${ms.toFixed(0)}ms`;
  } else if (ms < 60000) {
    return `${(ms / 1000).toFixed(2)}s`;
  } else {
    return `${(ms / 60000).toFixed(2)}min`;
  }
}

/**
 * Get color based on score and thresholds
 */
export function getScoreColor(score: number, inverted: boolean = false): string {
  if (inverted) {
    if (score >= 80) return 'text-critical-600 dark:text-critical-400';
    if (score >= 50) return 'text-warning-600 dark:text-warning-400';
    return 'text-success-600 dark:text-success-400';
  }

  if (score >= 80) return 'text-success-600 dark:text-success-400';
  if (score >= 50) return 'text-warning-600 dark:text-warning-400';
  return 'text-critical-600 dark:text-critical-400';
}

/**
 * Get background color based on score and thresholds
 */
export function getScoreBgColor(score: number, inverted: boolean = false): string {
  if (inverted) {
    if (score >= 80) return 'bg-critical-100 dark:bg-critical-900';
    if (score >= 50) return 'bg-warning-100 dark:bg-warning-900';
    return 'bg-success-100 dark:bg-success-900';
  }

  if (score >= 80) return 'bg-success-100 dark:bg-success-900';
  if (score >= 50) return 'bg-warning-100 dark:bg-warning-900';
  return 'bg-critical-100 dark:bg-critical-900';
}

/**
 * Get hex color for charts based on score
 */
export function getScoreHexColor(score: number, inverted: boolean = false): string {
  if (inverted) {
    if (score >= 80) return '#f43f5e'; // critical
    if (score >= 50) return '#f59e0b'; // warning
    return '#10b981'; // success
  }

  if (score >= 80) return '#10b981'; // success
  if (score >= 50) return '#f59e0b'; // warning
  return '#f43f5e'; // critical
}

/**
 * Calculate trend from two values
 */
export function calculateTrend(current: number, previous: number): {
  direction: 'up' | 'down' | 'stable';
  percentChange: number;
} {
  if (previous === 0) {
    return { direction: 'stable', percentChange: 0 };
  }

  const percentChange = ((current - previous) / previous) * 100;

  if (Math.abs(percentChange) < 0.5) {
    return { direction: 'stable', percentChange: 0 };
  }

  return {
    direction: percentChange > 0 ? 'up' : 'down',
    percentChange: Math.abs(percentChange),
  };
}

/**
 * Generate random score within a range
 */
export function randomScore(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Truncate text to specified length
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Download data as file
 */
export function downloadFile(data: string | Blob, filename: string, type: string) {
  const blob = typeof data === 'string' ? new Blob([data], { type }) : data;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Convert score from one scale to another
 */
export function convertScore(
  value: number,
  fromScale: [number, number],
  toScale: [number, number]
): number {
  const [fromMin, fromMax] = fromScale;
  const [toMin, toMax] = toScale;
  return ((value - fromMin) / (fromMax - fromMin)) * (toMax - toMin) + toMin;
}
