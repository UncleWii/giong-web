// Ngôn ngữ của web: vi (mặc định) / en / ko / ru / ja. Mỗi ngôn ngữ một đường dẫn riêng: /…, /en/…, /ko/…, /ru/…, /ja/….
// Tiếng Nga và tiếng Nhật mới có ở một số trang (xem RU_PATHS, JA_PATHS và storeLangPaths); trang chưa có thì link dẫn sang bản tiếng Anh.
// Trang nào đã có bản dịch thì khai ở đây; header, chân trang, nút chọn ngôn ngữ và hreflang đều đọc từ file này.
export type Lang = "vi" | "en" | "ko" | "ru" | "ja";
/** Ngôn ngữ có đủ mọi trang chính (trang chủ, farm, cửa hàng, mua sỉ). */
export type CoreLang = Exclude<Lang, "ru" | "ja">;
export type Alternates = Partial<Record<Lang, string>>;

export const LANGS: Lang[] = ["vi", "en", "ko", "ru", "ja"];

type Paths = Record<CoreLang, string> & { ru?: string; ja?: string };

/** Đường dẫn các bản ngôn ngữ của từng quán (khoá = slug trang tiếng Việt). Quán chưa có thì không có mục. */
export const storeLangPaths: Record<string, Paths> = {
  "nha-trang-tran-hung-dao": {
    vi: "/cua-hang/nha-trang-tran-hung-dao/",
    en: "/en/cua-hang/nha-trang/",
    ko: "/ko/cua-hang/nha-trang/",
    ru: "/ru/cua-hang/nha-trang/",
  },
  "hoi-an-nguyen-thai-hoc": {
    vi: "/cua-hang/hoi-an-nguyen-thai-hoc/",
    en: "/en/cua-hang/hoi-an/",
    ko: "/ko/cua-hang/hoi-an/",
    ru: "/ru/cua-hang/hoi-an/",
    ja: "/ja/cua-hang/hoi-an/",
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

/** Trang có đường dẫn giống nhau ở mọi ngôn ngữ (chỉ thêm /en, /ko, /ru phía trước). */
const SAME_PATH = [/^\/$/, /^\/farm-xuong-rang\/$/, /^\/cua-hang\/$/, /^\/ngua-o\/$/, /^\/menu\/$/, /^\/cau-chuyen-giong\/$/, /^\/san-pham\/$/, /^\/san-pham\/[^/]+\/$/];

/** Trang trong số đó đã có bản tiếng Nga. */
const RU_PATHS = [/^\/menu\/$/, /^\/cau-chuyen-giong\/$/, /^\/san-pham\/$/, /^\/san-pham\/[^/]+\/$/];

/** Trang trong số đó đã có bản tiếng Nhật. */
const JA_PATHS = [/^\/$/, /^\/farm-xuong-rang\/$/, /^\/menu\/$/, /^\/cau-chuyen-giong\/$/, /^\/san-pham\/$/, /^\/san-pham\/[^/]+\/$/];

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

/** Các bản ngôn ngữ của một trang, tính từ đường dẫn tiếng Việt. Trang chưa có bản dịch → undefined. */
export function alternatesFor(viPath: string): Paths | undefined {
  const path = withSlash(viPath);
  const store = Object.values(storeLangPaths).find((s) => s.vi === path);
  if (store) return store;
  if (!SAME_PATH.some((re) => re.test(path))) return undefined;
  const ru = RU_PATHS.some((re) => re.test(path)) ? { ru: `/ru${path}` } : {};
  const ja = JA_PATHS.some((re) => re.test(path)) ? { ja: `/ja${path}` } : {};
  return { vi: path, en: `/en${path}`, ko: `/ko${path}`, ...ru, ...ja };
}

/** Đổi link tiếng Việt sang link cùng trang ở ngôn ngữ đang xem (giữ #…, ?…). Trang chưa có bản tiếng Nga / Nhật thì
 * sang bản tiếng Anh; chưa có bản dịch nào thì giữ link tiếng Việt. */
export function localize(href: string, lang: Lang): string {
  if (lang === "vi" || !href.startsWith("/")) return href;
  const [, path, suffix] = href.match(/^([^?#]*)(.*)$/)!;
  const alt = alternatesFor(path);
  return alt ? (alt[lang] ?? alt.en) + suffix : href;
}
