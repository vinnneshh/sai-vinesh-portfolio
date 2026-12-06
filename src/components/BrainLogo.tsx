import React from 'react';

interface BrainLogoProps {
  className?: string;
}

export const BrainLogo: React.FC<BrainLogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Recognizable anatomical side-profile cerebrum silhouette */}
      <path
        d="M21 43.5C15.2 43.5 11 39.2 11 33.4C11 29.8 12.7 26.8 15.1 25C14.7 23.4 15.1 21 16.8 19.1C18.6 17.1 21.3 16.4 23.5 16.8C25.4 14 29 12.5 33 12.8C37.2 13.1 40.5 15.2 42.3 18.2C45.3 18.2 48.2 19.8 50 22.6C51.9 25.5 52 29.2 50.6 32.1C52.6 34.4 53.1 37.8 51.6 40.6C50.1 43.4 47 45 43.7 44.6C41.8 46.1 39.2 46.7 36.7 46.1C34.8 45.7 33.2 44.6 32 43.4C29.7 44.6 26.8 44.9 24.4 44.1C23.3 43.7 22.1 43.5 21 43.5Z"
        stroke="#141413"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tucked cerebellum at posterior base + subtle brain stem curve */}
      <path
        d="M36.5 46.2C37.5 49.4 40.6 51.5 44 51C47.2 50.5 49.5 47.8 49.5 44.5"
        stroke="#141413"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.5 44.2C33.8 47.8 33.2 51 31.8 53.5"
        stroke="#141413"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Distinct anatomical gyri & sulci folds */}
      <path
        d="M17.5 25.5C20.5 24.5 23.5 26 24.2 28.8C24.8 31.2 22.6 33.5 19.8 33.5"
        stroke="#141413"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M25.5 19C25 22.2 27.6 24.5 30.8 24.2C33.8 23.9 35.6 21.4 35 18.5"
        stroke="#141413"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M41.5 20.5C39.2 22.2 38.8 25.5 40.8 27.5C42.6 29.3 45.8 29 47.5 27"
        stroke="#141413"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M28.5 34.5C31.5 32.8 35.8 33.2 37.8 36C39.5 38.4 38.4 41.4 35.5 42.2"
        stroke="#141413"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <path
        d="M43 33.5C45.4 33.8 47.4 35.8 47 38.4C46.7 40.6 44.5 41.8 42.2 41.4"
        stroke="#141413"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />

      {/* Continuous flowing neural thought pathways along the cortex */}
      <path
        d="M16 33.5C19.5 32.5 23 30 26.5 28.5C30 27 33 28.5 35.5 31C38 33.5 41.5 34 46.5 32"
        stroke="#2563EB"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="animate-neural-flow"
      />
      <path
        d="M24 21.5C27.5 24 31.5 24.5 35 22.5C38.5 20.5 42 22.5 43.5 26.5"
        stroke="#D9482B"
        strokeWidth="1.55"
        strokeLinecap="round"
        className="animate-neural-flow-delayed"
      />

      {/* Synaptic thought nodes */}
      <circle cx="26.5" cy="28.5" r="1.9" fill="#2563EB" className="animate-synapse" />
      <circle cx="35.5" cy="31" r="1.8" fill="#141413" />
      <circle cx="35" cy="22.5" r="1.7" fill="#D9482B" className="animate-synapse" />
      <circle cx="44" cy="33.5" r="1.6" fill="#2563EB" />
    </svg>
  );
};
