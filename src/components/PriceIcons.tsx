/**
 * Small line drawings for the price list, in the counter drawing's hairline style (SetupDiagram):
 * a 1.6 stroke, rounded joins, the accent for the part that matters. 40 x 40, decorative.
 */
type P = { size?: number };
const frame = (size: number, children: React.ReactNode) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false"
    stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** A certificate with a seal: the licence. */
export const LicenceArt = ({ size = 40 }: P) =>
  frame(size, <>
    <rect x="6" y="7" width="28" height="21" rx="2" />
    <path d="M11 13h18M11 17.5h12" />
    <circle cx="27" cy="25" r="4.5" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" />
    <path d="M24.5 29l-1.5 5 4-2 4 2-1.5-5" stroke="var(--accent)" />
  </>);

/** The mini PC box from the counter drawing. */
export const MiniPcArt = ({ size = 40 }: P) =>
  frame(size, <>
    <rect x="5" y="15" width="30" height="12" rx="3" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" />
    <path d="M10 21h7" />
    <circle cx="30" cy="21" r="1.2" fill="currentColor" stroke="none" />
    <path d="M8 31h24" opacity="0.5" />
  </>);

/** A toolbox: installation. */
export const InstallArt = ({ size = 40 }: P) =>
  frame(size, <>
    <rect x="6" y="15" width="28" height="16" rx="2" />
    <path d="M15 15v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
    <path d="M6 22h28" />
    <rect x="17.5" y="20" width="5" height="4" rx="1" stroke="var(--accent)" />
  </>);

/** The counter set: terminal, drawer and printer, as in the drawing. */
export const EquipmentArt = ({ size = 40 }: P) =>
  frame(size, <>
    <rect x="9" y="6" width="16" height="11" rx="1.5" strokeDasharray="3 2.5" />
    <path d="M17 17v3" />
    <rect x="6" y="20" width="22" height="7" rx="1.5" strokeDasharray="3 2.5" />
    <rect x="29" y="18" width="7" height="9" rx="1.5" strokeDasharray="3 2.5" />
    <path d="M3 30h34" />
  </>);

/** A headset: phone support. */
export const HeadsetArt = ({ size = 40 }: P) =>
  frame(size, <>
    <path d="M9 23v-4a11 11 0 0 1 22 0v4" />
    <rect x="6" y="21" width="6" height="9" rx="2" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" />
    <rect x="28" y="21" width="6" height="9" rx="2" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" />
    <path d="M31 30c0 3-3 4-7 4h-2" />
  </>);

/** Two buildings joined: a chain of premises. */
export const ChainArt = ({ size = 40 }: P) =>
  frame(size, <>
    <path d="M5 33V15l8-5 8 5v18" />
    <path d="M21 33V19l7-4 7 4v14" stroke="var(--accent)" fill="color-mix(in srgb, var(--accent) 12%, transparent)" />
    <path d="M10 33v-6h6v6M25 33v-5h6v5" />
    <path d="M3 33h34" />
  </>);
