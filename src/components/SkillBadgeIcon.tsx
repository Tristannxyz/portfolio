interface SkillBadgeIconProps {
  skill: string;
}

/**
 * Authentic SVG brand logos for each technical skill pill.
 */
export function SkillBadgeIcon({ skill }: SkillBadgeIconProps) {
  switch (skill) {
    case "Java":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M8.85 17.5s-.9.52.64.7c1.86.21 2.82.18 4.88-.21 0 0 .54.34 1.3.63-4.62 1.98-10.46-.11-6.82-1.12ZM8.3 15.1s-1.01.75.53.91c1.99.2 3.56.22 6.28-.3 0 0 .38.38.97.59-5.58 1.63-11.79.13-7.78-1.2Z"
            fill="#5382A1"
          />
          <path
            d="M13.1 11.4c1.14 1.31-.3 2.49-.3 2.49s2.9-1.5 1.57-3.37c-1.24-1.74-2.19-2.61 2.95-5.6 0 0-8.07 2.02-4.22 6.48Z"
            fill="#E76F00"
          />
          <path
            d="M18.3 19.3s.66.55-.73.97c-2.64.8-10.99 1.04-13.31.03-.83-.36.73-.87 1.22-.97.51-.11.8-.09.8-.09-.92-.65-5.95 1.27-2.55 1.82 9.26 1.5 16.88-.68 14.57-1.76ZM9.3 12.6s-4.28 1.02-1.52 1.39c1.17.16 3.5.12 5.67-.06 1.77-.15 3.55-.47 3.55-.47s-.62.27-1.08.58c-4.35 1.14-12.75.61-10.33-.56 2.05-.99 3.71-.88 3.71-.88Z"
            fill="#5382A1"
          />
          <path
            d="M16.95 16.5c4.42-2.3 2.38-4.51.95-4.21-.35.07-.51.14-.51.14s.13-.21.38-.3c2.86-1 5.06 2.96-.92 4.53 0 0 .07-.06.1-.16ZM14.3 2s2.45 2.45-2.32 6.22c-3.83 3.02-.87 4.74 0 6.71-2.23-2.01-3.87-3.78-2.77-5.43 1.61-2.42 6.08-3.59 5.09-7.5Z"
            fill="#E76F00"
          />
        </svg>
      );

    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.7 3.95 7.7 3.95l.01 2.02h4.27v.61H6.01S3 6.24 3 10.7c0 4.46 2.63 4.3 2.63 4.3h1.57v-2.07s-.08-2.63 2.59-2.63h4.45s2.5.04 2.5-2.42V4.45S17.12 2 11.9 2Zm-2.47 1.41a.81.81 0 1 1 0 1.62.81.81 0 0 1 0-1.62Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.95 4.2-1.95l-.01-2.02h-4.27v-.61h5.97S21 17.76 21 13.3c0-4.46-2.63-4.3-2.63-4.3H16.8v2.07s.08 2.63-2.59 2.63H9.76s-2.5-.04-2.5 2.42v3.43S6.88 22 12.1 22Zm2.47-1.41a.81.81 0 1 1 0-1.62.81.81 0 0 1 0 1.62Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2Z" fill="#D4B823" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12Z" fill="#F7DF1E" />
          <path
            d="M9.6 6.2h1.9v9.9l-4.5-1.2.2-2 2.4.7V6.2Z"
            fill="#F4F4F5"
          />
          <path
            d="M12.9 6.2h4.7l-.2 2.1h-2.5v2.2h2.4l-.4 5.3-4.1 1.1v-2.1l2.2-.6.1-1.7h-2.2V6.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "PHP":
      return (
        <svg viewBox="0 0 28 20" className="h-4 w-5 shrink-0" aria-hidden="true">
          <ellipse cx="14" cy="10" rx="13" ry="8" fill="#777BB4" />
          <text
            x="14"
            y="12.8"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="#FFFFFF"
          >
            php
          </text>
        </svg>
      );

    case "C#":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            fill="#68217A"
          />
          <polygon
            points="12,2 21,7 12,12 3,7"
            fill="#9B4F96"
            opacity="0.7"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="#FFFFFF"
          >
            C#
          </text>
        </svg>
      );

    case "SQL":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#14B8A6" />
          <path
            d="M4 6v4c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0 1.66-3.58 3-8 3S4 7.66 4 6Z"
            fill="#0D9488"
          />
          <path
            d="M4 11v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4c0 1.66-3.58 3-8 3s-8-1.34-8-3Z"
            fill="#0F766E"
          />
          <path
            d="M4 16v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3c0 1.66-3.58 3-8 3s-8-1.34-8-3Z"
            fill="#115E59"
          />
        </svg>
      );

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M20.5 16.5c-1.5-.3-2.6-.1-3.5.3.9-1.1 1.4-2.5 1.2-4.2-.3-2.8-2.4-5.4-5.8-6.6-2.4-.8-5.1-.6-7.4.5-.8.4-1.5.9-2 1.5 1.7-.4 3.5-.3 5.1.4 2.1.9 3.6 2.6 4.2 4.7.3 1.1.2 2.2-.2 3.2-1-.4-2.1-.6-3.2-.4 1.3.7 2.5 1.7 3.3 2.9 1.1-.8 2.5-1.2 4-1.1 1.5.1 2.9.6 4.3 1.4-.1-1-.3-1.9 0-2.6Z"
            fill="#00758F"
          />
          <circle cx="13.5" cy="9.5" r="0.9" fill="#F29111" />
        </svg>
      );

    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M4.5 18.2 7.2 4.4c.1-.5.8-.6 1-.1l2.7 5.1-6.4 8.8Z"
            fill="#FFA000"
          />
          <path
            d="M4.5 18.2 14.3 9l2.4-4.5c.2-.5.9-.4 1 .1l2.1 13.6-7.6 4.3-7.7-4.3Z"
            fill="#FFCA28"
          />
          <path
            d="M4.5 18.2 10.9 9.4l3.4-.4-9.8 9.2Z"
            fill="#F57C00"
          />
        </svg>
      );

    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2Z" fill="#E34F26" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12Z" fill="#EF652A" />
          <path
            d="M12 10.2H8.4l-.2-2.2H12V5.8H6l.6 6.6H12v-2.2Zm0 5.7-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.2v2.2h2.8l-.3 2.8-2.5.7v2.3l4.6-1.3.6-6.7H12Zm0-4.4V8h5.7l.2-2.2H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2Z" fill="#1572B6" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12Z" fill="#33A9DC" />
          <path
            d="M12 10.2H7.6l.2 2.2H12v-2.2Zm0-4.4H6.1l.2 2.2H12V5.8Zm0 10.1-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.2v2.2h2.8l-.3 2.8-2.5.7v2.3l4.6-1.3.6-6.7H12Zm0-4.4V8h5.7l-.2-2.2H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "React.js":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 text-[#61DAFB]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 text-[#38BDF8]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12Z" />
        </svg>
      );

    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M17.5 2.4 21 4.1v15.8l-3.5 1.7-9.6-8.7-4.1 3.1-1.6-.8V8.8l1.6-.8 4.1 3.1 9.6-8.7Zm0 4.5-6.1 5.1 6.1 5.1V6.9Z"
            fill="#007ACC"
          />
          <path
            d="M17.5 2.4 21 4.1v15.8l-3.5 1.7V2.4Z"
            fill="#1F9CF0"
          />
        </svg>
      );

    case "NetBeans IDE":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <polygon points="12,2 21,7 12,12 3,7" fill="#A1C535" />
          <polygon points="3,7 12,12 12,22 3,17" fill="#1B6AC6" />
          <polygon points="21,7 21,17 12,22 12,12" fill="#EA205E" />
          <polygon points="12,6.5 16.8,9.2 12,12 7.2,9.2" fill="#FFFFFF" opacity="0.25" />
        </svg>
      );

    case "Git and GitHub":
      return (
        <span className="inline-flex items-center gap-1.5 shrink-0">
          {/* Git logo */}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
            <path
              d="M21.6 11.2 12.8 2.4c-.5-.5-1.2-.5-1.7 0L9.2 4.3l2.3 2.3c.6-.2 1.2-.1 1.6.3.4.4.5 1.1.3 1.6l2.2 2.2c.6-.2 1.2-.1 1.6.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.5-.5-.6-1.2-.3-1.7l-2.1-2.1v5.5c.2.1.3.2.5.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.2-.2.4-.3.6-.4V9.3c-.2-.1-.4-.2-.6-.4-.5-.5-.6-1.2-.3-1.7L8.1 5.1 2.4 10.8c-.5.5-.5 1.2 0 1.7l8.8 8.8c.5.5 1.2.5 1.7 0l8.7-8.7c.5-.5.5-1.2 0-1.4Z"
              fill="#F05032"
            />
          </svg>
          {/* GitHub Octocat */}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
          </svg>
        </span>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-white" aria-hidden="true">
          <path d="M12 3L22 20H2L12 3Z" />
        </svg>
      );

    case "Web3Forms":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="w3f-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8C4FF" />
              <stop offset="100%" stopColor="#7C90F6" />
            </linearGradient>
          </defs>
          {/* Top face */}
          <polygon points="12,2.5 20.5,7.4 12,12.3 3.5,7.4" fill="url(#w3f-top)" />
          {/* Left face */}
          <polygon points="3.5,7.4 12,12.3 12,21.5 3.5,16.6" fill="#3D55E8" />
          {/* Right face */}
          <polygon points="12,12.3 20.5,7.4 20.5,16.6 12,21.5" fill="#2337D6" />
        </svg>
      );

    case "Jupyter Notebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="4.2"
            transform="rotate(-12 12 12)"
            fill="none"
            stroke="#F37626"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="5.5" r="1.6" fill="#9E9E9E" />
          <circle cx="6.5" cy="18.5" r="1.8" fill="#616161" />
          <circle cx="18.5" cy="17.5" r="1.1" fill="#F37626" />
        </svg>
      );

    case "Tkinter":
      return (
        <span className="inline-flex h-4 px-1 items-center justify-center rounded bg-[#3776AB] text-[9px] font-bold text-[#FFD43B]">
          Tk
        </span>
      );

    case "scikit-learn":
      return (
        <span className="inline-flex h-4 px-1 items-center justify-center rounded bg-[#F7931E] text-[9px] font-extrabold text-zinc-950">
          sk
        </span>
      );

    case "Pandas":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="6" y="3" width="2.6" height="5.5" rx="0.6" fill="#FFFFFF" />
          <rect x="6" y="10" width="2.6" height="2.4" rx="0.6" fill="#FFCA00" />
          <rect x="6" y="13.8" width="2.6" height="7.2" rx="0.6" fill="#FFFFFF" />
          <rect x="10.7" y="6.5" width="2.6" height="11" rx="0.6" fill="#FFFFFF" />
          <rect x="15.4" y="3" width="2.6" height="7.2" rx="0.6" fill="#FFFFFF" />
          <rect x="15.4" y="11.6" width="2.6" height="2.4" rx="0.6" fill="#E70488" />
          <rect x="15.4" y="15.5" width="2.6" height="5.5" rx="0.6" fill="#FFFFFF" />
        </svg>
      );

    case "Power BI":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="14.5" y="3" width="5.5" height="18" rx="1.2" fill="#C88A00" />
          <rect x="9.25" y="7.5" width="5.5" height="13.5" rx="1.2" fill="#E6AD10" />
          <rect x="4" y="12" width="5.5" height="9" rx="1.2" fill="#F2C811" />
        </svg>
      );

    case "Plotly.js":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#3F4F75" />
          <circle cx="7.5" cy="7.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="7.5" r="1.4" fill="#FFFFFF" />
          <circle cx="16.5" cy="7.5" r="1.4" fill="#636EFA" />
          <rect x="6.3" y="13.5" width="2.4" height="4.5" rx="1.2" fill="#FFFFFF" />
          <rect x="10.8" y="10.8" width="2.4" height="7.2" rx="1.2" fill="#00CC96" />
          <rect x="15.3" y="12.2" width="2.4" height="5.8" rx="1.2" fill="#EF553B" />
        </svg>
      );

    default:
      return null;
  }
}
