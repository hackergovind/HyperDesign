import { ArrowLeft } from 'lucide-react';

export function AuthBrand() {
  return (
    <div className="w-full flex items-center justify-between px-6 py-4 border-b border-white/10">
      <a href="/" className="flex items-center gap-2.5 text-[#efefe4] hover:opacity-80 transition">
        <svg
          aria-label="HyperDesign"
          fill="none"
          height="22"
          viewBox="0 0 176 26"
          width="150"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="2,4 20,13 2,22" fill="currentColor" />
          <text
            x="29"
            y="19.5"
            fill="currentColor"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="21"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            HyperDesign
          </text>
        </svg>
      </a>
      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to landing
      </a>
    </div>
  );
}
