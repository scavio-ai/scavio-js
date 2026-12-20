import type { Scavio } from "../client.js";

/**
 * Google endpoints (/api/v2/google). A faithful passthrough that returns
 * Google's full response. Every endpoint costs 1 credit. Any additional
 * API parameter can be added to the options object.
 * See https://scavio.dev/docs/search-api.
 */

export interface GoogleSearchOptions {
  /** Search query (1-500 characters). */
  query: string;
  /** Device to emulate. */
  device?: "desktop" | "mobile";
  /** Result offset: 0 = page 1, 10 = page 2, ... up to 990. */
  start?: number;
  /** Include the raw Google HTML in the response. */
  include_html?: boolean;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  /**
   * Canonical location name; auto-encoded to a UULE string. On the standard
   * results page Google localizes the local pack only and ranks organic results
   * nationally; set web_only for organic results ranked for this location.
   */
  location?: string;
  /** Pre-encoded UULE location string (takes priority over location). */
  uule?: string;
  /** Language restrict (e.g. 'lang_en'). */
  lr?: string;
  /** Country restrict (e.g. 'countryUS'). */
  cr?: string;
  /** SafeSearch filter. */
  safe?: "active";
  /** Disable spelling correction / auto-fixes when true. */
  nfpr?: boolean;
  /** '0' disables the omitted/similar-results filter. */
  filter?: "0" | "1";
  /** Restrict results to a recent time window. */
  time_period?:
    | "last_hour"
    | "last_day"
    | "last_week"
    | "last_month"
    | "last_year";
  /** Resolve a deferred AI Overview (server default true). */
  resolve_ai_overview?: boolean;
  /**
   * Return Google's Web results only: organic results ranked for location,
   * with no local pack, ads, related questions, knowledge graph or AI Overview.
   */
  web_only?: boolean;
  /**
   * Replace each organic google.com/goto redirect with the real page URL (the
   * redirect moves to goto_link). The request waits for Google to release the
   * redirects, about 2 minutes and at most about 4, so its timeout is raised to
   * 300s. 1 credit per link resolved, on top of the search.
   */
  resolve_goto?: boolean;
  [key: string]: unknown;
}

/** search() and customSearch() with resolve_goto wait for Google's redirects: up to about 4 minutes. */
const RESOLVE_GOTO_TIMEOUT = 300_000;

export interface GoogleAiModeOptions {
  /** Question or prompt (1-500 characters). */
  query: string;
  /** Device to emulate. */
  device?: "desktop" | "mobile";
  /** Include the raw Google HTML in the response. */
  include_html?: boolean;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  /** Canonical location name; auto-encoded to a UULE string. */
  location?: string;
  /** Pre-encoded UULE location string (takes priority over location). */
  uule?: string;
  /** SafeSearch filter. */
  safe?: "active";
  [key: string]: unknown;
}

export interface GoogleMapsSearchOptions {
  /** Search query (1-500 characters). */
  query: string;
  /** Result offset; must be a multiple of 20 (0, 20, 40, ...). */
  start?: number;
  /** Map center as '@lat,lng,zoomz'; controls where results come from. */
  ll?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  [key: string]: unknown;
}

export interface GoogleMapsPlaceOptions {
  /** Place ID (ChIJ...). */
  place_id?: string;
  /** Numeric CID. */
  data_cid?: string;
  [key: string]: unknown;
}

export interface GoogleMapsReviewsOptions {
  /** Data ID (0xHEX:0xHEX). */
  data_id?: string;
  /** Place ID (ChIJ...). */
  place_id?: string;
  /** Reviews per page (1-20). */
  num?: number;
  /** Pagination cursor from a prior response. */
  next_page_token?: string;
  /** Sort order. */
  sort_by?: "relevance" | "newest" | "highest_rating" | "lowest_rating";
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  [key: string]: unknown;
}

