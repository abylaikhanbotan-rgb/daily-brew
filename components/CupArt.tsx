interface CupArtProps { color: string; label: string }

/** Cropped illustration used instead of photos (swap for next/image photos if desired). */
export default function CupArt({ color, label }: CupArtProps) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" className="card-art h-full w-full">
      <rect width="200" height="140" fill="#F3E7D3" />
      <circle cx="100" cy="150" r="90" fill={color} opacity="0.18" />
      <path d="M55 60h90v26a45 45 0 0 1-90 0z" fill={color} />
      <path d="M145 68h12a14 14 0 0 1 0 28h-16" fill="none" stroke={color} strokeWidth="7" />
      <ellipse cx="100" cy="60" rx="45" ry="7" fill="#fff" opacity="0.35" />
      <path d="M85 40q-8-12 0-22M105 40q-8-12 0-22" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
