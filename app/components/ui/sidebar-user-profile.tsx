import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { LuLogOut } from 'react-icons/lu';
import type { User } from '~/lib/auth';
import { useAuth } from '~/lib/auth';
import { useLayout } from '~/lib/layout-context';
import { getAvatarUrl } from '~/lib/avatar-utils';
import cls from '~/lib/cls';
import { ANIMATION_DURATION, ANIMATION_EASING } from '~/lib/constants';

/**
 * Props for UserAvatar component
 */
interface UserAvatarProps {
  user: User;
  size?: number;
  className?: string;
}

/**
 * UserAvatar component
 * 
 * Displays a user's avatar image with fallback handling.
 * Uses custom avatar if available, otherwise generates a placehold.co image with initials.
 * 
 * Features:
 * - Circular avatar styling
 * - Error handling with fallback to placehold.co
 * - Accessible alt text
 * - Customizable size
 * - Handles invalid user data gracefully
 * 
 * @param user - User object containing name, email, and optional avatar URL
 * @param size - Avatar size in pixels (default: 40)
 * @param className - Additional CSS classes
 */
export function UserAvatar({ user, size = 32, className }: UserAvatarProps) {
  const [imageError, setImageError] = useState(false);
  
  // Ensure user has valid data, provide defaults if needed
  const safeUser = {
    ...user,
    name: user.name || '',
    email: user.email || '',
  };
  
  // Get the avatar URL (custom or generated with initials)
  const avatarUrl = getAvatarUrl(safeUser, size);
  
  // If custom avatar failed to load, use placehold.co fallback
  const finalAvatarUrl = imageError && user.avatar
    ? getAvatarUrl({ ...safeUser, avatar: undefined }, size)
    : avatarUrl;
  
  // Generate descriptive alt text for accessibility
  // Handle empty name gracefully
  const altText = user.name ? `${user.name}'s avatar` : 'User avatar';
  
  return (
    <img
      src={finalAvatarUrl}
      alt={altText}
      className={cls(
        'rounded-full object-cover shrink',
        className
      )}
      style={{ width: size, height: size }}
      onError={() => setImageError(true)}
    />
  );
}

/**
 * Props for UserInfo component
 */
interface UserInfoProps {
  user: User;
  collapsed: boolean;
  className?: string;
}

/**
 * UserInfo component
 * 
 * Displays user name and email with animated visibility based on sidebar state.
 * Text is truncated with ellipsis for long content.
 * 
 * Features:
 * - Animated visibility using Motion
 * - Text truncation with ellipsis
 * - Adapts to collapsed/expanded sidebar state
 * - Smooth opacity and width transitions
 * - Handles empty/invalid data gracefully
 * 
 * @param user - User object containing name and email
 * @param collapsed - Whether the sidebar is collapsed
 * @param className - Additional CSS classes
 */
