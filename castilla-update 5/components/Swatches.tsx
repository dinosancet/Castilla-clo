import Link from "next/link";
import type { Variant } from "@/lib/catalog";

/** Small colour dots. With `link`, each dot links to that colour's product page. */
export default function Swatches({ variants, current, link = false, max = 6 }: { variants: Variant[]; current: string; link?: boolean; max?: number }) {
  if (variants.length < 2) return null;
  const shown = variants.slice(0, max);
  const more = variants.length - shown.length;
  return (
    <div className={`swatches${link ? " big" : ""}`} aria-label={`${variants.length} Farben`}>
      {shown.map((v) => {
        const cls = `sw${v.id === current ? " on" : ""}${v.inStock ? "" : " out"}`;
        const style = { background: v.color } as React.CSSProperties;
        const label = `${v.colorName || "Farbe"}${v.inStock ? "" : ", ausverkauft"}`;
        return link ? (
          <Link key={v.id} href={`/produkt/${v.id}`} className={cls} style={style} title={label} aria-label={label} aria-current={v.id === current ? "true" : undefined} scroll={false} />
        ) : (
          <span key={v.id} className={cls} style={style} title={label} />
        );
      })}
      {more > 0 ? <span className="more">+{more}</span> : null}
    </div>
  );
}
