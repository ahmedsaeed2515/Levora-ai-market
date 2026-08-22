import React from "react";

export function CheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

export function SparklesIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
  );
}

export function TrendingUpIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  );
}

export function TruckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.25V3.375c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v10.875" />
    </svg>
  );
}

export function PhoneCallIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

export function PackageIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
    </svg>
  );
}

export function BoxesIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
  );
}

export function RefreshCwIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  );
}

export function WalletIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3" />
    </svg>
  );
}

export function BarChart3Icon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  );
}

export function ZapIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
  );
}

export function HeadphonesIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 1.5a9 9 0 0 0-9 9v3.75a3 3 0 0 0 3 3h.75a.75.75 0 0 0 .75-.75V11.25a.75.75 0 0 0-.75-.75H4.5a7.5 7.5 0 0 1 15 0h-1.5a.75.75 0 0 0-.75.75v5.25c0 .414.336.75.75.75h.75a3 3 0 0 0 3-3V10.5a9 9 0 0 0-9-9Z" />
    </svg>
  );
}

export function BellIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
    </svg>
  );
}

export function GlobeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  );
}

export function MenuIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  );
}

export function XIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

export function StarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" />
    </svg>
  );
}

/* Integrations Logos */
export function ShopifyIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.64 6.74c-.05-.33-.3-.42-.48-.44l-2.73-.24c-.16-.01-.35-.09-.43-.22-.09-.13-.7-1.63-.7-1.63-.33-.76-.8-1.12-1.4-1.09l-.49.03c-.22-.61-.63-1.15-1.28-1.15-.17 0-.35.03-.54.1-.38-.47-.94-.78-1.57-.78-.85 0-1.55.57-1.78 1.35l-1.9.59c-.49.15-.56.46-.5.77l1.72 13.12 6.55 1.85 5.86-1.35c.18-.04.28-.18.29-.33L19.64 6.74zM10.87 3.23c.31-.38.74-.53 1.25-.45.02.26-.06.63-.26.96-.28.45-.73.65-1.2.61.02-.37.11-.8.21-1.12z" />
    </svg>
  );
}

export function MetaIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.81 4.48 6.3 6.3 0 0 0 1.9-4.47V8.58a8.27 8.27 0 0 0 4.84 1.56V6.69h-.96z" />
    </svg>
  );
}

export function WebhookIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
    </svg>
  );
}

/* Translucent Frosted Glass Product Studio Mockups */
export function HeadphonesIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none">
      <defs>
        <radialGradient id="glassGrad1" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#253248" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0B0E17" stopOpacity="0.95" />
        </radialGradient>
        <linearGradient id="specularTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      {/* Translucent Glass Pedestal */}
      <ellipse cx="60" cy="98" rx="44" ry="12" fill="url(#glassGrad1)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <ellipse cx="60" cy="96" rx="38" ry="8" fill="rgba(13,148,136,0.15)" />
      
      {/* Main Studio Frame */}
      <circle cx="60" cy="58" r="46" fill="url(#glassGrad1)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <circle cx="60" cy="58" r="38" fill="#111624" />
      
      {/* Headband with specular highlight */}
      <path
        d="M36 60C36 46.7452 46.7452 36 60 36C73.2548 36 84 46.7452 84 60V70C84 73.3137 81.3137 76 78 76H76C73.7909 76 72 74.2091 72 72V60C72 57.7909 73.7909 56 76 56H80V60C80 48.9543 71.0457 40 60 40C48.9543 40 40 48.9543 40 60V56H44C46.2091 56 48 57.7909 48 60V72C48 74.2091 46.2091 76 44 76H42C38.6863 76 36 73.3137 36 70V60Z"
        fill="#F8FAFC"
      />
      {/* Illuminated Precision Drivers */}
      <rect x="33" y="56" width="13" height="22" rx="5" fill="url(#specularTeal)" stroke="#CCFBF1" strokeWidth="0.8" />
      <rect x="74" y="56" width="13" height="22" rx="5" fill="url(#specularTeal)" stroke="#CCFBF1" strokeWidth="0.8" />
      <circle cx="39.5" cy="67" r="3" fill="#FFFFFF" />
      <circle cx="80.5" cy="67" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function WatchIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none">
      <defs>
        <radialGradient id="glassGrad2" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#253248" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0B0E17" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      {/* Translucent Glass Pedestal */}
      <ellipse cx="60" cy="98" rx="44" ry="12" fill="url(#glassGrad2)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <circle cx="60" cy="58" r="46" fill="url(#glassGrad2)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      
      {/* Straps */}
      <rect x="50" y="20" width="20" height="20" rx="4" fill="#0D9488" />
      <rect x="50" y="76" width="20" height="20" rx="4" fill="#0D9488" />
      
      {/* Titanium Body & Sapphire Screen */}
      <rect x="40" y="36" width="40" height="46" rx="12" fill="#08090E" stroke="#475569" strokeWidth="2" />
      <rect x="44" y="40" width="32" height="38" rx="8" fill="#141926" />
      <circle cx="60" cy="59" r="12" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 2" />
      <text x="60" y="62" fontSize="9" fontWeight="bold" fill="#F8FAFC" textAnchor="middle" fontFamily="monospace">10:45</text>
      <circle cx="70" cy="46" r="2" fill="#10B981" />
    </svg>
  );
}

export function FoodProcessorIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none">
      <defs>
        <radialGradient id="glassGrad3" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#253248" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0B0E17" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="44" ry="12" fill="url(#glassGrad3)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <circle cx="60" cy="58" r="46" fill="url(#glassGrad3)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      
      {/* Motor & Stainless Steel Bowl */}
      <rect x="45" y="26" width="30" height="12" rx="4" fill="#F8FAFC" />
      <path d="M39 38H81L75 78H45L39 38Z" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
      <rect x="42" y="78" width="36" height="14" rx="4" fill="#0D9488" />
      <circle cx="60" cy="85" r="3" fill="#CCFBF1" />
      <path d="M54 53L66 63M66 53L54 63" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function StylerIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none">
      <defs>
        <radialGradient id="glassGrad4" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#253248" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0B0E17" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="44" ry="12" fill="url(#glassGrad4)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <circle cx="60" cy="58" r="46" fill="url(#glassGrad4)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      
      {/* 5-in-1 Styler wand */}
      <rect x="54" y="46" width="12" height="48" rx="6" fill="#08090E" stroke="#475569" strokeWidth="1.5" />
      <rect x="51" y="24" width="18" height="24" rx="6" fill="#F59E0B" />
      <circle cx="60" cy="62" r="3" fill="#0D9488" />
      <line x1="55" y1="30" x2="65" y2="30" stroke="#08090E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="55" y1="35" x2="65" y2="35" stroke="#08090E" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="55" y1="40" x2="65" y2="40" stroke="#08090E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
