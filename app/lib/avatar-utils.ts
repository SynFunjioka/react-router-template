import type { User } from './auth';

/**
 * Generates initials from a user's name
 * 
 * Rules:
 * - Multiple words: Use first letter of first two words (max 2 letters)
 * - Single word: Use first two letters
 * - Empty name: Use "?" as default
 * - Always uppercase
 * 
 * @param name - The user's name
 * @returns Uppercase initials (1-2 characters)
 * 
 * @example
 * generateInitials("John Doe") // "JD"
 * generateInitials("Alice") // "AL"
 * generateInitials("") // "?"
 */
export function generateInitials(name: string): string {
  if (!name || name.trim() === '') {
    return '?';
  }
  
  const words = name.trim().split(/\s+/);
  
  if (words.length >= 2) {
    // Multiple words: first letter of each (max 2)
    return (words[0][0] + words[1][0]).toUpperCase();
  } else {
    // Single word: first two letters
    const word = words[0];
    return word.length >= 2 
      ? (word[0] + word[1]).toUpperCase()
      : word[0].toUpperCase();
  }
}

/**
 * Gets the avatar URL for a user
 * 
 * If the user has a custom avatar, returns that URL.
 * Otherwise, generates a placehold.co URL with the user's initials.
 * 
 * @param user - The user object
 * @param size - Avatar size in pixels (default: 40)
 * @returns Avatar URL (either custom or generated)
 * 
 * @example
 * getAvatarUrl({ name: "John Doe", email: "john@example.com", id: "1" }) 
 * // "https://placehold.co/40x40/6366f1/ffffff?text=JD"
 * 
 * getAvatarUrl({ name: "Jane", email: "jane@example.com", id: "2", avatar: "https://example.com/avatar.jpg" })
 * // "https://example.com/avatar.jpg"
 */
export function getAvatarUrl(user: User, size: number = 40): string {
  // If user has custom avatar, use it
  if (user.avatar) {
    return user.avatar;
  }
  
  // Generate avatar with placehold.co
  const initials = generateInitials(user.name);
  const bgColor = '6366f1';  // indigo-500 from design system
  const textColor = 'ffffff'; // white
  
  return `https://placehold.co/${size}x${size}/${bgColor}/${textColor}?text=${encodeURIComponent(initials)}`;
}