export interface GoogleShoppingOptions {
  /** Product search query (1-500 characters). */
  query: string;
  /** Device to emulate. */
  device?: "desktop" | "mobile";
  /** Result offset. */
  start?: number;
  /** Minimum price filter. */
  min_price?: number;
  /** Maximum price filter. */
  max_price?: number;
  /** 0 = relevance, 1 = price ascending, 2 = price descending. */
  sort_by?: number;
  /** Only items with free shipping. */
  free_shipping?: boolean;
  /** Only items on sale. */
  on_sale?: boolean;
  /** Opaque Google Shopping filter token. */
  shoprs?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  /** Canonical location name; auto-encoded to a UULE string. */
  location?: string;
  /** Pre-encoded UULE location string (takes priority over location). */
  uule?: string;
  [key: string]: unknown;
}

export interface GoogleShoppingProductOptions {
  /** Durable product catalog id. */
  catalog_id?: string;
  /** Product query; required when catalog_id is set. */
  query?: string;
  /** Immersive product page token. */
  immersive_product_page_token?: string;
  /** Alias for immersive_product_page_token. */
  page_token?: string;
  /** Product id. */
  product_id?: string;
  /** Device to emulate. */
  device?: "desktop" | "mobile" | "tablet";
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  /** Seller sort order. */
  sort_by?: "base_price" | "total_price" | "promotion" | "seller_rating";
  /** Load all available stores. */
  load_all_stores?: boolean;
  /** Fetch additional stores. */
  more_stores?: boolean;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Canonical location name; auto-encoded to a UULE string. */
  location?: string;
  /** Pre-encoded UULE location string (takes priority over location). */
  uule?: string;
  [key: string]: unknown;
}

export interface GoogleShoppingStoresOptions {
  /** Durable product catalog id. */
  catalog_id: string;
  /** Pagination cursor from shopping_product. */
  next_page_token: string;
  [key: string]: unknown;
}

export interface GoogleFlightsOptions {
  /** Departure IATA code(s); comma-separated allowed. */
  departure_id: string;
  /** Arrival IATA code(s); comma-separated allowed. */
  arrival_id: string;
  /** Outbound date (YYYY-MM-DD). */
  outbound_date: string;
  /** 1 = round trip, 2 = one way, 3 = multi-city. */
  type?: number;
  /** Return date (YYYY-MM-DD); required when type=1. */
  return_date?: string;
  /** Number of adults (1-9). */
  adults?: number;
  /** Number of children (0-9). */
  children?: number;
  /** Infants in seat (0-4). */
  infants_in_seat?: number;
  /** Infants on lap (0-4). */
  infants_on_lap?: number;
  /** 1 = economy, 2 = premium, 3 = business, 4 = first. */
  travel_class?: number;
  /** 0 = any, 1 = nonstop, 2 = <=1 stop, 3 = <=2 stops. */
  stops?: number;
  /** 1 = top, 2 = price, 3 = departure, 4 = arrival, 5 = duration, 6 = emissions. */
  sort_by?: number;
  /** Comma-separated airline codes/alliances to include. */
  include_airlines?: string;
  /** Comma-separated airline codes/alliances to exclude. */
  exclude_airlines?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Currency code (ISO 4217, e.g. 'USD'). */
  currency?: string;
  [key: string]: unknown;
}

export interface GoogleHotelsOptions {
  /** Search query; use a '<City> hotels' form. */
  query: string;
  /** Check-in date (YYYY-MM-DD). */
  check_in_date: string;
  /** Check-out date (YYYY-MM-DD). */
  check_out_date: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Currency code (ISO 4217, e.g. 'USD'). */
  currency?: string;
  /** 3 = lowest price, 8 = highest rating, 13 = most reviewed. */
  sort_by?: number;
  /** Minimum nightly price. */
  min_price?: number;
  /** Maximum nightly price. */
  max_price?: number;
  /** 7 = 3.5+, 8 = 4.0+, 9 = 4.5+. */
  rating?: number;
  /** Comma-separated star ratings (2-5). */
  hotel_class?: string;
  /** Comma-separated amenity ids. */
  amenities?: string;
  /** Comma-separated property-type ids (e.g. '12' for vacation rentals). */
  property_types?: string;
  /** Only properties with free cancellation. */
  free_cancellation?: boolean;
  /** Only eco-certified properties. */
  eco_certified?: boolean;
  /** Only properties with special offers. */
  special_offers?: boolean;
  /** Pagination cursor from a prior response. */
  next_page_token?: string;
  /** Number of properties to return (1-20). */
  limit?: number;
  [key: string]: unknown;
}

