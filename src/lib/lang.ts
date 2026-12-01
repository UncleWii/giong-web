// Ngôn ngữ của web: vi (mặc định) / en / ko. Mỗi ngôn ngữ một đường dẫn riêng: /…, /en/…, /ko/….
// Trang nào đã có bản dịch thì khai ở đây; header, chân trang, nút chọn ngôn ngữ và hreflang đều đọc từ file này.
export type Lang = "vi" | "en" | "ko";
export type Alternates = Partial<Record<Lang, string>>;

export const LANGS: Lang[] = ["vi", "en", "ko"];

/** Đường dẫn các bản ngôn ngữ của từng quán (khoá = slug trang tiếng Việt). Quán chưa có thì không có mục. */
export const storeLangPaths: Record<string, Record<Lang, string>> = {
  "nha-trang-tran-hung-dao": {
    vi: "/cua-hang/nha-trang-tran-hung-dao/",
    en: "/en/cua-hang/nha-trang/",
    ko: "/ko/cua-hang/nha-trang/",
  },
  "hoi-an-nguyen-thai-hoc": {
    vi: "/cua-hang/hoi-an-nguyen-thai-hoc/",
    en: "/en/cua-hang/hoi-an/",
    ko: "/ko/cua-hang/hoi-an/",
  },
  "ha-noi-hang-thung": {
    vi: "/cua-hang/ha-noi-hang-thung/",
    en: "/en/cua-hang/hang-thung/",
    ko: "/ko/cua-hang/hang-thung/",
  },
  "sai-gon-nguyen-du": {
    vi: "/cua-hang/sai-gon-nguyen-du/",
    en: "/en/cua-hang/57-nguyen-du/",
    ko: "/ko/cua-hang/57-nguyen-du/",
  },
  "sai-gon-diamond-plaza": {
    vi: "/cua-hang/sai-gon-diamond-plaza/",
    en: "/en/cua-hang/diamond-plaza/",
    ko: "/ko/cua-hang/diamond-plaza/",
  },
};

/** Trang có đường dẫn giống nhau ở cả 3 ngôn ngữ (chỉ thêm /en, /ko phía trước). */
const SAME_PATH = [/^\/$/, /^\/farm-xuong-rang\/$/, /^\/cua-hang\/$/, /^\/ngua-o\/$/, /^\/menu\/$/, /^\/cau-chuyen-giong\/$/, /^\/san-pham\/$/, /^\/san-pham\/[^/]+\/$/];

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/** Các bản ngôn ngữ của một trang, tính từ đường dẫn tiếng Việt. Trang chưa có bản dịch → undefined. */
export function alternatesFor(viPath: string): Record<Lang, string> | undefined {
  const path = withSlash(viPath);
  const store = Object.values(storeLangPaths).find((s) => s.vi === path);
  if (store) return store;
  if (!SAME_PATH.some((re) => re.test(path))) return undefined;
  return { vi: path, en: `/en${path}`, ko: `/ko${path}` };
}

/** Đổi link tiếng Việt sang link cùng trang ở ngôn ngữ đang xem (giữ #…, ?…). Chưa có bản dịch thì giữ link tiếng Việt. */
export function localize(href: string, lang: Lang): string {
  if (lang === "vi" || !href.startsWith("/")) return href;
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/)!;
  const alt = alternatesFor(path);
  return alt ? alt[lang] + suffix : href;
}
