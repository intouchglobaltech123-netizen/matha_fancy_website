/** One family of line icons, drawn on a 24 grid with the same stroke. */
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const SearchIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-6 shrink-0" {...line}><circle cx="10.5" cy="10.5" r="6.75" /><path d="m15.5 15.5 5.2 5.2" /></svg>;
export const TrayIcon = () => <svg viewBox="0 0 24 24" aria-hidden className="size-7 shrink-0" {...line}><path d="M2 13.5h20c0 3.4-4.5 6-10 6s-10-2.600-10-6Z" /><circle cx="12" cy="8.500" r="3.800" /><path d="M12 6.800c1 .9 1 2.400 0 3.300-1-.9-1-2.400 0-3.300Z" /></svg>;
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