export interface GoogleHotelsDetailOptions {
  /** Property detail token from a hotels listing. */
  detail_token: string;
  /** Check-in date (YYYY-MM-DD). */
  check_in_date: string;
  /** Check-out date (YYYY-MM-DD). */
  check_out_date: string;
  /** Currency code (ISO 4217, e.g. 'USD'). */
  currency?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  [key: string]: unknown;
}

export interface GoogleNewsOptions {
  /** Keyword search. */
  query?: string;
  /** Browse a news topic. */
  topic_token?: string;
  /** Browse a topic section. */
  section_token?: string;
  /** Fetch full coverage of a story. */
  story_token?: string;
  /** Browse a publication. */
  publication_token?: string;
  /** Knowledge Graph entity id. */
  kgmid?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** Regional Google domain (e.g. 'google.co.uk'). */
  google_domain?: string;
  /** Sort order: 0 = relevance, 1 = date (only with query or kgmid). */
  so?: number;
  [key: string]: unknown;
}

export interface GoogleTrendsOptions {
  /**
   * Search term(s); up to 5 comma-separated terms to compare them. Comparing 2-5 terms costs 3
   * credits.
   */
  query: string;
  /** Location code (e.g. 'US', 'GB', 'US-CA'). */
  geo?: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Time range (e.g. 'today 12-m', 'now 7-d'). */
  date?: string;
  /** Timezone offset in minutes. */
  tz?: string;
  /** Which trends dataset to return. */
  data_type?:
    | "TIMESERIES"
    | "GEO_MAP"
    | "GEO_MAP_0"
    | "RELATED_QUERIES"
    | "RELATED_TOPICS";
  /** Category id. */
  cat?: string;
  /** Google property filter. */
  gprop?: "images" | "news" | "youtube" | "froogle";
  /** Resolution for GEO_MAP data. */
  region?: "COUNTRY" | "REGION" | "DMA" | "CITY";
  [key: string]: unknown;
}

export interface GoogleTrendingOptions {
  /** Country code (e.g. 'US'). */
  geo: string;
  /** UI language (ISO 639-1, e.g. 'en'). */
  hl?: string;
  /** Trending window: 4, 24, 48, or 168. */
  hours?: number;
  /** Category id (0-20). */
  cat?: number;
  /** Sort order. */
  sort?: "relevance" | "search_volume" | "recency" | "title";
  /** Filter by trend status. */
  status?: "all" | "active";
  [key: string]: unknown;
}

