import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  Scavio,
  CDISCOUNT_TIMEOUT,
  CDISCOUNT_SLOW_TIMEOUT,
  OTTO_TIMEOUT,
  MEDIAMARKT_TIMEOUT,
  FNAC_TIMEOUT,
  DARTY_TIMEOUT,
  CURRYS_TIMEOUT,
  PCCOMPONENTES_TIMEOUT,
  ALBERTHEIJN_TIMEOUT,
  JUMBO_TIMEOUT,
  JBHIFI_TIMEOUT,
  JBHIFI_SLOW_TIMEOUT,
  ELCORTEINGLES_TIMEOUT,
  BIGW_TIMEOUT,
  BIGW_SLOW_TIMEOUT,
} from "../../src/index.js";

type NsName =
  | "cdiscount"
  | "otto"
  | "mediamarkt"
  | "fnac"
  | "darty"
  | "currys"
  | "pccomponentes"
  | "albertheijn"
  | "jumbo"
  | "jbhifi"
  | "elcorteingles"
  | "bigw";
type Row = [ns: NsName, method: string, args: Record<string, unknown>, path: string, timeout: number];

const P = (ns: string, seg: string) => `/api/v1/${ns}/${seg}`;
const ENDPOINTS: Row[] = [
  ["cdiscount", "search", {"query": "aspirateur dyson"}, P("cdiscount", "search"), 120_000],
  ["cdiscount", "product", {"product_id": "lego75375"}, P("cdiscount", "product"), 120_000],
  ["cdiscount", "offers", {"product_id": "lego75375"}, P("cdiscount", "offers"), 180_000],
  ["cdiscount", "category", {"category_id": "14404"}, P("cdiscount", "category"), 120_000],
  ["cdiscount", "seller", {"seller_id": "296566"}, P("cdiscount", "seller"), 120_000],
  ["otto", "search", {"query": "kaffeevollautomat"}, P("otto", "search"), 120_000],
  ["otto", "filters", {"query": "fernseher"}, P("otto", "filters"), 120_000],
  ["otto", "category", {"rule": "(und.(ist.sortiment.unterhaltungselektronik).(sind.kategorien.fernseher).(~.(v.1)))"}, P("otto", "category"), 120_000],
  ["otto", "categories", {}, P("otto", "categories"), 120_000],
  ["otto", "deals", {"deal": "deal-der-woche"}, P("otto", "deals"), 120_000],
  ["otto", "product", {"product_id": "2094820830"}, P("otto", "product"), 120_000],
  ["otto", "reviews", {"product_id": "C1701057556"}, P("otto", "reviews"), 120_000],
  ["otto", "suggestions", {"query": "waschm"}, P("otto", "suggestions"), 120_000],
  ["otto", "seller", {"seller_id": "1138073"}, P("otto", "seller"), 120_000],
  ["mediamarkt", "search", {"query": "iphone 16"}, P("mediamarkt", "search"), 180_000],
  ["mediamarkt", "category", {"category_id": "3"}, P("mediamarkt", "category"), 180_000],
  ["mediamarkt", "categories", {}, P("mediamarkt", "categories"), 180_000],
  ["mediamarkt", "product", {"product_id": "2919001"}, P("mediamarkt", "product"), 180_000],
  ["mediamarkt", "deals", {}, P("mediamarkt", "deals"), 180_000],
  ["mediamarkt", "brand", {"brand": "BOSCH"}, P("mediamarkt", "brand"), 180_000],
  ["mediamarkt", "stores", {}, P("mediamarkt", "stores"), 180_000],
  ["mediamarkt", "store", {"store": "jena-city"}, P("mediamarkt", "store"), 180_000],
  ["fnac", "search", {"query": "iphone 15"}, P("fnac", "search"), 180_000],
  ["fnac", "category", {"category": "f7795"}, P("fnac", "category"), 180_000],
  ["fnac", "categories", {}, P("fnac", "categories"), 180_000],
  ["fnac", "deals", {"deal": "nsh469037"}, P("fnac", "deals"), 180_000],
  ["fnac", "product", {"prid": "18573408"}, P("fnac", "product"), 180_000],
  ["fnac", "offers", {"prid": "18573408"}, P("fnac", "offers"), 180_000],
  ["fnac", "reviews", {"prid": "18573408"}, P("fnac", "reviews"), 180_000],
  ["fnac", "storeStock", {"prid": "18573408", "latitude": 48.8566, "longitude": 2.3522}, P("fnac", "store-stock"), 180_000],
  ["fnac", "stores", {"latitude": 48.8566, "longitude": 2.3522}, P("fnac", "stores"), 180_000],
  ["darty", "search", {"query": "lave linge"}, P("darty", "search"), 180_000],
  ["darty", "category", {"url": "https://www.darty.com/nav/achat/gros_electromenager/lave-linge/lave_linge_hublot/index.html"}, P("darty", "category"), 180_000],
  ["darty", "categories", {}, P("darty", "categories"), 180_000],
  ["darty", "deals", {"url": "https://www.darty.com/nav/achat/gros_electromenager/lave-linge/lave_linge_hublot/index.html"}, P("darty", "deals"), 180_000],
  ["darty", "product", {"codic": "7460252"}, P("darty", "product"), 180_000],
  ["darty", "offers", {"codic": "7460252"}, P("darty", "offers"), 180_000],
  ["darty", "reviews", {"codic": "7460252"}, P("darty", "reviews"), 180_000],
  ["darty", "storeStock", {"codic": "7460252", "zip_code": "75001"}, P("darty", "store-stock"), 180_000],
  ["darty", "store", {"store_code": "907037"}, P("darty", "store"), 180_000],
  ["darty", "stores", {}, P("darty", "stores"), 180_000],
  ["darty", "suggestions", {"query": "dyson"}, P("darty", "suggestions"), 180_000],
  ["currys", "search", {"query": "samsung galaxy buds"}, P("currys", "search"), 180_000],
  ["currys", "category", {"category": "/computing/laptops/laptops"}, P("currys", "category"), 180_000],
  ["currys", "product", {"id": "10274386"}, P("currys", "product"), 180_000],
  ["currys", "reviews", {"id": "10274386"}, P("currys", "reviews"), 180_000],
  ["currys", "stores", {"lat": 53.4794, "lng": -2.2453}, P("currys", "stores"), 180_000],
  ["currys", "suggestions", {"query": "iphone"}, P("currys", "suggestions"), 180_000],
  ["currys", "categories", {}, P("currys", "categories"), 180_000],
  ["pccomponentes", "search", {"query": "ssd 1tb"}, P("pccomponentes", "search"), 180_000],
  ["pccomponentes", "product", {"product_id": "307638"}, P("pccomponentes", "product"), 180_000],
  ["pccomponentes", "reviews", {"product_id": "307638"}, P("pccomponentes", "reviews"), 180_000],
  ["pccomponentes", "categories", {}, P("pccomponentes", "categories"), 180_000],
  ["pccomponentes", "category", {"category": "tarjetas-graficas/nvidia"}, P("pccomponentes", "category"), 180_000],
  ["pccomponentes", "brand", {"brand": "msi"}, P("pccomponentes", "brand"), 180_000],
  ["pccomponentes", "deals", {}, P("pccomponentes", "deals"), 180_000],
  ["pccomponentes", "seller", {"seller": "ocasionia-store"}, P("pccomponentes", "seller"), 180_000],
  ["albertheijn", "search", {"query": "melk"}, P("albertheijn", "search"), 180_000],
  ["albertheijn", "product", {"product_id": "wi441199"}, P("albertheijn", "product"), 180_000],
  ["albertheijn", "bonus", {}, P("albertheijn", "bonus"), 180_000],
  ["albertheijn", "bonusGroup", {"promotion_id": "833037"}, P("albertheijn", "bonus-group"), 180_000],
  ["albertheijn", "categories", {}, P("albertheijn", "categories"), 180_000],
  ["albertheijn", "category", {"category_id": 6401, "slug": "groente-aardappelen"}, P("albertheijn", "category"), 180_000],
  ["albertheijn", "stores", {"city": "Amsterdam"}, P("albertheijn", "stores"), 180_000],
  ["albertheijn", "store", {"store_id": "1177"}, P("albertheijn", "store"), 180_000],
  ["jumbo", "search", {"query": "melk"}, P("jumbo", "search"), 180_000],
  ["jumbo", "product", {"sku": "293407STK"}, P("jumbo", "product"), 180_000],
  ["jumbo", "offers", {}, P("jumbo", "offers"), 180_000],
  ["jumbo", "offer", {"promotion_id": "3024022"}, P("jumbo", "offer"), 180_000],
  ["jumbo", "categories", {}, P("jumbo", "categories"), 180_000],
  ["jumbo", "category", {"category": "koffie-en-thee/koffiebonen"}, P("jumbo", "category"), 180_000],
  ["jumbo", "stores", {"city": "Eindhoven"}, P("jumbo", "stores"), 180_000],
  ["jumbo", "store", {"store_id": "4730"}, P("jumbo", "store"), 180_000],
  ["jbhifi", "search", {"query": "airpods"}, P("jbhifi", "search"), 180_000],
  ["jbhifi", "product", {"handle": "apple-airpods-5"}, P("jbhifi", "product"), 120_000],
  ["jbhifi", "storeStock", {"handle": "apple-airpods-5", "store_id": [99, 2]}, P("jbhifi", "store-stock"), 180_000],
  ["jbhifi", "stores", {}, P("jbhifi", "stores"), 180_000],
  ["jbhifi", "category", {"category": "/collections/headphones-speakers-audio/over-ear-wireless-headphones"}, P("jbhifi", "category"), 180_000],
  ["jbhifi", "brand", {"brand": "SONY"}, P("jbhifi", "brand"), 180_000],
  ["jbhifi", "deals", {}, P("jbhifi", "deals"), 180_000],
  ["jbhifi", "categories", {}, P("jbhifi", "categories"), 120_000],
  ["jbhifi", "catalogues", {}, P("jbhifi", "catalogues"), 180_000],
  ["jbhifi", "suggestions", {"query": "ps5"}, P("jbhifi", "suggestions"), 120_000],
  ["jbhifi", "reviews", {"handle": "apple-airpods-5"}, P("jbhifi", "reviews"), 180_000],
  ["elcorteingles", "search", {"query": "funda movil"}, P("elcorteingles", "search"), 180_000],
  ["elcorteingles", "product", {"id": "A200840930"}, P("elcorteingles", "product"), 180_000],
  ["elcorteingles", "storeStock", {"id": "A200840930", "province": "28"}, P("elcorteingles", "store-stock"), 180_000],
  ["elcorteingles", "stores", {}, P("elcorteingles", "stores"), 180_000],
  ["elcorteingles", "categories", {}, P("elcorteingles", "categories"), 180_000],
  ["elcorteingles", "category", {"path": "/electronica/tv/"}, P("elcorteingles", "category"), 180_000],
  ["elcorteingles", "brand", {"brand": "lg"}, P("elcorteingles", "brand"), 180_000],
  ["elcorteingles", "deals", {"category": "electronica"}, P("elcorteingles", "deals"), 180_000],
  ["elcorteingles", "suggestions", {"term": "zapatillas"}, P("elcorteingles", "suggestions"), 180_000],
  ["elcorteingles", "reviews", {"id": "A200840930"}, P("elcorteingles", "reviews"), 180_000],
  ["bigw", "search", {"query": "air fryer"}, P("bigw", "search"), 120_000],
  ["bigw", "suggestions", {"query": "kettle"}, P("bigw", "suggestions"), 120_000],
  ["bigw", "product", {"code": "6000502"}, P("bigw", "product"), 180_000],
  ["bigw", "prices", {"codes": ["6000502", "6017521", "447607"]}, P("bigw", "prices"), 120_000],
  ["bigw", "category", {"category_id": "6412118"}, P("bigw", "category"), 120_000],
  ["bigw", "categories", {}, P("bigw", "categories"), 180_000],
  ["bigw", "brand", {"brand": "Breville"}, P("bigw", "brand"), 120_000],
  ["bigw", "deals", {"type": "clearance"}, P("bigw", "deals"), 120_000],
  ["bigw", "stores", {"postcode": "2000"}, P("bigw", "stores"), 120_000],
  ["bigw", "storeStock", {"code": "6017521", "store_id": ["0130", "0121"]}, P("bigw", "store-stock"), 180_000],
];

