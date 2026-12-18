import { formatPrice } from "@/lib/format";

export const Price = ({ value }: { value: number }) => <span className="tabular-nums">{formatPrice(value)}</span>;
