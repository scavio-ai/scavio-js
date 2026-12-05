import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  Scavio,
  COLES_TIMEOUT,
  COLES_STORES_TIMEOUT,
  WOOLWORTHS_TIMEOUT,
  WOOLWORTHS_SLOW_TIMEOUT,
  BUNNINGS_TIMEOUT,
  BUNNINGS_SLOW_TIMEOUT,
  TESCO_TIMEOUT,
  SAINSBURYS_TIMEOUT,
  ASDA_TIMEOUT,
  ASDA_SLOW_TIMEOUT,
  MARKTPLAATS_TIMEOUT,
} from "../../src/index.js";

type NsName = "coles" | "woolworths" | "bunnings" | "tesco" | "sainsburys" | "asda" | "marktplaats";
type Row = [ns: NsName, method: string, args: Record<string, unknown>, path: string, timeout: number];

const P = (ns: string, seg: string) => `/api/v1/${ns}/${seg}`;
const ENDPOINTS: Row[] = [
  ["coles", "search", { query: "milk" }, P("coles", "search"), 120_000],
  ["coles", "search", { query: "milk", sort: "price_asc", special: "half_price", page: 2, store_id: 313 }, P("coles", "search"), 120_000],
  ["coles", "product", { product_id: 8150288, store_id: "313" }, P("coles", "product"), 120_000],
  ["coles", "category", { category: "dairy-eggs-fridge/milk", sort: "best_selling" }, P("coles", "category"), 120_000],
  ["coles", "categories", { category: "dairy-eggs-fridge" }, P("coles", "categories"), 120_000],
  ["coles", "specials", { type: "multibuy", page: 3 }, P("coles", "specials"), 120_000],
  ["coles", "brand", { brand: 3308789130, special: "multibuy" }, P("coles", "brand"), 120_000],
  ["coles", "store", { store_id: 313 }, P("coles", "store"), 120_000],
  ["coles", "stores", { location: "2000", coles_only: true }, P("coles", "stores"), 180_000],
  ["woolworths", "search", { query: "milk", page: 2, sort: "unit_price_asc" }, P("woolworths", "search"), 120_000],
  ["woolworths", "product", { stockcode: 88436 }, P("woolworths", "product"), 120_000],
  ["woolworths", "categories", { category_id: "1_6E4F4E4" }, P("woolworths", "categories"), 120_000],
  ["woolworths", "category", { category_id: "1_223D9D6", sort: "price_asc" }, P("woolworths", "category"), 180_000],
  ["woolworths", "specials", { type: "half_price" }, P("woolworths", "specials"), 180_000],
  ["woolworths", "suggestions", { query: "tim t" }, P("woolworths", "suggestions"), 120_000],
  ["woolworths", "stores", { suburb: "Fremantle", max: 5, facility: "click_and_collect" }, P("woolworths", "stores"), 120_000],
  ["woolworths", "store", { store_no: "8964" }, P("woolworths", "store"), 120_000],
  ["woolworths", "storeStock", { stockcode: 208064, postcode: "6160" }, P("woolworths", "store-stock"), 180_000],
  ["woolworths", "reviews", { stockcode: 88436, page: 2 }, P("woolworths", "reviews"), 120_000],
  ["bunnings", "search", { query: "cordless drill", brand: "Ozito", store_id: "2435", offer: "Bulk Pack" }, P("bunnings", "search"), 120_000],
  ["bunnings", "product", { item_number: "8032174", store_id: "2325" }, P("bunnings", "product"), 120_000],
  ["bunnings", "stock", { item_number: "8032174", store_ids: ["6400", "2435", "2325"] }, P("bunnings", "stock"), 120_000],
  ["bunnings", "category", { category: "/tools/power-tools/drills", sort: "price_asc" }, P("bunnings", "category"), 120_000],
  ["bunnings", "categories", { country: "nz" }, P("bunnings", "categories"), 120_000],
  ["bunnings", "brand", { brand: "ozito-pxc", page: 2 }, P("bunnings", "brand"), 120_000],
  ["bunnings", "specials", { offer: "Redemption Offer", category: "/tools/power-tools" }, P("bunnings", "specials"), 120_000],
  ["bunnings", "store", { store_id: "2435" }, P("bunnings", "store"), 120_000],
  ["bunnings", "stores", { latitude: -33.8688, longitude: 151.2093, limit: 5 }, P("bunnings", "stores"), 180_000],
  ["bunnings", "reviews", { item_number: "0299323", page: 2 }, P("bunnings", "reviews"), 180_000],
  ["bunnings", "suggestions", { query: "pressure wa" }, P("bunnings", "suggestions"), 180_000],
  ["tesco", "search", { query: "semi skimmed milk", count: 48, sort: "price_asc" }, P("tesco", "search"), 120_000],
  ["tesco", "product", { product_id: "284384444" }, P("tesco", "product"), 120_000],
  ["tesco", "category", { category: "fresh-food/fresh-fruit", country: "ie" }, P("tesco", "category"), 120_000],
  ["tesco", "categories", { country: "ie" }, P("tesco", "categories"), 120_000],
  ["tesco", "offers", { clubcard_only: true, page: 2 }, P("tesco", "offers"), 120_000],
  ["tesco", "offer", { promotion_id: "103531952", country: "ie" }, P("tesco", "offer"), 120_000],
  ["tesco", "stores", { query: "M1 1AE", radius: 5, offset: 10 }, P("tesco", "stores"), 120_000],
  ["sainsburys", "search", { query: "semi skimmed milk", page_size: 60, offers_only: true }, P("sainsburys", "search"), 120_000],
  ["sainsburys", "product", { product_uid: 7327949 }, P("sainsburys", "product"), 120_000],
  ["sainsburys", "reviews", { product_uid: "357937", page: 2 }, P("sainsburys", "reviews"), 120_000],
  ["sainsburys", "categories", {}, P("sainsburys", "categories"), 120_000],
  ["sainsburys", "category", { category: "1019342", sort: "rating" }, P("sainsburys", "category"), 120_000],
  ["sainsburys", "offers", { promotion_id: "10779119" }, P("sainsburys", "offers"), 120_000],
  ["sainsburys", "stores", { lat: 51.5014, lng: -0.1419, page: 2 }, P("sainsburys", "stores"), 120_000],
  ["sainsburys", "store", { code: "0009" }, P("sainsburys", "store"), 120_000],
  ["sainsburys", "trending", {}, P("sainsburys", "trending"), 120_000],
  ["asda", "search", { query: "semi skimmed milk", sort: "unit_price_asc" }, P("asda", "search"), 180_000],
  ["asda", "product", { product_id: "165468" }, P("asda", "product"), 120_000],
  ["asda", "category", { category: "chilled-food/milk-butter-cream-eggs/fresh-milk" }, P("asda", "category"), 180_000],
  ["asda", "categories", { department_id: "1215339432024" }, P("asda", "categories"), 120_000],
  ["asda", "offers", { type: "rollback", page: 2 }, P("asda", "offers"), 180_000],
  ["asda", "stores", { postcode: "LS11 5AD", radius: 10 }, P("asda", "stores"), 120_000],
  ["asda", "store", { store: "wales/cardiff/capital-retail-park-leckwith-road" }, P("asda", "store"), 120_000],
  ["asda", "fuelPrices", { postcode: "CF10 1EP", offset: 20 }, P("asda", "fuel-prices"), 120_000],
  ["marktplaats", "search", { query: "iphone 13", site: "2dehands.be", condition: "used", attribute_ids: [34], price_min: 50, postcode: "3511AB", distance_km: 10, sort: "newest" }, P("marktplaats", "search"), 120_000],
  ["marktplaats", "browse", { category: "fietsen-en-brommers", subcategory: "fietsen-dames-damesfietsen", filter_value_id: 3408 }, P("marktplaats", "browse"), 120_000],
  ["marktplaats", "listing", { id: "m2473524999" }, P("marktplaats", "listing"), 120_000],
  ["marktplaats", "seller", { seller_id: 19190757 }, P("marktplaats", "seller"), 120_000],
  ["marktplaats", "sellerListings", { seller_id: "19190757", page: 2 }, P("marktplaats", "seller-listings"), 120_000],
  ["marktplaats", "categories", { category_id: 445, site: "2ememain.be" }, P("marktplaats", "categories"), 120_000],
  ["marktplaats", "suggestions", { prefix: "fatb" }, P("marktplaats", "suggestions"), 120_000],
  ["marktplaats", "priceGuide", { query: "playstation 5" }, P("marktplaats", "price-guide"), 120_000],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("batch 12 namespaces: coles, woolworths, bunnings, tesco, sainsburys, asda, marktplaats", () => {
  let client: Scavio;

  beforeEach(() => {
    client = new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50 });
    vi.stubGlobal("fetch", vi.fn());
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {} }),
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const body = () =>
    JSON.parse((vi.mocked(fetch).mock.calls[0]![1] as RequestInit).body as string);

  it.each(ENDPOINTS)("%s.%s posts its body", async (ns, method, args, path) => {
    await (client[ns] as unknown as Ns)[method]!(args);
    const call = vi.mocked(fetch).mock.calls[0]!;
    expect(call[0]).toBe(`https://api.scavio.dev${path}`);
    expect((call[1] as RequestInit).method).toBe("POST");
    expect(body()).toEqual(args);
  });

  it("optional-options methods post an empty body", async () => {
    await client.sainsburys.trending();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/sainsburys/trending");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = (ns: NsName) =>
      Object.getOwnPropertyNames(Object.getPrototypeOf(client[ns]))
        .filter((m) => m !== "constructor" && m !== "post")
        .sort();
    expect(methods("coles")).toEqual(
      ["brand", "categories", "category", "product", "search", "specials", "store", "stores"],
    );
    expect(methods("woolworths")).toEqual([
      "categories",
      "category",
      "product",
      "reviews",
      "search",
      "specials",
      "store",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    expect(methods("bunnings")).toEqual([
      "brand",
      "categories",
      "category",
      "product",
      "reviews",
      "search",
      "specials",
      "stock",
      "store",
      "stores",
      "suggestions",
    ]);
    expect(methods("tesco")).toEqual(["categories", "category", "offer", "offers", "product", "search", "stores"]);
    expect(methods("sainsburys")).toEqual(
      ["categories", "category", "offers", "product", "reviews", "search", "store", "stores", "trending"],
    );
    expect(methods("asda")).toEqual(
      ["categories", "category", "fuelPrices", "offers", "product", "search", "store", "stores"],
    );
    expect(methods("marktplaats")).toEqual(
      ["browse", "categories", "listing", "priceGuide", "search", "seller", "sellerListings", "suggestions"],
    );
  });

  it("timeouts", () => {
    expect(COLES_TIMEOUT).toBe(120_000);
    expect(COLES_STORES_TIMEOUT).toBe(180_000);
    expect(WOOLWORTHS_TIMEOUT).toBe(120_000);
    expect(WOOLWORTHS_SLOW_TIMEOUT).toBe(180_000);
    expect(BUNNINGS_TIMEOUT).toBe(120_000);
    expect(BUNNINGS_SLOW_TIMEOUT).toBe(180_000);
    expect(TESCO_TIMEOUT).toBe(120_000);
    expect(SAINSBURYS_TIMEOUT).toBe(120_000);
    expect(ASDA_TIMEOUT).toBe(120_000);
    expect(ASDA_SLOW_TIMEOUT).toBe(180_000);
    expect(MARKTPLAATS_TIMEOUT).toBe(120_000);
  });

  it.each(ENDPOINTS.filter((r, i, all) => all.findIndex((x) => x[0] === r[0] && x[1] === r[1]) === i))(
    "%s.%s raises the request timeout, never lowers it",
    async (ns, method, args, _path, timeout) => {
      const spy = vi.spyOn(globalThis, "setTimeout");
      const delays = () => spy.mock.calls.map((c) => c[1]);
      const call = (c: Scavio) => (c[ns] as unknown as Ns)[method]!(args);

      await call(client);
      expect(delays()).toContain(timeout);

      spy.mockClear();
      await call(new Scavio({ apiKey: "sk_test", maxRequestsPerSecond: 50, timeout: 400_000 }));
      expect(delays()).toContain(400_000);
      expect(delays()).not.toContain(timeout);
    },
  );
});