type Ns = Record<string, (opts?: Record<string, unknown>) => Promise<unknown>>;

describe("batch 13 namespaces: cdiscount, otto, mediamarkt, fnac, darty, currys, pccomponentes, albertheijn, jumbo, jbhifi, elcorteingles, bigw", () => {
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
    await client.jumbo.offers();
    expect(vi.mocked(fetch).mock.calls[0]![0]).toBe("https://api.scavio.dev/api/v1/jumbo/offers");
    expect(body()).toEqual({});
  });

  it("has every endpoint", () => {
    const methods = (ns: NsName) =>
      Object.getOwnPropertyNames(Object.getPrototypeOf(client[ns]))
        .filter((m) => m !== "constructor" && m !== "post")
        .sort();
    expect(methods("cdiscount")).toEqual([
      "category",
      "offers",
      "product",
      "search",
      "seller",
    ]);
    expect(methods("otto")).toEqual([
      "categories",
      "category",
      "deals",
      "filters",
      "product",
      "reviews",
      "search",
      "seller",
      "suggestions",
    ]);
    expect(methods("mediamarkt")).toEqual([
      "brand",
      "categories",
      "category",
      "deals",
      "product",
      "search",
      "store",
      "stores",
    ]);
    expect(methods("fnac")).toEqual([
      "categories",
      "category",
      "deals",
      "offers",
      "product",
      "reviews",
      "search",
      "storeStock",
      "stores",
    ]);
    expect(methods("darty")).toEqual([
      "categories",
      "category",
      "deals",
      "offers",
      "product",
      "reviews",
      "search",
      "store",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    expect(methods("currys")).toEqual([
      "categories",
      "category",
      "product",
      "reviews",
      "search",
      "stores",
      "suggestions",
    ]);
    expect(methods("pccomponentes")).toEqual([
      "brand",
      "categories",
      "category",
      "deals",
      "product",
      "reviews",
      "search",
      "seller",
    ]);
    expect(methods("albertheijn")).toEqual([
      "bonus",
      "bonusGroup",
      "categories",
      "category",
      "product",
      "search",
      "store",
      "stores",
    ]);
    expect(methods("jumbo")).toEqual([
      "categories",
      "category",
      "offer",
      "offers",
      "product",
      "search",
      "store",
      "stores",
    ]);
    expect(methods("jbhifi")).toEqual([
      "brand",
      "catalogues",
      "categories",
      "category",
      "deals",
      "product",
      "reviews",
      "search",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    expect(methods("elcorteingles")).toEqual([
      "brand",
      "categories",
      "category",
      "deals",
      "product",
      "reviews",
      "search",
      "storeStock",
      "stores",
      "suggestions",
    ]);
    expect(methods("bigw")).toEqual([
      "brand",
      "categories",
      "category",
      "deals",
      "prices",
      "product",
      "search",
      "storeStock",
      "stores",
      "suggestions",
    ]);
  });

  it("every endpoint has a body row", () => {
    const covered = new Set(ENDPOINTS.map((r) => `${r[0]}.${r[1]}`));
    for (const ns of ["cdiscount", "otto", "mediamarkt", "fnac", "darty", "currys", "pccomponentes", "albertheijn", "jumbo", "jbhifi", "elcorteingles", "bigw"] as NsName[]) {
      for (const m of Object.getOwnPropertyNames(Object.getPrototypeOf(client[ns]))) {
        if (m !== "constructor" && m !== "post") expect(covered.has(`${ns}.${m}`)).toBe(true);
      }
    }
  });

  it("timeouts", () => {
    expect(CDISCOUNT_TIMEOUT).toBe(120_000);
    expect(CDISCOUNT_SLOW_TIMEOUT).toBe(180_000);
    expect(OTTO_TIMEOUT).toBe(120_000);
    expect(MEDIAMARKT_TIMEOUT).toBe(180_000);
    expect(FNAC_TIMEOUT).toBe(180_000);
    expect(DARTY_TIMEOUT).toBe(180_000);
    expect(CURRYS_TIMEOUT).toBe(180_000);
    expect(PCCOMPONENTES_TIMEOUT).toBe(180_000);
    expect(ALBERTHEIJN_TIMEOUT).toBe(180_000);
    expect(JUMBO_TIMEOUT).toBe(180_000);
    expect(JBHIFI_TIMEOUT).toBe(120_000);
    expect(JBHIFI_SLOW_TIMEOUT).toBe(180_000);
    expect(ELCORTEINGLES_TIMEOUT).toBe(180_000);
    expect(BIGW_TIMEOUT).toBe(120_000);
    expect(BIGW_SLOW_TIMEOUT).toBe(180_000);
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