export interface GoogleCustomSearchOptions {
  /** Search query. */
  q: string;
  /** Accepted and echoed back; results come from the whole web. */
  cx?: string;
  /** Results to return, 1-10 (default 10). */
  num?: number;
  /** 1-based index of the first result (default 1); start + num <= 100. */
  start?: number;
  /** Country of the search (ISO 3166-1 alpha-2, e.g. 'us'). */
  gl?: string;
  /** UI language (e.g. 'en', 'zh-TW'). */
  hl?: string;
  /** Language restrict (e.g. 'lang_en'). */
  lr?: string;
  /** Country restrict, a single value (e.g. 'countryUS'). */
  cr?: string;
  /** SafeSearch (default 'off'). */
  safe?: "active" | "off";
  /** '0' turns off duplicate-content filtering. */
  filter?: "0" | "1";
  /** d[N], w[N], m[N] or y[N] (e.g. 'm6'). Sent as dateRestrict. */
  date_restrict?: string;
  /** Site to include or exclude (e.g. 'example.com'); enforced on results. Sent as siteSearch. */
  site_search?: string;
  /** 'i' include site_search (default), 'e' exclude it. Sent as siteSearchFilter. */
  site_search_filter?: "i" | "e";
  /** Phrase every result must contain. Sent as exactTerms. */
  exact_terms?: string;
  /** Word or phrase no result may contain. Sent as excludeTerms. */
  exclude_terms?: string;
  /** Space-separated terms; each result contains at least one. Sent as orTerms. */
  or_terms?: string;
  /** Extra terms ANDed onto the query. */
  hq?: string;
  /** File extension to restrict to (e.g. 'pdf'). Sent as fileType. */
  file_type?: string;
  /** Google domain to search (e.g. 'google.co.uk'). */
  googlehost?: string;
  /** Canonical location name (Scavio extension). */
  location?: string;
  /** Device to emulate (Scavio extension). */
  device?: "desktop" | "mobile";
  /** Disable spelling autocorrection when true (Scavio extension). */
  nfpr?: boolean;
  /** Accepted and ignored: every request is live. */
  no_cache?: boolean;
  /**
   * Replace each result's google.com/goto redirect with the real page URL. The
   * request waits for Google to release the redirects, about 2 minutes and at
   * most about 4, so its timeout is raised to 300s. 1 credit per link resolved,
   * on top of the search (Scavio extension).
   */
  resolve_goto?: boolean;
  [key: string]: unknown;
}

/** One result in the Custom Search JSON API format. */
export interface GoogleCustomSearchItem {
  kind: "customsearch#result";
  title: string;
  htmlTitle: string;
  link: string;
  displayLink: string;
  snippet: string;
  htmlSnippet: string;
  formattedUrl: string;
  htmlFormattedUrl: string;
  pagemap?: { cse_thumbnail?: { src: string }[]; [key: string]: unknown };
}

/** queries.request / nextPage / previousPage entry. */
export interface GoogleCustomSearchQuery {
  title: string;
  totalResults: string;
  searchTerms: string;
  count: number;
  startIndex: number;
  inputEncoding: string;
  outputEncoding: string;
  safe: string;
  cx?: string;
  [key: string]: unknown;
}

/** customsearch#search response, plus Scavio's billing object. */
export interface GoogleCustomSearchResponse {
  kind: "customsearch#search";
  url: { type: string; template: string };
  queries: {
    request: GoogleCustomSearchQuery[];
    nextPage?: GoogleCustomSearchQuery[];
    previousPage?: GoogleCustomSearchQuery[];
  };
  searchInformation: {
    searchTime: number;
    formattedSearchTime: string;
    totalResults: string;
    formattedTotalResults: string;
  };
  /** Omitted when there are no results, as in the Custom Search JSON API. */
  items?: GoogleCustomSearchItem[];
  scavio: {
    credits_used: number;
    credits_remaining: number;
    cached: boolean;
    response_time: number;
    /** Only with resolve_goto: links resolved (1 credit each) and left as served. */
    goto_resolution?: { resolved: number; unresolved: number };
  };
  [key: string]: unknown;
}

// snake_case SDK option -> Custom Search wire name.
const CUSTOM_SEARCH_WIRE: Record<string, string> = {
  date_restrict: "dateRestrict",
  site_search: "siteSearch",
  site_search_filter: "siteSearchFilter",
  exact_terms: "exactTerms",
  exclude_terms: "excludeTerms",
  or_terms: "orTerms",
  file_type: "fileType",
};

export interface GoogleMapsGeoGridOptions {
  /** The search term to measure the business's local ranking for */
  query: string;
  /** Place ID of the business to track (exact match, preferred). Provide this and/or target_name. */
  target_place_id?: string;
  /** Business name to track (case-insensitive substring match). Used when no target_place_id is given. */
  target_name?: string;
  /** Geographic center of the grid */
  center: { lat: number; lng: number };
  /** Grid dimension N for an N x N lattice of points (3, 5, or 7) */
  grid_size?: number;
  /** Half-extent of the grid from the center, in kilometers */
  radius_km?: number;
  /** Map zoom level applied at every grid point */
  zoom?: number;
  /** UI language */
  hl?: string;
  /** Geo location country */
  gl?: string;
  /** Regional Google domain */
  google_domain?: string;
  [key: string]: unknown;
}

