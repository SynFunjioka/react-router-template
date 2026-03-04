/**
 * Application-wide constants and configuration values.
 * 
 * This file centralizes shared constants used throughout the dashboard template,
 * including responsive breakpoints and animation timing values.
 */

/**
 * Responsive breakpoint for mobile/desktop navigation switching.
 * 
 * - Below this value: Drawer (mobile overlay navigation)
 * - At or above this value: Sidebar (desktop fixed navigation)
 * 
 * Matches Tailwind's 'md' breakpoint (768px).
 */
export const MOBILE_BREAKPOINT = 768;

/**
 * Default animation durations in milliseconds.
 * 
 * These values provide consistent timing for Motion animations
 * throughout the application.
 */
export const ANIMATION_DURATION = {
  /** Fast animations for micro-interactions (hover, focus) */
  fast: 150,
  
  /** Standard animations for most UI transitions */
  normal: 250,
  
  /** Slower animations for complex transitions (drawer, sidebar collapse) */
  slow: 350,
} as const;

/**
 * Animation easing curves for Motion animations.
 * 
 * These provide smooth, natural-feeling transitions.
 */
export const ANIMATION_EASING = {
  /** Standard easing for most animations */
  default: [0.4, 0.0, 0.2, 1],
  
  /** Easing for elements entering the viewport */
  enter: [0.0, 0.0, 0.2, 1],
  
  /** Easing for elements exiting the viewport */
  exit: [0.4, 0.0, 1, 1],
} as const;