export function UserInfo({ user, collapsed, className }: UserInfoProps) {
  // Provide fallback values for empty data
  const displayName = user.name || 'Usuario';
  const displayEmail = user.email || 'Sin correo';
  
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: collapsed ? 0 : 1,
        width: collapsed ? 0 : 'auto',
      }}
      transition={{
        duration: ANIMATION_DURATION.normal / 1000,
        ease: ANIMATION_EASING.default,
      }}
      className={cls(
        'overflow-hidden',
        className
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-left truncate text-sm font-medium text-foreground">
          {displayName}
        </p>
        <p className="text-left truncate text-xs text-muted-foreground">
          {displayEmail}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Props for UserMenu component
 */
interface UserMenuProps {
  isOpen: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onLogout: () => void;
}

/**
 * UserMenu component
 * 
 * Displays a contextual menu positioned with Popper.js.
 * Provides logout functionality with proper positioning relative to the anchor element.
 * 
 * Features:
 * - Positioned with react-popper (right-start placement)
 * - Logout option with icon
 * - Closes on option click
 * - Consistent styling with design system
 * - Proper z-index for overlay
 * 
 * @param isOpen - Whether the menu is currently open
 * @param anchorEl - Reference element for Popper positioning
 * @param onClose - Callback when menu should close
 * @param onLogout - Callback when logout is clicked
 */
export function UserMenu({ isOpen, anchorEl, onClose, onLogout }: UserMenuProps) {
  // Don't render if not open
  if (!isOpen) return null;

  const handleLogoutClick = () => {
    onLogout();
    onClose();
  };

  return (
    <div
      role="menu"
      className={cls(
        'absolute z-50 min-w-[200px] rounded-lg border border-border bg-background p-1 shadow-lg',
        'animate-in fade-in-0 zoom-in-95'
      )}
      style={{
        left: anchorEl ? anchorEl.offsetWidth + 8 : 0,
        bottom: 0,
      }}
    >
      <button
        role="menuitem"
        onClick={handleLogoutClick}
        className={cls(
          'flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm',
          'text-red-500 transition-colors',
          'hover:bg-accent hover:text-accent-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
        )}
      >
        <LuLogOut className="h-4 w-4" />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
}

/**
 * Props for SidebarUserProfile component
 */
interface SidebarUserProfileProps {
  className?: string;
}

/**
 * SidebarUserProfile component
 * 
 * Main component that displays user profile information in the sidebar footer.
 * Shows avatar, name, and email with a contextual menu for user actions.
 * 
 * Features:
 * - Integrates with useAuth() for user data and logout
 * - Adapts to sidebar collapsed/expanded state
 * - Contextual menu with Popper.js positioning
 * - Keyboard navigation support
 * - Click-outside detection to close menu
 * - Accessible with ARIA attributes
 * 
 * Requirements:
 * - 1.5: Obtains user data from useAuth()
 * - 3.1: Opens menu on click
 * - 5.1: Shows all elements when expanded
 * - 5.2: Shows only avatar when collapsed
 * 
 * @param className - Additional CSS classes
 */
export function SidebarUserProfile({ className }: SidebarUserProfileProps) {
  const { user, logout } = useAuth();
  const { sidebarCollapsed } = useLayout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Handle logout with error handling
  const handleLogout = async () => {
    try {
      logout();
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
      // Close menu anyway to maintain UI consistency
      setIsMenuOpen(false);
    }
  };

  // Toggle menu open/close
  const handleClick = () => {
    setIsMenuOpen(prev => !prev);
  };

  // Close menu when clicking outside
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // Check if click is outside both the button and the menu
      if (
        buttonRef.current &&
        !buttonRef.current.contains(target) &&
        !(target as Element).closest('[role="menu"]')
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsMenuOpen(prev => !prev);
    } else if (event.key === 'Escape' && isMenuOpen) {
      event.preventDefault();
      setIsMenuOpen(false);
    }
  };

  // Show skeleton placeholder if user is not available
  // This handles the loading state and prevents crashes with null/undefined user
  if (!user) {
    return (
      <div className={cls('flex items-center gap-3 p-3', className)}>
        <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
        {!sidebarCollapsed && (
          <div className="flex-1 space-y-2">
            <div className="h-4 w-24 bg-muted rounded animate-pulse" />
            <div className="h-3 w-32 bg-muted rounded animate-pulse" />
          </div>
        )}
      </div>
    );
  }
  
  // Ensure user has required properties to prevent crashes
  // Provide safe defaults for invalid data
  const safeUser = {
    id: user.id || '',
    name: user.name || '',
    email: user.email || '',
    avatar: user.avatar,
  };

  return (
    <div className={cls('relative', className)}>
      <button
        ref={buttonRef}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={`User menu for ${safeUser.name || 'user'}`}
        aria-expanded={isMenuOpen}
        aria-haspopup="true"
        className={cls(
          'flex w-full items-center gap-3 rounded-lg p-3 transition-colors',
          'hover:bg-accent hover:text-accent-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
        )}
      >
        <UserAvatar user={safeUser} size={sidebarCollapsed ? 24 : 40} />
        <UserInfo user={safeUser} collapsed={sidebarCollapsed} />
      </button>

      <UserMenu
        isOpen={isMenuOpen}
        anchorEl={buttonRef.current}
        onClose={() => setIsMenuOpen(false)}
        onLogout={handleLogout}
      />
    </div>
  );
}
