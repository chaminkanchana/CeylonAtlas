import type { CategoryId } from '../types/atlas';

interface CategoryIconProps {
  category: CategoryId;
  className?: string;
}

export function CategoryIcon({ category, className = 'w-5 h-5' }: CategoryIconProps) {
  const commonProps = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (category) {
    case 'Beaches':
      return (
        <svg {...commonProps}>
          <path d="M12 12v8" />
          <path d="M5 12c2-4 6-6 7-6s5 2 7 6" />
          <path d="M2 20c3-1.5 6-1.5 10 0s7 1.5 10 0" />
        </svg>
      );
    case 'Mountains':
      return (
        <svg {...commonProps}>
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      );
    case 'Waterfalls':
      return (
        <svg {...commonProps}>
          <path d="M7 4v10a2 2 0 0 1-2 2" />
          <path d="M12 4v13" />
          <path d="M17 4v10a2 2 0 0 0 2 2" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'Wildlife':
      return (
        <svg {...commonProps}>
          <circle cx="7" cy="8" r="1.5" />
          <circle cx="12" cy="6" r="1.5" />
          <circle cx="17" cy="8" r="1.5" />
          <path d="M8 15c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5c0 1.8-1.5 3-4 3s-4-1.2-4-3z" />
        </svg>
      );
    case 'Heritage':
      return (
        <svg {...commonProps}>
          <path d="M3 21h18" />
          <path d="M5 21V9l7-5 7 5v12" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case 'Hiking':
      return (
        <svg {...commonProps}>
          <path d="M4 19c4-6 8-6 10-12l6 12" />
          <circle cx="12" cy="4" r="1.5" />
        </svg>
      );
    case 'Religious Places':
      return (
        <svg {...commonProps}>
          <path d="M12 3v3" />
          <path d="M7 18a5 5 0 0 1 10 0" />
          <path d="M5 18h14v3H5z" />
        </svg>
      );
    case 'Camping':
      return (
        <svg {...commonProps}>
          <path d="M3 20h18L12 4 3 20z" />
          <path d="M12 20v-7" />
        </svg>
      );
    case 'Viewpoints':
      return (
        <svg {...commonProps}>
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'Hidden Gems':
      return (
        <svg {...commonProps}>
          <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
          <path d="M2 9h20" />
        </svg>
      );
  }
}
