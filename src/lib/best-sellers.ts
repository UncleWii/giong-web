import type { ImageSlug } from "./images";
import { getProduct, localizeProduct, productUrl } from "./products";
import { localize, type Lang } from "./lang";
import ui from "../content/i18n/pages.json";

export interface BestSellerSlide {
  id: string;
  name: string;
  kind: string;
  desc: string;
  specs: string[];
  /** Mặt trước của gói (cắt sát mép, nền trong suốt). */
  front: ImageSlug;
  /** Mặt hông của gói (cắt sát mép, nền trong suốt) — dùng chung cho các gói. */
  side: ImageSlug;
  bg: string;
  blob: string;
  ink: string;
  href: string;
  cta: string;
}

const base = [
  { id: "giong-gia", name: "GIÓNG GIẢ", kind: "House Blend · Robusta", front: "bag-front-giong-gia", bg: "#f6ecc6", blob: "#e3c44f", ink: "#3a2b05" },
  { id: "nang-can", name: "NĂNG CÁN", kind: "House Blend · Arabica", front: "bag-front-nang-can", bg: "#d9ece6", blob: "#7fb6a8", ink: "#12352e" },
] as const;

const fill = (t: string, key: string, value: string) => t.replace(`{${key}}`, value);

export function getBestSellerSlides(lang: Lang = "vi"): BestSellerSlide[] {
  const t = ui[lang].spin;
  return base.map((b) => {
    const p = localizeProduct(getProduct(b.id), lang);
    return {
      ...b,
      desc: t.desc[b.id],
      specs: [t.weight, fill(t.altitude, "v", p.altitude), t.process, fill(t.notes, "v", p.notes.join(", "))],
      side: "bag-side",
      href: localize(productUrl(b.id), lang),
      cta: fill(t.view, "name", getProduct(b.id).name),
    };
  });
}
