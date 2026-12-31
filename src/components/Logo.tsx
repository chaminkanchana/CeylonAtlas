interface LogoProps {
  strokeColor?: string;
  sizeClass?: string;
}

export function Logo({ strokeColor = 'currentColor', sizeClass = 'w-8 h-8' }: LogoProps) {
  return (
    <svg className={`${sizeClass} shrink-0`} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18.8 5.2C20.2 6.8 21.8 9.2 22.9 11.7C24.4 15.1 25.1 18.8 24.3 22.6C23.5 26.2 21.2 29.4 18.2 30.8C15.9 31.8 13.7 31.1 12.6 29.1C11.4 27 11.1 24.1 10.6 21.2C10.1 18.1 9.5 15.3 10.6 12.1C11.7 8.9 14.3 5.8 16.5 4.8C17.4 4.4 18.2 4.6 18.8 5.2Z"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 11.5C15.3 11.5 13.5 13.3 13.5 15.5C13.5 18.4 17.5 22.5 17.5 22.5C17.5 22.5 21.5 18.4 21.5 15.5C21.5 13.3 19.7 11.5 17.5 11.5Z"
        fill="#FF7849"
      />
      <circle cx="17.5" cy="15.5" r="1.6" fill="#FFFFFF" />
    </svg>
  );
}