export class GoogleNamespace {
  constructor(private client: Scavio) {}

  /** Google SERP search (includes the AI Overview when Google returns one). */
  async search(options: GoogleSearchOptions): Promise<Record<string, unknown>> {
    const minTimeout = options.resolve_goto ? RESOLVE_GOTO_TIMEOUT : undefined;
    return this.client._post("/api/v2/google", options, undefined, minTimeout);
  }

  /**
   * Google search in the Custom Search JSON API format: a drop-in for cse.list.
   * Returns customsearch#search (items[], searchInformation, queries.nextPage)
   * plus a scavio billing object, so CSE parsing code keeps working. For the
   * full SERP (knowledge graph, AI overview, People Also Ask) use search().
   * Unsupported CSE params (image search, sort, rights) throw BadRequestError.
   * 1 credit, plus 1 per link resolved with resolve_goto.
   */
  async customSearch(options: GoogleCustomSearchOptions): Promise<GoogleCustomSearchResponse> {
    const body: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(options)) {
      body[CUSTOM_SEARCH_WIRE[key] ?? key] = value;
    }
    const minTimeout = options.resolve_goto ? RESOLVE_GOTO_TIMEOUT : undefined;
    return (await this.client._post("/api/v1/google/customsearch", body, undefined, minTimeout)) as unknown as GoogleCustomSearchResponse;
  }

  /** Google AI Mode answer. */
  async aiMode(options: GoogleAiModeOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/ai-mode", options);
  }

  /** Google Maps local results. */
  async mapsSearch(options: GoogleMapsSearchOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/maps/search", options);
  }

  /** Google Maps place details. Provide place_id or data_cid. */
  async mapsPlace(options: GoogleMapsPlaceOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/maps/place", options);
  }

  /** Google Maps reviews. Provide data_id or place_id. */
  async mapsReviews(options: GoogleMapsReviewsOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/maps/reviews", options);
  }

  /** Google Shopping search results. */
  async shopping(options: GoogleShoppingOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/shopping", options);
  }

  /** Google Shopping product. Pass catalog_id + query for full details and sellers. */
  async shoppingProduct(
    options: GoogleShoppingProductOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/shopping/product", options);
  }

  /** Google Shopping product sellers (continuation of shoppingProduct). */
  async shoppingStores(
    options: GoogleShoppingStoresOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/shopping/product/stores", options);
  }

  /** Google Flights. */
  async flights(options: GoogleFlightsOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/flights", options);
  }

  /** Google Hotels search. */
  async hotels(options: GoogleHotelsOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/hotels", options);
  }

  /** Google Hotels property details (from a hotels listing detail_token). */
  async hotelsDetail(
    options: GoogleHotelsDetailOptions,
  ): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/hotels/detail", options);
  }

  /** Google News. Provide query or a topic/story/publication token. */
  async news(options: GoogleNewsOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/news", options);
  }

  /**
   * Google Trends data. Costs 1 credit for one term, 3 credits when query compares 2-5
   * comma-separated terms.
   */
  async trends(options: GoogleTrendsOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/trends", options);
  }

  /** Google Trending Now for a country. */
  async trending(options: GoogleTrendingOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/trending", options);
  }

  /**
   * Track where a business ranks in Google Maps local results across a grid of points around a location — the
   * classic local-SEO geo-grid. Given a search term and a target business (by Place ID and/or name), returns
   * the business's rank at each grid point plus an aggregate summary (average, best, worst rank and coverage).
   * Billed per grid point: N x N points cost N^2 credits, and any point that returns no data is not charged.
   * Costs 25 credits.
   */
  async mapsGeoGrid(options: GoogleMapsGeoGridOptions): Promise<Record<string, unknown>> {
    return this.client._post("/api/v2/google/maps/geo-grid", options);
  }
}
