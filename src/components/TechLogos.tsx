import React from 'react';

export const AshwinMark: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="1.5" y="1.5" width="29" height="29" rx="7" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9.5 22L14.5 10H17.5L22.5 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11.8 18.2H20.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export type TechKey =
  | 'react'
  | 'typescript'
  | 'kotlin'
  | 'android'
  | 'threejs'
  | 'python'
  | 'linux'
  | 'raspberrypi'
  | 'arduino'
  | 'nodejs'
  | 'sqlite'
  | 'ollama'
  | 'powershell'
  | 'github'
  | 'hackclub';

export const TechLogo: React.FC<{ name: TechKey; size?: number }> = ({ name, size = 18 }) => {
  switch (name) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 10.5H12.5M9.75 10.5V17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 11.2C17.2 10.6 15.8 10.4 15 11.2C14.2 12 14.5 13.1 15.8 13.6C17.2 14.1 18.2 14.8 18 16.1C17.8 17.4 15.8 17.8 14.4 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="4,4 20,4 12,12 20,20 4,20" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="4" y1="20" x2="12" y2="12" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'android':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5.5 14C5.5 10.1 8.4 7 12 7C15.6 7 18.5 10.1 18.5 14H5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="8.5" y1="7.8" x2="6.8" y2="4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15.5" y1="7.8" x2="17.2" y2="4.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.6" cy="11.4" r="0.9" fill="currentColor" />
          <circle cx="14.4" cy="11.4" r="0.9" fill="currentColor" />
          <path d="M7 14V18.5C7 19.3 7.7 20 8.5 20H15.5C16.3 20 17 19.3 17 18.5V14" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'threejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,3 21,19 3,19" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="12,9 16.5,17 7.5,17" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5C8.5 3.5 8.5 5.2 8.5 6.8V8.5H13.5V9.5H6.5C4.5 9.5 3.5 11.2 3.5 13.5C3.5 15.8 4.6 17.2 6.8 17.2H8.5V15C8.5 13.2 9.8 12 11.8 12H15.2C16.8 12 17.5 10.9 17.5 9.2V6.8C17.5 4.8 15.8 3.5 12 3.5Z" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="10.4" cy="6" r="0.8" fill="currentColor" />
          <path d="M15.5 10.5V14C15.5 15.6 14.3 16.5 12.2 16.5H8.8C7.2 16.5 6.5 17.7 6.5 19.2C6.5 20.8 8.3 21 12 21C15.5 21 15.5 19.2 15.5 17.8V16.5H17.2C19.4 16.5 20.5 15 20.5 12.8C20.5 10.8 19.4 9.5 17.5 9.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'linux':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 9.5L10.5 12L7.5 14.5M12.5 14.5H16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'raspberrypi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 6.5C12 4.5 10 3.5 8.5 4C9.2 5.4 10.6 6.2 12 6.5ZM12 6.5C12 4.5 14 3.5 15.5 4C14.8 5.4 13.4 6.2 12 6.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12 7.5C8 7.5 5.5 10.5 6 14.5C6.5 18.5 9.5 20.5 12 20.5C14.5 20.5 17.5 18.5 18 14.5C18.5 10.5 16 7.5 12 7.5Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="12" r="1" fill="currentColor" />
          <circle cx="14" cy="12" r="1" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'arduino':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.5 16.5C4.8 16.5 3 14.5 3 12C3 9.5 4.8 7.5 7.5 7.5C10.5 7.5 13.5 16.5 16.5 16.5C19.2 16.5 21 14.5 21 12C21 9.5 19.2 7.5 16.5 7.5C13.5 7.5 10.5 16.5 7.5 16.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.2 12H8.8M15.2 12H17.8M16.5 10.7V13.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'ollama':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="6" y="7" width="12" height="12" rx="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 7V4.5L10.5 6.5M15.5 7V4.5L13.5 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="12.5" r="1" fill="currentColor" />
          <circle cx="14" cy="12.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'powershell':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="5,5 21,5 19,19 3,19" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 9.5L11.5 12L8 14.5M12.5 14.5H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.86 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.33 4.82-4.56 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'hackclub':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 7V17M8.5 12.2C10.8 10.5 14.5 11 14.5 13.8V17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

