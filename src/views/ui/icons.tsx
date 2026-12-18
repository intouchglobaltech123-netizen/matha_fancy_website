/** One family of line icons, drawn on a 24 grid with the same stroke. */
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const SearchIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6 shrink-0" {...line}><circle cx="10.5" cy="10.5" r="6.75" /><path d="m15.5 15.5 5.2 5.2" /></svg>;
/** A cut stone resting on a tray. */
export const TrayIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-7 shrink-0" {...line}><path d="M8.200 3h7.600l2.700 3.600L12 14.200 5.500 6.600Z" fill="currentColor" fillOpacity="0.18" /><path d="M5.500 6.600h13M9.600 6.600 12 14M14.400 6.600 12 14M8.200 3l1.400 3.600L12 3l2.400 3.600L15.800 3" strokeWidth="1.100" /><path d="M1.800 14.500c.5 3.900 2.100 5.700 5 5.700h10.400c2.900 0 4.500-1.800 5-5.700" strokeWidth="1.700" /><path d="M6.500 17.300h11" strokeWidth="1.100" /></svg>;
export const CloseIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6" {...line}><path d="m5 5 14 14M19 5 5 19" /></svg>;
export const MenuIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6" {...line}><path d="M3 6.500h18M3 12h13M3 17.500h18" /></svg>;
export const EyeIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6" {...line}><path d="M2 12c2.700-4.300 6-6.500 10-6.500s7.300 2.200 10 6.500c-2.700 4.300-6 6.500-10 6.500S4.700 16.300 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
export const ShareIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-5" {...line}><path d="M12 15V3m0 0L7.500 7.500M12 3l4.500 4.500M5 12v8.500h14V12" /></svg>;
export const VanIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-9 shrink-0" {...line}><path d="M1.500 5.500h12.500v11H1.500zM14 9.500h4.500l4 3.700v3.300H14" /><circle cx="6" cy="17.500" r="2" /><circle cx="18" cy="17.500" r="2" /></svg>;
export const CashIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-9 shrink-0" {...line}><path d="M2 6h20v12H2z" /><path d="M9 9h6M9 11.500h6M9 9c4.500 0 4.500 5 0 5l4 3" /></svg>;
export const ChatIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-9 shrink-0" {...line}><path d="M4 20.500l1.300-4.300A8.500 8.500 0 1 1 8.500 19Z" /><path d="m8.500 11.800 2.500 2.500 4.800-5" /></svg>;
export const ShopIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-9 shrink-0" {...line}><path d="M3.500 10v10.500h17V10M2 9.500l2.500-6h15l2.500 6c0 2.400-3.300 2.400-3.300 0 0 2.400-3.400 2.400-3.400 0 0 2.400-3.300 2.400-3.300 0 0 2.400-3.300 2.400-3.300 0 0 2.400-3.400 2.400-3.400 0 0 2.400-3.300 2.400-3.300 0ZM9.500 20.500V15h5v5.500" /></svg>;
export const HeartIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6" {...line}><path d="M12 20.500 3.800 12.200a5 5 0 0 1 0-7 4.900 4.900 0 0 1 7 0L12 6.400l1.200-1.200a4.900 4.900 0 0 1 7 0 5 5 0 0 1 0 7Z" /></svg>;
export const PersonIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6" {...line}><circle cx="12" cy="8" r="4.250" /><path d="M3.800 20.500c.8-4.200 4-6.300 8.200-6.300s7.400 2.100 8.200 6.300" /></svg>;
