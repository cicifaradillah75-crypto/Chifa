import React from 'react';

interface EmblemProps {
  silaNumber: number; // 0 = Garuda/Perisai, 1..5 = Sila 1..5
  className?: string;
}

export const SilaEmblem: React.FC<EmblemProps> = ({ silaNumber, className = 'w-14 h-14' }) => {
  switch (silaNumber) {
    case 1:
      // Bintang Emas pada perisai hitam
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Lambang Sila 1: Bintang Emas">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#1E293B"
            stroke="#F59E0B"
            strokeWidth="3"
          />
          <polygon
            points="40,20 45.6,32.2 59,33.8 49,43 51.8,56.2 40,49.6 28.2,56.2 31,43 21,33.8 34.4,32.2"
            fill="#FBBF24"
            stroke="#FEF08A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      // Rantai Emas pada dasar merah
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Lambang Sila 2: Rantai Emas">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#DC2626"
            stroke="#FBBF24"
            strokeWidth="3"
          />
          <circle cx="40" cy="24" r="6" fill="none" stroke="#FDE047" strokeWidth="3.2" />
          <rect x="46" y="29" width="10" height="10" rx="2" fill="none" stroke="#FDE047" strokeWidth="3.2" />
          <circle cx="48" cy="48" r="6" fill="none" stroke="#FDE047" strokeWidth="3.2" />
          <rect x="30" y="47" width="10" height="10" rx="2" fill="none" stroke="#FDE047" strokeWidth="3.2" />
          <circle cx="29" cy="36" r="6" fill="none" stroke="#FDE047" strokeWidth="3.2" />
        </svg>
      );
    case 3:
      // Pohon Beringin pada dasar putih
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Lambang Sila 3: Pohon Beringin">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#FFFFFF"
            stroke="#059669"
            strokeWidth="3"
          />
          <path d="M36 42 H44 L47 59 H33 Z" fill="#78350F" />
          <path d="M29 44 L29 53 M51 44 L51 53" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="31" r="14" fill="#10B981" />
          <circle cx="29" cy="35" r="9" fill="#059669" />
          <circle cx="51" cy="35" r="9" fill="#059669" />
          <circle cx="40" cy="25" r="10" fill="#34D399" />
        </svg>
      );
    case 4:
      // Kepala Banteng pada dasar merah
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Lambang Sila 4: Kepala Banteng">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#B91C1C"
            stroke="#FBBF24"
            strokeWidth="3"
          />
          {/* Horns */}
          <path
            d="M27 32 C19 25 22 18 28 20 C26 24 28 28 32 30 Z"
            fill="#F8FAFC"
          />
          <path
            d="M53 32 C61 25 58 18 52 20 C54 24 52 28 48 30 Z"
            fill="#F8FAFC"
          />
          {/* Head */}
          <path
            d="M28 31 C28 26 52 26 52 31 L50 48 C48 54 32 54 30 48 Z"
            fill="#1E293B"
            stroke="#F8FAFC"
            strokeWidth="1.5"
          />
          <circle cx="34" cy="37" r="2.2" fill="#F8FAFC" />
          <circle cx="46" cy="37" r="2.2" fill="#F8FAFC" />
          <ellipse cx="40" cy="48" rx="6" ry="3.5" fill="#475569" />
        </svg>
      );
    case 5:
      // Padi dan Kapas pada dasar putih
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Lambang Sila 5: Padi dan Kapas">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#FFFFFF"
            stroke="#1D4ED8"
            strokeWidth="3"
          />
          {/* Padi (Kiri, Kuning Emas) */}
          <path d="M35 58 Q25 42 29 22" fill="none" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="26" cy="27" rx="3.2" ry="2" transform="rotate(-30 26 27)" fill="#F59E0B" />
          <ellipse cx="25" cy="34" rx="3.2" ry="2" transform="rotate(-25 25 34)" fill="#F59E0B" />
          <ellipse cx="26" cy="41" rx="3.2" ry="2" transform="rotate(-20 26 41)" fill="#F59E0B" />
          <ellipse cx="29" cy="48" rx="3.2" ry="2" transform="rotate(-15 29 48)" fill="#F59E0B" />
          {/* Kapas (Kanan, Putih & Hijau) */}
          <path d="M45 58 Q55 42 51 22" fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="52" cy="26" r="4.2" fill="#F1F5F9" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="54" cy="35" r="4.2" fill="#F1F5F9" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="52" cy="44" r="4.2" fill="#F1F5F9" stroke="#10B981" strokeWidth="1.8" />
        </svg>
      );
    default:
      // Perisai Pancasila Lengkap
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Perisai Pancasila">
          <path
            d="M14 14 H66 V42 C66 58 40 70 40 70 C40 70 14 58 14 42 Z"
            fill="#DC2626"
            stroke="#F59E0B"
            strokeWidth="3.5"
          />
          <line x1="40" y1="14" x2="40" y2="70" stroke="#F59E0B" strokeWidth="2.2" />
          <line x1="14" y1="39" x2="66" y2="39" stroke="#F59E0B" strokeWidth="2.2" />
          <path d="M16 40 H39 V55 C28 52 19 46 16 40 Z" fill="#FFFFFF" />
          <path d="M41 16 H64 V38 H41 Z" fill="#FFFFFF" />
          <rect x="29" y="29" width="22" height="22" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
          <polygon
            points="40,33 42.2,37.8 47.4,38.4 43.5,42 44.5,47.2 40,44.6 35.5,47.2 36.5,42 32.6,38.4 37.8,37.8"
            fill="#FBBF24"
          />
        </svg>
      );
  }
};
