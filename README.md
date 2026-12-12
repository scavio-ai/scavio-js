# Scavio

TypeScript SDK for the [Scavio API](https://scavio.dev?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) — real-time structured web
data across 314 platforms on one API key, plus `extract()` to read
any URL as clean Markdown, and `extract.map()` / `extract.crawl()` /
`extract.batch()` to map, crawl and batch-extract whole websites.

Structured JSON in, structured JSON out. No per-site parsers to maintain.

- **Search and SERP** — Google (organic, news, maps, shopping, flights, hotels, trends, AI Mode)
- **AI assistants** — ChatGPT and Gemini answers with the sources they cite and the products they recommend
- **E-commerce** — Amazon, Walmart, Costco, Lowe's, Sam's Club, BJ's Wholesale Club (US, coupons and the club directory), Canadian Tire, SportChek and Mark's (Canada, prices with the was price and sale end date, units at the assigned store; Mark's also in French via L'Equipeur), RONA (Canada, store prices for up to 60 articles at one store with exact units, stores, stock near a store), Dollar General, Dollar Tree (US case prices next to unit prices, units at a store and its nearby stores), Discount Tire (US tire prices by store, tires that fit a vehicle, exact units at the stores near a ZIP), Vevor (tools and equipment prices on 13 storefronts in their own currencies, was price only during a deal, shipping by state), Sephora (US and Sephora Canada: CAD prices, sale prices, dated offers, stores), Ulta Beauty, Dermstore (US and Canada skincare prices, RRP and offer text per brand, offers with end times), Space NK (UK, Ireland, the Netherlands, Australia), Lookfantastic (10 country sites, 22 currencies), Cult Beauty, YesStyle (prices per shipping country), Notino (27 storefronts, 30-day lowest price), Douglas (15 storefronts, RRP and 30-day low), Boots (UK and Ireland, store availability), ALDI, Micro Center, Newegg (US, Canada and 9 Global storefronts, every seller's offer), Sweetwater (US, units on hand and serial-numbered instruments), Walgreens, CVS, Whole Foods, Kroger (with QFC, Fred Meyer and Jay C Food Stores), Publix, Meijer (Midwest grocery, store prices, aisles, weekly ad and mPerks coupons), AliExpress (search, category, product with SKU variants, translated reviews, sellers), METRO / Makro (cash-and-carry wholesale in 19 European markets, net and gross prices per store and pack, quantity tiers and promotions), Ankorstore (European wholesale marketplace, retail prices, margin bands and brand terms; no wholesale prices), Veepee marketplace (France, the 30-day low or comparison price, sellers and delivery terms), Alibaba.com (B2B wholesale, quantity price tiers, MOQ, lead times, sample prices and supplier profiles), 1688.com (China domestic wholesale in CNY, price breaks by quantity, SKU stock and offer reviews), Mercato (US independent grocers and specialty food shops, store prices by ZIP, deals and delivery windows), Coles (Australia, prices, stock units and aisles per store, half price and multibuy specials), Woolworths Australia (national online prices with promotion tags, specials, in stock at the nearest stores, reviews), Bunnings (Australia and New Zealand hardware, prices by the store's pricing region, exact units with aisle and bay), Tesco (UK and Ireland, Clubcard Prices with their dates, offers, stores), Sainsbury's (UK, Nectar Prices with their dates, multibuy offers, reviews, stores), Asda (UK, Rollback and multibuy offers, Asda Rewards values, fuel prices per filling station), Cdiscount (France, marketplace offers and sellers, strike prices with Cdiscount's label), OTTO (Germany, UVP as shown, campaign deals, reviews, marketplace sellers), MediaMarkt, Saturn and MediaWorld (10 countries, deals, brand pages, stores), Fnac (France, Belgium, Portugal, Spain, Switzerland, marketplace offers, reviews, store stock), Darty (France, strike prices with Darty's label, offers, long-term reviews, click and collect), Currys (UK and Ireland, was prices with their date window, reviews, stores), PcComponentes (Spain and 5 more storefronts, offers, stock units, the site's 30, 60 and 90-day lows as shown), Albert Heijn (the Netherlands and Belgium, Bonus offers this week and next, stores), Jumbo Supermarkten (the Netherlands, offers, stores), JB Hi-Fi (Australia and New Zealand, in stock and on display flags per store, deals, catalogues, reviews), El Corte Ingles (Spain and Portugal, PVPR as shown, in stock and pickup flags per store, reviews), Big W (Australia, prices by state, up to 150 codes a call, deal listings, store stock), IKEA (55 markets), ILVA (Denmark and Sweden, delivery box sizes and weights per variant), Wayfair (US, Canada, UK, Ireland), Ashley Furniture (US, plus Canada, Mexico, the Philippines, Saudi Arabia and Turkey), Maisons du Monde (France, Belgium, Luxembourg, the Netherlands, Germany, Spain, Italy, Portugal, Switzerland), Harbor Freight, AutoZone, O'Reilly Auto Parts (part-number cross-reference, store stock near a ZIP), RockAuto (parts by vehicle for every brand and tier, 15 display currencies), Ace Hardware (prices by store, units on hand, weekly ad), Tractor Supply (prices by store and price zone, store stock), Michaels (US and Canada, units at the stores near a ZIP), Nike (62 storefronts in 42 countries, sizes with GTIN, release calendar), Staples (US office supplies, price per unit and cost per page, units at the stores near a ZIP; Canada search and product), Instacart (US and Canada, prices by store at a ZIP), PC Express (Canada, the same product code priced at each Loblaw banner's default store: Real Canadian Superstore, No Frills, Loblaws, Maxi and 6 more; deal end dates, PC Optimum offers, pickup stores), PetSmart, Petco, iHerb, Chewy, Menards, Nordstrom, Nordstrom Rack, Best Buy (US and Best Buy Canada: exact units per store, EHF by province), Macy's, Saks Fifth Avenue, Kohl's, JCPenney, Belk (US, coupons and exact store units), Dick's Sporting Goods, Academy Sports + Outdoors (US, exact units per store), REI (US, store pickup status near a ZIP), L.L.Bean (US, Canada and 12 countries, exact store units), Foot Locker, Zappos and 6pm (exact warehouse units per size, width and color), Fanatics, Gap Inc. (Gap, Old Navy, Banana Republic, Athleta; US and Canada, store stock by size), Abercrombie & Fitch and Hollister (16 storefronts, exact store units), Bath & Body Works (US and Canada, offers and store pickup), Williams Sonoma, Pottery Barn, West Elm and the other Williams-Sonoma, Inc. brands (online stock ranges, delivery dates and store pickup), Bed Bath & Beyond (US, online stock and delivery dates), QVC and HSN (today's special, program guide and prices in 5 QVC markets), Argos (UK, store stock by postcode), Media Expert (Poland, Omnibus 30-day low and store stock), Action (19 storefronts in 16 countries, weekly deals), HEMA (the Netherlands, Belgium, France, Germany; store stock per store), Carrefour, Allegro, bol.com (the Netherlands and Belgium), Trendyol (Turkey plus 34 international storefronts), H&M (47 countries), Zara (102 storefronts), Uniqlo (41 markets), ASOS (235 countries), Fashion Nova (104 countries), SSENSE (designer fashion, 36 countries), Mercado Libre, KaBuM! (Brazil, card and Pix prices, offers with units left), Magazine Luiza (Brazil, Pix prices, coupons and deal end times), Casas Bahia with Extra and Ponto (Brazil, every seller's price), Buscape and Zoom (Brazil price comparison, store offers and daily price history), Drogasil and Droga Raia (Brazil pharmacy retail, store pickup), Leroy Merlin (Brazil regional prices and store units, plus Italy, Spain, Portugal, Poland, Romania and France), Natura (beauty prices and shades in Brazil, Argentina, Chile, Colombia, Mexico and Peru), O Boticario and Eudora (Brazil beauty, card and Pix prices, store pickup), Centauro (Brazil sporting goods, prices per size, freight and store pickup by CEP), Enjoei (Brazil second-hand fashion, shops, sold listings and buyer reviews), Atacadao (Brazil cash-and-carry, store prices with quantity tiers, stores and flyers), Carrefour Brasil (grocery prices by CEP and the marketplace, delivery and coupons), Terabyteshop (Brazil PC parts, card and Pix prices, coupons and the PC builder), Cobasi (Brazil pet supplies, prices per size, subscription prices, pickup and delivery by CEP), Netshoes (Brazil sporting goods, every seller's offer per size, online stock and shipping by CEP), Estante Virtual (Brazil used and new books, copies, ISBN lookup, sebos and shipping by CEP), C&A Brasil (Brazil fashion, prices per size, delivery quotes and pickup points by CEP), Lojas Renner (Brazil fashion, stock levels, store card installments and stores by CEP), Pichau (Brazil PC parts, card and Pix prices, deals with units left, benchmarks and coupons), Dafiti (Brazil fashion marketplace, units per size, delivery type and partner stores), Riachuelo (Brazil fashion, sold-out flags and units per size, campaign deals and reviews), Petz (Brazil pet store, subscription and Clubz member prices, stock units and stores), Global Industrial (US and Canada industrial equipment and MRO, pack and per-piece prices, quantity breaks, clearance), MSC Industrial Supply (US metalworking and MRO, prices per quantity, unit prices, clearance, distribution locations), Zoro (US industrial and business supply, unit and order-multiple prices, availability, review summaries), B-Stock (liquidation lots, current bids, retail value, manifest previews), McMaster-Carr (US industrial supply, pack and per-piece prices, specs), Sally Beauty and CosmoProf (US and Canada beauty supply, online units, exact store stock, reviews), Liquidation.com (US liquidation auctions, manifests, a seller's closed lots), Ferguson (US plumbing, HVAC and waterworks distributor, product prices, specs and documents), SupplyHouse.com (US plumbing, HVAC and electrical supply, unit and box prices, lead times per warehouse, reviews and Q&A), DigiKey (electronic components in the US, Canada and Germany, price breaks per packaging, stock, lead times), Mouser Electronics (electronic components in the US and UK, price tables, stock, on-order dates, factory lead times), RS Components (electronic and industrial components in the UK, Germany and Australia, unit and pack prices, stock per market with ship dates), eBay, Rakuten (cash back rates and coupons in the US, UK and Canada), Target, Home Depot (US and Home Depot Canada: prices and exact units per store), TikTok Shop, any store built on Shopify (by its domain: catalog, products with variants, collections, the store's own search, suggestions and recommendations, prices as shown by the store), Hot Topic and BoxLunch (US, `brand` hottopic or boxlunch: search and category pages with filters, products with variants, stores, availability at stores near a ZIP without unit counts, the newest reviews, prices as shown by the site), Spencer's and Spirit Halloween (US, `brand` spencers or spirithalloween: search and category pages with facet filters, products with every color and size, stores, store pickup near a ZIP or a city with exact units per variant at one store, reviews, prices as shown by the site; Spirit Halloween stores are seasonal), Party City (partycity.com, an online store, US only, with pickup at franchise stores and Party City at Staples locations: search with facet filters, suggestions, products with every variant, collections, franchise store pickup without unit counts or store prices, store locator, the first reviews, current promotions, prices as shown by the site), Five Below (fivebelow.com, US only: search, categories with the site's own sorts, the category map, products with every variant, exact units per SKU at one store and at the online ship center, store directory and store details, search suggestions, prices as shown by the site and national), Family Dollar (familydollar.com, US only: search and categories with the site's own sorts and filters, the category tree, items with list and sale price as shown and case price, online stock, exact units on hand at one store, stores near a ZIP and the store directory, the newest reviews, digital coupons, a store's regional weekly ad), Office Depot and OfficeMax (officedepot.com, one online store, US only: search and categories with the site's own sorts and refinements, items with price, regular price and the site's own savings as shown, bulk and subscription prices, the newest reviews, search suggestions, one store by store number), Quill (quill.com, US only, online only: search and categories with the site's own sorts and refinements, items with price, was price and percent-off text as shown, quantity price tiers and subscribe + save, the first page of Hot Deals, reviews 10 a page, search suggestions), T.J. Maxx (tjmaxx.tjx.com, US only, online assortment only: search and categories with the site's own sorts and refinements, items with the price, original price and Compare At price as shown, the exact units shown as available online per SKU, the brand behind a hidden-brand tile, the store directory incl. Puerto Rico and one store with nearby stores), Albertsons, Safeway, Vons, Jewel-Osco and 8 more Albertsons Companies banners (US, one banner per request: a product at the banner's default store with the Club Card, Member or Sale price as shown, unit prices, aisle, nutrition and reviews, one store's department carousels at that store's prices, departments, stores near a ZIP, the weekly ad and search-box suggestions), Skate Warehouse (skatewarehouse.com, US only, online only: search and categories with the site's own sorts and filters, items with the price and MSRP as shown, every size and color with price, GTIN and the stock text as shown, a product's reviews without reviewer names, the brands and the category menu), Books-A-Million (booksamillion.com, US only: search and bargain books with the site's own sorts and filters, prices as shown online, in stores, for Millionaire's Club members and at retail, the exact copies on hand at its stores near a ZIP, stores, curated lists and a product's reviews without reviewer names), Disney Store (disneystore.com, US only: search and listing pages with the site's own sorts and filters, prices and was prices as shown, every size and color of a product, price and stock flags with sale end dates (no unit counts), the search box's suggestions, a product's newest reviews without reviewer names and the site menu), Build-A-Bear (buildabear.com, the US store: search and listing pages with the site's own sorts, filters and price bands, prices and was prices as shown, in-store pickup flags and the parts of a gift set, workshops near a ZIP or a point with their hours as listed, and which nearby workshops have a product, yes or no with no unit counts), Hallmark (hallmark.com, the US store: search and listing pages with the site's own sorts, filters with counts and price bands, prices, was prices and the site's own discount percent as shown, the site's own online unit counts, one product with delivery estimates and specs, Hallmark stores near a ZIP or a point with business phones and hours, one product's status at nearby stores with no unit counts, and reviews without reviewer names), Entertainment Earth (entertainmentearth.com, the US store: search and listing pages with the site's own sorts and filters with counts, prices and was prices as shown, the site's own stock words and pre-order arrival month, one product with UPC, studio, package size and related items, the A-Z category pages, the deals page and the Not Mint listing, and the Drop Zone launch calendar), Journeys and Journeys Kidz (journeys.com, the US store: search, category and brand pages with the site's own sorts and filters with counts, prices and list prices as shown, the site's own quantity and times_bought figures, one product with every size's UPC and the site's own unit figures, exact units of one size at the stores near a ZIP, the store directory, suggestions, and the review rollup with the 5 newest reviews), PacSun (pacsun.com, the US store: search, category, brand and sale pages with the site's own sorts and filters, prices, list prices, promotion lines and badges as shown, one product with every size and its stock words, the site's own pickup status of one size at the stores near a ZIP, the store finder and suggestions), Rack Room Shoes (rackroomshoes.com, one US store shared with Off Broadway Shoe Warehouse: search, category, sale and brand pages with the site's own sorts and filters, prices and compare prices as shown, one product with every size's variant code and UPC, the store finder with each store's banner, the site's own stock level and status of one size at one store or at the stores near a ZIP, and the review rollup with the 10 newest reviews), Scheels (scheels.com, one US store: search, category and brand pages, the first 24 items in the site's four sorts with its On Sale refinement, prices and regular prices as shown, one product with every variant's SKU, UPC and exact online units, the site's exact units of each variant at each Scheels store, the store list, the review rollup with up to 63 reviews and suggestions), Blain's Farm & Fleet (farmandfleet.com, one US store: search, category and Today's Deals pages, 60 items a page in the site's six sorts with its own filters and counts, prices as shown, one item with Blain's exact online units, variants and up to the 10 newest reviews, Blain's exact units and the aisle at one store, and the store list), TackleDirect (tackledirect.com, one US online store: search with the site's seven sorts and its own filters and counts, the items on sale as a filter, prices and Was prices as shown, one product by link or SKU with the site's own stock flags (no unit counts), each model of a group page with its price and availability, the review rollup with the first 10 reviews, and suggestions), adidas (adidas.com, the US store: search, category pages and the Sale page with the site's sorts and its own filters and counts, prices as shown, one article with every size's SKU and GTIN, adidas' own online units per size (exact below 15, capped at 15+), a model's reviews, the nearest adidas stores and adidas' exact units of one size at one store), Coach and Kate Spade Outlet (coach.com in the US, Canada and Australia, and katespadeoutlet.com, chosen with brand: search and category pages with the site's sorts and its own filters and counts, prices as shown, one product with every color and every variant's UPC, the site's exact online units per color and size, its exact units of one variant at the stores near a US ZIP code, the store finder, a style's reviews and suggestions), Crocs (crocs.com and 11 more country storefronts, each in its own currency and language: search and US category pages with the site's sorts and its own filters and counts, prices as shown, one product with every color and size, its UPC and Crocs' own exact online units), On (on.com: the site's search box and US listings with the site's sorts and its own filters, prices as shown, one product color in 7 markets, each in its own currency and language, with every size's EAN and On's own exact online units, and On's own stores worldwide), Under Armour (underarmour.com: keyword search with the site's refinements and counts in the US and Germany, prices as shown, one style with every SKU's UPC and Under Armour's own exact online units, the first 10 reviews with the site's totals, and Under Armour's own store directory and store pages), YETI (yeti.com and yeti.ca: search and category pages in the US and Canada with the site's sorts and its own filters and counts, prices as shown, one product with every color and size, one color and size with its UPC and the site's own stock status (no unit counts), search box suggestions, the newest reviews with the site's totals, and YETI's own stores), SharkNinja (sharkninja.com and its stores in Canada, the UK, Germany, France, Poland and Mexico, Shark and Ninja on one site: search and category pages with the site's sorts, its brand filter and its own filters, prices as shown, one product with every color and its price, one color with the site's own stock flag and back-in-stock date (no unit counts), search box suggestions, and the first 8 reviews with the site's totals and photo reviews), Titleist (titleist.com and its stores in Canada, the UK, Germany, Japan and Korea: search and category pages with the site's filters, counts and sorts, prices as shown with the unit it writes, one product with every color, play number and club build choice with its upcharge as shown, one variant with its own price and the site's stock status (no unit counts), search box suggestions, and club fitting centers, partners and events near a ZIP or postal code in the US, Canada and the UK, no contacts), TaylorMade (taylormadegolf.com and its UK store: search and category pages with the site's filters and price sorts, prices and struck prices as shown, one product with the site's stock text, its choices and the custom-build choices with their upcharges as shown (no unit counts), and on the US store the first 8 reviews with the site's totals and search box suggestions), Harley-Davidson (the brand's online store in the US, Canada and Germany: riding gear, clothing, parts and accessories; search and category lists with the site's filters and sorts, one product with each size's own price and the site's available quantity online, null for sizes offered for dealer pickup only), Stone Island (the brand's online store on 9 storefronts in their own currencies: search and category lists with one item per color, the site's filters and price sorts, one product with each size's price and the site's own quantity online, the stores of one country that hold a size, and the store locator), Louis Vuitton (the brand's online store in the US, France and Japan: the site's menu, category lists with prices as shown and the site's flag for buying online now, one product with its other colors and sizes and their prices, and the US store locator; no keyword search, no unit counts), Supreme (the brand's online stores in the US, the EU, the UK and Japan: a snapshot of what a store lists, whole or by category, with prices as shown and each size's availability, one item with SKUs and barcodes, and the brand's shops worldwide; no site search, no unit counts), Hershey's Store (US, candy, gifts and clothing: search and category lists with the store's filters and sorts, prices and struck prices as shown, one product by UPC with its stock line, the first 8 reviews and first 10 questions with the totals, and search box suggestions; no unit counts, no nutrition facts), ASICS (the brand's online stores in the UK, Germany, France, Italy, Spain and the Netherlands: search and category lists with one item per color, prices as shown and the site's sorts, the site's menu, and one product with every size's EAN and in-stock flag and the color's online units over all sizes; the US storefront is not available, no ratings or reviews), Pokémon Center (the online stores in the US, Canada, the UK, Australia, New Zealand and Germany: search and category lists with the store's total, in-stock count, filters and sorts, the main menu, and one product with price and list price as shown, the store's availability word, quantity limit, release date, pre-order status and each size or color; no unit counts or reviews), Victoria's Secret and PINK (the US, Canada and Germany, chosen with brand: search with the site's total, ratings, filters and sorts, a listing's sections, the US main menu, one product with every style, color and size, its price as shown and the site's online stock figure per size, and the stores near a US place; no review text), the Microsoft Store (Surface, Xbox consoles, controllers and accessories on 13 storefronts: search with the site's total, filters and sorts, one product with every version, its price as shown and the site's stock and pre-order flags, and the search box's suggestions), PlayStation Direct (Sony's US store: search with or without words, up to 100 a page with the store's filters, badges and five sorts, and up to 100 products by code in one call with price, promotion dates, stock status and the per-order limit), B&H Photo (US cameras, lenses, audio and computers: search 28 a page with the site's total, one filter per search and nine sorts, and one product with configurations and kits, stock status, delivery estimate, New York City store pickup, specifications and protection plan prices; 2 credits a call), Adorama (the New York photo, video, audio and electronics store: search and category 24 a page with its total and new / used split, its own filters, a price range and six sorts, and one product with every variant or used unit, stock status, NYC store pickup flags, the review summary and the newest review texts), Dyson (Dyson's own shops in 17 countries, each in its own language and currency: search by words or by filters alone, up to 48 rows a page with the site's total, its filters and eight sorts, and one product with its price as shown, stock status, rating, what is in the box and the accessories and spare parts Dyson lists for it), Lenovo (Lenovo's own shops in 34 countries, each in its own language and currency, plus the US outlet: search up to 60 rows a page with the site's total, its filters and five sorts, one product with its price, list price, Lenovo's own savings and eCoupon figures, status, delivery text and spec tables, and the search box's suggestions), MSI Store (MSI's own US store: search and category listings up to 100 rows a page with the store's total, its filters and nine sorts, one product with its price, struck-through price, offer text, the store's discount figure, options and full spec table, the store's own reviews 3 a page with per-star and per-aspect averages, its search suggestions and menu), Overclockers UK (the UK PC and components store, GBP including VAT: search and category listings 40 rows a page with the store's total, its refinements, a price range and eight sorts, deals, clearance and refurbished sections, one product with its price, struck-through price, stock line, delivery date, standard delivery price, EAN, part number and full spec table, the search box's suggestions and the store's menu), Michael Kors (Michael Kors' own shops in the US, Canada, the UK, Germany and France, each in its own language and currency: search up to 48 rows a page with the site's total, its filters and the shop's own sorts, categories on the US and Canada shops, and one product with its price, struck-through price, discount figure, every color and size with the site's selectable and in-stock flags, UPC, offer callouts and review rating), Jellycat (Jellycat's own stores in the US (also serving Canada), the UK, the EU, Germany, France and Korea, each with its own catalog, language and currency: search 16 cards a page with the store's total and its sorts by price and name, listings 24 a page, the store's menu, one product with the price and codes of the size shown first, every size with its code, status, dimensions and release date, product facts and rating, one size's price and stock flag, and reviews without reviewer names), American Eagle & Aerie (American Eagle and Aerie on ae.com in the US, Canada (English or French) and Mexico (Spanish or English), each in its own currency: one color of a style with the price asked now and the list price during a sale, every size with its own price and the site's own online stock level (no unit counts), a listing's first 30 items with the site's total, its filters with counts and its five sorts, and the menu of each brand; no keyword search), Scan (the UK PC components and computer shop scan.co.uk, GBP including VAT: search by words, an LN code or a model number and listings with every match in one answer, the store's own sorts, brand, stock and price narrowing and paging applied by Scavio, one product with its delivery and pickup choices, part and barcode numbers, model variants, full spec table and warranty terms, and the search box's suggestions), LG (LG's own US shop lg.com/us, USD: TVs, monitors, laptops, home appliances and audio; one product by its path or link with the price asked now, MSRP and discount as shown, LG's own stock code shown without a ZIP code, LG or a marketplace seller, other sizes or colors, add-on services with their prices and the outlet price; a listing's first 48 items in LG's order and LG's product menu; no keyword search), lululemon (shop.lululemon.com, us, ca en / fr and au: yoga and running clothing, leggings, shoes and bags; the site's own search with its total and spelling correction and no search filters, listings with refinements as listing ids, every size x color with its own price, final-sale flag and online availability, materials, fabric and fit, the rating summary and the first reviews the page shows without reviewer names, and the main menu), Woot (woot.com, US, USD: offers with every item's ASIN, SKU, price and the price Woot labels Reference Price as shown, the per-customer limit and the site's capped quantity figures (not stock counts), shipping with the estimated delivery, every offer of a sale, the first 24 clearance offers, category listings 12 a page in five sorts with the site's total, a category's running sales and deal of the day; no keyword search), UGG (www.ugg.com, US, USD: keyword search and listings, 36 tiles a page, one per color of a style, with the price and the struck-through price and discount label as shown, the site's badge and colors; one product in one color with every size's status as shown (in stock, selling fast, backorder with the estimated shipping text, out of stock; no unit counts), widths, description, features, details and fit), Revolve (www.revolve.com, US, USD: keyword search and designer, sale and top-level listings, 50 rows a page with the site's total, the price and the earlier struck-through price as shown, colors and the sizes in stock for the first 25 rows of the first page when the page shows them; one product with every size's own price and the site's sold-out, last-one, pre-order and final-sale flags, the delivery window shown, details, the size the model wears and product measurements), ASUS (ASUS's own online store in the US, Canada, the UK, Australia and Germany, each in its own currency: category and subcategory listings, 12 items a page with the store's total, the price and regular price as shown, stock state, colors and spec bullets; one store product with every configuration's SKU, options, price and whether the store offers it now)
- **Trading cards** — TCGplayer (Pokemon, Magic: The Gathering, Yu-Gi-Oh!, One Piece, Lorcana and 60+ more games)
- **Video games** — Nintendo eShop (one game's price, sale price and sale end date in 46 countries, deals, releases and DLC)
- **Second-hand marketplaces and classifieds** — Vinted (27 country sites, local currency and language), Mercari (US and Japan, sold prices), Depop (9 storefronts, shop sold prices), Poshmark (US and Canada, sold prices, closets), OfferUp (US local listings around a ZIP, asking prices by city, cars and trucks), thredUP (US store, estimated retail, sold listings), OLX (7 OLX Europe sites), Subito (Italy's classifieds site: ads by words, category, ad type and place, cars, homes and jobs with their attributes, shipping options and business shops), Wallapop (Spain, Italy and Portugal: listings by words, category and place, one listing with its attributes and delivery options, a seller's listings and reviews; sellers as a user id only), Marktplaats with 2dehands and 2ememain (the Netherlands and Belgium, asking prices and asking-price ranges), GOAT (sneakers and apparel: size prices by shoe and box condition and recent sales as shown by GOAT, 14 display currencies), StockX (US market: lowest ask, highest bid and last sale per size as shown by StockX, asks per shipping speed, annual and 72-hour sales counts), Vestiaire Collective (pre-owned luxury fashion: listings priced for the buyer country in 12 currencies, sold listings and public seller profiles as shown by Vestiaire Collective), eBid (online auctions and fixed-price listings on 23 country sites: live and ended listings, bid times and amounts, member feedback and stores as shown by eBid), Bonanza (US fixed-price marketplace: listings, listings sold in the last year without sale dates, seller booths, feedback and coupons as shown by Bonanza, prices in USD with Bonanza's own display conversion), Discogs (music database and record marketplace: releases with the Statistics box as shown by Discogs, masters, artists, labels, marketplace offers in the seller's currency, sellers and feedback), Whatnot (live-shopping marketplace: listings in the seller's currency as shown by Whatnot, live and upcoming shows, categories, sellers and seller reviews; first page only), Grailed (menswear and womenswear resale marketplace: listings in USD with sold prices as shown by Grailed, a seller's rated sales, sellers, designers and categories), Curtsy (US women's clothing resale app: listings in USD with the price with Curtsy's buyer fee as shown by Curtsy, brands, categories, collections, closets and seller reviews; sellers by id only), Reverb (music gear marketplace: new, used and vintage listings priced for the buyer's currency and shipping region, catalog products, Reverb's Price Guide estimated values and completed sales as shown by Reverb, shops, seller feedback and product reviews; private shops by id only)
- **Cars** — Cars.com, Autotrader (KBB fair price range), CarGurus (expected price and deal rating; US, Canada, UK), CarMax (no-haggle prices, recent offers per model year), Carvana (prices, KBB values, shipping costs), TrueCar (price rating, dealer fees, national price stats), Edmunds (deal rating, Edmunds Suggested Price per trim, appraisal values), Kelley Blue Book (car values at a ZIP, 17 price types)
- **Collector-car auctions** — Bring a Trailer (results, sale prices and model price history)
- **Liquidation auctions** — Nellis Auction (open lots in 6 US shopping locations with the current bid and Nellis's own Estimated Retail Price, a sold lot's final price by id, bid history without bidder names), EstateSales.net (estate sales near a ZIP with their dates, the companies running them and marketplace items)
- **Real estate and travel** — Zillow, Redfin, Realtor.com, Rightmove, Trulia (neighborhood survey and market snapshot), StreetEasy (NYC listings and market data), Rent.com and Apartment Guide, RentCafe (US and Canada), Movoto (listings and market trends), HotPads (rents, rent history, fees), Apartment List (rent report), Compass, AffordableHousing.com (Section 8 rentals, waiting lists, housing authorities), Lennar (new homes, promotions), Extra Space Storage and Public Storage (self-storage unit prices), U-Haul (truck rental rates and self-storage in the US and Canada), Booking, Airbnb, Vrbo, Expedia (hotel prices for your dates, price calendars), Tripadvisor
- **Reviews and local** — Trustpilot, Reclame Aqui (Brazil company reputation and complaints), Goodreads (book ratings and reader reviews), Barnes & Noble (book prices, bestsellers and store pickup), ThriftBooks (used book prices per format and condition), Yelp, G2, Capterra, Glassdoor, App Store, Google Play
- **Jobs and companies** — Indeed, Glassdoor, SEC EDGAR, Companies House, Company Enrich (contacts and owner from a website or a Google Maps place)
- **Ads transparency** — Google Ads Transparency Center, Meta Ad Library
- **Social and video** — YouTube, TikTok, Instagram, Threads, X, LinkedIn, Reddit, Kuaishou
- **Any other page** — `extract()` turns a URL into Markdown, plain text or raw HTML
- **Whole websites** — `extract.map()` lists a site's URLs, `extract.crawl()` crawls a site, `extract.batch()` extracts a list of URLs in one job

## Install

```bash
npm install scavio
```

## Sign in without copying a key

```bash
npx -y scavio@latest login
```

Prints a link and a code and opens your browser. Sign in at dashboard.scavio.dev
(or create a free account, 50 credits, no card), check that the page shows the
same code, and click Approve. The CLI saves an API key named after your machine
(`CLI - <hostname>`) and never prints it:

- `~/.config/scavio/credentials.json` (owner-only), and
- `SCAVIO_API_KEY` in your shell startup file (`~/.zshrc` or `$ZDOTDIR/.zshrc`, `~/.bashrc` and on
  macOS `~/.bash_profile`, fish `conf.d/scavio.fish`, or the Windows user
  environment). Skip this with `--no-profile`.

Logging in again on the same machine reuses that machine's key. A program
cannot set variables in the shell that started it, so run `source ~/.zshrc`
(or your shell's file) or open a new terminal to use the key right away, and
restart any AI agent that was already running. `new Scavio()` reads
`SCAVIO_API_KEY`.

AI coding agents (Claude Code, Codex, Pi, Cursor and others) can run it for you.
When its output is not a terminal, `login` prints the link and exits at once so
the agent can show it to you; the agent then runs `login --wait`, which waits up
to 60 seconds per run.

| Command | What it does |
|---|---|
| `scavio login` | Start a login (in a terminal it also waits for approval) |
| `scavio login --wait` | Finish a login an agent started. Exit 0 logged in, 2 still pending (run again), 3 denied, 1 expired or error |
| `scavio status` | Check the saved or exported key works, without printing it |
| `scavio logout` | Remove the saved key and the shell line (revoke it at dashboard.scavio.dev/api-keys) |

Options: `--force` (log in even if `SCAVIO_API_KEY` already works),
`--no-profile`, `--no-browser`, `--timeout <seconds>` for `--wait`.

## Quick Start

```typescript
import { Scavio } from "scavio";

const client = new Scavio({ apiKey: "sk_..." });

// Google search
const results = await client.search({ query: "web scraping api" });

// Amazon product lookup
const product = await client.amazon.product({ asin: "B09V3KXJPB" });

// Read any page as Markdown
const page = await client.extract({ url: "https://example.com/pricing" });

// Check usage
const usage = await client.getUsage();
```

## Configuration

```typescript
const client = new Scavio({
  apiKey: "sk_...",               // or set SCAVIO_API_KEY env var
  baseUrl: "https://api.scavio.dev", // default
  timeout: 30_000,                   // ms, default
  maxRequestsPerSecond: 1,           // 1-50, default 1
  maxRetries: 2,                     // default 2, set 0 to disable
});
```

`maxRetries` is the number of extra attempts after the first request, applied
only to transient failures — HTTP 429, 500, 502, 503, 504 and network or timeout
errors. Backoff is exponential with full jitter, capped at 8s, and a
`Retry-After` header is honored when the API sends one. Non-transient errors
(400, 401, 402, 404, 422) are never retried. One exception: a 503 from `supreme`,
`pokemoncenter` or `playstationdirect` means try again later and is thrown at once.

`maxRequestsPerSecond` throttles the client so it never sends more than N
requests in any one-second window. Your plan also has a server-side concurrency
limit on simultaneous in-flight requests: 1 on free and pay-as-you-go, 5 on
Project, 10 on Bootstrap, 15 on Startup, 50 on Growth, and unlimited on
Enterprise.

Every request carries `X-Client-Source: scavio-js`. From Node.js (and other
server runtimes) it also sends `User-Agent: scavio-js/<version>` (since 0.18.1);
browsers do not allow a script to set `User-Agent`, so it is omitted there.

## API Reference

### Extract (any URL)

`extract()` is a core endpoint, not a platform, so it lives on the client itself.
It reads any page and hands it back as readability Markdown, plain text or raw
HTML — the read-a-page primitive an agent or a RAG ingest needs.

```typescript
const page = await client.extract({
  url: "https://example.com/pricing",
  format: "markdown",   // "html" | "markdown" | "text", default "markdown"
  mode: "normal",       // "normal" | "advanced" | "ultra", default "normal"
});

page.content;        // the page body
page.content_length; // characters returned
```

Credits depend on `mode`, not on a flat per-call price: `normal` costs 1,
`advanced` costs 1, `ultra` costs 2. Billing happens only on a successful
extraction — a dead link, bot wall or timeout costs nothing.

- `normal` is the default. Start here.
- `advanced` renders the page's JavaScript. Use it when the content is built
  client-side.
- `ultra` is the hardest-page tier. Use it only when a page blocks the other
  two.

`html` is the raw page. `markdown` is a readability extraction with the
boilerplate stripped. `text` is that markdown flattened to plain text. URLs are
http(s) only, a bare host is upgraded to https, and loopback, private,
link-local and cloud-metadata hosts are rejected with a 400.

### Website map, crawl and batch extract (new in 0.23.0)

`extract` is also a namespace: calling it reads one page, exactly as before
(`client.extract({ url })` sends the same request it did in 0.22), and its
methods work on whole sites and URL lists, with each page returned exactly
like [Extract](https://scavio.dev/docs/extract?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

```typescript
// Map: every URL on a site, from its sitemaps and start page. 1 credit.
const map = await client.extract.map({
  url: "https://example.com",
  limit: 500,                    // 1-5,000, default 1,000 (plan caps apply)
  sitemap: "include",            // "include" | "only" | "skip"
  include_paths: ["/blog/**"],   // optional path globs
});
map.data.links;       // [{ url, source: "sitemap" | "page", lastmod? }]
map.data.truncated;   // true when more URLs exist than `limit`

// Crawl: start a job, then poll it (polling and cancelling are free).
const job = await client.extract.crawl(
  { url: "https://example.com/docs", max_pages: 50, max_depth: 3, format: "markdown" },
  { idempotencyKey: "docs-crawl-2026-10-12" }, // optional; one is generated when omitted
);
job.data.id;          // "crawl_..."
job.data.status_url;

const page = await client.extract.crawlStatus(job.data.id, { limit: 25 });
page.data.status;      // "queued" | "running" | "completed" | "failed" | "cancelled"
page.data.pages;       // { discovered, queued, succeeded, failed, skipped }
page.data.results;     // [{ url, depth, status, status_code, content, ... }]
page.data.next_cursor; // pass as { cursor } for the next page, null at the end

await client.extract.cancelCrawl(job.data.id); // 409 once the crawl has finished

// Or wait for it: polls until done and returns every result in one response.
const done = await client.extract.crawl(
  { url: "https://example.com/docs", max_pages: 20 },
  { wait: true, pollInterval: 2000, waitTimeout: 600_000 },
);
done.data.results.length;

// Batch: extract a list of URLs in one job (results in input order).
const batch = await client.extract.batch({
  urls: ["https://example.com/a", "https://example.com/b"],
  mode: "normal",
});
batch.data.invalid_urls; // rejected up front, never billed
await client.extract.batchStatus(batch.data.id);
await client.extract.cancelBatch(batch.data.id);
```

**Pricing.** Map costs 1 credit. Crawl and batch bill per **successful** page
at Extract's price for the tier: `normal` 1, `advanced` 1, `ultra` 2. Failed
and skipped pages are free, starting, polling and cancelling a job are free,
and credits are taken page by page: if your balance runs out the job stops
cleanly with `stopped_reason: "insufficient_credits"`.

**Plan limits.**

| Plan | Max pages per crawl | Active jobs | URLs per batch |
|------|--------------------:|------------:|---------------:|
| Free | 10 | 1 | 10 |
| PAYG | 100 | 1 | 50 |
| Project | 500 | 2 | 100 |
| Bootstrap | 2,000 | 3 | 500 |
| Startup | 5,000 | 5 | 1,000 |
| Growth | 10,000 | 10 | 1,000 |

Starting a job above your plan's active-job limit is a 429 (`RateLimitError`)
with `Retry-After`.

**Behavior.** Crawl and map always obey the site's robots.txt. A crawl stays on
the start URL's site (`allow_subdomains` opts into subdomains) and visits URLs
under the start path first. Batch treats each URL like a single `extract()`
call. Results are kept for 3 days after the job finishes (`expires_at`), up to
2 MB per page and 250 MB per job, and a job runs for at most 6 hours.

**`wait: true`.** `crawl()` and `batch()` poll the status endpoint every
`pollInterval` ms (default 2,000) until the job is completed, failed or
cancelled, then page through every cursor and return
`{ data: { ...summary, results: [all], next_cursor: null }, created: {...} }`,
where `created` is the 202 job handle (including `webhook_secret`, which is
only returned on creation), as in the Python SDK (since 0.23.1). If the job is
still running after `waitTimeout` ms (default 10 minutes) they throw
`ScavioJobTimeoutError`; the job keeps running and the error carries
`jobId`, `jobType` and `statusUrl` so you can keep polling or cancel it. For
big crawls, prefer a webhook or your own polling loop.

**Retries and idempotency.** The SDK retries 429/5xx and network errors.
`crawl()` and `batch()` always send an `Idempotency-Key`: yours when you pass
`idempotencyKey`, otherwise a random UUID generated for that call and reused on
every retry of it (since 0.23.1). Repeating a POST with the same key within 24
hours returns the original job, so a retried start never begins a second,
billed one. Pass your own key to dedupe across calls or processes. Plain
`extract()` and `map()` are not jobs and send no key.

#### Completion webhooks

Pass `webhook_url` (https) to `crawl()` or `batch()` and Scavio POSTs the job
summary there when it completes, fails or is cancelled (retried at 0 s, 30 s
and 5 min). The signing secret comes back once, as `job.data.webhook_secret`.
Each delivery is signed with
`Scavio-Signature: t=<unix>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">`; verify
it against the **raw** body with `verifyWebhook` (async, Web Crypto, so it runs
on Node 18+, Deno, Bun and edge runtimes):

```typescript
import { verifyWebhook } from "scavio";

// e.g. a Next.js / Hono / Workers route handler
export async function POST(req: Request) {
  const raw = await req.text();
  const ok = await verifyWebhook(
    process.env.SCAVIO_WEBHOOK_SECRET!,      // the job's webhook_secret
    req.headers.get("Scavio-Signature"),
    raw,
    300,                                     // max signature age in seconds (default)
  );
  if (!ok) return new Response("bad signature", { status: 401 });
  const event = JSON.parse(raw);
  // event.id, event.status, ...
  return new Response("ok");
}
```

`verifyWebhook` returns `false` (never throws) for a missing, malformed,
tampered or stale signature.

### Google

Each method hits its own `/api/v2/google*` endpoint and returns Google's full
response (raw passthrough); each costs 1 credit. Results come back as
`organic_results[]` with `link` and `snippet`. Geo and paging use `gl`, `hl`,
`start`, `google_domain` and `device` — the old v1 vocabulary (`light_request`,
`country_code`, `language`, `search_type`, `page`) does not exist on v2 and is
dropped server-side.

```typescript
// SERP search (includes the AI Overview when Google shows one)
await client.google.search({
  query: "web scraping",
  gl: "us",                // optional — geo (country)
  hl: "en",                // optional — UI language
  device: "desktop",       // optional
});

// Local rank tracking: web_only returns Google's Web results (organic only,
// ranked for location). The standard page localizes only the local pack; call
// again without web_only when you also need local_results.
await client.google.search({
  query: "emergency plumber",
  location: "Austin,Texas,United States",
  web_only: true,
});

// Real result URLs (new in 0.119.0): Google serves most organic links as
// google.com/goto redirects. resolve_goto swaps them for the real page URLs (the
// redirect moves to goto_link). It waits about 2 minutes, so the SDK raises this
// request's timeout to 300s; 1 credit per link resolved, on top of the search.
const exact = await client.google.search({ query: "python asyncio tutorial", resolve_goto: true });
console.log(exact.goto_resolution); // { resolved: 6, unresolved: 0 }

// Other Google surfaces
await client.google.aiMode({ query: "how does rag work" });
await client.google.mapsSearch({ query: "coffee near me" });
await client.google.shopping({ query: "laptop" });
await client.google.flights({ departure_id: "JFK", arrival_id: "LAX", outbound_date: "2026-12-15" });
await client.google.hotels({ query: "Bali", check_in_date: "2026-08-01", check_out_date: "2026-08-03" });
await client.google.news({ query: "openai" });
await client.google.trends({ query: "bitcoin" });
```

#### Migrating from the Google Custom Search JSON API (new in 0.25.0)

`google.customSearch` takes the Custom Search JSON API (`cse.list`) parameters and
returns the same `customsearch#search` response: `items[]` with `title`, `link`,
`snippet` and `displayLink`, `searchInformation.totalResults` and
`queries.nextPage`, so code that parsed Custom Search results keeps working.
Options are snake_case like the rest of this SDK and are sent as the CSE wire
names (`site_search` -> `siteSearch`, `date_restrict` -> `dateRestrict`). 1 credit.

```typescript
const res = await client.google.customSearch({
  q: "abortcontroller fetch timeout",
  num: 5,
  site_search: "stackoverflow.com", // enforced on the returned results
  date_restrict: "y1",
});
for (const item of res.items ?? []) console.log(item.displayLink, item.title, item.link);
const next = res.queries.nextPage?.[0]?.startIndex;
```

Google serves many result links as `google.com/goto` redirects; `displayLink` always names the
real site. Pass `resolve_goto: true` to get the real URLs in `link`: the call takes about 2 minutes
(the timeout is raised to 300s for it) and costs 1 more credit per link resolved.

Not using this SDK? Keep your existing Custom Search code and change the host:
`https://api.scavio.dev/customsearch/v1?key=YOUR_SCAVIO_KEY&q=...`. `cx` is
accepted and ignored. Parameters that cannot be honoured (image search, `sort`,
`rights`) throw `BadRequestError` instead of being silently dropped. For the full
SERP (knowledge graph, AI overview, People Also Ask) use `google.search`.
[Docs](https://scavio.dev/docs/google-custom-search-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

### ChatGPT and Gemini (new in 0.26.0)

Send the prompt a buyer would ask and get the answer the assistant gives: the
full Markdown answer, the pages it cites, the web searches it ran (ChatGPT) and
the products it recommended. Both return the same shape under `data`, so one
parser tracks which brands each assistant recommends. ChatGPT costs 2 credits and
Gemini 5 credits per answered prompt; a failed prompt is not charged. Answers take 10-40 seconds, so both
methods raise the request timeout to 120s when the client's is shorter.

```typescript
const prompt = "What are the best CRM tools for small agencies?";

const chatgpt = await client.chatgpt.prompt({ prompt, country: "us" });
const gemini = await client.gemini.prompt({ prompt });

for (const { data } of [chatgpt, gemini] as any[]) {
  console.log(data.platform, "mentions HubSpot:", data.answer.markdown.includes("HubSpot"));
  console.log("  cited:", data.sources.slice(0, 5).map((s: any) => s.url));
  console.log("  products:", data.shopping.map((p: any) => p.title));
}

// ChatGPT also returns each source's title and publisher and the searches it ran.
console.log((chatgpt as any).data.search_queries);
```

Options: `chatgpt.prompt({ prompt, model?, country?, include_html? })` (prompt up
to 1024 characters) and `gemini.prompt({ prompt })` (up to 4000).
[ChatGPT docs](https://scavio.dev/docs/chatgpt-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) |
[Gemini docs](https://scavio.dev/docs/gemini-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

### Amazon

Responses are normalized to a stable shape (see the breaking-change note
below); each call costs 1 credit. `country` is an ISO 3166-1 alpha-2
marketplace code (`us`, `gb`, `de`, ...) and defaults to `us`.

```typescript
// Search products
await client.amazon.search({
  query: "laptop",
  country: "de",           // optional, marketplace
  page: 2,                 // optional, 1-based
});

// Get product by ASIN
await client.amazon.product({
  asin: "B09V3KXJPB",
  country: "us",           // optional
});

// Every seller offering that ASIN, with the buy box winner flagged
const res = await client.amazon.offers({ asin: "B09V3KXJPB" });
// res.data   -> { asin, title, count, total_offers, has_more_pages, page, offers[] }
// res.data.offers[i] -> { price, currency, condition, seller_name,
//                         is_buy_box_winner, is_fulfilled_by_amazon,
//                         shipping_price, list_price, delivery, prime_delivery }

// Supported marketplaces (no API key required)
await client.amazon.options();
```

There is no sort parameter: the marketplace was verified to ignore every sort
value and return the same unordered set, so exposing one would be a filter that
silently does nothing.

#### Amazon changed in 0.12.0 (breaking)

The Amazon API now returns a normalized shape instead of the previous raw
payload.

- `search` returns `{query, page, total_results, total_results_text, count, products[], filters[], related_searches[]}`.
  Each product is `{asin, title, url, image, price, currency, rating, reviews_count, is_sponsored, position, badge, sales_volume, delivery{is_free, date, fastest_date}}`.
- `product` returns flat fields: `price`, `list_price`, `currency`, `rating`, `reviews_count`, `features`, `images`, `videos`, `variants`, `specifications`, `best_sellers_rank`, `shipping`, and more. The old `buybox[]` array no longer exists — use `offers` for per-seller pricing.
- `offers` is new: every seller for one ASIN. 1 credit, page 1 only.
- `country` (ISO 3166-1 alpha-2) is the marketplace selector and replaces `domain`; `page` replaces `start_page`. Both old names still work as deprecated aliases.
- Nine options were removed: `language`, `currency`, `device`, `sort_by`, `pages`, `category_id`, `merchant_id`, `zip_code`, `autoselect_variant`. Sending one anyway still returns 200, with a top-level `warnings` array naming what was ignored.
- `options()` still returns `domains` and `countries`; `languages` and `currencies` are now always empty, because neither is a request parameter any more.

### Walmart

Eight endpoints. `stores` and store targeting on `search` / `product` are new in
0.17.0.

```typescript
await client.walmart.search({
  query: "tv",
  domain: "com",           // "com" | "ca" | "com.mx"
  page: 2,                 // 1-indexed
  sort_by: "rating_high",
  min_price: 100,
  max_price: 500,
});

await client.walmart.product({ product_id: "13544111159" });
await client.walmart.reviews({ product_id: "13544111159", page: 2 });
await client.walmart.category({ category_id: "3944_133251_1095191" });
await client.walmart.offers({ product_id: "13544111159" });
await client.walmart.seller({ seller_id: "101138578" });
await client.walmart.sellerProducts({ seller_id: "101138578" });

// Store targeting: find stores for a ZIP, then pass one with the ZIP.
const { data } = await client.walmart.stores({ zipcode: "50036" });
await client.walmart.search({
  query: "whole milk",
  delivery_zip: "50036",
  store_id: data.stores[0].store_id!, // "1389", Boone Supercenter
});

// walmart.ca works the same way with a postal code and domain "ca".
await client.walmart.stores({ zipcode: "M5V 2T6", domain: "ca" });
await client.walmart.product({
  product_id: "10220526",
  domain: "ca",
  delivery_zip: "M5V 2T6",
  store_id: "3106",
});
```

Credits are a function of the body: `search` and `category` cost 1 credit on
`domain` "com" or "ca" and 2 on "com.mx"; a store-targeted `search` or `product`
costs 2. `stores` and the other endpoints cost 1.

#### Walmart store targeting (0.17.0)

- `delivery_zip` and `store_id` must be sent **together**, on `search` or
  `product`. They work on walmart.com and walmart.ca (`domain: "ca"` with a
  Canadian postal code); walmart.com.mx does not support store targeting.
- Get `store_id` from `stores()` on the same domain. `store_id` decides the
  store; `data.location` in the response confirms which store was used.
- Store-targeted calls take 10-60 seconds — set a generous timeout. A
  `store_id` that does not exist returns 400, and a product the store does not
  carry returns 404.
- `product` accepts `domain: "ca"` only together with a store target.

#### Walmart changed in 0.15.0 (breaking)

- `device` is retired. Sending it still returns 200, with a top-level `warnings`
  array naming what was ignored. (`delivery_zip` and `store_id` were retired in
  0.15.0 and came back in 0.17.0 as store targeting.)
- `domain` is **not** retired — it is the price-bearing param, and it is accepted
  on `search` and `category`. Product-keyed endpoints are walmart.com only,
  except `product` with a store target (0.17.0).
- `page` (1-indexed) is the paging param; `start_page` remains a deprecated alias.
- `sort_by` gained `rating_high` and `new`.
- `fulfillment_speed` is `today` or `tomorrow` only. There is deliberately no
  `2_days` (it leaks 3-4 day items) and no `anytime` — omit the param instead.
- `offers` returns the **buy-box seller only**, not the full offer list.
- `seller_id` must be the numeric catalog id (`seller_catalog_id`, returned by
  `product` and `offers`). The GUID form of the id returns 404.
- `sellerProducts` has **no pagination** — roughly the first 40 server-rendered
  items. `total_count` reports the seller's real catalog size.

### Costco

Thirteen endpoints, new in 0.18.0. `country` is `"us"` (costco.com, default) or
`"ca"` (costco.ca); `search`, `product` and `warehouses` also take `"uk"`,
`"au"`, `"mx"`, `"jp"`, `"kr"` and `"tw"` (keyword, sort and paging only).

```typescript
// Warehouse numbers come from warehouses().
await client.costco.warehouses({ zip: "10025", limit: 3 });

// warehouse_id adds that warehouse's in-store price, stock and price code to
// every result on search, category and deals.
await client.costco.search({ query: "olive oil", warehouse_id: "1062", page_size: 5 });
await client.costco.category({ category: "televisions", sort_by: "price_low" });
await client.costco.categories();                         // departments
await client.costco.categories({ category_id: "30001" }); // one department's tree
await client.costco.product({ item_ids: ["100334960", "1492456"] }); // up to 20
await client.costco.reviews({ product_id: "100334960", sort_by: "most_helpful" });
await client.costco.autocomplete({ query: "kirk" });

// Online vs in-warehouse price at up to 10 warehouses, with discount, final
// price, promotion dates and price code.
await client.costco.prices({ item_id: "1492456", warehouse_ids: ["1062", "1107"] });

// In-warehouse stock status (never a quantity), pickup and same-day delivery.
await client.costco.availability({ item_number: "1492456", warehouse_ids: ["1062"] });

// Regular, premium and diesel prices near a location, or at given warehouses.
await client.costco.gas({ zip: "90001" });
await client.costco.gas({ warehouse_ids: ["1062", "1107"] });

// The current member coupon book (US only, no parameters).
await client.costco.coupons();

// Deal feeds: new, while_supplies_last, treasure_hunt, member_favorites,
// online_only, on_sale.
await client.costco.deals({ type: "treasure_hunt", warehouse_id: "1062" });

// Markdown finder at one warehouse: .97 clearance and .00/.88 manager
// markdowns by default; add special_buy for .49/.79/.89 endings.
await client.costco.clearance({
  warehouse_id: "1062",
  query: "snacks",
  price_codes: ["clearance", "manager_markdown", "special_buy"],
});
```

1 credit per call except where the body scales the work: `prices` costs 2 at 10
warehouses, `availability` 1 per 5 warehouses, `warehouses` 2 with
`country: "ca"`, and `gas` 2 by location on ca (by `warehouse_ids`, 1 per 5
warehouses on us and 2 per warehouse on ca). The clearance price codes are the
member-community decode of Costco shelf prices; Costco does not publish them,
and only items Costco lists online are covered.

### [BJ's Wholesale Club](https://scavio.dev/docs/bjs-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

BJ's Wholesale Club (bjs.com, the US warehouse club): one product in full,
keyword search and category listings (40 results, as the page lists them) with
the online price, sale dates and whether an item is in stock online or in
club, the category tree, product reviews, the guest coupon book and the club
directory by state. Where BJ's shows a member-only price to a visitor, the
answer flags it and gives the list price only; a club-only item has no online
price. Search is priced for the club BJ's assigns to the visit: a club cannot
be chosen, and there is no club price, club stock or ZIP club finder. US only,
prices in USD. 7 endpoints on `client.bjs` (new in 0.100.0): `product`,
`search`, `category`, `categories`, `reviews`, `coupons`, `clubs`. See the
[BJ's Wholesale Club API
page](https://scavio.dev/bjs-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.bjs.search({ query: "coffee" })) as any;
console.log(res.data.total, res.data.count, res.data.priced_for);
for (const it of res.data.results.slice(0, 5)) console.log(it.name, it.price, it.member_only_price, it.club_only);
const clubs = (await client.bjs.clubs({ state: "NY" })) as any;
for (const club of clubs.data.clubs.slice(0, 5)) console.log(club.club_id, club.name, club.state);
```

Every call raises the request timeout to `BJS_TIMEOUT` (240s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### Lowe's, Sam's Club, Canadian Tire and Dollar General

Four store-level retailers, new in 0.31.0. Each call answers for ONE store you
choose: get its number from the locator (`lowes.stores`, `samsClub.clubs`,
`canadianTire.stores`, `dollarGeneral.stores`) and pass it on every call.

```typescript
// Lowe's: store_id AND that store's own ZIP are required on search/product.
const lowesStores = await client.lowes.stores({ zip: "28117", limit: 1 });
const store = (lowesStores.data as any).stores[0];
const sid = store.store_id;                  // "0595"
const zip = store.address.postal_code;       // "28117"
await client.lowes.search({ query: "cordless drill", store_id: sid, zip });
await client.lowes.search({ query: "cordless drill", store_id: sid, zip, on_sale: true }); // that store's deals
await client.lowes.product({ item_id: "5016412045", store_id: sid, zip }); // stock, aisle_locations, nearby stores
await client.lowes.reviews({ item_id: "5016412045", sort: "most_helpful" });

// Sam's Club: search, savings and category answer for a club picked by
// location (echoed in data.club). product({ club_id }) targets one club.
await client.samsClub.clubs({ zip: "75201", limit: 5 });
await client.samsClub.search({ query: "paper towels", sort: "price_low" });
await client.samsClub.product({ item_id: "15325822107", club_id: "6372" }); // club_price, in_stock_at_club
await client.samsClub.savings({ sort: "top_selling" });   // Instant Savings
await client.samsClub.category({ category_id: "1150109" }); // clearance
await client.samsClub.reviews({ item_id: "15325822107", sort: "lowest" });

// Canadian Tire: prices in CAD, per store and province.
await client.canadianTire.stores({ postal_code: "M5V 2T6", sku: "0438858" }); // + quantity and aisle per store
await client.canadianTire.search({ query: "dewalt drill", store_id: "600" });
await client.canadianTire.product({ product_code: "0547273P", store_id: "600" });
await client.canadianTire.availability({ store_id: "600", skus: ["0438858", "0547273"] }); // up to 50
await client.canadianTire.clearance({ store_id: "600" }); // in-stock only by default
await client.canadianTire.deals({ store_id: "600", type: "sale" }); // or instant_rebate, special_buy, loyalty

// Dollar General: one stores() call with a upc gives that product's unit
// count at up to 25 nearby stores.
await client.dollarGeneral.stores({ zip: "75203", upc: "030772156629" });
await client.dollarGeneral.search({ query: "paper towels", store_id: "12629", in_stock_only: true });
await client.dollarGeneral.product({ upc: "030772156629", store_id: "12629" });
await client.dollarGeneral.deals({ store_id: "12629", type: "clearance" }); // or on_sale
await client.dollarGeneral.coupons();
```

Lowe's `search`, `product` and `stores` cost 2 credits and `reviews` 1; Sam's
Club `clubs` costs 1 and every other Sam's Club call 2; every Canadian Tire and
Dollar General call costs 1. Sam's Club caps
`available_quantity` at 8 (8 means 8 or more). Dollar General clearance items
carry the current price only, with no was-price. Canadian Tire and Dollar
General return a rating and review count but no review text.

### Sephora, Ulta Beauty, ALDI, Micro Center, Walgreens and CVS

Six US retailers, new in 0.32.0 (Sephora also reads Sephora Canada with
`country: "ca"`, see [Sephora Canada](#sephora-canada) below). Where prices or
stock are per store, pass the store number on the call (`aldi.stores`,
`microCenter.stores`, `walgreens.stores`; CVS has no locator).

```typescript
// Sephora: 60 products per page. product() takes a result's url (faster)
// or its product_id, and returns a review summary with pro and con
// sentiment counts - no review text.
await client.sephora.search({ query: "lipstick", sort: "best_selling", zip: "10001" }); // + same_day_eligible
await client.sephora.category({ category: "lipstick" });
await client.sephora.product({ product_id: "P510799" });

// Ulta Beauty: stores() is in stock / out of stock for one shade or size at
// the 10 stores nearest a ZIP (no unit counts).
await client.ulta.search({ query: "lipstick" });
await client.ulta.category({ category: "/shop/makeup/lips/lipstick" });
await client.ulta.product({ url: "https://www.ulta.com/p/serum-lipstick-pimprod2057119", sku: "2648428" });
await client.ulta.stores({ product_id: "pimprod2057119", sku_id: "2648428", zip: "10001" });

// ALDI: prices are per store AND per service_type - instore (default, the
// shelf price), pickup or delivery (online prices, often higher).
await client.aldi.stores({ zip: "33131" });
await client.aldi.search({ query: "milk", store_id: "151248", service_type: "pickup" });
await client.aldi.product({ product_id: "16902710", store_id: "151248" });

// Micro Center: stock is per 3-digit store_id (web store 029 when omitted);
// counts are capped at 25+ (quantity_capped).
await client.microCenter.stores({ state: "TX" });
await client.microCenter.search({ query: "rtx 5070", store_id: "131" });
await client.microCenter.product({ product_id: "691231", store_id: "131" }); // open-box units, stores_in_stock

// Walgreens: prices are national; stock() checks up to 20 stores per call.
const wg = await client.walgreens.stores({ zip: "60614" });
const storeNumber = (wg.data as any).stores[0].store_number; // "15350"
await client.walgreens.search({ query: "shampoo", store_id: storeNumber });
await client.walgreens.product({ product_id: "300452904" });
await client.walgreens.stock({ product_id: "300452904", store_ids: [storeNumber] });

// CVS: no store locator - the store number is on every cvs.com store page
// ("Store ID: #7019"). search() defaults to store 7019 (New York).
await client.cvs.search({ query: "toothpaste", store_id: "7019" });
await client.cvs.product({ product_id: "832677" });
await client.cvs.stock({ sku_ids: ["832677"], store_id: "7019" });
```

Sephora `search` and `category`, Ulta Beauty, ALDI and CVS calls cost 1 credit
each; Sephora `product` costs 2. Micro Center
`search` and `product` cost 2 and `stores` 1. Walgreens `search`, `product` and
`stores` cost 2 and `stock` 4. CVS `product` can take 10-30+ seconds, so it
raises the request timeout to `CVS_PRODUCT_TIMEOUT` (120s) when the client's is
shorter; it never lowers it. Every `sephora` call raises the request timeout
to `SEPHORA_TIMEOUT` (120s) the same way (0.94.0).

#### Sephora Canada

Sephora Canada (sephora.com/ca, Sephora's Canadian store: 152 stores per its
store list on Nov 25, 2026), new in 0.94.0 on `client.sephora`: pass
`country: "ca"` to `search`, `category` and `product`; `brand`, `brands`,
`suggestions`, `offers`, `stores` and `store` are Sephora Canada only and need
no country. Canadian beauty prices in CAD (The Ordinary, Dior, Rare Beauty,
Supergoop and the rest of the catalogue) with sale prices and dated offers.
Credits: `search`, `category`, `brand`, `brands`, `suggestions`, `stores` and
`store` 1 each; `product` and `offers` 2 (US credits are the same and
unchanged). Product and SKU ids are the same as on sephora.com, with CAD prices
as Sephora Canada gives them (French prices such as `33,00 $` are read as
33.00); `language: "fr"` returns French names, descriptions and facet values
with the same ids and prices. Sephora publishes no public product or store API.
See the
[Sephora API page](https://scavio.dev/sephora-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

```ts
// CAD price, list and sale price, sale scope, filters and facets.
await client.sephora.search({ query: "lip oil", country: "ca", filters: { on_sale: true }, include_facets: true });
// Every SKU with price, sale price, in_stock and only_few_left; the 10 latest
// reviews (no reviewer names) and Sephora's own AI review summary, labelled.
const item = (await client.sephora.product({ product_id: "P428500", country: "ca" })) as any;
for (const s of item.data.skus) console.log(s.sku_id, s.size, s.price, s.in_stock, s.only_few_left);
await client.sephora.brands();
await client.sephora.brand({ brand: "the-ordinary", sort: "best_selling" });
await client.sephora.suggestions({ query: "lip" });
const offers = (await client.sephora.offers()) as any;
for (const o of offers.data.offers) console.log(o.title, o.eligibility, o.promo_code, o.end_date, o.app_only);
await client.sephora.stores({ province: "QC" });
await client.sephora.store({ store: "toronto-eaton-centre" }); // address, phone, hours
```

Captured 2026-11-26: Dior Sauvage Eau de Parfum (`P428500`) at 128 to 300 CAD,
the 3.4 oz / 100 ml SKU 2038131 at 200 CAD with `in_stock: true` and
`only_few_left: false`; the Sephora Collection Oil Infusion Hydrating Lip Oil
(`P518068`) at a sale price of 10.50 CAD (list 15.00) in a `lip oil` search; 26
offers, among them 30% off Sephora Collection with `end_date`
2026-11-30T23:59:00.000-08:00; and 152 stores on the store list (ON 64, QC 26,
AB 22, BC 22). Listings take `sort`, `filters` (`brand`, `on_sale`, `new`,
`clean`, `rating` 1-4, `min_price`, `max_price`, `facets`, or a list of
`{ facet, value }`) and `include_facets`; a brand keyword such as
`the ordinary` answers that brand's products with a `redirect`. `zip` is US
only (a 400 with `country: "ca"`). `review_summary` is Sephora's own
AI-generated summary of customer reviews and is labelled as Sephora's; read it
as Sephora's summary, not as a fact. Offers carry `end_date` as given and no
start date; app-only offers are flagged `app_only`. Store address and phone are
public business data, returned as captured. Not available for Canada: stock per
store, a store finder by postal code, the full review list with its sorts or a
star filter, UPC (`upc` is always `null`: the pages show none), Beauty Insider
prices, cart or checkout, price history (poll and store the answers). For the
same product at other Canadian retailers use `client.dermstore`
(`country: "ca"`), `client.amazon` (`country: "ca"`) and `client.walmart`
(`domain: "ca"`); match on brand, name and size.

### Whole Foods, Harbor Freight, PetSmart, Petco, iHerb, Chewy and Menards

Seven US retailers, new in 0.33.0. Store-level prices or stock take a store
number from that retailer's locator (`wholeFoods.stores`,
`harborFreight.stores`, `petsmart.stores`, `petco.stores`, `menards.stores`);
iHerb and Chewy are online only.

```typescript
// Whole Foods: prices are per store (5-digit store_id, default 10145 Austin):
// regular_price, sale_price and prime_price. No ratings, reviews, UPCs or
// per-store unit stock. search() sorts by relevance, price_asc or price_desc.
const wf = await client.wholeFoods.stores({ zip: "10019" });
const wfStore = (wf.data as any).stores[0].store_id; // "10160"
await client.wholeFoods.search({ query: "milk", store_id: wfStore, on_sale: true });
await client.wholeFoods.category({ category: "cheese", store_id: wfStore, sort: "popular" });
await client.wholeFoods.deals({ store_id: wfStore });
await client.wholeFoods.product({ asin: "B078WVT2BC", store_id: wfStore }); // in_store and online prices, separately
await client.wholeFoods.store({ store_id: wfStore });
await client.wholeFoods.salesFlyer({ store_id: wfStore });

// Harbor Freight: national prices with sale and end date, public coupon,
// Inside Track member price and compare_at. availability() is a stock status
// per store (in_stock, limited, out_of_stock, not_carried) plus aisle, from
// a daily snapshot - no unit counts.
await client.harborFreight.search({ query: "cordless drill", sort: "member_price_low" });
await client.harborFreight.clearance({ query: "drill" });
await client.harborFreight.product({ sku: "73216" });
await client.harborFreight.prices({ skus: ["73216", "59716", "64508"] }); // up to 50
await client.harborFreight.stores({ query: "60601" });
await client.harborFreight.availability({ skus: ["73216"], zip: "90012" });
await client.harborFreight.reviews({ sku: "73216", limit: 10 });

// PetSmart: national price plus Autoship first-order and recurring price;
// stock is a unit count per store.
await client.petsmart.search({ query: "dog food", store_id: "1658" }); // in stock at that store only
await client.petsmart.product({ web_style_id: "36648" });
await client.petsmart.stores({ zip: "60601", sku: "5252900" }); // + quantity per store
await client.petsmart.storeStock({ store_id: "1658", skus: ["5252900"] });
await client.petsmart.availability({ pairs: [{ store_id: "1658", sku: "5252900" }] });
await client.petsmart.deals({ pet: "dog" }); // on_sale marks real price cuts

// Petco: national price plus Repeat Delivery (autoship) price. storeInventory()
// takes cat_entry_id (from search or product), not the part number.
await client.petco.search({ query: "dog food", sort: "price" });
await client.petco.category({ path: "dog/dog-food/dry-dog-food" });
await client.petco.product({ part_number: "3748364" });
const pc = await client.petco.stores({ zip: "10001" });
const pcStore = (pc.data as any).stores[0].store_id;
await client.petco.storeInventory({ cat_entry_ids: ["6131012"], store_id: pcStore });

// iHerb: online only, US store, USD. reviews() is the rating summary,
// histogram and top positive and critical review - not a full list.
await client.iherb.search({ query: "vitamin d", sort: "best_selling" });
await client.iherb.product({ product_id: "70316" });
await client.iherb.prices({ product_ids: ["62118", "70316", "77548"] }); // up to 50
await client.iherb.reviews({ product_id: "70316" });

// Chewy: one-time, Autoship and first-Autoship prices, MAP fields, ratings.
// A broad query can land on a category; data.redirect then names it.
await client.chewy.search({ query: "kong classic dog toy" });
await client.chewy.product({ product_id: "38485" });

// Menards: search one store (store_id required), then product() by item id or
// URL. Mail-in rebates and the final price after rebates; store_id adds stock.
await client.menards.stores({ zip: "55401" });
await client.menards.search({ query: "sledge hammer", store_id: "3181", sort: "price_asc" });
await client.menards.product({ item_id: "60893666613", store_id: "3181" });
```

Whole Foods, Harbor Freight, PetSmart and Petco calls cost 1 credit each.
iHerb calls cost 2 and Chewy calls 10. Menards `search` costs 2, `stores` 1 and
`product` 1, or 2 with a `store_id`. Petco calls can take 10-30 seconds, so every Petco
call raises the request timeout to `PETCO_SLOW_TIMEOUT` (120s); iHerb `search`
and `product` can take 10-25 seconds, so they raise it to `IHERB_SLOW_TIMEOUT`
(120s); Menards `product` with a store can take 10-40 seconds, so it raises it
to `MENARDS_PRODUCT_TIMEOUT` (120s). None ever lowers a longer client timeout.

### [Nordstrom](https://scavio.dev/docs/nordstrom-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Eight endpoints, nordstrom.com (US site only). `search` and `product` are new in
0.35.0; `category`, `brand`, `stores`, `availability` and `suggestions` are new
in 0.36.0; `reviews` is new in 0.37.0. `availability` costs 10 credits (the
product page plus the store lookup) and `reviews` 10; every other call costs 5.

- `search`, `category` and `brand` return 24 products a page with current and
  original price ranges, percent off, on-sale flag, rating, review count,
  badges and colors; `sort` is `relevance` (default), `rating`, `price_high`,
  `price_low`, `newest` or `percent_off`. `category` takes a `/browse` path or
  URL (departments, `sale/women`, `/browse/new`); `brand` takes a
  `/brands/<slug>--<id>` path or URL (a product's `brand_url` works). Both also
  return the category or brand (name, title, path, URL, breadcrumbs,
  subcategories) and the filter sidebar with option counts (top 100 options per
  group); filters inside a category URL are ignored.
- `product` takes a result's `url` or `style_id` and lists every color and size
  as a sku with UPC, price, price type, `in_stock` and the `quantity` available
  to ship. `in_stock` is true when the sku can be shipped or picked up in a
  store, so a sku can be in stock with `quantity` 0 (store-only).
- `reviews` takes `url` or `style_id` and returns the product's full review
  history, up to `max_reviews` per call (1-200, default 60). `sort` is
  `most_helpful` (default), `most_recent`, `highest_rated` or `lowest_rated`;
  filter with `stars` (e.g. `[1, 2]`), `verified_only`, `with_photos` or a text
  `search` (`search` cannot be combined with `sort`). The response carries the
  `summary` (average rating, total reviews, histogram, size and width rating,
  praised and criticized features with a quote, rating-only count), the
  `ai_summary`, `total_results`, `returned` and `has_more`. Rating-only reviews
  are included with `title` and `text` null.
- `availability` takes `url` or `style_id` (optionally `sku_id`) and returns per
  sku `ship_quantity`, `pickup_available`, `pick_quantity` and the stores that
  can do in-store pickup. Quantities are chain-wide; per store Nordstrom only
  says whether pickup is available, not how many.
- `stores` takes exactly one of `zip`, `latitude` + `longitude`, or
  `store_numbers` (array or comma-separated string), with `distance_miles`
  1-100 (default 100). Each store has address, phone, hours, daily hours,
  coordinates, pickup and curbside flags and amenities. A ZIP with no store in
  range is an empty list (still billed).
- `suggestions` returns the site's autocomplete strings for a partial `query`
  (`limit` 1-20, default 8).

```ts
const found = await client.nordstrom.search({ query: "dress", sort: "percent_off" });
const top = (found as any).data.products[0];
console.log(top.style_id, top.brand, top.name, top.price, top.percent_off);

const item = await client.nordstrom.product({ style_id: top.style_id });
for (const color of (item as any).data.colors) {
  for (const sku of color.skus) console.log(color.name, sku.size, sku.upc, sku.price, sku.price_type, sku.quantity);
}

const dresses = await client.nordstrom.category({ category: "/browse/women/clothing/dresses", sort: "price_low" });
const label = await client.nordstrom.brand({ brand: "/brands/astr-the-label--53360" });
const near = await client.nordstrom.stores({ zip: "10001" });

const stock = await client.nordstrom.availability({ style_id: "7737947" });
for (const sku of (stock as any).data.skus) {
  console.log(sku.sku_id, sku.size, sku.color, sku.ship_quantity, sku.pick_quantity, sku.pickup_store_count);
}

const ideas = await client.nordstrom.suggestions({ query: "nike air" });
console.log((ideas as any).data.suggestions);

const rev = (await client.nordstrom.reviews({ style_id: "7737947", sort: "most_recent", max_reviews: 100 })) as any;
const { summary } = rev.data;
console.log(summary.average_rating, summary.total_reviews, summary.ratings_histogram, summary.size_rating);
console.log(rev.data.total_results, rev.data.returned, rev.data.has_more, rev.data.ai_summary);
for (const r of rev.data.reviews.slice(0, 5)) {
  console.log(r.date, r.rating, r.title, r.text, r.size_purchased, r.helpful_votes, r.badges, r.photos.length);
}
const critical = await client.nordstrom.reviews({ style_id: "7737947", stars: [1, 2], verified_only: true });
```

`product` returns the reviews shown on the product page (up to about 13) plus
the total review count and star histogram; `reviews` returns the rest. An
unknown style id, sku id, category or brand is a 404. Every call raises the
request timeout to `NORDSTROM_TIMEOUT` (120s), except `reviews`, which takes
20-60s (up to about 100s at 200 reviews) and raises it to
`NORDSTROM_REVIEWS_TIMEOUT` (150s). Neither ever lowers a longer client timeout.
If the source page still fails after the API's own retries, the call is an
unbilled 502. For nordstromrack.com use `client.nordstromRack` (next section).

### [Nordstrom Rack](https://scavio.dev/docs/nordstromrack-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Eight endpoints, new in 0.38.0, nordstromrack.com (US site only), on
`client.nordstromRack`: a separate platform from `client.nordstrom` with the
same methods, options and credit costs (`availability` and `reviews` 10, the
rest 5).

- `category` takes Rack's `/shop` and `/clearance` paths: departments, deals,
  new arrivals, Clear the Rack (`/clearance`, `/clearance/women/clothing`) and
  flash events (`/shop/flash` lists the live events as subcategories,
  `/shop/flash/event-7` opens one). There is no `/browse` on Rack.
- `brand` takes `/brands/<slug>` (`/brands/adidas`); Rack brand pages carry no
  id, so the nordstrom.com `--<id>` form is a 404.
- Every product row carries `clearance_price_range`, and during Clear the Rack
  a clearance item can carry an extra percent off on top:
  `promotion_price_range` is the price after it and `promotion_percent_off`
  the extra percent. All three are null when not set; no response carries
  event start or end dates.
- `stores` and `availability` cover Rack stores only; pickup quantities are
  chain-wide.
- `reviews` returns Rack's own review pool, separate from nordstrom.com's, so
  the same style can show a different rating and review count on each.

```ts
const clr = (await client.nordstromRack.category({ category: "/clearance/women", sort: "percent_off" })) as any;
for (const p of clr.data.products.slice(0, 5)) {
  console.log(p.style_id, p.name, p.price, p.clearance_price_range, p.promotion_price_range, p.promotion_percent_off);
}

const events = (await client.nordstromRack.category({ category: "/shop/flash" })) as any;
console.log(events.data.category.subcategories.map((e: any) => e.path));

const item = await client.nordstromRack.product({ style_id: "8816500" });
const brand = await client.nordstromRack.brand({ brand: "/brands/adidas" });
const stock = await client.nordstromRack.availability({ style_id: "7737947" });
const near = await client.nordstromRack.stores({ zip: "10001" });
const rev = await client.nordstromRack.reviews({ style_id: "7737947", max_reviews: 50 });
```

Every call raises the request timeout to `NORDSTROM_RACK_TIMEOUT` (120s),
except `reviews`, which takes 15-60s (up to about 100s at 200 reviews) and
raises it to `NORDSTROM_RACK_REVIEWS_TIMEOUT` (150s). Neither ever lowers a
longer client timeout.

### [Best Buy](https://scavio.dev/docs/bestbuy-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints, new in 0.40.0, bestbuy.com (US, the default), on
`client.bestBuy`: `search`, `product`, `reviews`, `category`, `deals`,
`stores`, `availability`, `suggestions`, `prices`; with `country: "ca"` the
same nine read Best Buy Canada, plus the Canada-only `questions` (0.93.0, see
[Best Buy Canada](#best-buy-canada) below). US credits: `search`,
`product`, `reviews` and `prices` 2 each (`prices` is per call, up to 15
SKUs); `category` 2 for an `abcat` id and 3 for a `pcmcat` page; `deals` 3;
`stores` and `suggestions` 1; `availability` 2 flat for up to 8 stores.

- `search` and `category` return 18 organic products per page; sponsored
  tiles only with `include_sponsored: true`. `filters` takes `brand`,
  `on_sale`, `clearance`, `open_box`, and `min_price` with `max_price` (both
  bounds).
- `product` returns every open-box offer by condition (fair, good,
  excellent) with `savings_vs_new` and `savings_vs_regular`, plus UPC, model,
  the full spec table and the AI review summary.
- `availability` is store pickup status at up to 8 stores (nearest a `zip`,
  or the `store_ids` you pass; exactly one of the two): `in_stock`,
  `limited`, `ship_to_store`, `out_of_stock`, `not_available_for_pickup` or
  `unknown`. `quantity` is set only for `limited` (Best Buy's "only N left")
  and is null for `in_stock`.
- `prices` takes up to 15 SKUs; an unknown one comes back `found: false`.

```ts
const found = (await client.bestBuy.search({ query: "tv", filters: { brand: "Samsung", on_sale: true } })) as any;
for (const p of found.data.products.slice(0, 5)) {
  console.log(p.sku, p.model, p.price, p.regular_price, p.savings_percent, p.badge);
}

const item = (await client.bestBuy.product({ sku: "6607832" })) as any;
for (const ob of item.data.open_box) console.log(ob.condition, ob.price, ob.savings_vs_new, ob.savings_vs_regular);

const stock = (await client.bestBuy.availability({ sku: "6607832", zip: "94103", max_stores: 5 })) as any;
for (const s of stock.data.stores) console.log(s.store_id, s.name, s.status, s.quantity, s.pickup_date);

const prices = await client.bestBuy.prices({ skus: ["6607832", "6673112", "6679316"] });
const deals = await client.bestBuy.deals();
const rev = await client.bestBuy.reviews({ sku: "6607832", sort: "newest" });
const tvs = await client.bestBuy.category({ category_id: "abcat0101001", sort: "price_low" });
const near = await client.bestBuy.stores({ zip: "94103" });
const terms = await client.bestBuy.suggestions({ query: "ps5 con" });
```

Every call raises the request timeout to `BEST_BUY_TIMEOUT` (120s) and never
lowers a longer client timeout; `availability` typically takes 5-20s. An
unknown SKU or category is a 404.

#### Best Buy Canada

Best Buy Canada (bestbuy.ca, Best Buy's Canadian store: 142 stores across
Canada per Best Buy's FY2026 10-K, plus a marketplace of third-party sellers):
pass `country: "ca"` to any of the nine methods; `questions` is Best Buy Canada
only and needs no country. 1 credit per call on every Canada call (US credits
are unchanged). Prices in CAD as Best Buy Canada gives them; `language: "fr"`
returns French names, specs and links with the same SKUs and prices. Best Buy's
developer API (developer.bestbuy.com) covers bestbuy.com only. See the
[Best Buy API page](https://scavio.dev/bestbuy-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

```ts
// CAD price, regular price, savings, sale_ends_at and the ehf for province.
await client.bestBuy.search({ query: "4k tv", country: "ca", sort: "price_low", province: "QC" });
// UPC, sale start / end (UTC), ehf_by_province, open-box and refurbished SKUs.
await client.bestBuy.product({ sku: "19791103", country: "ca" });
// Exact units per store near a postal code (no prices: they are national).
const stock = (await client.bestBuy.availability({ sku: "19791103", country: "ca", postal_code: "H3B 4W8", max_stores: 5 })) as any;
for (const s of stock.data.products[0].stores) console.log(s.store_id, s.name, s.city, s.units, s.status);
await client.bestBuy.deals({ country: "ca", collection: "black_friday" });
await client.bestBuy.stores({ country: "ca", postal_code: "M5V 3L9" });
await client.bestBuy.prices({ skus: ["19791103", "19296507"], country: "ca" });
await client.bestBuy.questions({ sku: "19296507", sort: "most_answered" });
```

Captured 2026-11-25: the Apple MacBook Air 13.6" (2026, M5, 16GB / 512GB, SKU
19791103) at 1589.99 CAD (regular 1789.99, `sale_ends_at`
2026-12-03T07:00:00Z), with 35 units in the Centreville store in Montreal
(store 651). The price is national (the same in every province and store); only
the environmental handling fee varies by province (`province`, default `ON`;
`ehf_by_province` on product and prices). A store with no stock record for the
SKU comes back `status: "unknown"` with `units: null`, never out of stock.
Listings take `page_size` 1-100 (default 24), the sorts `best_match`,
`price_low`, `price_high` and `rating` (`best_selling`, `best_discount` and
`newest` are a 400 for Canada) and the extra filters `rating`, `sold_by`,
`seller`, `in_stock_online` and `facets`; results are capped at the first 2,000
of a query (`results_capped`). Marketplace sellers come back named as Best Buy
Canada lists them. Product `rating` and `review_count` are null (read them from
`reviews` or `prices`). `deals` takes a `collection` (`black_friday`,
`top_deals`, `clearance`, `open_box`, `refurbished`); `dates_text` carries the
collection's own dates when its page states them ("Sale kicking off November 19
and running until December 3" on the Black Friday collection). `availability`
takes 1-20 `skus` and exactly one of `postal_code` (`max_stores` 1-50) or up to
50 `store_ids`; `stores` takes a `postal_code`, a `city` or `latitude` +
`longitude`. Not available for Canada: per-store prices (the price is
national), a Deal of the Day (Best Buy Canada has none), results past 2,000 per
query, review photos hosted off Best Buy, cart or checkout, price history (poll
and store the answers). For the same model at other Canadian retailers use
`client.amazon` (`country: "ca"`), `client.walmart` (`domain: "ca"`),
`client.costco` (`country: "ca"`) and `client.canadianTire`; match on brand and
model.

### [Newegg](https://scavio.dev/docs/newegg-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Newegg (newegg.com, the US computer and electronics store): keyword search,
category listings and the deal stores (Shell Shocker, Black Friday) with the
price, list price, instant rebate, shipping and the seller; the category menu;
one item in full; every seller's offer on an item by condition; reviews; a
marketplace seller's store and its products; and search suggestions. Country
us, ca or one of 9 Newegg Global storefronts (local currency, part of the
catalog). When Newegg serves a different item than the one requested, the
answer shows both. 10 endpoints on `client.newegg` (new in 0.100.0): `search`,
`category`, `categories`, `product`, `offers`, `reviews`, `deals`, `seller`,
`sellerProducts`, `suggestions`. See the [Newegg API
page](https://scavio.dev/newegg-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.newegg.search({ query: "rtx 5070" })) as any;
console.log(res.data.total, res.data.count);
for (const it of res.data.items.slice(0, 5)) console.log(it.title, it.price, it.list_price, it.in_stock);
const offers = (await client.newegg.offers({ item_number: "19-113-877", sort: "price" })) as any;
console.log(offers.data.total, offers.data.tabs.map((t: any) => [t.condition, t.lowest_price]));
for (const o of offers.data.offers.slice(0, 5)) console.log(o.price, o.condition, o.shipping.free, o.seller.marketplace);
```

Every call raises the request timeout to `NEWEGG_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Sweetwater](https://scavio.dev/docs/sweetwater-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Sweetwater (sweetwater.com, the US music instrument and pro audio retailer):
keyword search (42 results in Sweetwater's relevance order; a keyword that
opens a category takes sort and page) with the price, retail price, price
drops, rebates, special offers, units on hand, available and on order, and
open-box units; category listings (42 a page, facets); one item in full with
specs; the serial-numbered units of an instrument with each unit's weight and
photos; reviews (4 sorts, star filter, up to 100 a page); and the Deal Zone
pages. US only, prices in USD. Gear Exchange (used listings by private
sellers) is not covered. 6 endpoints on `client.sweetwater` (new in 0.102.0):
`search`, `category`, `product`, `serialUnits`, `reviews`, `deals`. See the
[Sweetwater API
page](https://scavio.dev/sweetwater-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.sweetwater.search({ query: "boss delay pedal" })) as any;
console.log(res.data.landed_on, res.data.count, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.price, it.retail_price, it.on_hand, it.available);
const units = (await client.sweetwater.serialUnits({ item_id: "StratAU2HEUB" })) as any;
console.log(units.data.name, units.data.price, units.data.count);
for (const u of units.data.units) console.log(u.serial_number, u.weight_lbs);
```

Every call raises the request timeout to `SWEETWATER_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [TCGplayer](https://scavio.dev/docs/tcgplayer-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Thirteen endpoints, new in 0.41.0, tcgplayer.com (US marketplace, USD), 1
credit each, on `client.tcgplayer`: `search`, `product`, `listings`,
`priceHistory`, `sales`, `games`, `sets`, `priceGuide`, `suggestions`,
`trending`, `seller`, `sellerFeedback`, `sellerProducts`. Every game
TCGplayer lists (Pokemon, Magic: The Gathering, Yu-Gi-Oh!, One Piece, Lorcana
and 60+ more).

- `product`, `listings`, `priceHistory` and `sales` take `product_id` or a
  tcgplayer.com `/product/<id>/` `url`. `search` needs a `query` unless
  `game` or `set` is given.
- `product` returns the market price per SKU (condition x printing x
  language, e.g. Near Mint / Normal / English) with `lowest_sale_price`,
  `highest_sale_price` and `sale_count`: recent SALE statistics, not live
  listings. Use `listings` for live offers (up to 50 per page).
- `priceHistory` covers up to a year per SKU (`month`, `quarter` default,
  `semi_annual`, `annual`); `low_sale_price` and `high_sale_price` are null in
  a bucket with no sales. `sales` returns only the 5 most recent sales.
- `priceGuide` is a whole set's price table, cards or sealed, up to 500 rows
  per page; take the `set_id` from `sets`.
- Seller methods take the 8-character `seller.key` from a listing.

```ts
const found = (await client.tcgplayer.search({ query: "charizard", game: "pokemon", sort: "price_desc" })) as any;
for (const p of found.data.products.slice(0, 5)) console.log(p.product_id, p.name, p.set_name, p.market_price);

const card = (await client.tcgplayer.product({ product_id: 219058 })) as any;
for (const s of card.data.skus) {
  console.log(s.condition, s.printing, s.language, s.market_price, s.lowest_sale_price, s.highest_sale_price, s.sale_count);
}

const offers = (await client.tcgplayer.listings({ product_id: 219058, condition: ["Near Mint"] })) as any;
for (const l of offers.data.listings) console.log(l.price, l.shipping_price, l.seller.name, l.seller.rating_percent);

const hist = (await client.tcgplayer.priceHistory({ product_id: 219058, range: "month" })) as any;
console.log(hist.data.totals.quantity_sold, hist.data.skus[0].buckets[0]);

const sales = await client.tcgplayer.sales({ product_id: 219058 });
const games = await client.tcgplayer.games();
const sets = await client.tcgplayer.sets({ game: "pokemon" });
const guide = await client.tcgplayer.priceGuide({ set_id: 604, limit: 500 });
const terms = await client.tcgplayer.suggestions({ query: "charizard" });
const hot = await client.tcgplayer.trending({ game: "pokemon" });
const seller = await client.tcgplayer.seller({ seller_key: "58f7acae" });
const feedback = await client.tcgplayer.sellerFeedback({ seller_key: "58f7acae", rating: 1 });
const stock = await client.tcgplayer.sellerProducts({ seller_key: "58f7acae", game: "pokemon" });
```

Every call raises the request timeout to `TCGPLAYER_TIMEOUT` (120s) and never
lowers a longer client timeout. An unknown product id, game, set or seller key
is a 404. No store locator, product reviews or buylist prices.

### [Nintendo](https://scavio.dev/docs/nintendo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

The Nintendo eShop and My Nintendo Store in 46 countries. Six endpoints on
`client.nintendo` (new in 0.62.0), 1 credit each: `search`, `product`,
`prices`, `deals`, `releases` and `dlc`.

- Markets (`country`, default `us`) and languages (`language`, default the
  market's first): Americas us (USD), ca (CAD; en or fr), mx (MXN; es), br
  (BRL; pt), ar (ARS), cl (CLP), co (COP) and pe (PEN) (es); Europe in the
  market's language: gb (GBP) and ie (EUR) (en), de and at (EUR; de), ch
  (CHF; de, fr or it), fr, be (fr or nl), nl, lu (fr), it, es and pt (EUR), au
  (AUD), nz (NZD) and za (ZAR) (en); pl (PLN), cz (CZK), se (SEK), no (NOK),
  dk (DKK), fi, sk, hu, ro, bg, gr, hr, si, ee, lv, lt, mt and cy (EUR) read
  the English European catalog with that country's own prices; jp (JPY; ja).
  `prices` also serves kr (KRW), hk (HKD), tw (TWD) and il (EUR, European
  item ids). ph (no Philippines item ids published yet), ru (no eShop), uk
  (use gb) and countries with no eShop data answer 400.
- Item ids (`nsuid`) are per eShop region: Americas, Europe (EU / EFTA, GB,
  AU, NZ, ZA, IL), Japan, Korea, and Hong Kong + Taiwan (Taiwan uses Hong
  Kong ids). An id from one region is `not_found` in another and there is no
  cross-region title mapping: look the game up with `search` or `product` in
  that region, then call `prices` for any country of the region (up to 50
  ids). Americas search tiles carry a `slug` and no `nsuid`: read the product
  with the slug.
- Prices are always the requested country's eShop price in its currency;
  `sale_start` and `sale_end` are the eShop's own sale window. Nintendo shows
  no price history or historical low: poll `prices` to build one.
- Americas `deals` are Nintendo's featured sale pages, not every discounted
  game (check any id with `prices`); Europe and Japan `deals` are every game
  on sale.
- Americas `search` sorts by relevance or newest only and takes no filters;
  the Americas `releases` lists are one page. An unsupported sort or filter
  answers 400, never silently dropped.
- No user reviews (Nintendo's stores have none; age ratings only), no
  best-seller charts and no autocomplete.

```typescript
// One game's price, sale price and sale end in each Americas eShop country.
for (const country of ["us", "ca", "mx", "br"] as const) {
  const r = (await client.nintendo.prices({ ids: ["70010000095431"], country })) as any;
  const p = r.data.prices[0];
  console.log(country, p.currency, p.price, p.regular_price, p.sale_price, p.sale_end);
}

// A product by nsuid; Americas search tiles carry a slug instead.
const prod = (await client.nintendo.product({ nsuid: "70010000095431" })) as any;
console.log(prod.data.product.title, prod.data.product.platform, prod.data.product.price);

// Europe search with an nsuid per item, Americas deals with their sale pages, and a game's DLC.
const gb = (await client.nintendo.search({ query: "mario", country: "gb", sort: "price_asc" })) as any;
const deals = (await client.nintendo.deals({ sort: "ending_soon" })) as any;
const dlc = (await client.nintendo.dlc({ slug: "super-smash-bros-ultimate-switch" })) as any;
console.log(gb.data.total, deals.data.sales, dlc.data.game.title, dlc.data.count);
```

Every call raises the request timeout to `NINTENDO_TIMEOUT` (120s; Americas
searches take about 8 to 13s) and never lowers a longer client timeout;
failed calls are not charged, a not-found is charged.

### [H&M](https://scavio.dev/docs/hm-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

H&M in 47 countries. Nine endpoints on `client.hm` (new in 0.63.0):
`search`, `product` (2 credits), `stock`, `stores`, `category`, `deals`,
`newArrivals`, `suggestions` and `production` (1 credit each).

- Markets (`country`, default `us`) and languages (`language`, default the
  market's first): us (USD), ca (CAD; en or fr), mx (MXN; es), gb (GBP), ie
  (EUR), de and at (EUR; de), ch (CHF; de, fr or it), fr, be (nl or fr), nl,
  it, es, pt (EUR), se (SEK), fi (EUR; fi or sv), dk (DKK), no (NOK), pl
  (PLN), cz (CZK), sk (EUR), hu (HUF), ro (RON), bg (EUR), gr (EUR), rs
  (RSD), tr (TRY), ua (UAH), il (ILS; he), hk and mo (HKD; zh or en), tw
  (TWD; zh or en), jp (JPY), kr (KRW), in (INR), my (MYR), ph (PHP), sg
  (SGD), vn (VND), au (AUD), each in its own language; and hr, cy, ee, lv,
  lt, lu and si on H&M's shared English EUR store (answers say store `eu`).
- Every endpoint serves all 47 except `product` (not mo, tw or the shared EU
  store countries: use `search` or `stock` there) and `stores` (not mo: H&M
  lists no stores there). Countries where H&M runs a separate site (ae, eg,
  id, th, br, cn) or has no online store, ru, and uk (use gb) answer 400
  before anything is charged.
- Article codes are global: the same 10-digit code in every market, so one
  code compares a price across markets with one call per `country`.
- `price` is what a non-member pays now; `member_price` is H&M's member price
  as shown to signed-in members; `prior_price` is the earlier price H&M shows
  next to an EU markdown; `product` adds `price_disclosure` where H&M shows
  one.
- `stock` is online stock per size: H&M publishes no per-size store stock
  (`search` with `store` lists a store's assortment). `product` carries the
  rating and the latest reviews H&M shows (up to 10, with fit feedback): there
  is no full review list.
- Category ids are the same in every market (`ladies_dresses`, `men_jeans`,
  ...). H&M runs sales in seasons, so `deals` may return an empty grid
  between sales.
- No price history (poll to track changes), no checkout or member-only cart
  prices; H&M's sibling brands (COS, Weekday, & Other Stories, Monki, ARKET)
  are not covered.

```typescript
// One article's price in several markets: article codes are the same everywhere.
for (const country of ["gb", "ca", "ch", "pl", "se"] as const) {
  const p = ((await client.hm.product({ article_code: "1347936009", country })) as any).data;
  console.log(country, p.currency, p.price, p.regular_price, p.sale_price, p.member_price);
}

// Online stock by size (not store stock) for every colour of a product.
const st = ((await client.hm.stock({ article_code: "1310382004" })) as any).data;
console.log(st.sizes_in_stock, st.sizes_total, st.colors[0].sizes);

// Search, a category grid, the sale grid (may be empty between sales) and stores.
const res = (await client.hm.search({ query: "jeans", country: "de", language: "de", sort: "price_asc" })) as any;
const dresses = (await client.hm.category({ category: "ladies_dresses", country: "gb" })) as any;
const sale = (await client.hm.deals({ country: "gb", department: "men" })) as any;
const stores = (await client.hm.stores({ city: "New York" })) as any;
console.log(res.data.total, dresses.data.total, sale.data.total, stores.data.stores[0].store_code);

// Where an article is made, as H&M publishes it.
const made = (await client.hm.production({ article_code: "1310382004" })) as any;
console.log(made.data.production_countries, made.data.countries[0].suppliers[0].name);
```

Every call raises the request timeout to `HM_TIMEOUT` (120s; `product` can
take up to about a minute) and never lowers a longer client timeout; failed
calls are not charged, a not-found is charged.

### [Zara](https://scavio.dev/docs/zara-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Zara in 102 storefronts. Twelve endpoints on `client.zara` (new in 0.64.0):
`search`, `product`, `materials`, `stock`, `stores`, `storeStock`,
`categories`, `category`, `deals`, `newArrivals`, `prices` and
`suggestions`.

- Credits are what each request spent (`credits_used` in the response): 2
  per call for `search`, `materials`, `stock`, `stores`, `categories` and
  `category`; `product` 2 (4 by `reference` or when the slug is another
  market's or language's, 6 for both); `storeStock` 2 with `store_ids`, 4
  with `lat` + `lng`; `deals` 4 (2 when the market has no special-prices
  category); `newArrivals` 4; `prices` 2 per market that answered;
  `suggestions` 2 (4 when the English fallback runs). China (`cn`, Zara's
  separate site) costs 1 credit per call instead of 2.
- Markets (`country`, default `us`; `gb` for the United Kingdom): the 102
  Zara storefronts with an online store of their own, each in its own
  currency and Zara's own languages (`language`, default the first Zara
  lists; 205 market-languages), e.g. us (USD; en, es), ca (CAD; en, fr), mx,
  br, gb, the euro countries, ch (CHF; en, fr, de, it), pl, tr, il, ae, sa,
  eg, ma, in, jp (JPY), kr (KRW), cn (CNY), hk, mo and tw (zh-Hant, en), sg,
  th, vn, au, nz, za and the rest of Latin America and Europe Zara sells
  online in. The `ZaraCountry` type lists all 102.
- Every endpoint serves all 102 except `stores` and `storeStock` (not ao or
  iq: Zara lists no stores there), `newArrivals` (not dz) and `suggestions`
  (not ad, al, am, az, ba, dz, mk, mo, uz or xk). Belarus, uk (use gb) and the
  countries Zara serves only from its worldwide store answer 400 before
  anything is charged.
- References are global on Zara's international site, so `prices` compares
  one reference across up to 10 markets in one call. A colour's product id
  is usually the same across markets but can differ, and `cn` runs its own
  ids, so match across markets with the reference.
  Prices are numbers in the market's own currency, never converted;
  `old_price` is set only on a markdown.
- `stock` is online stock per size; `storeStock` is units per size in
  physical stores (sales floor and stockroom). `materials` gives composition,
  care and the country of production as Zara states it.
- Zara runs seasonal sales and lists special prices between them: `deals`
  finds each market's special-prices list live and answers an empty list (not
  an error) where a market has none for the section. Category ids are shared
  across the northern-hemisphere catalogue; au, za and br run their own.
- No reviews (Zara shows none), no price history (poll `prices`); Inditex's
  other brands (Pull&Bear, Massimo Dutti, Bershka, Stradivarius, Oysho, Zara
  Home, Lefties) are not covered.

```typescript
// Zara prices by country: one reference in up to 10 markets, each in its own currency.
const p = (await client.zara.prices({ reference: "4591/381", countries: ["us", "gb", "es", "jp", "mx"] })) as any;
for (const m of p.data.markets) console.log(m.country, m.currency, m.price, m.old_price, m.title);

// Search, then the product page (product_id + seo_slug) and online stock by size.
const res = (await client.zara.search({ query: "blazer" })) as any;
const item = res.data.items[0];
const prod = (await client.zara.product({ product_id: item.product_id, slug: item.seo_slug })) as any;
const st = (await client.zara.stock({ product_id: "588478514" })) as any;
console.log(prod.data.colors[0].sizes, st.data.sizes_in_stock, st.data.sizes_total);

// Stores near a point, then units per size in those stores.
const stores = (await client.zara.stores({ lat: 40.7128, lng: -74.006 })) as any;
const ids = stores.data.stores.slice(0, 8).map((s: any) => s.store_id);
const units = (await client.zara.storeStock({ product_id: "553306790", store_ids: ids })) as any;
console.log(units.data.stores_with_stock, units.data.stores_without_stock);

// The SPECIAL PRICES list (empty where a market has none) and new arrivals.
const deals = (await client.zara.deals({ section: "woman" })) as any;
const fresh = (await client.zara.newArrivals({ country: "gb", section: "woman" })) as any;
console.log(deals.data.total, fresh.data.total);
```

Every call raises the request timeout to `ZARA_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Uniqlo](https://scavio.dev/docs/uniqlo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Uniqlo in 41 markets. Twelve endpoints on `client.uniqlo` (new in 0.68.0):
`search`, `product`, `stock`, `storeStock`, `stores`, `reviews`,
`suggestions`, `category`, `deals`, `newArrivals`, `categories` and
`prices`.

- 1 credit per call; `storeStock` 2 when resolved from `product_id` +
  `color` + `size` (1 with `l2_id`); `prices` 1 per market that answered (a
  market that does not sell the product answers too; failed markets are
  free).
- Markets (`country`, default `us`; `language`, default the local language):
  every endpoint on us (USD), jp (JPY), kr (KRW); `search` + `product` on
  Uniqlo's Greater China sites tw (TWD), hk (HKD), cn (CNY), in Chinese, with
  their own product codes; `product` + `prices` on au, be (nl, fr, en), ca
  (en, fr), de, dk, es, fr, gb (GBP; `uk` accepted), id, in, it, my, nl, ph,
  se, sg, th, vn and Uniqlo's EU store (EUR, English) for at, bg, cz, ee, fi,
  gr, hr, hu, ie, lt, lu, lv, pl, pt, ro, si and sk. The `UniqloProductCountry`
  type lists all 41.
- Countries with no Uniqlo online store (ch, no, nz, mx, tr, ae, il, ru), a
  market an endpoint does not serve and a language a market does not serve
  answer 400 before anything is charged.
- Product ids (`E479000-000`) are global on uniqlo.com, so `prices` compares
  one id across up to 10 markets in one call. Prices are numbers in the
  market's own currency, never converted. On us, jp, kr and ca (and on some
  items sg, my and in) Uniqlo marks a drop with flags only, so `promo_price`
  equals `price`; in Europe, Australia and most of Southeast Asia
  `promo_price` is below `price`. `on_sale`, `limited_offer` and
  `price_flags` carry the flags. Only a limited-time offer has a window:
  quote Uniqlo's own label in `price_flags.name` (e.g. "until 11/18"), not a
  date read from `end`; a sale flag carries a start but no end, and Select
  Colors/Sizes Only carries no dates.
- `price_group`: `product` and `prices` default to `"00"`, Uniqlo's regular
  price list. Search can list the same `product_id` a second time in price
  group `"01"`, mostly Uniqlo's Select Colors/Sizes Only sale price for some
  colours / sizes; pass `price_group: "01"` to `product` to read that price
  and the colours / sizes it covers. `prices` compares group `"00"` unless
  `price_group` is sent.
- `stock` is online stock per variant (Uniqlo caps the quantity it shows at
  11); `storeStock` is the status per store near a point (no unit counts).
  Send it the price group the variant came from (`price_group`, default
  `"00"`): a variant of price group 01 asked as 00 reads out of stock in
  every store.
- `reviews` carry rating, title, text, date, fit (1 tight to 5 loose, null
  when not given), purchased size and colour, and height, weight and age
  ranges; no reviewer names or locations. Review totals are pooled per region
  (the European markets share one pool).
- No price history (poll `prices` and store your own) and no store-level
  prices. GU is a separate brand and not a separate platform here; Uniqlo's
  own listings can include GU collaboration items (kr limited offers did).

```typescript
// Uniqlo prices by country: one product id in up to 10 markets, each in its own currency.
const p = (await client.uniqlo.prices({ product_id: "E479000-000" })) as any;
for (const m of p.data.markets) console.log(m.country, m.currency, m.price, m.promo_price, m.on_sale);
console.log("not sold in:", p.data.not_sold);

// On us, jp, kr and ca a sale or limited-time offer is a flag: promo_price equals price there.
const prod = (await client.uniqlo.product({ product_id: "E479000-000" })) as any;
console.log(prod.data.price, prod.data.promo_price, prod.data.limited_offer, prod.data.price_flags);

// Online stock per colour x size, then one variant in the stores near a point.
const st = (await client.uniqlo.stock({ product_id: "E479000-000" })) as any;
console.log(st.data.variants_in_stock, st.data.variants_total);
// Send the price group the variant came from (default "00").
const near = (await client.uniqlo.storeStock({ lat: 40.758, lng: -73.9855, l2_id: "08665900", price_group: "00" })) as any;
console.log(near.data.stores_with_stock, near.data.total_stores);

// Reviews with fit and the purchased size.
const rev = (await client.uniqlo.reviews({ product_id: "E479000-000", sort: "most_helpful" })) as any;
for (const r of rev.data.reviews) console.log(r.rating, r.fit, r.fit_label, r.purchased_size);

// Search, limited-time offers, and Greater China search with its own codes.
const res = (await client.uniqlo.search({ query: "heattech", sort: "price_asc" })) as any;
const offers = (await client.uniqlo.deals({ type: "limited_offer" })) as any;
const tw = (await client.uniqlo.search({ query: "牛仔褲", country: "tw" })) as any;
console.log(res.data.total, offers.data.total, tw.data.items[0].product_id);
```

Every call raises the request timeout to `UNIQLO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [ASOS](https://scavio.dev/docs/asos-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

ASOS in 235 countries. Eleven endpoints on `client.asos` (new in 0.65.0), 1
credit each: `search`, `product`, `stock`, `reviews`, `suggestions`,
`category`, `categories`, `brands`, `deals`, `newArrivals` and `markets`.

- Markets (`country`, default `gb`; `currency`, default ASOS's own default
  for the country): the 235 countries in ASOS's own country selector, served
  by 13 ASOS stores. Eleven have a site of their own in their own language:
  gb (GBP), us and pr (USD), fr and mc (EUR, French; the French overseas
  territories in USD), de and at (EUR, German), es and ad (EUR, Spanish), it,
  sm and va (EUR, Italian), au (AUD), dk (DKK), nl (EUR), pl (PLN) and se
  (SEK). ASOS's European store (33 countries, English) and its international
  store (170 countries, English) serve the rest. `currency` takes any
  currency ASOS offers the country (245 combinations, e.g. ae AED or GBP, il
  ILS, GBP or USD, jp USD or GBP); `markets` lists them, and the
  `AsosCountry` type lists all 235.
- Every endpoint serves every combination except `suggestions` on pl (ASOS's
  Polish store answers no suggestions). Russia and Belarus (ASOS is not
  selling there), uk (use gb) and countries ASOS does not list answer 400
  before anything is charged.
- Product and category ids are the same on every store (titles in the
  store's language). Countries served by the same ASOS store in the same
  currency share one price list, except Ireland, which has its own euro
  prices on ASOS's European store (measured 2026-11-16 on all 245
  country-currency combinations); which products are offered still differs by
  country. `price` is the lowest size price when ASOS prices sizes differently
  (variants carry each size's price). Prices come back as numbers in the requested currency, never
  converted: `price`, `previous_price` (ASOS's "was"), `rrp`,
  `lowest_price_30d` where ASOS shows it, `is_marked_down`, `is_outlet`,
  `discount_percent` and `discount_basis`.
- `stock` is online stock per variant for up to 100 product ids per call
  (ASOS has no physical stores) and carries variant ids, not size names:
  `product` carries the sizes.
- Which reviews come back depends on the store: gb, us, au and ASOS's
  European and international stores share one English review pool; es, it,
  nl, se, dk and pl add reviews written in their own language to that pool; fr
  and de show only reviews written in French or German (each review carries
  its language). Up to 50 per page, with fit and quality averages and ASOS's
  labelled AI summary; no reviewer names.
- Keyword search serves at most 2,088 results whatever `total` says
  (`max_reachable`); `category`, `deals` and `newArrivals` page through
  everything. The `search` brand filter takes brand facet ids from a search
  answer; `brands` returns category ids to pass to `category`.
- No outlet (ASOS's outlet categories are empty), no promo codes (shown only
  to signed-in shoppers), no price history (poll `stock`).

```typescript
// One product's price and online stock by size in several stores and currencies.
// import type { AsosCountry, AsosCurrency } from "scavio";
const stores: Array<{ country: AsosCountry; currency?: AsosCurrency }> = [
  { country: "gb" }, { country: "us" }, { country: "fr" }, { country: "ae", currency: "AED" },
];
for (const m of stores) {
  const p = (await client.asos.product({ product_id: "210309625", ...m })) as any;
  console.log(p.data.store, p.data.currency, p.data.price, p.data.previous_price, p.data.rrp);
  console.log(p.data.variants.map((v: any) => [v.size, v.in_stock, v.low_stock]));
}

// Price and online stock of up to 100 ids in one call (variant ids; product() has the sizes).
const st = (await client.asos.stock({ product_ids: ["205338218", "206956133", "209793673"], country: "de" })) as any;
console.log(st.data.products.map((x: any) => [x.product_id, x.price, x.in_stock]), st.data.not_found);

// Search, reviews and the SALE list.
const res = (await client.asos.search({ query: "jeans", sort: "price_asc", gender: "women" })) as any;
console.log(res.data.total, res.data.max_reachable, res.data.items[0]?.title);
const rv = (await client.asos.reviews({ product_id: "210309625", sort: "newest", page_size: 50 })) as any;
console.log(rv.data.summary.average, rv.data.ai_summary);
const sale = (await client.asos.deals({ country: "us", gender: "men" })) as any;
console.log(sale.data.total);
```

Every call raises the request timeout to `ASOS_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Fashion Nova](https://scavio.dev/docs/fashionnova-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Fashion Nova sale prices in 104 countries. Seven endpoints on
`client.fashionnova` (new in 0.72.0), 1 credit each: `search`, `product`,
`collection`, `categories`, `suggestions`, `reviews` and `similar`.

- Markets (`country`, default `us`): the 104 countries in Fashion Nova's own
  country selector, each in its own currency (37 currencies: us USD, ca CAD,
  gb GBP, au AUD, mx MXN, jp JPY, ae AED, the euro countries EUR ...; `zz` is
  the site's International storefront in USD). `language` is `en` (default)
  or `es` (Spanish titles, descriptions and attributes, in 67 countries; not
  the US store). A country or language Fashion Nova does not run answers 400
  before anything is charged. `categories` and `suggestions` are the same in
  every storefront, `reviews` is one pool per style (not per colour) shared by
  every market and mostly English (no `country`; `language` per review says
  which), and `similar` answers from the US store in USD.
- Prices are numbers in the storefront's currency, never converted: `price`
  (the lowest size price), `compare_at` (the site's struck-through price),
  `percent_off` (computed by Scavio: `round((1 - price / compare_at) * 100)`),
  `on_sale`, `price_with_code` (the price with Fashion Nova's current code as
  the page computes it, 40% off the compare-at price), `code_lowers_price`
  (`false` when that code price is not below `price`: the code does not lower
  it) and `final_sale`. In the 27 EEA countries (at, be, cy,
  cz, de, dk, ee, es, fi, fr, gr, hu, ie, is, it, lt, lu, lv, mt, nl, no, pl,
  pt, ro, se, si, sk) Fashion Nova shows VAT-inclusive prices and no
  compare-at price, so `compare_at` and `percent_off` are null there. The
  same jeans read on 2026-11-19: us 18 USD (compare-at 34.99, 49% off), ca 27
  CAD (51), gb 17 GBP (32), au 31 AUD (60), mx 338 MXN (656), fr 20.95 EUR
  (no compare-at).
- `sizes[].quantity` is the stock Fashion Nova's page shows per size, not a
  guaranteed inventory count.
- `search` is semantic and matched loosely: its `total` moves between calls,
  a later page can repeat a few items, and it shows its first 18 pages of 60
  (6 under a sort other than `featured`); narrow with filters. `collection`
  lists up to about 10,000 products (pages 1 to 166; dedupe by `product_id` +
  `color` across pages). A facet the list does not offer
  matches nothing and is listed in `unrecognized_filters` (present only
  then).
- `reviews`: 10 per page, pages 1 to 8, sorted `highest_rated` (default),
  `most_recent`, `most_helpful` or `lowest_rated`, `star` 1-5, totals as
  returned; reviewer names are never returned. `product` carries
  `site_ai_review_summary`, Fashion Nova's own AI summary of its reviews.
- Not available: stores (Fashion Nova lists none), a brand directory or brand
  filter (`brand` is the store's vendor field; collab and licensed brand names
  appear in titles), price history (poll and store the answers),
  gift cards, new-arrival dates.

```typescript
// Sale prices: price, compare-at price, percent off, final sale and sizes in stock.
const res = (await client.fashionnova.search({ query: "bodycon dress", sort: "best_selling" })) as any;
console.log(res.data.currency, res.data.total, res.data.total_pages);
console.log(res.data.items.slice(0, 3).map((i: any) => [i.title, i.price, i.compare_at, i.percent_off, i.final_sale, i.sizes_in_stock]));

// One style in one colour on the UK store: every size with its SKU, price and quantity.
const p = (await client.fashionnova.product({ handle: "san-diego-sculpting-stretch-flare-jeans", color: "black-wash", country: "gb" })) as any;
console.log(p.data.currency, p.data.price, p.data.compare_at, p.data.percent_off);
console.log(p.data.sizes.map((s: any) => [s.size, s.sku, s.quantity, s.low_stock]));

// The sale collection, page through to the end; reviews, newest first.
const sale = (await client.fashionnova.collection({ handle: "sale", country: "ca" })) as any;
console.log(sale.data.total, sale.data.total_pages, sale.data.has_more);
const rv = (await client.fashionnova.reviews({ handle: "san-diego-sculpting-stretch-flare-jeans", sort: "most_recent" })) as any;
console.log(rv.data.total, rv.data.reviews.map((r: any) => [r.rating, r.fit, r.size_purchased]));
```

Every call raises the request timeout to `FASHIONNOVA_TIMEOUT` (240s; review
calls take 20 to 60 seconds) and never lowers a longer client timeout; failed
calls are not charged, a not-found is charged.

### [Vinted](https://scavio.dev/docs/vinted-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints, new in 0.42.0, 1 credit each, on `client.vinted`: `search`,
`product`, `seller`, `sellerProducts`, `sellerFeedback`, `brands`,
`suggestions`, `filters`, `categories`. Every method takes an optional
`country`: `fr` (default), `be`, `lu`, `es`, `nl`, `lt`, `de`, `at`, `it`,
`uk`, `pt`, `us`, `cz`, `sk`, `pl`, `se`, `ro`, `hu`, `dk`, `fi`, `hr`, `gr`,
`ie`, `ee`, `lv`, `si`, `au`.

- Every site, `uk` (GBP), `us` (USD) and `au` (AUD) included, can show
  listings from sellers in other countries, with the price converted to the
  site's currency (EUR, or CZK, PLN, SEK, RON, HUF, DKK on the other sites);
  the EU sites share one cross-border pool. `product` returns the seller's own
  price and currency. Category, condition and filter names come
  back in the site's language.
- `search` returns 96 items per page, pages 1-10 (`total_is_capped` is true
  past 960 matches). `service_fee` is the Vinted fee the buyer pays on top of
  `price`; `total_price` includes it. Price sorts surface loosely matching
  cheap listings, so pair them with a category or price range.
- `product` takes `item_id` or a Vinted item `url` (the URL's own site wins)
  and is priced in the SELLER's currency.
- The id filters (`brand_ids`, `status_ids`, `size_ids`, `color_ids`,
  `material_ids`) take an array or a comma-separated string; resolve them with
  `brands`, `filters` and `categories`.
- Live listings only: no sold-item search, shipping prices, pickup points or
  similar items. Seller data is limited to public, buyer-relevant fields and
  feedback carries no reviewer identity.

```ts
const found = (await client.vinted.search({ query: "barbour jacket", country: "uk" })) as any;
console.log(found.data.listed_results, found.data.total_pages, found.data.total_is_capped);
for (const i of found.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.currency, i.service_fee, i.total_price, i.condition, i.seller.id);
}

const brands = (await client.vinted.brands({ query: "barbour", country: "uk" })) as any;
console.log(brands.data.brands[0].id, brands.data.brands[0].item_count);
const conditions = (await client.vinted.filters({ filter: "status", country: "uk" })) as any;
for (const o of conditions.data.options) console.log(o.id, o.title, o.item_count);
const women = await client.vinted.categories({ country: "uk", parent_id: 1904 });
const typed = await client.vinted.suggestions({ query: "barb", country: "uk" });

const item = (await client.vinted.product({
  url: "https://www.vinted.co.uk/items/10671938315-nike-air-max-size-uk-75",
})) as any;
console.log(item.data.title, item.data.price, item.data.currency, item.data.is_sold, item.data.seller.login);

const seller = (await client.vinted.seller({ user_id: 65958245, country: "uk" })) as any;
console.log(seller.data.login, seller.data.feedback_count, seller.data.feedback_reputation);
const wardrobe = await client.vinted.sellerProducts({ user_id: 65958245, country: "uk", limit: 10 });
const reviews = (await client.vinted.sellerFeedback({ user_id: 65958245, country: "uk" })) as any;
for (const f of reviews.data.feedback.slice(0, 3)) console.log(f.rating, f.created_at, f.text);
```

Every call raises the request timeout to `VINTED_TIMEOUT` (120s) and never
lowers a longer client timeout. An unknown item or member id on `product` or
`seller` is a 404.

### [Mercari](https://scavio.dev/docs/mercari-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Mercari US (mercari.com, USD, English) and Mercari Japan (jp.mercari.com, JPY,
Japanese). Eleven endpoints on `client.mercari` (new in 0.66.0), 1 credit
each: `search`, `item`, `category`, `categories`, `brands`, `brand`, `deals`,
`trending`, `seller`, `sellerReviews` and `shop`.

- Markets (`country`): `us` (default) and `jp`. `search`, `item`,
  `category`, `categories`, `brands` and `brand` serve both; `deals` and
  `trending` are us only; `seller`, `sellerReviews` and `shop` are jp only.
  A market an endpoint does not serve, Mercari UK (closed: gb / uk) and any
  other value answer 400 before anything is charged. Item, category, brand
  and seller ids are per market: an id from us is not valid on jp.
- Sold prices: `status: "sold"` returns sold listings (sold and in transit)
  with their prices, so asking prices (`on_sale`, the default) and sold
  prices for the same query come from `search`. On us, Mercari orders sold
  results most recently sold first whatever relevance asks (price sorts
  apply) and matches the keyword more loosely than on-sale results, so check
  titles before comparing prices. Grids carry no likes and no sold time;
  `item` has both (`sold_at`, when Mercari shows it), and a sold item keeps
  its full data. On us, grid `free_shipping` is set only when you filter by
  `shipping`.
- Prices are numbers, US dollars on us and whole yen on jp;
  `original_price` is the seller's earlier price when above `price`, with
  `discount_percent` against it (never set on jp results).
- Search depth: us 50 per page up to page 20 (later pages can repeat earlier
  items: dedupe by `item_id`), jp 120 per page up to page 91; `total` stops
  at 10,000 on us and 15,000 on jp (that many or more). Sorts: relevance, newest, price_asc, price_desc, plus
  `likes` on jp and `recently_sold` on us; jp `newest` follows Mercari
  Japan's own order, where relisted items move up.
- Mercari Japan data is in Japanese as sellers wrote it (not translated), and
  jp calls are slower (typically 10-20 s, up to about a minute). jp `item` adds the full
  public comment list (no commenter names) and Mercari Shops products.
- `seller` (jp) is the public profile with good / normal / bad ratings and
  the first 30 listings; `sellerReviews` (jp) the most recent 100 reviews
  with no reviewer names; `shop` (jp) the Mercari Shops shop profile (for
  its products use `search` with `shops_only` or `item`).
- Not available: US seller profiles and reviews, US search suggestions,
  Japanese trending and price-drop history.

```typescript
// Asking prices vs sold prices for the same query.
const onSale = (await client.mercari.search({ query: "nintendo switch" })) as any;
const sold = (await client.mercari.search({ query: "nintendo switch", status: "sold", sort: "recently_sold" })) as any;
console.log(onSale.data.total, onSale.data.items.map((i: any) => i.price).slice(0, 5));
console.log(sold.data.total, sold.data.items.map((i: any) => [i.price, i.status]).slice(0, 5));

// One listing: the seller's earlier price, sold_at, shipping, likes and the seller summary.
const it = (await client.mercari.item({ item_id: "m38943035688" })) as any;
console.log(it.data.price, it.data.original_price, it.data.sold_at, it.data.likes, it.data.seller);

// Mercari Japan (Japanese, yen): search, an item with its comments, a seller and their reviews.
const jp = (await client.mercari.search({ query: "ポケモンカード", country: "jp" })) as any;
const jpItem = (await client.mercari.item({ item_id: "m65962821601", country: "jp" })) as any;
const seller = (await client.mercari.seller({ seller_id: "477123966" })) as any;
const reviews = (await client.mercari.sellerReviews({ seller_id: "477123966" })) as any;
console.log(jp.data.page_size, jpItem.data.comments.length, seller.data.seller.ratings, reviews.data.summary);

// US only: trending keywords and brands, and the deals filter.
const trending = (await client.mercari.trending()) as any;
console.log(trending.data.keywords.slice(0, 5).map((k: any) => [k.keyword, k.rank_change]));
const deals = (await client.mercari.deals()) as any;
```

Every call raises the request timeout to `MERCARI_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Depop](https://scavio.dev/docs/depop-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Depop resale prices across its 9 storefronts. Fourteen endpoints on
`client.depop` (new in 0.69.0): `search`, `product`, `category`, `brand`,
`explore`, `suggestions`, `shop`, `shopProducts`, `shopSold`,
`shopReviews`, `shopsSearch`, `categories`, `brands` and `similar`.

- Credits: `search`, `category`, `brand` and `explore` 1 (5 on nz);
  `product` 1 on us, 2 on gb, au, ie, ca, de, fr, it and 6 on nz; everything
  else 1. `credits_used` in the response is the exact charge.
- Markets (`country`, the buyer's country, default `us`): us (USD), gb (GBP;
  `uk` accepted), au (AUD), ie (EUR), ca (CAD), nz (NZD), de (EUR), fr (EUR),
  it (EUR). `search`, `product`, `category`, `brand`, `explore` and
  `suggestions` serve all nine; `similar` is us only; the shop endpoints,
  `categories` and `brands` are global (no `country`). Any other country
  answers 400 before anything is charged.
- `search`, `category`, `brand` and `explore` return the first 24 results per
  query: Depop serves no next page, so narrow with filters, sort or a price
  range. Sorts are relevance, `price_asc` and `price_desc`.
- Prices are numbers as Depop shows them to a buyer in the market: `price`,
  `original_price` (the seller's own original price), `buyer_fee`, `tax`
  (`tax_type`), `shipping` (what the buyer pays; `shipping_boundary`),
  `total` (Scavio's sum of price, buyer fee, tax and shipping) and
  `headline_price` (the price Depop itself headlines: us leaves out
  shipping, gb includes the fee and shipping). `price.currency` is the
  listing's currency, usually the market's (some sellers list in another
  one): list items carry `buyer_market_price`, false for those, which Depop
  shows unconverted (product too). List items carry no seller country;
  `product` has `seller.country`. Listing ids are global: the same listing
  priced from another market shows that buyer's fee, tax and shipping. On us, Depop returns a buyer fee on
  some calls and not on others for the same listing.
- Sold prices come per shop from `shopSold`: `status` is `sold` (sold on
  Depop) or `marked_as_sold` (the seller marked it sold, which may be outside
  Depop). Depop has no keyword search of sold listings and shows no sale date (`updated_at` is the listing's last
  update). `shopReviews` returns no reviewer names.
- Depop's interface is English in every storefront; titles and descriptions
  are what sellers wrote (often German, French or Italian on de, fr, it);
  `categories` answers names in en, en-US, de, fr or it.
- Not available: results past the first 24, keyword sold search, trending
  searches, views, join date, Top Seller badge, offers / bundles, price
  history, `similar` outside us.

```typescript
// What listings ask in one buyer market (the first 24 results).
const res = (await client.depop.search({ query: "levis 501", country: "gb", sort: "price_asc" })) as any;
console.log(res.data.count, res.data.total_count, res.data.items.slice(0, 3).map((i: any) => i.price));

// One listing priced for a buyer in the market, plus the seller's own price and summary.
const item = (await client.depop.product({ slug: "f0omem-levis-550-38x36-blue-jeans-662f" })) as any;
console.log(item.data.price, item.data.listing_price, item.data.seller.items_sold);

// What a shop's items sold for (cursor-paged), the shop profile and its reviews.
const sold = (await client.depop.shopSold({ username: "flomem" })) as any;
console.log(sold.data.items.map((i: any) => [i.title, i.status, i.price.price, i.price.currency, i.updated_at]).slice(0, 3));
const next = sold.data.has_more ? await client.depop.shopSold({ username: "flomem", cursor: sold.data.next_cursor }) : null;
const shop = (await client.depop.shop({ username: "flomem" })) as any;
const reviews = (await client.depop.shopReviews({ username: "flomem" })) as any;
console.log(shop.data.reviews_rating, shop.data.items_sold, reviews.data.reviews.length);

// Category paths feed category(), brand slugs feed brand().
const tree = (await client.depop.categories()) as any;
const jeans = (await client.depop.category({ category: "mens/bottoms/jeans", country: "de" })) as any;
const carhartt = (await client.depop.brand({ slug: "carhartt" })) as any;
```

Every call raises the request timeout to `DEPOP_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Poshmark](https://scavio.dev/docs/poshmark-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Poshmark sold prices, listings, closets and Love Notes on poshmark.com (us,
USD) and poshmark.ca (ca, CAD). Fifteen endpoints on `client.poshmark` (new
in 0.70.0), 1 credit each: `search`, `sold`, `product`, `category`, `brand`,
`closet`, `closetListings`, `loveNotes`, `closetsSearch`, `categories`,
`brands`, `suggestions`, `parties`, `partyListings` and `similar`.

- Markets (`country`, default `us`): us (USD) and ca (CAD); both storefronts
  are English. `search`, `sold`, `category`, `brand`, `brands`,
  `suggestions`, `parties`, `partyListings` and `similar` return that
  market's own listings in its currency. Listing ids and closets are global:
  a listing opens from either market in its own currency (no conversion), and
  closet listings are read in the seller's home market. Any other country
  answers 400 before anything is charged.
- Sold search: up to 480 sold listings per query and filter combination (10
  pages of 48, Poshmark's own limit); narrow with filters or split by
  `price_min` / `price_max` to reach more. On a sold listing, `price` is the
  price shown on the sold listing (Poshmark says a sold listing reflects the
  final order price; offers are private and not returned) and `sold_at` is
  the date Poshmark marked it sold.
- `original_price` is the original price the seller entered; `first_price`
  is the price it was first listed at, which can be below `price` when the
  seller raised the price. Active search reaches about 5,000 listings per
  query (105 pages of 48); `total` is Poshmark's approximate count.
- Conditions: `new_with_tags`, `new_with_tags_or_boutique`, `boutique`,
  `like_new`, `good`, `fair`. Sorts: relevance, `just_shared`, `just_in`,
  `price_asc`, `price_desc`, `price_drop`, `most_liked`.
- `loveNotes` returns the latest 100 Love Notes with the closet's total
  count; no authors. Seller usernames only: no real names, cities, likers or
  comment authors.
- Not available: sold results beyond 480 per query and filter combination,
  Love Notes beyond the latest 100, Posh Shows, trending searches, the full
  brand directory (top 50; brand inputs take any name), offers, bundles,
  price history.

```typescript
// Sold prices by keyword: the price shown on the sold listing and the date Poshmark marked it sold.
const sold = (await client.poshmark.sold({ query: "coach bag", department: "Women", category: "Bags" })) as any;
console.log(sold.data.count, sold.data.total, sold.data.items.slice(0, 3).map((i: any) => [i.title, i.price.amount, i.price.currency, i.sold_at]));

// Active listings in Canada with price drops, and one listing in full.
const res = (await client.poshmark.search({ query: "lululemon align", country: "ca", sort: "price_drop" })) as any;
console.log(res.data.items.slice(0, 3).map((i: any) => [i.price, i.original_price, i.first_price]));
const listing = (await client.poshmark.product({ listing_id: "6ad80f0dce5b0ace7ee9abd7" })) as any;
console.log(listing.data.price, listing.data.shipping, listing.data.seller.items_sold);

// A closet's stats, sold listings and latest Love Notes.
const closet = (await client.poshmark.closet({ username: "thriftedbyher" })) as any;
const closetSold = (await client.poshmark.closetListings({ username: "thriftedbyher", availability: "sold" })) as any;
const notes = (await client.poshmark.loveNotes({ username: "thriftedbyher" })) as any;
console.log(closet.data.items_sold, closet.data.love_notes, closetSold.data.total, notes.data.count, notes.data.total);

// Category slugs feed category(), search and sold.
const tree = (await client.poshmark.categories()) as any;
const bags = (await client.poshmark.category({ department: "Women", category: "Bags", availability: "sold" })) as any;
```

Every call raises the request timeout to `POSHMARK_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [OfferUp](https://scavio.dev/docs/offerup-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

OfferUp (offerup.com, the US local marketplace for buying and selling used
items, cars and trucks): asking prices around any US ZIP code, so the same
item's asking prices in different US metros, with the area OfferUp resolved
the ZIP to; cars and trucks filtered by dealer or private seller, make, model
year and mileage; one listing in full with condition, posted date and vehicle
details (no VIN); the category tree; and a seller's public profile numbers.
Five endpoints on `client.offerup` (new in 0.90.0): `search`, `listing`,
`category`, `categories` and `seller`. 1 credit per call; `listing` is 1, or
2 when the listing needs a second, costlier fetch; `credits_used` in the
response is what was charged. OfferUp has no public API for reading listings;
OfferUp for Business (OfferUp Motors, Storefronts) is seller-side tooling
that syncs a dealer's own inventory into OfferUp. Pair a listing with
`client.amazon` and `client.walmart` for the same item's new price and with
`client.mercari` sold search for sold prices (match on model and title). See
the [OfferUp API page](https://scavio.dev/offerup-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- US only (no `country`), prices in USD. `zip` is required on `search` and
  `category`; `location.resolved` is the area OfferUp named for the ZIP and
  `location.radius_miles` the radius it applied (captured 2026-11-25: 98101
  resolved to Seattle, 60601 to Chicago, both 30 miles).
- Sorts: best match (search default), newest (category default), distance,
  price low or high; vehicles also newest model year and lowest mileage.
  Category feeds have no best match order.
- `filters_not_applied` lists any filter OfferUp did not apply to the feed.
  `seller_type` applies in Cars & Trucks only: on `search` it limits the
  results to category 5.1. Captured 2026-11-25: "toyota tacoma" around 75201
  (Dallas, 80 miles), dealers, from 2018, at most 100,000 miles, lowest
  mileage first, listed a 2025 Toyota Tacoma 2WD at 35495 USD with 10017 miles.
- About 48 listings a page up to page 50, no total count (`has_more`).
  Promoted OfferUp listings are marked `sponsored`. Search tiles carry no
  posted date or condition (`listing` does).
- Prices are asking prices, not sold prices. Private sellers: no seller
  names (a dealer or business account's name only), usernames, avatars,
  phone numbers, emails, street addresses, coordinates or VINs; phone
  numbers, emails and VIN-like codes in titles and descriptions read
  `[removed]`.
- Not available: sold listings or sold prices (OfferUp does not show them
  publicly), shipping (OfferUp ended nationwide shipping in 2025; listings
  are local pickup), search suggestions, a total result count, a seller's
  listings past the first 20, messaging or offers.

```typescript
// The same keyword in two US metros: asking prices around each ZIP.
for (const zip of ["98101", "60601"]) {
  const feed = (await client.offerup.search({ q: "iphone 15", zip })) as any;
  console.log(feed.data.location.resolved, feed.data.count, feed.data.has_more);
  for (const it of feed.data.items.slice(0, 5)) console.log(it.title, it.price, it.city, it.state, it.sponsored);
}

// Cars and trucks: dealer listings, model year, mileage.
const trucks = (await client.offerup.search({ q: "toyota tacoma", zip: "75201", seller_type: "dealer", year_min: 2018, max_mileage: 100_000, sort: "lowest_mileage" })) as any;

// One listing: condition, posted date, vehicle details (no VIN), seller numbers.
const li = (await client.offerup.listing({ listing_id: "7a392126-fb9d-34c2-a6d8-1b94698428df" })) as any;
console.log(li.data.price, li.data.condition, li.data.posted_at, li.data.vehicle, li.data.seller.seller_type);

// A category around a ZIP, the category tree and a seller's public profile.
const furniture = (await client.offerup.category({ category: "furniture", zip: "90012" })) as any;
const tree = (await client.offerup.categories()) as any;
const dealer = (await client.offerup.seller({ seller_id: "8668343" })) as any;
```

Every call raises the request timeout to `OFFERUP_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found (an unknown listing, category or seller) is charged.

### [thredUP](https://scavio.dev/docs/thredup-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

thredUP prices on thredUP's US store (thredup.com, English, USD; thredUP
ships to the US and Canada from it), so there is no `country` option. Twelve
endpoints on `client.thredup` (new in 0.71.0), 1 credit each: `search`,
`sold`, `product`, `category`, `brand`, `deals`, `rescueBoxes`,
`categories`, `brands`, `suggestions`, `trending` and `similar`.

- `estimated_retail` is the estimated original retail: thredUP's own
  estimate on items thredUP prices, entered by the seller on Direct Listing
  items. `percent_off` is computed from the price and the estimated retail
  (`round((1 - price / estimated_retail) * 100)`), null when the estimated
  retail is missing or not above the price.
- `seller_type` says who priced the item: `thredup`, `direct_listing` (peer
  sellers) or `dropship` (partner listings). `status`: `available`,
  `reserved`, `sold`. Conditions: `new_with_tags`, `excellent`, `very_good`,
  `good`, `flawed`.
- List endpoints answer 119 items per page, pages 1 to 21 (about 2,500 items
  per query and filter combination); `total` caps at 10,000 (`total_capped`
  true means 10,000+). Free text is matched loosely (semantic): use `brand`
  for one brand. `size` takes sizing ids from `categories`, not labels. The
  price filter is approximate (thredUP matches a base price). Every answer
  reports the `sort` applied.
- Sold listings take filters only (brand and / or category, no query), with
  the price the item last listed at; thredUP shows no sold date.
- Departments: `women` (default), `girls`, `boys`, `handbags`, `shoes`,
  `designer`, `plus`, `juniors`, `maternity`, `accessories`; thredUP has no
  men's department.
- Not available: product reviews (thredUP shows none), seller shops, sold
  dates, men's clothing, price history. No seller or consignor names or ids
  are returned.

```typescript
// Prices: the price, the estimated original retail, % off, condition and who priced it.
const res = (await client.thredup.search({ query: "denim jacket", seller_type: "thredup" })) as any;
console.log(res.data.sort, res.data.total, res.data.total_capped);
console.log(res.data.items.slice(0, 3).map((i: any) => [i.title, i.price, i.estimated_retail, i.percent_off, i.seller_type, i.condition]));

// One item in full: the flaws thredUP noted, measurements and materials.
const item = (await client.thredup.product({ item_number: 241601590 })) as any;
console.log(item.data.price, item.data.estimated_retail, item.data.condition_notes, item.data.measurements, item.data.materials);

// Sold listings by brand: the price the item last listed at, no sold date.
const sold = (await client.thredup.sold({ brand: "Coach", department: "handbags" })) as any;
console.log(sold.data.items.slice(0, 3).map((i: any) => [i.title, i.price, i.estimated_retail, i.status]));

// Deals and Rescue boxes.
const clearance = (await client.thredup.deals({ collection: "clearance" })) as any;
const boxes = (await client.thredup.rescueBoxes()) as any;
console.log(clearance.data.count, boxes.data.available_count);
```

Every call raises the request timeout to `THREDUP_TIMEOUT` (240s; list calls
take 15 to 45 seconds) and never lowers a longer client timeout; failed calls
are not charged, a not-found is charged.

### [Macy's](https://scavio.dev/docs/macys-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints, new in 0.43.0, 1 credit each, on `client.macys`: `search`,
`product`, `reviews`, `category`, `brand`, `deals`, `stores`,
`storeAvailability`, `suggestions`. macys.com (US), prices in USD; no
`country`.

- `search`, `category`, `brand` and `deals` share one grid: 60 organic items
  per page with `total` and `total_pages`; totals can differ between sorts, as
  on the site. Filter by `brand`, `color`, `special_offer`, `min_price` /
  `max_price`, `pickup_store_id`, or any facet value via `filters`.
- Ad-only sponsored tiles are dropped (`sponsored_dropped` counts them) unless
  `include_sponsored`; organic items that also hold a paid slot stay, flagged
  `is_sponsored`. A keyword Macy's maps to a category returns
  `redirected_to_category`.
- `deals` `type`: `sale` (default), `clearance`, `today_only`, `last_act`,
  `limited_time_special`, `black_friday`.
- `product` takes `product_id`, `url`, or up to 10 `product_ids` (Macy's
  summary view: no rating histogram, and a collection without its members'
  variants). A collection member's id answers with the collection product
  (`requested_id` echoes the id asked for).
- `review_count` includes ratings without text; `reviews` returns written
  reviews only (`text_review_count`), up to 100 per page.
- `storeAvailability` takes a `store_id` (per-variant `pickup_available` and
  `in_store_available`) or a location (`zip`, `lat` + `lng`, or `city` +
  `state`), not both. Macy's publishes no unit quantities, so there are no
  stock counts. No coupon codes, Q&A text or price history: to track prices,
  poll and store your own.

```ts
const found = (await client.macys.search({
  query: "jeans",
  brand: "Levi's",
  special_offer: "clearance",
  sort: "price_low_to_high",
})) as any;
console.log(found.data.total, found.data.total_pages, found.data.sponsored_dropped);
for (const i of found.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.regular_price, i.percent_off, i.sale_ends, i.deal_label, i.is_sponsored);
}

const clearance = (await client.macys.deals({ type: "clearance", filters: { GENDER: "Women" } })) as any;
console.log(clearance.data.label, clearance.data.total);

const p = (await client.macys.product({ product_id: 25822310 })) as any;
console.log(p.data.title, p.data.price, p.data.regular_price, p.data.sale_ends);
console.log(p.data.review_count, p.data.text_review_count, p.data.rating_distribution);
for (const v of p.data.variants.slice(0, 3)) console.log(v.upc, v.color, v.size, v.available);

const reviews = (await client.macys.reviews({ product_id: 25822310, sort: "lowest_rated" })) as any;
for (const r of reviews.data.reviews.slice(0, 3)) console.log(r.rating, r.date, r.nickname, r.title);

const stores = (await client.macys.stores({ zip: "10001" })) as any;
const storeId = stores.data.stores[0].store_id;
const atStore = (await client.macys.storeAvailability({ product_id: 25822310, store_id: storeId })) as any;
console.log(atStore.data.pickup_available_count, atStore.data.in_store_available_count);
const typed = await client.macys.suggestions({ query: "jea" });
```

Every call raises the request timeout to `MACYS_TIMEOUT` (120s) and never
lowers a longer client timeout. An unknown product, category or store id is a
404.

### [Gap Inc.](https://scavio.dev/docs/gap-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Gap Inc. (gap.com): one API for Gap, Old Navy, Banana Republic, Athleta, Gap
Factory and Banana Republic Factory (brand). Keyword search and category
listings with the regular price, the price shown and whether it is a promotion
or a markdown; the category tree; one product with every color and size;
prices for up to 100 colors in one call; stores near a ZIP, a postal code or a
point and one store with hours; the in, low or out pickup stock of sizes at up
to 10 stores; search suggestions, trending searches and the deal pages.
Country us or ca (English or French), prices in USD or CAD. A checkout code is
never applied to a price. 11 endpoints on `client.gap` (new in 0.100.0):
`search`, `category`, `categories`, `product`, `prices`, `stores`, `store`,
`storeStock`, `suggestions`, `trending`, `deals`. See the [Gap Inc. API
page](https://scavio.dev/gap-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.gap.search({ query: "jeans", brand: "gap" })) as any;
console.log(res.data.brand_name, res.data.total, res.data.pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.regular_price, it.effective_price, it.price_type);
const stock = (await client.gap.storeStock({ store_ids: ["220", "1519", "1456"], sku_ids: ["4035400023503"] })) as any;
for (const sku of stock.data.skus) console.log(sku.sku_id, sku.stores.map((s: any) => [s.store_id, s.status]));
```

Every call raises the request timeout to `GAP_TIMEOUT` (240s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Abercrombie & Fitch](https://scavio.dev/docs/abercrombie-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Abercrombie & Fitch Co. (abercrombie.com: Abercrombie & Fitch, abercrombie
kids, YPB; hollisterco.com: Hollister, Gilly Hicks; brand anf or hol): keyword
search and category listings (48 products a page, 6 sorts, facets) with the
price, was price and discount text, the member price the site shows publicly
with its own label, and the colors; one product with every color and SKU;
exact units per SKU at the stores near a US ZIP or a point; stores and one
store with this week's hours; the category tree; the current promotions;
product reviews; and search suggestions. 16 storefronts (us, ca, uk, eu, Hong
Kong, Japan, worldwide; several in a second language) in their own currency;
on the worldwide storefronts prices are the site's conversion from USD, with
the USD price alongside. 10 endpoints on `client.abercrombie` (new in
0.102.0): `search`, `product`, `storeStock`, `stores`, `store`, `category`,
`categories`, `promotions`, `reviews`, `suggestions`. See the [Abercrombie &
Fitch API
page](https://scavio.dev/abercrombie-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `reviews` 2 without the product `url`.
`credits_used` in the response is what was charged.

```typescript
const res = (await client.abercrombie.search({ brand: "anf", query: "baggy jeans" })) as any;
console.log(res.data.brand_name, res.data.total, res.data.currency);
for (const p of res.data.products.slice(0, 5)) console.log(p.name, p.price.current, p.price.original, p.price.flag);
const stock = (await client.abercrombie.storeStock({ skus: ["662258406", "662258414"], zip: "10001" })) as any;
for (const st of stock.data.stores.slice(0, 5)) console.log(st.name, st.distance, st.stock.map((s: any) => [s.sku, s.units, s.status]));
```

Every call raises the request timeout to `ABERCROMBIE_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Bath & Body Works](https://scavio.dev/docs/bathandbodyworks-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Bath & Body Works (bathandbodyworks.com, the US body care and home fragrance
retailer, and bathandbodyworks.ca): keyword search and category listings (48
results, as the site shows them) with the price, list price, promotions,
fragrance and size; the category tree; one product in full; a product's
promotions with their start and end times; the current offers; whether one
store takes a pickup order for a product and the most it lets you reserve; the
store directory and one store; and a product's rating with its newest reviews.
Country us or ca, prices in USD or CAD. 10 endpoints on
`client.bathandbodyworks` (new in 0.100.0): `search`, `category`,
`categories`, `product`, `promotions`, `offers`, `storeAvailability`, `store`,
`stores`, `reviewsSummary`. See the [Bath & Body Works API
page](https://scavio.dev/bathandbodyworks-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.bathandbodyworks.search({ query: "candle", sort: "top_rated" })) as any;
console.log(res.data.total, res.data.count, res.data.currency);
for (const it of res.data.products.slice(0, 5)) console.log(it.name, it.size, it.price, it.promotions.map((p: any) => p.callout));
const pickup = (await client.bathandbodyworks.storeAvailability({ store_id: "BBW00010", product_id: "028029548" })) as any;
console.log(pickup.data.store.name, pickup.data.store_orderable, pickup.data.pickup_purchase_limit);
```

Every call raises the request timeout to `BATHANDBODYWORKS_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Williams-Sonoma](https://scavio.dev/docs/williamssonoma-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Williams-Sonoma, Inc. brands (Williams Sonoma, Pottery Barn, Pottery Barn
Kids, Pottery Barn Teen, West Elm, Rejuvenation and Mark and Graham; brand):
one product in full with every SKU, its price, regular price and stock state
(us, and ca for Williams Sonoma, Pottery Barn and West Elm in CAD); the fabric
configurator of a configured piece; standard delivery dates to a ZIP; online
stock ranges per SKU; store pickup per SKU at up to 10 stores; the brands'
stores near a ZIP or a point; the stores showing a product as a floor sample;
the category tree and one category listing; keyword search (page 1, 20
products); the day's popular searches; and Williams Sonoma customer reviews.
West Elm US search is not served. 12 endpoints on `client.williamssonoma` (new
in 0.101.0): `product`, `configurator`, `deliveryEstimate`, `stock`,
`storePickup`, `stores`, `floorSamples`, `categories`, `category`, `search`,
`popularSearches`, `reviews`. See the [Williams-Sonoma API
page](https://scavio.dev/williamssonoma-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each, 5 for `search` and `category`. `credits_used` in the
response is what was charged.

```typescript
const item = (await client.williamssonoma.product({ brand: "williams_sonoma", product: "wusthof-classic-chefs-knife" })) as any;
console.log(item.data.name, item.data.price.min, item.data.price.regular_min, item.data.on_sale);
for (const sku of item.data.skus.slice(0, 5)) console.log(sku.sku, sku.name, sku.price, sku.regular_price, sku.stock);
const pickup = (await client.williamssonoma.storePickup({ brand: "williams_sonoma", skus: ["1468824", "2600435"], stores: ["ST:0859", "ST:6016"] })) as any;
for (const sku of pickup.data.skus) console.log(sku.sku, sku.stores.map((s: any) => [s.pickup_location_code, s.available_for_pickup]));
```

Every call raises the request timeout to `WILLIAMSSONOMA_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Bed Bath & Beyond](https://scavio.dev/docs/bedbathbeyond-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Bed Bath & Beyond (bedbathandbeyond.com, the US online home goods store):
keyword search and category listings (the site's sorts and facets, up to 84
pages) with the price, compare price (MSRP or was), discount, sale end and
promo badge, sponsored tiles kept apart; the department menu; one product with
every option's price, sale dates and exact online stock; a delivery estimate
for an option to a ZIP; reviews (4 sorts, star and text filters) and
questions; the deals page and its deal lists; and the stores of Bed Bath &
Beyond, The Container Store and Kirkland's near a ZIP, a point or in a state.
US only, prices in USD; online stock only (no store stock or store prices). 9
endpoints on `client.bedbathbeyond` (new in 0.102.0): `search`, `category`,
`categories`, `product`, `deliveryEstimate`, `reviews`, `questions`, `stores`,
`deals`. See the [Bed Bath & Beyond API
page](https://scavio.dev/bedbathbeyond-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `search`, `category` and the deal lists of `deals`
2; `product` occasionally 2. `credits_used` in the response is what was
charged.

```typescript
const item = (await client.bedbathbeyond.product({ product_id: "5296998" })) as any;
console.log(item.data.name, item.data.price, item.data.compare_price, item.data.compare_label, item.data.on_sale);
for (const opt of item.data.options.slice(0, 5)) console.log(opt.option_id, opt.description, opt.price, opt.qty_on_hand, opt.sale_end);
const eta = (await client.bedbathbeyond.deliveryEstimate({ option_id: "94445783", zip: "10001" })) as any;
for (const o of eta.data.options) console.log(o.name, o.charge_text, o.estimated_date);
```

Every call raises the request timeout to `BEDBATHBEYOND_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [QVC + HSN](https://scavio.dev/docs/qvc-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

QVC (qvc.com, qvcuk.com, qvc.de, qvc.it, qvc.jp) and HSN (hsn.com), the video
shopping networks (site): keyword search with the price, QVC's everyday price,
the special price (Today's Special Value, Black Friday Sale), easy pay, rating
and stock; one product in full and up to 20 products in one call; today's
special with its start and end times; what is on air now; the program guide by
day and channel; the items HSN presented in one show hour; a qvc.com category
or collection; search suggestions; and the first page of a product's reviews
and questions as the product page shows it (no paging, no reviewer names). QVC
market us, uk, de, it or jp in its own language and currency; HSN US only.
Show names are kept as given; host and guest names are not included. 10
endpoints on `client.qvc` (new in 0.101.0): `search`, `product`, `products`,
`todaysSpecial`, `onAir`, `programGuide`, `recentlyAired`, `category`,
`suggestions`, `reviews`. See the [QVC + HSN API
page](https://scavio.dev/qvc-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.qvc.search({ query: "blender" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.title, it.price, it.qvc_price, it.special_price, it.stock);
const tsv = (await client.qvc.todaysSpecial()) as any;
console.log(tsv.data.headline, tsv.data.window.starts_at, tsv.data.window.ends_at);
console.log(tsv.data.item.title, tsv.data.item.price, tsv.data.item.qvc_price);
```

Every call raises the request timeout to `QVC_TIMEOUT` (240s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Saks Fifth Avenue](https://scavio.dev/docs/saks-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints, new in 0.44.0, 2 credits each, on `client.saks`: `search`,
`product`, `category`, `brand`, `deals`, `stores`, `storeAvailability`,
`suggestions`, `designers`. saksfifthavenue.com (US), prices in USD; no
`country`.

- `search`, `category`, `brand` and `deals` share one grid: 24 positions per
  page with `total`, `total_pages`, `start` and `next_start`. An editorial
  tile can take a grid position, so a page may carry 22-23 items: pass the
  previous `next_start` as `start` to miss nothing (`page` also works).
- Filter by `brand`, `color`, `size`, `min_price` / `max_price`, `on_sale`,
  `new_arrivals`, or any facet value via `filters`. `size` takes the facet
  label ("Medium", not "M"). A keyword the site maps to a designer or
  category page returns `redirected_to`.
- `deals` `type`: `sale` (default), `womens_sale`, `mens_sale`,
  `womens_new_arrivals`, `mens_new_arrivals`. Saks has no clearance or
  final-sale list (items carry `is_clearance` / `is_final_sale` flags).
- `product` takes `product_id` (master or variant) or `url`, plus optional
  `color` + `size` to resolve one variant; `variants[]` carry each SKU's
  online `warehouse_units`. Rating and review count only: review text is not
  available.
- `storeAvailability` needs a variant `sku` (a product's `variants[].sku`)
  and a `zip` or `lat` + `lng`; `units_at_store` is present only when the
  site shows a count, otherwise null.
- `designers` is the A-Z index (about 1,200 names); its slugs feed `brand`.
  No coupon codes, international prices or price history: to track designer
  sale prices, poll and store your own.

```ts
const sale = (await client.saks.deals({
  type: "womens_sale",
  brand: "Prada",
  sort: "price_low_to_high",
})) as any;
console.log(sale.data.label, sale.data.total, sale.data.total_pages, sale.data.next_start);
for (const i of sale.data.items.slice(0, 5)) {
  console.log(i.id, i.brand, i.title, i.price, i.regular_price, i.percent_off, i.badge);
}

const more = (await client.saks.deals({ type: "womens_sale", brand: "Prada", start: sale.data.next_start })) as any;
console.log(more.data.start, more.data.count);

const p = (await client.saks.product({ product_id: "0400019127312" })) as any;
console.log(p.data.title, p.data.price, p.data.is_final_sale, p.data.rating, p.data.review_count);
for (const v of p.data.variants.slice(0, 3)) console.log(v.sku, v.warehouse_units);

const near = (await client.saks.storeAvailability({ sku: p.data.variants[0].sku, zip: "10022" })) as any;
for (const st of near.data.stores) console.log(st.name, st.availability_message, st.in_stock, st.units_at_store);

const designers = (await client.saks.designers({ letter: "G" })) as any;
for (const d of designers.data.designers.slice(0, 5)) console.log(d.name, d.slug);
const gucci = await client.saks.brand({ brand: "gucci", new_arrivals: true });
```

Every call raises the request timeout to `SAKS_TIMEOUT` (120s) and never
lowers a longer client timeout. An unknown product id, category path or
designer slug is a 404.

### [Kohl's](https://scavio.dev/docs/kohls-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints, new in 0.45.0, on `client.kohls`: `search`, `product`,
`category`, `brand`, `deals`, `stores`, `storeAvailability`, `suggestions`,
`coupons`. 2 credits each, except `stores` (1 credit). kohls.com (US), prices
in USD; no `country`.

- `search`, `category`, `brand` and `deals` share one grid: 120 products per
  page with `total` and `total_pages`. Up to about 8 sponsored items stay in
  the list, flagged `is_sponsored` and counted in `sponsored_count`.
- Filter by `brand`, `color`, `size`, `on_sale`, `clearance`, or any facet
  value id via `filters` (one id or an array, combined with AND). Price is a
  facet bucket ("Price:$25 to $50"), not a free min / max. Sorts include
  `percent_off` and `highest_rated`. Search returns `corrected_query` when
  the site autocorrects a keyword.
- `category` takes a kohls.com catalog `path` or `url` that carries its
  `CN=` filter (a product's `breadcrumbs[].url` works).
- `deals` `type`: `clearance` (default), `sale`, `kohls_cash` (items that
  earn Kohl's Cash now), `sephora` (Sephora at Kohl's).
- Prices carry `price_label` (sale, clearance, clearance+regular),
  `percent_off`, `with_code_price` (the price after a public offer code,
  with the code) and `price_suppressed` + `price_note` for cart-only prices.
- `product` takes `product_id` or `url`, plus an optional `store_id` (from
  `stores`) for that store's availability and price per variant. It returns
  `kohls_cash` earn and redeem windows and the public offer codes when the
  product has them, and `dept`. Rating and review count only: review text is
  not available.
- `storeAvailability` takes a variant `sku` (a product's `variants[].sku`),
  a `zip` and optionally `dept`; it returns real `pickup_units` and a
  `stock_level` at every store within about 50 miles.
- `coupons` lists today's public Kohl's coupon codes. No price history,
  international sites, account offers or checkout: to track clearance
  prices, poll and store your own.

```ts
const clr = (await client.kohls.deals({ type: "clearance", sort: "percent_off" })) as any;
console.log(clr.data.label, clr.data.total, clr.data.total_pages, clr.data.sponsored_count);
for (const i of clr.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.regular_price, i.price_label, i.percent_off, i.with_code_price, i.is_sponsored);
}

const jeans = (await client.kohls.search({
  query: "jeans",
  brand: "Levi's",
  filters: ["Gender:Womens", "Price:$25 to $50"],
})) as any;
console.log(jeans.data.total, jeans.data.corrected_query);

const p = (await client.kohls.product({ product_id: "6251213" })) as any;
console.log(p.data.title, p.data.price, p.data.rating, p.data.review_count, p.data.dept, p.data.kohls_cash);
const v = p.data.variants[0];
console.log(v.sku, v.upc, v.color, v.online_units);

const near = (await client.kohls.storeAvailability({ sku: v.sku, zip: "10001", dept: p.data.dept })) as any;
console.log(near.data.in_stock_count, near.data.total_pickup_units);
for (const st of near.data.stores.slice(0, 5)) console.log(st.name, st.pickup_units, st.stock_level, st.distance_miles);

const coupons = (await client.kohls.coupons()) as any;
for (const c of coupons.data.offers) console.log(c.code, c.description, c.ends, c.requires_kohls_card);
```

Every call raises the request timeout to `KOHLS_TIMEOUT` (120s) and never
lowers a longer client timeout. An unknown product id or brand is a 404.

### [Belk](https://scavio.dev/docs/belk-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Belk (belk.com, the US Southern department store): keyword search, category
and deal listings (Doorbusters, Super Buys, Clearance, Sale Items, Today's
Offers; 60 items a page) with the original and sale price, Belk Rewards+ tier
prices and coupons as belk.com shows them to logged-out visitors (each
labeled, with Belk's own price with the code, never computed); the category
tree; one product with its variants; one variant with its price and stock
flag, optionally every colour at that size; exact store units for up to 5
variants at up to 10 stores; stores near a ZIP and one store with hours; and
the 8 newest reviews as Belk shows them (no reviewer names). US only, prices
in USD. 10 endpoints on `client.belk` (new in 0.102.0): `search`, `category`,
`deals`, `categories`, `product`, `variant`, `storeAvailability`, `stores`,
`store`, `reviews`. See the [Belk API
page](https://scavio.dev/belk-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each; `product` 2 by Belk's canonical link and 4 when
Belk redirects to it (a `product_id` always does), `variant` 4 with
`include_color_prices`, `storeAvailability` 1 plus 2 per variant whose orin is
looked up. `credits_used` in the response is what was charged.

```typescript
const res = (await client.belk.search({ query: "sweater" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.title, it.original_price.min, it.sale_price.min, it.is_doorbuster);
const stock = (await client.belk.storeAvailability({ variant_id: "0480063873511", store_ids: ["234", "345", "497"] })) as any;
for (const v of stock.data.variants) console.log(v.variant_id, v.sale_price, v.stores.map((s: any) => [s.store_id, s.units, s.status]));
```

Every call raises the request timeout to `BELK_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Rakuten](https://scavio.dev/docs/rakuten-stores?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Rakuten (rakuten.com, the cashback site formerly Ebates; rakuten.co.uk and
rakuten.ca too): the store directory with each store's cash back rate and was
rate, one store with its rate, terms and coupons, a store's coupons, a rate
check for up to 100 stores in one call, search over stores, coupons and
products, search suggestions, a category of stores, the event deal pages
(Black Friday, Cyber Monday, the coupons hub) and the card-linked in-store
offers. Country us, gb or ca (English or French). Rates are as Rakuten writes
them; Rakuten gives no rate end dates, and its shopping-trip links are never
returned. 9 endpoints on `client.rakuten` (new in 0.100.0): `stores`, `store`,
`storeCoupons`, `rates`, `search`, `suggestions`, `category`, `deals`,
`inStore`. See the [Rakuten API
page](https://scavio.dev/rakuten-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rakuten.stores({ sort: "cashback" })) as any;
console.log(res.data.total, res.data.pages);
for (const st of res.data.stores.slice(0, 5)) console.log(st.name, st.rate_text, st.was_text, st.elevated);
const rates = (await client.rakuten.rates({ store_ids: ["8333", "7206", "3930", "9528"] })) as any;
for (const st of rates.data.stores) console.log(st.name, st.rate_text, st.amount, st.type);
```

Every call raises the request timeout to `RAKUTEN_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [JCPenney](https://scavio.dev/docs/jcpenney-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Eleven endpoints on `client.jcpenney` (new in 0.46.0; `reviews` and
`questions` in 0.47.0): `search`, `product`, `category`, `brand`, `deals`,
`stores`, `storeAvailability`, `suggestions`, `coupons`, `reviews`,
`questions`. 1 credit each. jcpenney.com (US, Puerto Rico stores included),
prices in USD; no `country`.

- `search`, `category`, `brand` and `deals` share one grid: 48 products per
  page, at most 25 pages (1,200 items deep), with `total` and `total_pages`.
- Filter by `brand`, `color`, `size`, `price_range` and `deal` (a Deals &
  Promotions label), each one value or an array, or by any facet via
  `filters` as `{ facets[].id: value }` (facets combined with AND). Search
  returns `corrected_query` when the site autocorrects a keyword and
  `redirected_to` when it sends a keyword (doorbusters) to a deal or
  category listing; `exact: true` skips the automatic category narrowing.
- `category` takes a jcpenney.com `/g/` `path` or `url` that carries its
  `id=cat...`. A department page (dept...) lists no products without a deal
  or another filter.
- `deals` `type`: `clearance` (default), `sale`, `black_friday`, `big_buy`,
  `limited_time_special`, `best_value`, `gotta_have_it`, `closeout`, `bogo`;
  or any `label` verbatim, optionally in one `department`.
- Prices are product-level ranges (regular, sale and clearance min / max,
  `percent_off`, `price_type`) plus the after-coupon price and its code:
  JCPenney does not expose a price per size or color.
- `product` takes `product_id`, `url` or up to 20 `product_ids`. Variants
  carry sku, UPC, color, size and an online stock level (high / low / out),
  not a count. Review text and Q&A come from `reviews` and `questions`.
- `storeAvailability` takes a variant `sku` (a product's `variants[].sku`)
  and a `zip` (or `lat` + `lng`); it returns real unit counts at the 5
  nearest stores.
- `reviews` takes `product_id` or `url` and returns up to 98 review texts
  (default 38), `sort` `most_recent` (default), `most_helpful`,
  `highest_rating`, `lowest_rating` or `relevance`, optionally one star
  `rating`. `total_reviews` counts every language, `displayed_reviews` the
  English reviews JCPenney lists, `matching_reviews` those under the sort and
  filter. Reviews carry `verified_purchaser`, `incentivized`, `syndicated`
  with `syndication_source`, photos, videos, secondary ratings (Quality,
  Value...) and the brand's response. Reviewer age, gender and IP addresses
  are never returned.
- `questions` takes `product_id` or `url` and returns up to 50 questions
  (default 10, no sort option) with every answer's `author_type` (`brand`,
  `retailer` for JCPenney staff, `ai`, `customer`) and `ai_label`
  (AI-Generated / AI-Assisted).
- `coupons` lists today's public JCPenney coupon codes. No price history,
  international sites, account offers or JCPenney Rewards balances, or
  checkout: to track clearance prices, poll and store your own.

```ts
const clr = (await client.jcpenney.deals({ type: "clearance" })) as any;
console.log(clr.data.type, clr.data.total, clr.data.total_pages);
for (const i of clr.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.price_max, i.regular_price, i.price_type, i.percent_off, i.coupon_price, i.coupon_code);
}

const jeans = (await client.jcpenney.search({
  query: "jeans",
  brand: "levi's",
  filters: { gender: "women" },
})) as any;
console.log(jeans.data.total, jeans.data.corrected_query, jeans.data.redirected_to);

const p = (await client.jcpenney.product({ product_id: "ppr5008604049" })) as any;
const price = p.data.price;
console.log(p.data.title, price.current_min, price.current_max, price.regular_min, price.coupon, p.data.rating, p.data.review_count);
const v = p.data.variants[0];
console.log(v.sku, v.upc, v.color, v.size, v.online_stock);

const near = (await client.jcpenney.storeAvailability({ sku: v.sku, zip: "90012" })) as any;
console.log(near.data.stores_with_stock, near.data.total_quantity);
for (const st of near.data.stores) console.log(st.name, st.quantity, st.status, st.distance_miles);

const coupons = (await client.jcpenney.coupons()) as any;
for (const c of coupons.data.coupons) console.log(c.code, c.channel, c.headline, c.ends_at);

// Slow: usually 15-90s, up to about 3 minutes.
const rv = (await client.jcpenney.reviews({ product_id: "ppr5008604049", sort: "most_helpful" })) as any;
console.log(rv.data.total_reviews, rv.data.displayed_reviews, rv.data.matching_reviews, rv.data.average_rating);
for (const r of rv.data.reviews.slice(0, 3)) {
  console.log(r.rating, r.title, r.author, r.submitted_at, r.helpful_votes, r.verified_purchaser, r.incentivized);
}

const qa = (await client.jcpenney.questions({ product_id: "ppr5008212471" })) as any;
console.log(qa.data.total_questions, qa.data.total_answers);
for (const q of qa.data.questions.slice(0, 3)) {
  console.log(q.question, q.answer_count);
  for (const a of q.answers) console.log("  ", a.author_type, a.ai_label, a.text);
}
```

Every call raises the request timeout to `JCPENNEY_TIMEOUT` (120s) and never
lowers a longer client timeout; `reviews` and `questions` raise it to
`JCPENNEY_REVIEWS_TIMEOUT` (240s), and failed calls are not charged. An
unknown product id or brand is a 404.

### [Dick's Sporting Goods](https://scavio.dev/docs/dicks-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nine endpoints on `client.dicks` (new in 0.48.0): `search`, `product`,
`products`, `reviews`, `category`, `brand`, `deals`, `storeAvailability`,
`suggestions`. 1 credit each, except `product` and `reviews` (2 credits).
dickssportinggoods.com (US), prices in USD; no `country`.

- `search`, `category`, `brand` and `deals` share one grid: 48 items per
  page by default, up to 144 (`page_size`), with `total` and `total_pages`,
  sorted `relevance`, `top_sellers`, `savings`, `price_low_to_high`,
  `price_high_to_low`, `featured`, `new_arrivals` or `brand_az`.
- Filter by `brand` (one value or an array), an approximate `min_price` /
  `max_price`, or any facet via `filters` as `{ facets[].id: value }`
  (facets combined with AND). Search returns `did_you_mean` for a misspelled
  query and follows keywords Dick's sends to a landing page (`clearance`,
  `golf balls`), reported as `redirected_to`.
- Merchandised items are flagged `is_pinned` and can make page 1 a few items
  longer than `page_size`. `scheduled_prices` are the retailer's own planned
  offer-price windows and can change: not a forecast or price history.
- `category` takes a `/f/` or `/c/` `path`, a `url` or a `category_id`.
  `deals` `type`: `clearance` (default), `sale` or `weekly_deals`.
- `product` takes `product_id` or `url` and lists every SKU with its own
  price, list price, `percent_off`, `is_clearance`, `online_units`, UPC,
  `buyable` flag and `map_price_applies` (the price only shows in the cart).
  Prices differ per size and color, so read the variant you need.
  `products` is the cheap style-level summary for up to 5 `product_ids`.
- `reviews` takes `product_id` or `url` and returns the 15 newest reviews
  with full text plus the rating stats and distribution: no paging, sort or
  star filter, and questions and answers are counts only.
- `storeAvailability` takes `skus` (from `product` `variants[].sku`) and a
  `zip` (or `lat` + `lng`); it returns unit counts at up to 100 DICK'S,
  Golf Galaxy (`chain: "golf_galaxy"`) or Public Lands
  (`chain: "public_lands"`) stores with address, phone, hours and distance.
  There is no standalone store locator, and an unknown SKU reads 0
  everywhere.
- No price history, ScoreCard prices or points, international sites,
  account data or checkout: to track clearance prices, poll and store your
  own.

```ts
const clr = (await client.dicks.deals({ type: "clearance", sort: "savings" })) as any;
console.log(clr.data.label, clr.data.total, clr.data.total_pages);
for (const i of clr.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.price_max, i.list_price, i.percent_off, i.is_pinned, i.scheduled_prices);
}

const shoes = (await client.dicks.search({
  query: "running shoes",
  brand: "HOKA",
  filters: { "5495": "Men's" },
})) as any;
console.log(shoes.data.total, shoes.data.did_you_mean, shoes.data.redirected_to);

// Slow: usually 20-75s, up to about 2.5 minutes.
const p = (await client.dicks.product({ product_id: "23FHQMCLFTN9GTXBLMNS" })) as any;
console.log(p.data.title, p.data.price.min, p.data.price.max, p.data.is_clearance);
for (const v of p.data.variants.slice(0, 5)) {
  console.log(v.sku, v.color, v.size, v.price, v.list_price, v.is_clearance, v.online_units);
}

const skus = p.data.variants.slice(0, 2).map((v: any) => v.sku);
const near = (await client.dicks.storeAvailability({ skus, zip: "60601" })) as any;
console.log(near.data.stores_with_stock, near.data.sku_totals);
for (const st of near.data.stores.slice(0, 3)) {
  console.log(st.name, st.distance_miles, st.skus.map((s: any) => [s.sku, s.units]));
}

const rv = (await client.dicks.reviews({ product_id: "26UNDMFITN1HRI9WUAETC" })) as any;
console.log(rv.data.stats.total, rv.data.stats.average, rv.data.stats.distribution);
for (const r of rv.data.reviews.slice(0, 3)) console.log(r.rating, r.title, r.submitted_at);
```

Every call raises the request timeout to `DICKS_TIMEOUT` (120s) and never
lowers a longer client timeout; `product` and `reviews` raise it to
`DICKS_PRODUCT_TIMEOUT` (240s), and failed calls are not charged. An
unknown product id, category or brand is a 404.

### [Academy Sports + Outdoors](https://scavio.dev/docs/academy-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Academy Sports + Outdoors (academy.com, the US sporting goods retailer):
keyword search, category and deal listings (Hot Deals, Clearance, Black
Friday, the Flash Sale) with the price, was price, saving and Academy's deal
tags, sorted and filtered by any facet; one product in full with every
variant; the exact units one store holds for pickup per variant; stores near a
ZIP or a point and store details with hours; the category tree; and search
suggestions. US only, prices in USD and national (the same at every store).
Product types are described as Academy lists them. 9 endpoints on
`client.academy` (new in 0.100.0): `search`, `product`, `storeAvailability`,
`stores`, `store`, `category`, `categories`, `deals`, `suggestions`. See the
[Academy Sports + Outdoors API
page](https://scavio.dev/academy-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.academy.search({ query: "yeti tumbler" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.price, it.was_price, it.percent_off);
const stock = (await client.academy.storeAvailability({ part_number: "111805768", store_id: "19", state: "TX" })) as any;
console.log(stock.data.in_store_units_total, stock.data.variants_in_stock_at_store);
for (const v of stock.data.variants.slice(0, 5)) console.log(v.sku_id, v.store_status, v.in_store_units);
```

Every call raises the request timeout to `ACADEMY_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [REI](https://scavio.dev/docs/rei-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

REI (rei.com, the US outdoor co-op): keyword search, category listings and the
deal pages (sale and clearance, REI Outlet) with the price, regular price,
percent off and flags, sorted and filtered by facets or one store; one product
in full with every SKU; reviews; the pickup status of one SKU at the REI
stores near a ZIP, a city or a point (in stock, ship to store or unavailable:
REI publishes no unit counts); stores and one store with hours; and search
suggestions. US only, prices in USD as shown to a visitor who is not signed
in; no used gear online and no member prices. 9 endpoints on `client.rei` (new
in 0.100.0): `search`, `category`, `deals`, `product`, `reviews`,
`storeStock`, `stores`, `store`, `suggestions`. See the [REI API
page](https://scavio.dev/rei-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rei.search({ query: "rain jacket" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.brand, it.name, it.price, it.regular_price, it.sale);
const stock = (await client.rei.storeStock({ sku: "2437020001", zip: "98101" })) as any;
console.log(stock.data.in_stock_count, stock.data.ship_to_store_count);
for (const row of stock.data.stores.slice(0, 5)) console.log(row.store.name, row.status, row.estimated_arrival);
```

Every call raises the request timeout to `REI_TIMEOUT` (240s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [L.L.Bean](https://scavio.dev/docs/llbean-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

L.L.Bean (llbean.com, the US outdoor apparel and gear retailer): keyword
search, category and deal listings (48 a page, 6 sorts, facets) with the
price, full price, sale price and stock; the department tree; one product with
every item, color and size; exact store units per SKU at up to 20 stores or
all of them; stores near a ZIP, a point or a city; written reviews with fit
data (4 sorts, up to 100 a page, no reviewer names) and the review summary; a
delivery estimate to a ZIP; and search suggestions. Catalog markets us (USD),
ca (CAD) and intl (12 countries in local currency); stores, reviews and
delivery estimates are US. Prices as shown to a visitor who is not signed in,
never a member, Rewards or card price. 11 endpoints on `client.llbean` (new in
0.102.0): `search`, `category`, `categories`, `product`, `storeStock`,
`stores`, `reviews`, `reviewSummary`, `deliveryEstimate`, `suggestions`,
`deals`. See the [L.L.Bean API
page](https://scavio.dev/llbean-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.llbean.search({ query: "fleece jacket" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.price, it.full_price, it.sale_price, it.stock);
const stock = (await client.llbean.storeStock({ item_id: "112644", product_id: "37037", store_ids: ["0040", "1350", "2140"] })) as any;
for (const st of stock.data.stores) console.log(st.store_id, st.units, st.skus_in_stock);
```

Every call raises the request timeout to `LLBEAN_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Foot Locker](https://scavio.dev/docs/footlocker-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Ten endpoints on `client.footlocker` (new in 0.49.0), 1 credit each:
`search`, `product`, `category`, `brand`, `deals`, `releases`, `stores`,
`storeAvailability`, `reviews`, `questions`. `country` picks the
storefront: `us` (footlocker.com, USD, default), `ca` (CAD, `language` en
or fr), `gb` (GBP), `de`, `fr`, `it`, `es`, `nl`, `be` (`language` nl or
fr), `at`, `ie` (EUR), `au` (AUD) or `nz` (NZD); titles come in the
storefront's language.

- Search, product, category, brand and deals (`sale`, `discount_eligible`)
  work on all 13 storefronts; `exclusives` on us and ca; `releases` on us,
  ca and gb (gb has no prices or reservation windows); `stores`,
  `storeAvailability`, `reviews` and `questions` are US only.
- `search`, `category`, `brand` and `deals` share one grid: 48 items per
  page with `total` and `total_pages`, sorted `relevance`,
  `price_low_to_high`, `price_high_to_low`, `new_arrivals`, `top_rated`,
  `name_az` or `brand_az`. Filter by `brand` (any case), `gender`, `color`,
  `price_range`, `on_sale` or any facet via `filters` as
  `{ facets[].id: value }`.
- Listings can be a few hours old: `data_as_of` says when each one was
  built. A bare brand keyword (`nike`, `hoka`) returns that brand's listing
  and `redirected_to` says which; a keyword the site sends to a landing page
  without a product listing is an unbilled 400 pointing to `brand`,
  `category` or `deals`.
- `product` lists every colorway with its price and every size with
  `available`, `ship`, `pickup` and `stores_available` (a store count, not
  units): availability is yes / no, Foot Locker publishes no unit counts.
  European storefronts add `lowest_price_30d`.
- `releases` is the release calendar as monitoring data: launch date and
  time, retail price, colorway, style code, heat level, size run and
  reservation windows where the storefront runs them. Nothing here enters,
  reserves or buys a release.
- `storeAvailability` answers which nearby Foot Locker stores show a
  product (or one `size`) as available, yes / no; Foot Locker banner stores
  only (no Kids Foot Locker or Champs).
- No search suggestions, member (FLX) prices or account data, price history
  or checkout: to track prices, poll and store your own.

```ts
const res = (await client.footlocker.search({ query: "nike dunk", country: "de" })) as any;
console.log(res.data.currency, res.data.total, res.data.data_as_of, res.data.redirected_to);
for (const i of res.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.list_price, i.percent_off, i.lowest_price_30d);
}

const p = (await client.footlocker.product({ product_id: "Q5495005" })) as any;
console.log(p.data.title, p.data.price, p.data.launch);
for (const s of p.data.sizes.slice(0, 5)) {
  console.log(s.size, s.available, s.ship, s.pickup, s.stores_available);
}

const near = (await client.footlocker.storeAvailability({ product_id: "W2288111", size: "10.0", zip: "10001" })) as any;
console.log(near.data.stores_with_availability);
for (const st of near.data.stores.slice(0, 3)) {
  console.log(st.name_secondary, st.distance_miles, st.available, st.sizes_available);
}

const cal = (await client.footlocker.releases({ status: "upcoming", brand: "Jordan" })) as any;
for (const r of cal.data.releases.slice(0, 5)) {
  console.log(r.launch_at, r.title, r.style, r.retail_price, r.heat_level, r.reservation.status);
}

// Slow: usually 25-90s, up to about 3-4 minutes.
const rv = (await client.footlocker.reviews({ product_id: "Q5495005", sort: "most_helpful", limit: 30 })) as any;
console.log(rv.data.stats.average_rating, rv.data.stats.rating_distribution);
for (const r of rv.data.reviews.slice(0, 3)) console.log(r.rating, r.title, r.submitted_at);
```

Every call raises the request timeout to `FOOTLOCKER_TIMEOUT` (120s) and
never lowers a longer client timeout; `reviews` and `questions` raise it to
`FOOTLOCKER_REVIEWS_TIMEOUT` (240s), and failed calls are not charged.
Unknown SKUs, categories and brands are a charged 404.

### [Zappos](https://scavio.dev/docs/zappos-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Zappos (zappos.com, the US shoe and clothing store) and 6pm (6pm.com, its
outlet site; site): keyword search or a catalog browse by facets, sorted, with
the price, original price, percent off and units on hand; one product with
every color and size and the exact warehouse units per size, width and color;
customer reviews with comfort, look and fit ratings; customer questions; the
lowest price of each color as Zappos gives it; category facets; and search
suggestions. Reviews, questions and lowest prices come from zappos.com. US
only, prices in USD; no stores. No reviewer names. 7 endpoints on
`client.zappos` (new in 0.100.0): `search`, `product`, `reviews`, `questions`,
`lowestPrices`, `categories`, `suggestions`. See the [Zappos API
page](https://scavio.dev/zappos-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.zappos.search({ query: "running shoes" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.brand, it.name, it.price, it.original_price, it.on_hand);
const shoe = (await client.zappos.product({ product_id: "10002909" })) as any;
console.log(shoe.data.name, shoe.data.total_on_hand, shoe.data.in_stock_sku_count);
for (const style of shoe.data.styles.slice(0, 3)) {
  console.log(style.color, style.price, style.skus.slice(0, 4).map((s: any) => [s.size, s.width, s.on_hand]));
}
```

Every call raises the request timeout to `ZAPPOS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [SportChek](https://scavio.dev/docs/sportchek-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) and [Mark's](https://scavio.dev/docs/marks-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

SportChek (sportchek.ca, Canada's sporting goods retailer, a Canadian Tire
Corporation banner) and Mark's (marks.com, the Canadian workwear, casual
clothing and footwear retailer, a Canadian Tire Corporation banner;
L'Equipeur in French). Eight endpoints each (new in 0.91.0):
`client.sportchek` has `search`, `list`, `product`, `reviews`,
`suggestions`, `store`, `brands` and `categories`; `client.marks` has the
same with `questions` in place of `reviews`. 1 credit per call on every
endpoint; `credits_used` in the response is what was charged. Canada only,
prices in CAD. Neither banner has a public API. Pair a product with
`client.amazon` and `client.walmart` for the same model at Amazon.ca and
Walmart.ca (match on brand, model, colour and size). See the
[SportChek API page](https://scavio.dev/sportchek-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) and the
[Mark's API page](https://scavio.dev/marks-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Answers take about 10-90 seconds: allow up to 2 minutes per call.
- `was_price` is the site's was price as given, only where the site shows
  one; `footnote` is the site's own sentence on it ("Was price reflects the
  last national regular price this product was sold for.", English pages). A
  percent off is not returned: compute it from `price` and `was_price` and
  label it computed. `sale_ends` is the sale end date the site shows, as
  given; `price_message` is the site's promotion text.
- `units_at_store` are the units at the store the site assigns to the
  request's region (`assigned_store`); a caller cannot choose a store. In our
  checks prices were the same at every store sampled.
- Search and list pages are 24 products (12 on Mark's category pages),
  `page_size` says. Filters come from `facets` (`include_facets: true`); list
  paths come from `categories`; `deals` on a deals page is a 400 (the page
  already is one).
- Mark's takes `language: "fr"` on `search`, `list`, `product`, `brands` and
  `categories` to read L'Equipeur (lequipeur.com): the same product codes and
  CAD prices, French titles. SportChek is English only.
- SportChek reviews: page 1 is the first 8, pages 2-4 the next 30 each (up to
  98 per sort and star filter), no reviewer names. Mark's questions: the
  newest 10 with answers, no asker names.
- Captured 2026-11-25: SportChek's Columbia Women's Amaze Puff Down Jacket
  (84166659F) at 206.24 CAD with the promotion "25% Off* - Discount Applied.
  See details." and `sale_ends` December 1, 2026; Mark's Dakota WorkPro
  Series 6114 work boots (75983776F) at 124.99 CAD with a was price of 199.99,
  the same price and code on L'Equipeur with a French title.
- Not available: choosing a store for price or stock, stores near a postal
  code, Mark's reviews, SportChek questions, the flyer, Triangle Rewards or
  CT Money prices, price history (poll and store the answers), UPC or
  barcodes (the site shows none), cart or checkout.

```typescript
// Search: price, was price, sale label and end date, and the site's own footnote.
const res = (await client.sportchek.search({ q: "winter jacket", include_facets: true })) as any;
console.log(res.data.total, res.data.footnote);
for (const it of res.data.items.slice(0, 5)) console.log(it.code, it.name, it.price, it.was_price, it.sale_ends);

// Filters come from facets; deals pages and categories are list() paths.
const women = (await client.sportchek.search({ q: "winter jacket", filters: [{ facet: "sku_gender_attr", value: "Female" }], deals: "sale" })) as any;
const clearance = (await client.sportchek.list({ path: "/en/sale-clearance/clearance.html", sort: "price_low" })) as any;

// One product: each variant's price, was price, sale_ends and units.
const p = (await client.sportchek.product({ code: "84166659F" })) as any;
console.log(p.data.assigned_store, p.data.variants[0].units_at_store, p.data.variants[0].units_online);
const reviews = (await client.sportchek.reviews({ code: "84166659F", sort: "newest" })) as any;

// Mark's in English and in French (L'Equipeur), its questions and one store.
const en = (await client.marks.product({ code: "75983776F" })) as any;
const fr = (await client.marks.product({ code: "75983776F", language: "fr" })) as any;
console.log(en.data.name, en.data.price, en.data.was_price, fr.data.name, fr.data.price);
const qa = (await client.marks.questions({ code: "75984589F" })) as any;
const store = (await client.marks.store({ store_id: "589" })) as any;
```

Every call raises the request timeout to `SPORTCHEK_TIMEOUT` /
`MARKS_TIMEOUT` (240s) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [RONA](https://scavio.dev/docs/rona-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

RONA (rona.ca, the Canadian home improvement retailer: RONA+ and RONA stores,
about 425 corporate and affiliated dealer stores per RONA inc.): store prices
in CAD for up to 60 article numbers at one store in one call, with the regular
price, rebate and exact store units; keyword search, category and weekly deals
lists priced at the store you choose; one product with the sale end RONA
shows; the 403 stores on RONA's store locator; one store's hours; and which
stores near a store have an article. Nine endpoints on `client.rona` (new in
0.95.0): `search`, `product`, `prices`, `category`, `categories`, `stores`,
`store`, `stock` and `deals`. RONA has no public API. Pair a RONA item with
`client.homeDepot` and `country: "ca"` for Home Depot Canada in the same city:
match the same grade and length, or the same model. See the
[RONA API page](https://scavio.dev/rona-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: `prices`, `categories`, `stores` and `store` 1; `search` and
  `deals` 2 (3 with `store_id`; `search` 2 more when RONA redirects the term);
  `product` 3; `stock` 3; `category` 2 (3 with `store_id`), or 1 with
  `family_id` and `store_id`. `credits_used` in the response is what was
  charged.
- Canada only, prices in CAD; `language` is `en` (default) or `fr` on every
  method (article numbers and prices are the same in both).
- Without `store_id`, `search`, `category` and `deals` are priced at the store
  RONA's site picks for the visit (`store.requested` false); with `store_id`
  prices and units are that store's.
- RONA prices some goods per store. Captured 2026-11-26: 2-in x 4-in x 8-ft SPF
  Select Lumber (0971073) was 4.35 CAD at store 41460 (Quebec), 4.22 at 55130
  (Ontario) and 4.19 at 62860 (Alberta), while the DEWALT 20 V MAX Brushless
  Compact Drill/Driver Kit on sale (00277649) was 118 (regular 219) at all
  three.
- `units` are exact store units; `null` means RONA showed no count, not zero.
  Article numbers are strings (leading zeros count).
- `product` returns `sale_ends_text` as RONA shows it ("until Dec 10th,
  2026") and `sale_ends` as an ISO date only when it is unambiguous; rating
  and review count only.
- `stock`: RONA offers no nearby-store list for some articles (lumber), and
  the list can come back empty now and then (call once more).
- Not available: review text, search suggestions, postal-code store lookup
  (pass latitude and longitude, or a city or province), the printed flyer,
  cart or checkout, price history (poll and store the answers).

```typescript
// Find stores by province, city or banner, or nearest a point.
const near = (await client.rona.stores({ latitude: 43.6426, longitude: -79.3871, limit: 5 })) as any;
for (const s of near.data.stores) console.log(s.store_id, s.name, s.banner, s.relationship, s.distance_km);

// The same articles at three stores (up to 60 articles per call, 1 credit).
const skus = ["0971073", "0938002", "0938042", "00277649"];
for (const store_id of ["41460", "55130", "62860"]) {
  const res = (await client.rona.prices({ skus, store_id })) as any;
  for (const it of res.data.items) console.log(store_id, it.sku, it.name, it.price, it.regular_price, it.units, it.aisle);
}

// Search and deals priced at one store; one product with its sale end text.
const hits = (await client.rona.search({ query: "2x4", store_id: "41460" })) as any;
const deals = (await client.rona.deals({ store_id: "55130" })) as any;
const p = (await client.rona.product({ sku: "00277649", store_id: "55130" })) as any;
console.log(p.data.price, p.data.regular_price, p.data.rebate, p.data.sale_ends_text, p.data.sale_ends);

// Which stores near a store have an article.
const stock = (await client.rona.stock({ sku: "00277649", store_id: "62860" })) as any;
console.log(stock.data.count, stock.data.in_stock_count);
```

Every call raises the request timeout to `RONA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found (an unknown article, category or store) is charged.

### [Fanatics](https://scavio.dev/docs/fanatics-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Fanatics merchandise and product data (jerseys, hats, fan gear,
collectibles; not sportsbook odds). Five endpoints on `client.fanatics`
(new in 0.50.0), 1 credit each: `search`, `product`, `browse`, `deals`,
`reviews`. `country` picks the storefront: `us` (fanatics.com, USD,
default), `gb` (GBP), `de`, `fr`, `es`, `it` (EUR), `jp` (JPY) or `ca`
(CAD, `language` en or fr); titles come in the storefront's language.
`site` reads a US league store (with country us): `fanatics` (default),
`nflshop`, `mlbshop`, `nhlshop` or `mlsstore`; the same product ids work on
every store, but department and filter ids are per store (Jerseys is 8011 on
fanatics.com, 14012 on NFL Shop): take them from the facets of the store you
query.

- `search`, `product`, `browse` and `deals` take `country`, `language` and
  `site`; `reviews` is US only (fanatics.com).
- `search`, `browse` and `deals` share one grid: 24, 48 or 72 items per page
  (default 72) with `total`, `total_capped` (the US site counts at most
  9000) and `total_pages`, sorted `top_sellers`, `price_low_to_high`,
  `price_high_to_low` or `newest` (price sorts use the current `price`,
  before any promo code, not `with_code_price`). Facet values feed `filters` as
  `{ filter: value }`, one value per filter; facet ids feed `browse`
  (`team_id`, `player_id`, `department_id`, `brand_id`, `collection_id`;
  player ids come from the players facet when the page lists one, e.g.
  Lakers, or from a product's `player`). `price_band` and `on_sale` are on `browse` (no price bands on jp). A
  league alone is a landing page: combine it with another id or a filter.
- Each item carries `price`, `regular_price`, `sale_price`,
  `clearance_price`, `with_code_price` (the price with the site-wide promo
  code shown on the page) and `price_label` (`coupon` means coupon-eligible;
  a null `with_code_price` means the code does not lower that item). `data_as_of` says when Fanatics
  built each listing; misspellings come back as `corrected_query`.
- `product` lists every size with `stock_level` (low / out: a level, never
  a unit count), ship-by and delivery estimates, the current promo code,
  personalization fields with the team roster (prices already include
  personalization), and jersey assurance / authentic flags.
- `reviews` returns real text with 4 sorts and a star filter (1-50, default
  10), fit / quality / value and the site's own AI-written summary
  (`ai_summary`). Fanatics pools reviews across a style, so check each
  review's `product_id`.
- No search suggestions, store locator or store stock, Q&A, FanCash, member
  pricing, unit counts, price history or checkout: to track jersey sale
  prices, poll and store your own.

```ts
const res = (await client.fanatics.search({ query: "chiefs jersey", sort: "price_low_to_high" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.corrected_query, res.data.data_as_of);
for (const i of res.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price, i.regular_price, i.with_code_price, i.price_label, i.ship_by);
}

const hats = (await client.fanatics.browse({ team_id: 3372, department_id: 8008, price_band: "25_50" })) as any;
console.log(hats.data.browse.team, hats.data.browse.department, hats.data.total);

const p = (await client.fanatics.product({ product_id: "3892922" })) as any;
console.log(p.data.title, p.data.price, p.data.sale_price, p.data.with_code_price, p.data.coupon, p.data.flags);
for (const s of p.data.sizes) console.log(s.size, s.available, s.stock_level, s.ship_by, s.est_delivery_to);

const de = (await client.fanatics.deals({ country: "de" })) as any;
console.log(de.data.currency, de.data.total, de.data.data_as_of);

// Slow: usually 20-90s, up to about 4 minutes.
const rv = (await client.fanatics.reviews({ product_id: "3892922", sort: "most_recent", limit: 30 })) as any;
console.log(rv.data.stats.average, rv.data.stats.fit, rv.data.ai_summary);
for (const r of rv.data.reviews.slice(0, 3)) console.log(r.product_id, r.rating, r.fit, r.text);
```

Every call raises the request timeout to `FANATICS_TIMEOUT` (120s) and
never lowers a longer client timeout; `reviews` raises it to
`FANATICS_REVIEWS_TIMEOUT` (300s), and failed calls are not charged.
Unknown products are a charged 404.

### [Argos](https://scavio.dev/docs/argos-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Argos store stock, prices and reviews (argos.co.uk, UK, GBP). Ten endpoints
on `client.argos` (new in 0.73.0), 2 credits each: `search`, `product`,
`storeStock`, `stores`, `reviews`, `questions`, `categories`, `category`,
`deals` and `suggestions`. One store, so there is no `country` (Argos Ireland
closed in 2023).

- Store stock is availability, not unit counts: `storeStock` answers, for 1
  to 10 products at the Argos stores near a UK postcode (up to 10 stores
  within 50 miles), a collection state per store and product
  (`collect_now`, `collect_today`, `collect_tomorrow`, `collect_later`,
  `out_of_stock`, `not_available`) with `available_from` and the site's
  message, plus delivery to a postcode (`same_day` with Fast Track,
  `next_day`, `later` = Argos's "Delivery within N days" with `days`,
  `out_of_stock`, `not_available`; quote delivery from `state` and `message`). `postcode` is where
  stores are searched; `delivery_postcode` (default `postcode`) is where
  delivery is checked. Store types: `argos_store` (a standalone Argos
  store), `inside_sainsburys` (an Argos counter inside a Sainsbury's store),
  `collection_point` (a collect-only point, no shop). Trusted Seller items are never stocked in stores (400).
- Prices are numbers in GBP as Argos shows them: `price`, `was_price` (the
  site's was price), `save` (computed by Scavio as `was_price - price`),
  `offer_text` (the site's own words, e.g. Half Price) and `badges` as given
  (e.g. `Black_Friday`, `price_guarantee`). `seller` is `argos` or
  `trusted_seller` (Argos's marketplace; `seller_name` is null there, the
  page names no seller).
- `search`, `category` and `deals` return 24 per page, pages 1 to 200
  (`total_pages` says how deep the list goes; `top_100` is 2 pages of 60;
  Argos stops counting at 10,000, flagged by `total_capped`).
  Tu Clothing items are left out and counted in `tu_clothing_excluded`.
- `reviews`: up to 100 per page with every review reachable, sorted `newest`
  (default), `oldest`, `most_helpful`, `highest_rating` or `lowest_rating`,
  `rating` star filter; syndicated reviews are flagged with their source and
  `summary` is Argos's own AI-generated summary, labelled as such. Reviewer
  names, locations, ages and genders are never returned.
- Not available: unit counts, price history (poll and store the answers), a
  brand directory (brand is a filter), Argos Ireland, card or checkout
  prices, Argos Pay terms.

```typescript
// Store stock: which Argos stores near a UK postcode can hand over each product, and when.
const st = (await client.argos.storeStock({ product_ids: ["8377058", "7163184"], postcode: "SW1A 1AA" })) as any;
for (const s of st.data.stores.slice(0, 3)) {
  console.log(s.name, s.type, s.distance_miles, s.products.map((p: any) => [p.product_id, p.state, p.available_from]));
}
console.log(st.data.delivery.products.map((p: any) => [p.product_id, p.state, p.fast_track]));

// Prices: price, was price, save (computed), the site's offer text and badges.
const res = (await client.argos.search({ query: "air fryer", seller: "argos", sort: "price_low" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.page_size);
console.log(res.data.items.slice(0, 3).map((i: any) => [i.name, i.price, i.was_price, i.save, i.offer_text, i.badges]));

// Reviews, 100 per page, low stars first; Argos's own AI summary.
const rv = (await client.argos.reviews({ product_id: "7163184", rating: [1, 2], limit: 100 })) as any;
console.log(rv.data.total, rv.data.summary_source, rv.data.reviews.map((r: any) => [r.rating, r.syndicated, r.syndication_source]));

// Black Friday deals, 24 per page.
const bf = (await client.argos.deals({ collection: "black_friday" })) as any;
console.log(bf.data.total, bf.data.items.length);
```

Every call raises the request timeout to `ARGOS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Media Expert](https://scavio.dev/docs/mediaexpert-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Media Expert Black Week prices, the Omnibus 30-day low and store stock
(mediaexpert.pl, Poland, PLN). Thirteen endpoints on `client.mediaexpert`
(new in 0.74.0): `search`, `product`, `storeStock`, `stores`, `reviews`,
`category`, `categories`, `brands`, `brand`, `promotions`, `outlet`, `seller`
and `suggestions`. One store, so there is no `country`; names,
specifications, labels and reviews come back in Polish, as Media Expert
writes them.

- Billed on actual cost, 1 to 3 credits per call (`credits_used` reports
  each one): `product`, `stores`, `brands`, `reviews` and `suggestions` 1;
  `storeStock` and `categories` 2; `search` 3 for a search page (Media Expert
  loads search lists lazily, so the rest of the page takes one more lookup)
  or 1 when Media Expert answers the term with a full category page;
  `category`, `brand`, `outlet`, `seller` and a promotion list's products 1
  unsorted and 3 with a sort or a lazily loaded list (the promotion lists
  themselves and the outlet's groups cost 1).
- Prices are numbers in PLN: `price`, `old_price` (Media Expert's
  struck-through price), `omnibus_lowest_30d` (the lowest price of the last
  30 days that Media Expert shows next to a promotion, under the EU Omnibus
  Directive), `code_price` `{price, code, valid_from, valid_to}` (the price
  with a discount code), `discount_shown` (Media Expert's own figure) and
  `discount_percent` (computed by Scavio).
- Store stock is Media Expert's stock indicator, a bucket (seen: 0, 2, 9,
  20), not a unit count, at the up to 40 stores nearest a Polish city, town
  or postcode, with `collect_in_1h` (Odbierz za godzinę) and
  `order_to_store_day` when the item is not on the shelf. Send `product_id`,
  not `offer_id`; marketplace items (sold and shipped by a marketplace
  seller) are never stocked in stores (a charged 400).
- Lists return 30 per page by default (`limit` 5, 10, 15, 20, 30 or 50), up
  to 100 pages, and stop counting at 5,000 (`total_capped`). Price sorts are
  Media Expert's own order, which follows promotional and code prices, so
  re-sort a page for a strict order. There is no price filter; `filters`
  takes `facets[].values[].filter`.
- `reviews`: Media Expert's own reviews by `sku`, `product_id` or `url`, up
  to 100 per page with every review reachable, 6 sorts, `rating_min` /
  `rating_max` and `verified`; `verified_purchase` and `incentivized` (a
  review from a Media Expert promotional campaign) flags; no reviewer
  identity.
- Not available: Q&A (Media Expert has none), leaflets, price history (poll
  and store the answers), unit counts, checkout prices, other countries or
  languages.

```typescript
// Prices: price, old price, the Omnibus 30-day low Media Expert shows, the code price.
const p = (await client.mediaexpert.product({ product_id: "8128227" })) as any;
console.log(p.data.name, p.data.price, p.data.old_price, p.data.omnibus_lowest_30d, p.data.code_price);

// Store stock: Media Expert's stock indicator at the 40 stores nearest a city or postcode.
const st = (await client.mediaexpert.storeStock({ product_id: "8128227", location: "Warszawa" })) as any;
console.log(st.data.in_stock_count, st.data.collect_in_1h_count);
for (const s of st.data.stores.slice(0, 3)) {
  console.log(s.name, s.distance_km, s.stock_level, s.collect_in_1h, s.order_to_store_day);
}

// Search: 30 per page; many single words redirect to a category page.
const res = (await client.mediaexpert.search({ query: "telewizor" })) as any;
console.log(res.data.redirected_to, res.data.total, res.data.total_capped);

// Black Weeks promotion lists, then one list's products.
const lists = (await client.mediaexpert.promotions({ black_weeks: true })) as any;
const bw = (await client.mediaexpert.promotions({ list: lists.data.lists[0].list })) as any;
console.log(bw.data.total, bw.data.items.length);

// Reviews by sku, 100 per page, verified purchases only.
const rv = (await client.mediaexpert.reviews({ sku: "709727", verified: true, limit: 100 })) as any;
console.log(rv.data.total, rv.data.reviews.map((r: any) => [r.rating, r.verified_purchase, r.incentivized]));
```

Every call raises the request timeout to `MEDIAEXPERT_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls are not charged, a
not-found is charged.

### [Action](https://scavio.dev/docs/action-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Action (action.com), the European non-food discount store: this week's
Action deals with their validity dates and week id, the same article's price
on each of the 19 Action storefronts, and the stores near a city or postcode
with opening hours. Sixteen endpoints on `client.action` (new in 0.75.0):
`search`, `product`, `products`, `category`, `categories`, `brand`, `brands`,
`newArrivals`, `weeklyDeals`, `collection`, `suggestions`, `stores`, `store`,
`reviews`, `webshopSearch` and `webshopProduct`. 1 credit per call.

- Markets: `country` nl (default), be, fr, lu, de, at, ch, it, es, pt, pl,
  cz, sk, ro, hr, si, plus `language` for be (nl or fr) and ch (de, fr or
  it). Prices are numbers in the market's currency (EUR; CHF, PLN, CZK, RON),
  never converted; titles and labels come back in the storefront's language,
  as Action writes them (Dutch on the default nl storefront).
- Article numbers (`product_code`) are the same in every market and prices
  are set per market: `products` prices up to 60 codes on one market per
  call, so one call per country compares an article across markets.
- `weeklyDeals`: `week_id` (e.g. Promo2026Week47), Action's `label` and ISO
  `valid_from` / `valid_to` dates; a deal week runs Wednesday to Tuesday and
  the assortment changes weekly; Belgium adds Action Plus `loyalty_deals`.
- `stores`: the 20 stores nearest a city, postcode or `lat` / `lng` (they may
  cross a border: `country_code` per store), with 7 dated days of opening
  hours. Action does not publish store stock.
- `reviews`: nl, de, fr and pl only (other countries answer 400, not
  charged), scope `local` (default, that storefront's language),
  `international` or `all`; no reviewer identity.
- `webshopSearch` / `webshopProduct`: shop.action.com (nl-nl, nl-be, fr-be),
  with EAN, online `stock_level` (not store stock), `order_limit` and
  `shipping_cost`. EANs come only from the webshop.
- Not available: store stock, price history (poll and store the answers),
  leaflets, checkout, other countries.

```typescript
// This week's deals: Action's week id and validity dates (Wednesday to Tuesday).
const wk = (await client.action.weeklyDeals()) as any;
console.log(wk.data.week_id, wk.data.valid_from, wk.data.valid_to, wk.data.total);

// One article number everywhere, priced per market: one call per country.
for (const country of ["nl", "de", "pl"] as const) {
  const r = (await client.action.products({ product_codes: ["3225277", "3011615"], country })) as any;
  console.log(country, r.data.currency, r.data.items.map((i: any) => [i.product_code, i.price]));
}

// The 20 stores nearest a city or postcode, with opening hours.
const st = (await client.action.stores({ query: "Amsterdam" })) as any;
for (const s of st.data.stores.slice(0, 3)) console.log(s.name, s.country_code, s.hours[0]);

// Search on the French-language Belgian storefront, then the webshop by EAN.
const res = (await client.action.search({ query: "noel", country: "be", language: "fr" })) as any;
console.log(res.data.total, res.data.items[0]?.price);
const web = (await client.action.webshopProduct({ ean: "8718969571098" })) as any;
console.log(web.data.stock_level, web.data.order_limit, web.data.shipping_cost);
```

Every call raises the request timeout to `ACTION_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [HEMA](https://scavio.dev/docs/hema-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

HEMA (hema.com), the Dutch variety store: HEMA store stock (the sellable
units HEMA's store service reports per store, with the stock level, for up to
12 articles near a city or postcode), each article's dated price schedule with
upcoming promotions, and the same article number priced per market. Thirteen
endpoints on `client.hema` (new in 0.76.0): `search`, `product`, `category`,
`categories`, `newArrivals`, `sale`, `offers`, `campaign`, `suggestions`,
`storeStock`, `stores`, `store` and `reviews`. 1 credit per call.

- Markets: `country` nl (default, www.hema.nl), be (plus `language` nl or fr),
  fr, de; lu and at only on `storeStock`, `stores` and `store` (elsewhere a
  400, not charged). Prices are numbers in EUR; names, labels and promotion
  texts come back in the market's language, as HEMA writes them (Dutch on the
  default nl market). HEMA notes that online prices can differ from store
  prices.
- Article numbers (`sku`) are the same in every market and prices are set
  per market: one `product` call per country compares an article.
- `storeStock`: per store `sellable_units` and `stock_level` (full, regular or
  limited), shelf locations, hours, address and distance; stock as HEMA's
  store service reports it, not a promise that the shelf has it.
- `product`: EAN, colour / size variants, `price_schedule` (dated prices,
  upcoming promotions such as 2+1 gratis included), online stock,
  `sellable_in_store`, `order_limit`.
- `offers` (nl, be): HEMA's validity label as shown, the ISO `valid_to`, the
  week and the promotion cards (no products on that page). `campaign`:
  `christmas` (all markets) or `sinterklaas` (nl, be). `sale`: nl, be, de.
- `reviews`: HEMA's own reviews, pages 1 to 5 (8, then 30 more a page); nl, fr
  and de read the Dutch pool, be its own; no reviewer identity.
- No brands endpoint (HEMA sells its own brand). Not available: price history
  (poll and store the answers), checkout or ordering, the photo service and
  cake ordering, other countries (no UK or Spain).

```typescript
// HEMA store stock: sellable units per store near a city or postcode.
const st = (await client.hema.storeStock({ skus: ["15300147", "10860090"], query: "Utrecht" })) as any;
for (const s of st.data.stores.slice(0, 3))
  console.log(s.name, s.distance_km, s.stock.map((x: any) => [x.sku, x.sellable_units, x.stock_level]));

// One article: the dated price schedule with upcoming promotions.
const p = (await client.hema.product({ sku: "15300147" })) as any;
for (const row of p.data.price_schedule) console.log(row.valid_from, row.valid_to, row.price, row.promotion);

// The same article number priced per market.
for (const country of ["nl", "be", "fr", "de"] as const) {
  const r = (await client.hema.product({ sku: "15300147", country })) as any;
  console.log(country, r.data.price);
}

// Weekly offers, then a search on the French-language Belgian webshop.
const offers = (await client.hema.offers()) as any;
console.log(offers.data.label, offers.data.valid_to, offers.data.week);
const res = (await client.hema.search({ query: "bougie", country: "be", language: "fr" })) as any;
console.log(res.data.total, res.data.items[0]?.price);
```

Every call raises the request timeout to `HEMA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [AutoZone](https://scavio.dev/docs/autozone-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

AutoZone (autozone.com), the US auto parts retailer: AutoZone parts prices by
vehicle, the parts that fit a year / make / model in a part type, with price,
was price, deal price, core charge, warranty and pickup availability for the
store AutoZone prices the request for, plus part-number cross-reference,
reviews, the store directory, clearance and mail-in rebates. Twelve endpoints
on `client.autozone` (new in 0.77.0): `search`, `product`, `category`,
`brand`, `vehicles`, `reviews`, `stores`, `store`, `categories`, `clearance`,
`rebates` and `storeStock`. 1 credit per call; 2 on br `search`, br `product`
and `storeStock`.

- Markets: `country` us (default, autozone.com, USD) on every endpoint; br
  (autozone.com.br, Portuguese text, BRL) on `search`, `product`,
  `storeStock`, `vehicles`, `stores`, `store` and `categories`; mx
  (autozone.com.mx) on `vehicles`, `stores`, `store` and `categories` only.
  `category`, `brand`, `reviews`, `clearance` and `rebates` are us only.
- Prices: every price is AutoZone's price for the store AutoZone assigns to
  the request, named in `priced_for` (store number, address, city, state,
  ZIP). AutoZone prices differ by store, core charges too, so two calls can be
  priced for different stores; there is no store or ZIP input on us.
  `core_charge` is the refundable deposit AutoZone adds on parts like
  batteries until the old part is returned (0 when none).
- Lists (`search`, `category`, `brand`, `clearance`): the first 24 results with
  AutoZone's `total`, no paging; narrow with one facet filter, `min_price` /
  `max_price` or `sort` (relevance, price_asc, price_desc). List items carry
  no rating (`product` does).
- `search`: keywords, AutoZone part numbers and other brands' part numbers
  (cross-reference). AutoZone runs ranking tests (`ranking_variant`), so
  totals and order can differ between two identical calls.
- `category` with `vehicle` {year, make, model} (names as `vehicles` lists
  them): the parts that fit at year / make / model level; items AutoZone ties
  to an engine read `fitment.vehicle_fit` NEEDS_BASE_VEHICLE.
- `reviews` (us): 10 a page, full depth, sorts, a star filter, AutoZone's
  review summary on page 1, the reviewer's vehicle as written; no reviewer
  identity. `stores` walks states, cities and a city's stores; `store` reads
  one by slug; there is no stores-near-a-ZIP search.
- `storeStock`: Brazil only, one product at a Brazilian store you choose with
  its in-store quantity. Brazil `search` and `product` are priced for store
  7602 Sao Paulo (Interlagos).
- Not available: results past the first 24, stores near a ZIP, stock at a
  chosen US or Mexican store, search suggestions, VIN lookup, engine-level
  fitment, repair guides, AutoZonePro / commercial pricing, Mexico prices,
  price history (poll and store the answers), checkout.

```typescript
// Parts that fit one vehicle: brake pads for a 2018 Ford F-150, with core charge and warranty.
const fit = (await client.autozone.category({
  category: "/brakes-and-traction-control/brake-pads",
  vehicle: { year: 2018, make: "Ford", model: "F-150" },
})) as any;
console.log(fit.data.total, fit.data.priced_for);
for (const it of fit.data.items.slice(0, 3))
  console.log(it.part_number, it.price, it.core_charge, it.warranty, it.fitment.vehicle_fit);

// Another brand's part number finds the parts AutoZone matches to it.
const xref = (await client.autozone.search({ query: "PH3614" })) as any;
console.log(xref.data.total, xref.data.oem_part_number, xref.data.oem_brand);

// One product: price, deal, core charge, warranty, pickup and rating.
const p = (await client.autozone.product({ id: "1399158" })) as any;
console.log(p.data.price, p.data.deal_price, p.data.core_charge, p.data.warranty, p.data.availability.store_pickup);

// Brazil: one product at a Brazilian store you choose.
const st = (await client.autozone.storeStock({ id: "100112748", store_number: "9403" })) as any;
console.log(st.data.priced_for, st.data.price, st.data.in_store);
```

Every call raises the request timeout to `AUTOZONE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Instacart](https://scavio.dev/docs/instacart-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Instacart (instacart.com), the US and Canada grocery delivery and pickup
marketplace: Instacart prices by store at a ZIP. Every store delivering to a
ZIP with its pricing label, one product priced at every one of those stores,
one query across up to 10 stores, and delivery, pickup or in-store prices
side by side. Eleven endpoints on `client.instacart` (new in 0.78.0):
`retailers`, `search`, `crossSearch`, `product`, `priceCompare`,
`categories`, `category`, `deals`, `stores`, `suggestions` and `reviews`. 1
credit per call; `search` 3 (2 when the page fits in Instacart's first
answer); `crossSearch` 3 for up to 5 stores, 4 for 6 to 10.

- Markets: `country` us (default, instacart.com, USD) on every endpoint; ca
  (instacart.ca, CAD, `zip` a Canadian postal code) on every endpoint except
  `crossSearch` and `reviews` (a 400, not charged). `language` fr (Canada)
  returns French names, aisles and price text as Instacart shows them in
  Quebec; `suggestions` are English only. Every endpoint but `reviews` takes a
  `zip`; a ZIP with no Instacart service area answers an empty list and a
  note.
- Prices: every price is Instacart's price for that store, ZIP and service
  type, named in `priced_for` with the retailer's `pricing_label` as Instacart
  shows it (e.g. Costco "Prices are higher than your local warehouse.").
  Retailers set their Instacart prices, which can be above their in-store
  prices, so an Instacart delivery price is not the store's shelf price;
  `service_type` instore returns Instacart's in-store prices where it shows
  them. `retailers` marks `no_markups` (Instacart's "No markups" label) and
  EBT per store.
- `product_id` is the same at every store, so a search result feeds
  `product`, `priceCompare` and `reviews` directly. `priceCompare` returns
  Instacart delivery prices sorted low to high, with no unit price or stock
  (`product` gives them per store).
- `product`: ingredients, warnings / allergens as given, the key nutrients
  Instacart lists (not a full nutrition panel), images, the store's price
  block and the rating summary. `deals`: the store's Sales collection (sale
  and regular price, multi-buy offers; no coupons). `stores`: pickup
  locations nearest first, 7 days of hours for the 5 nearest. `reviews` (us):
  15 a page, syndication `source`, `incentivized` flag; no reviewer identity.
- Not available: delivery and service fees or order minimums as numbers
  (Instacart shows them at checkout), coupons, Instacart+ member prices,
  account, order or cart data, price history (poll and store the answers).
  For direct shelf prices see the Kroger, Costco, ALDI, Publix and Whole
  Foods namespaces.

```typescript
// Every store serving a ZIP: the slug is the retailer input of the other endpoints.
const r = (await client.instacart.retailers({ zip: "10001" })) as any;
console.log(r.data.count, r.data.no_markups_count);
for (const s of r.data.retailers.slice(0, 5)) console.log(s.slug, s.name, s.delivery_eta, s.no_markups);

// One product priced at every store delivering to the ZIP, low to high.
const cmp = (await client.instacart.priceCompare({ product_id: "16408559", zip: "10001" })) as any;
for (const p of cmp.data.prices.slice(0, 5)) console.log(p.retailer_name, p.price, p.was_price, p.no_markups);

// One store's search, then the same product's delivery and in-store price.
const res = (await client.instacart.search({ query: "yogurt", retailer: "jewel-osco", zip: "60540", limit: 10 })) as any;
console.log(res.data.priced_for.pricing_label, res.data.total);
const del = (await client.instacart.product({ product_id: "16408559", retailer: "wegmans", zip: "10001" })) as any;
const ins = (await client.instacart.product({ product_id: "16408559", retailer: "wegmans", zip: "10001", service_type: "instore" })) as any;
console.log(del.data.item?.price, ins.data.item?.price, del.data.item?.unit_price);

// Canada in French: CAD prices and French names at a Montreal store.
const fr = (await client.instacart.search({ query: "lait", retailer: "metro", zip: "H2X1Y4", country: "ca", language: "fr" })) as any;
console.log(fr.data.currency, fr.data.items[0]?.price_text);
```

Every call raises the request timeout to `INSTACART_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [PC Express](https://scavio.dev/docs/pcexpress-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

PC Express (Loblaw's online grocery for Real Canadian Superstore, No Frills,
Loblaws, Zehrs, Fortinos, Valu-mart, Your Independent Grocer, Wholesale Club,
Provigo and Maxi; Loblaw operates 2,504 stores per its 2025 annual report):
what each Loblaw banner charges for the same product code at its default store
on one date, with the deal end date and the PC Optimum offer as shown. Seven
endpoints on `client.pcexpress` (new in 0.96.0): `search`, `category`,
`collection`, `product`, `stores`, `store` and `suggestions`. PC Express has no
public API. Pair a national-brand item with `client.walmart` and `domain: "ca"`
for Walmart.ca, and see `client.costco`, `client.instacart` and
`client.amazon`. See the
[PC Express API page](https://scavio.dev/pcexpress-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: `search`, `category`, `collection`, `stores` and `suggestions` 1;
  `product` 5 (1 when it answers from the search listing, `source` "search");
  `store` 5. `credits_used` in the response is what was charged.
- Canada only, prices in CAD. `banner` (default `superstore`): `superstore`,
  `nofrills`, `loblaw`, `zehrs`, `fortinos`, `valumart`, `independent`,
  `wholesaleclub`, `provigo`, `maxi`. `language` is `en`, or `fr` on
  `provigo` (French only) and `maxi` (French by default, English too).
- Prices are each banner's default online store's; choosing a store is not
  offered (a `store_id` on a priced method is a 400, not charged), and every
  answer says which store priced it in `store` (`requested` false).
- The same product code is priced per banner. Captured 2026-11-26: No Name
  Large Size Eggs 12 Pack (20812144001_EA) was 3.93 CAD at Real Canadian
  Superstore's default store 1033 and 4.17 at Maxi's default store 8976.
- `deal` carries the end date PC Express shows (`expiry_date`), no start
  date; `pc_optimum_points` is the PC Optimum offer as shown;
  `member_only_price` is the price the site shows publicly on the item, not a
  price behind a login.
- `product` adds GTIN, ingredients, nutrition, comparison prices and stock
  status as given; `stores` lists a banner's pickup stores; `store` gives 7
  dated days of store, pharmacy, clinic and optical hours.
- Not available: choosing a store, review text (rating and count only), the
  printed flyer, Shoppers Drug Mart, Atlantic Superstore, City Market and
  T&T, cart or checkout, PC Optimum prices behind a login, price history (poll
  and store the answers).

```typescript
// The same product code on three banners (each banner's default store).
for (const [banner, query, language] of [["superstore", "eggs", "en"], ["nofrills", "eggs", "en"], ["maxi", "oeufs", "fr"]] as const) {
  const res = (await client.pcexpress.search({ query, banner, language })) as any;
  const it = res.data.items.find((i: any) => i.code === "20812144001_EA");
  console.log(banner, res.data.store.store_id, it?.name, it?.price, it?.unit_price);
}

// Deals with their end date and PC Optimum offer as shown.
const deals = (await client.pcexpress.collection({ collection: "deals-centre", banner: "nofrills" })) as any;
for (const it of deals.data.items.slice(0, 5)) console.log(it.name, it.price, it.was_price, it.deal, it.pc_optimum_points);

// One product: GTIN, nutrition, comparison prices; pickup stores and one store's hours.
const p = (await client.pcexpress.product({ code: "20812144001_EA" })) as any;
console.log(p.data.source, p.data.gtin, p.data.price, p.data.comparison_prices);
const stores = (await client.pcexpress.stores({ city: "Winnipeg" })) as any;
const store = (await client.pcexpress.store({ store_id: "1517" })) as any;
console.log(stores.data.matched, store.data.name, store.data.store_hours[0]);
```

Every call raises the request timeout to `PCEXPRESS_TIMEOUT` (240s) and never
lowers a longer client timeout: allow up to 2 minutes for `product`, `store`,
`stores` and `suggestions`. Failed calls and refused inputs are not charged; a
not-found (an unknown code, category, collection or store) is charged.

### [O'Reilly Auto Parts](https://scavio.dev/docs/oreilly-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

O'Reilly Auto Parts (oreillyauto.com), the US auto parts retailer: O'Reilly
part-number cross-reference with prices. Another brand's, AutoZone's or an OE
part number in, O'Reilly's matching parts out with price, core charge,
rebates and pickup near a ZIP; plus the parts that fit a vehicle, VIN decode,
store stock near a ZIP and the store directory (US and Mexico). Fourteen
endpoints on `client.oreilly` (new in 0.79.0): `search`, `crossReference`,
`product`, `vehicles`, `compatibility`, `category`, `categories`, `brand`,
`storeStock`, `stores`, `store`, `suggestions`, `rebates` and `deals`. 2
credits per call; `product` by `line_code` + `part_number` 4 (by link 2);
`crossReference` 2 with `part_type_id` + `manufacturer`, 4 with one of them or
when several manufacturers use the number, 6 with neither when one
manufacturer matches; `brand` index (no brand) 4; `storeStock` and `stores` by
`zip` 4 (by `latitude` + `longitude`, or the directory, 2); `deals` 4. Pair it
with `client.autozone` for a two-store parts price check on the same part.

- Markets: `country` us (default, oreillyauto.com, USD) on every endpoint; mx
  on `stores` and `store` only (O'Reilly's Mexican store directory, in
  Spanish; Mexico shows no prices, so mx elsewhere is a 400, not charged).
- Prices: every price is O'Reilly's price for the store O'Reilly assigns to
  the request, named in `priced_for` (store id, address, city, state, ZIP).
  O'Reilly prices differ by store, so two calls can be priced for different
  stores; there is no store or ZIP input for prices. `core_charge` is the
  refundable deposit O'Reilly adds on parts like batteries until the old part
  is returned (0 when none).
- Lists (`search`, `category`, `brand`, `crossReference`): 24 a page, `page`
  1-20 (O'Reilly serves 20 pages; above 20 is a 400, not charged); sorts
  `relevance`, `price_desc`, `price_asc`, `best_selling`, `brand`; filters
  `brand`, `availability` (`store_pickup`, `home_delivery`) and up to 4
  attribute facets. List items carry no rating (`product` does).
- Fitment: `vehicle` takes `{ base_vehicle_id }` from
  `vehicles({ level: "resolve" })`; O'Reilly pins year, make and model with it
  and submodel and engine show in `fit_notes`. `vehicles({ level: "vin" })`
  decodes a 17-character VIN. On `product`, `vehicle_fit.fits` is true or null,
  never false: check fit with a vehicle `search` / `category` or
  `compatibility`.
- `crossReference`: another brand's or an OE part number to O'Reilly's parts
  (it can return 0 matches); when several manufacturers use the number and
  none is sent, the answer is the lists to choose from with no items.
- `product`: UPC, specifications, documents, deals, rebates, rating and the 10
  most recent reviews (no paging, sort or star filter; no reviewer identity).
  `storeStock`: stores within 50 miles that can hand over the part, as
  availability states (in store now, store pickup, pickup time), not unit
  counts. `stores`: the 25 nearest within 50 miles with hours and services, or
  the directory by state (+ city).
- Not available: unit counts in store stock, a chosen store for prices,
  reviews past the 10 most recent, Q&A, Mexico prices or catalog, Canada,
  license-plate lookup, the weekly ad, repair guides or trouble codes,
  O'Reilly Pro / First Call Online commercial pricing, price history (poll and
  store the answers), checkout.

```typescript
// Another brand's part number in, O'Reilly's matching parts out, priced.
const xref = (await client.oreilly.crossReference({ part_number: "PH3614", part_type_id: "02269", manufacturer: "FRAM" })) as any;
console.log(xref.data.total, xref.data.replacing_brands, xref.data.priced_for);
for (const it of xref.data.items.slice(0, 3)) console.log(it.line_code, it.part_number, it.name, it.price, it.core_charge);

// Parts that fit one vehicle: resolve the base_vehicle_id, then search with it.
const v = (await client.oreilly.vehicles({ level: "resolve", year: 2015, make_id: 23076, model_id: 31549 })) as any;
const fit = (await client.oreilly.search({ query: "brake pads", vehicle: { base_vehicle_id: v.data.vehicle.base_vehicle_id } })) as any;
console.log(fit.data.total, fit.data.vehicle);

// One product: price, core charge, deals, rebates, rating and the 10 most recent reviews.
const p = (await client.oreilly.product({ line_code: "BB", part_number: "SC1001" })) as any;
console.log(p.data.priced_for, p.data.price, p.data.core_charge, p.data.rating, p.data.reviews.length);

// Which stores near a ZIP can hand over the part (states, not unit counts).
const stock = (await client.oreilly.storeStock({ line_code: "SSB", part_number: "48PLT", zip: "60540" })) as any;
for (const s of stock.data.stores.slice(0, 3)) console.log(s.store_id, s.distance_miles, s.availability);
```

Every call raises the request timeout to `OREILLY_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [RockAuto](https://scavio.dev/docs/rockauto-vehicles?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

RockAuto (rockauto.com, the online auto parts catalog): the vehicle chain
(make, year, model, engine with its `carcode`), a vehicle's part categories
and the parts of one part type with every brand's price, tier, core charge and
pack options; part-number search (OE and interchange numbers too); a brand's
parts; one part's detail; suggestions and a free-text resolver; tools; and
RockAuto's promotions. The US catalog, priced in 15 display currencies
(`currency`), with `language` en, es, fr or de (part detail is English only).
Take `carcode` from the vehicle chain. 11 endpoints on `client.rockauto` (new
in 0.97.0): `vehicles`, `categories`, `parts`, `search`, `brand`, `brands`,
`part`, `suggestions`, `resolve`, `tools`, `promotions`. RockAuto has no
public API. See the [RockAuto API
page](https://scavio.dev/rockauto-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const v = (await client.rockauto.vehicles({ make: "HONDA", year: 2010, model: "ACCORD" })) as any;
const { make, year, model, engine, carcode } = v.data.engines[0];
const parts = (await client.rockauto.parts({ make, year, model, engine, carcode, category: "Brake & Wheel Hub", part_type_id: "1684", currency: "CAD" })) as any;
for (const it of parts.data.items.slice(0, 5)) console.log(it.brand, it.part_number, it.tier, it.price, it.currency);
```

Every call raises the request timeout to `ROCKAUTO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Cars.com](https://scavio.dev/docs/carscom-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Cars.com (cars.com, the US car marketplace): new, used and certified listings
around a ZIP with the price, mileage, Cars.com's deal labels and the seller;
one listing; a dealer, its inventory and its reviews; model reviews by make,
model and year; dealers near a ZIP; and the research pages. Reviews come
without reviewer names. US only, prices in USD. 8 endpoints on
`client.carscom` (new in 0.97.0): `search`, `listing`, `dealer`,
`dealerInventory`, `dealerReviews`, `modelReviews`, `dealers`, `research`.
Cars.com has no public API for reading listings. See the [Cars.com API
page](https://scavio.dev/carscom-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.carscom.search({ zip: "10001", make: "Toyota", model: "RAV4", stock_type: "used" })) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.listing_id, it.title, it.price, it.mileage, it.seller.city);
const rev = (await client.carscom.dealerReviews({ dealer_id: "97701" })) as any;
console.log(rev.data.rating, rev.data.total);
```

Every call raises the request timeout to `CARSCOM_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Autotrader](https://scavio.dev/docs/autotrader-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Autotrader (autotrader.com, the US car marketplace): listings around a ZIP
with the price, mileage and deal label, filtered by make, model, trim, year,
price, mileage, body style, drivetrain, colors, fuel, history and more; one
listing with features, warranties, the Kelley Blue Book fair price range as
given and price history; dealers near a ZIP; one dealer; and a make's models.
Private sellers come as city and state only. US only, prices in USD; 2 credits
per call. 5 endpoints on `client.autotrader` (new in 0.97.0): `search`,
`listing`, `dealers`, `dealer`, `makes`. Autotrader has no public API. See the
[Autotrader API
page](https://scavio.dev/autotrader-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.autotrader.search({ zip: "90012", make: "Honda", model: "Civic" })) as any;
for (const it of res.data.listings.slice(0, 5)) console.log(it.listing_id, it.title, it.price, it.mileage, it.listing_type);
const car = (await client.autotrader.listing({ listing_id: res.data.listings[0].listing_id, zip: "90012" })) as any;
console.log(car.data.deal_label, car.data.deal_basis, car.data.price_history);
```

Every call raises the request timeout to `AUTOTRADER_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [CarGurus](https://scavio.dev/docs/cargurus-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

CarGurus (cargurus.com, the car marketplace in the US, Canada and the UK):
listings around a ZIP or postcode with the price, CarGurus' expected price and
deal rating (the search carries them; there is no listing-detail endpoint); a
dealer's inventory; dealers near a ZIP; price trends for the market, a make or
a model; model-year research pages; expert reviews; makes and models. `market`
is us, us-es, ca, ca-fr or uk. 8 endpoints on `client.cargurus` (new in
0.97.0): `search`, `dealer`, `dealers`, `priceTrends`, `research`,
`expertReviews`, `makes`, `models`. CarGurus has no public API for reading
listings. See the [CarGurus API
page](https://scavio.dev/cargurus-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.cargurus.search({ zip: "10001", make: "Toyota", model: "RAV4", sort: "best_deal" })) as any;
for (const it of res.data.listings.slice(0, 5)) console.log(it.title, it.price, it.expected_price, it.deal_rating);
const trends = (await client.cargurus.priceTrends({ make: "Toyota", model: "RAV4" })) as any;
```

Every call raises the request timeout to `CARGURUS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [CarMax](https://scavio.dev/docs/carmax-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

CarMax (carmax.com, the US used-car retailer): inventory near a ZIP with
CarMax's no-haggle price, price drops and shipping fee; one car and its
photos; the 263 stores, one store and a store's inventory; owner reviews and
their summary; suggestions, makes and models; and the car value page (recent
CarMax offers for a model year as shown, not an appraisal of any one car). US
only, prices in USD. 12 endpoints on `client.carmax` (new in 0.97.0):
`search`, `listing`, `photos`, `stores`, `store`, `storeInventory`, `reviews`,
`reviewSummary`, `suggestions`, `makes`, `models`, `carValue`. CarMax has no
public API. See the [CarMax API
page](https://scavio.dev/carmax-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.carmax.search({ zip: "75201", make: "Ford", model: "F-150", price_max: 30000 })) as any;
for (const car of res.data.cars.slice(0, 5)) console.log(car.stock_number, car.year, car.model, car.price, car.mileage);
const value = (await client.carmax.carValue({ make: "Ford", model: "F-150", year: 2019 })) as any;
console.log(value.data.aggregate, value.data.count);
```

Every call raises the request timeout to `CARMAX_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Carvana](https://scavio.dev/docs/carvana-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Carvana (carvana.com, the US online used-car retailer): used-car listings by
make and model (24 a page) with the price, the KBB value, shipping cost and
Carvana's labels; one vehicle with its inspection, imperfections and
highlights (no VIN); a model-year guide with owner reviews (no names); a
model's trim guide; a make's lineup and every make in stock. US only, prices
in USD. There is no ZIP targeting: `city` takes one of Carvana's own city
pages (e.g. new-york-ny). 6 endpoints on `client.carvana` (new in 0.97.0):
`search`, `vehicle`, `modelGuide`, `trims`, `make`, `makes`. Carvana has no
public API. See the [Carvana API
page](https://scavio.dev/carvana-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.carvana.search({ make: "Toyota", model: "RAV4", city: "new-york-ny" })) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.vehicle_id, it.year, it.trim, it.price, it.kbb_value, it.shipping_cost);
const car = (await client.carvana.vehicle({ vehicle_id: res.data.items[0].vehicle_id })) as any;
```

Every call raises the request timeout to `CARVANA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [TrueCar](https://scavio.dev/docs/truecar-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

TrueCar (truecar.com, the US car-buying marketplace): new and used dealer
inventory around a ZIP with the price, MSRP, TrueCar's price rating and the
dealer, plus national price and trim stats; one listing by VIN or link with
the price summary and dealer fees (the VIN is input only, never returned, so a
search result cannot feed `listing`); a model overview with trims and starting
prices; owner reviews; a dealer and its inventory; suggestions, makes and
models. US only, prices in USD. 9 endpoints on `client.truecar` (new in
0.98.0): `search`, `listing`, `model`, `reviews`, `dealer`, `dealerInventory`,
`suggestions`, `makes`, `models`. TrueCar has no public API. See the [TrueCar
API
page](https://scavio.dev/truecar-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.truecar.search({ zip: "10001", make: "Toyota", model: "RAV4", condition: "used" })) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.year, it.trim, it.price, it.price_rating, it.mileage, it.dealer.name);
const model = (await client.truecar.model({ make: "Toyota", model: "RAV4" })) as any;
for (const t of model.data.trims) console.log(t.trim, t.starting_msrp, t.starting_market_average);
```

Every call raises the request timeout to `TRUECAR_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Edmunds](https://scavio.dev/docs/edmunds-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Edmunds (edmunds.com, the US car research and shopping site): new, used and
certified listings around a city and state with the price, Edmunds' deal
rating (local and national) and estimated days to sell; one listing (VIN with
make, model and year, input only); owner reviews of a model year; a dealer
page; a model year's research page; MSRP, invoice and Edmunds Suggested Price
per trim; used-car appraisal values per style and condition; and a make's
models. The suggested price and appraisal name the place Edmunds priced for.
US only, prices in USD; 2 credits per call. 8 endpoints on `client.edmunds`
(new in 0.98.0): `search`, `listing`, `reviews`, `dealer`, `model`, `price`,
`appraisal`, `makes`. Edmunds' own API is for partners and dealers only. See
the [Edmunds API
page](https://scavio.dev/edmunds-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.edmunds.search({ city: "New York", state: "NY", make: "Toyota", model: "RAV4" })) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.year, it.trim, it.price, it.mileage, it.deal_rating.local.rating);
const price = (await client.edmunds.price({ make: "Toyota", model: "RAV4", year: 2025 })) as any;
console.log(price.data.suggested_price_near.text);
for (const t of price.data.trims) console.log(t.trim, t.msrp, t.invoice, t.edmunds_suggested);
```

Every call raises the request timeout to `EDMUNDS_TIMEOUT` (250s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Kelley Blue Book](https://scavio.dev/docs/kbb-car-value?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Kelley Blue Book (kbb.com, Cox Automotive's car value and research site): a
car's KBB values by make, model, year and trim for buy_used, buy_new or
trade_in_sell (every price type the page gives, 17 for a used car: Fair
Purchase Price, private party, trade-in and auction values per condition),
optionally at a ZIP (not for buy_new); a model year page with its trims; cars
for sale near a ZIP with KBB's fair purchase price; one listing; owner
reviews; dealers near a ZIP and one dealer; and the make and model directory.
US only, prices in USD. 8 endpoints on `client.kbb` (new in 0.98.0):
`carValue`, `model`, `search`, `listing`, `reviews`, `dealers`, `dealer`,
`makesModels`. KBB's own data feed is a business contract, not a self-serve
API. See the [Kelley Blue Book API
page](https://scavio.dev/kbb-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `carValue` with a `zip` 2 (6 when a second way of
reading the page is needed); `reviews` beyond page 1, with a sort other than
recent or a star filter up to 5. `credits_used` in the response is what was
charged.

```typescript
const val = (await client.kbb.carValue({ make: "Toyota", model: "rav4", year: 2021, trim: "le-sport-utility-4d", mileage: 40000, zip: "10001" })) as any;
console.log(val.data.location.valid_text, val.data.headline.fair_purchase_price.value);
for (const p of val.data.prices.slice(0, 5)) console.log(p.type, p.value, p.range_low, p.range_high);
const cars = (await client.kbb.search({ zip: "10001", make: "Toyota", model: "RAV4" })) as any;
for (const c of cars.data.listings.slice(0, 5)) console.log(c.title, c.price, c.deal_label, c.kbb_fair_purchase_price);
```

Every call raises the request timeout to `KBB_TIMEOUT` (250s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Ace Hardware](https://scavio.dev/docs/acehardware-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Ace Hardware (acehardware.com), the US hardware cooperative: Ace Hardware
prices by store. An item's price at the Ace store you pick (named in
`priced_for`), exact units on hand at that store and its 25 nearest, and that
store's weekly ad; plus search, categories, brands, deals with promo codes,
store details and Ace's paint colours. Eleven endpoints on
`client.acehardware` (new in 0.80.0): `search`, `product`, `storeStock`,
`store`, `stores`, `category`, `categories`, `brand`, `deals`, `weeklyAd` and
`paintColors`. 1 credit per call; `search` 2 (3 when Ace redirects the search
to a category and the list options are applied to it); `product` 2 (with or
without `store`); `storeStock` 1 per 5 stores (1 store 1, 25 stores 5,
`nearby` 6); `stores` with `details` 1 lookup per store (25 stores 6). An
occasional call costs 2 instead of 1; `credits_used` in the response is what
was charged. Pair it with `client.homeDepot` and `client.lowes` for a local
hardware price check on the same item (brand + model).

- Market: US only (acehardware.com, USD); no method takes `country`.
- Prices: Ace stores are independently owned and operated, and the same item
  can be priced differently at different stores (Ace's terms: pricing varies
  by location). `product` with `store` (a 5-digit Ace store number, as a
  string to keep leading zeros, e.g. `"03085"`) returns the price as Ace shows
  it for that store, with `priced_for` {store_id, price_list}; without a store,
  `priced_for` names the price list Ace used (`CORP` is Ace's online price).
  `msrp` is reported as Ace gives it and can be below a store's price.
  Captured 2026-11-23: item 72779 (Ace ice melt, 40 lb) at $35.99 for store
  10665 (New York), $21.99 for 18250 (Chicago), $18.99 for 03085 (Kalona,
  Iowa).
- Lists (`search`, `category`, `brand`, `deals`): the price Ace shows in its
  listing (`price_list` per item), not a store's price; 15, 30 (default), 50,
  100 or 200 a page; sorts `relevance`, `price_asc`, `price_desc`, `name_asc`,
  `name_desc`, `newest`, `oldest`; filters `brand`, `offer` (`sale`,
  `ace_rewards`, `buy_and_get`, `buy_more_save`), `on_sale` and facet
  `filters`. `deals` adds Ace's site-wide promotions with codes and dates.
- Stores: no store search by ZIP or city. Store numbers are in every Ace store
  page link (acehardware.com/store-details/<number>); `stores` lists the 25
  stores Ace names as nearest to one store. `storeStock` returns exact units on
  hand (`units_in_stock`, `soft_units`, shelf `location_code`, regional
  distribution centre units); Ace answers 0 for a store number or product it
  does not know, exactly as for one out of stock. `weeklyAd` returns one
  store's circular with `valid_from` / `valid_to` and the ad's own price text.
- Not available: review or Q&A text (rating and count only), search
  suggestions, ZIP or city store search, pickup or delivery dates, price
  history (poll and store the answers), Ace Rewards member prices, Ace
  Handyman, rentals, Ace-licensed stores outside the US, checkout.

```typescript
// The same item priced for three Ace stores.
for (const store of ["10665", "18250", "03085"]) {
  const p = (await client.acehardware.product({ product_code: "72779", store })) as any;
  console.log(store, p.data.priced_for, p.data.price, p.data.msrp);
}

// Exact units on hand at chosen stores, or at one store and its 25 nearest (6 credits).
const stock = (await client.acehardware.storeStock({ product_code: "72779", stores: ["18250", "17309"] })) as any;
for (const s of stock.data.stores) console.log(s.store_id, s.units_in_stock, s.location_code);
const nearby = (await client.acehardware.storeStock({ product_code: "72779", store: "18250", nearby: true })) as any;
console.log(nearby.data.count, nearby.data.in_stock_count, nearby.data.total_units);

// One store's weekly ad, and the stores nearest a store.
const ad = (await client.acehardware.weeklyAd({ store: "18250" })) as any;
console.log(ad.data.title, ad.data.valid_from, ad.data.valid_to, ad.data.total_pages);
const near = (await client.acehardware.stores({ store: "03085", details: true, limit: 4 })) as any;

// Lists carry Ace's listing price, not a store's price.
const hits = (await client.acehardware.search({ query: "brass hose nozzle" })) as any;
const deals = (await client.acehardware.deals({ offer: "sale" })) as any;
console.log(hits.data.total, deals.data.promotions.map((p: any) => p.code));
```

Every call raises the request timeout to `ACEHARDWARE_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Tractor Supply](https://scavio.dev/docs/tractorsupply-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Tractor Supply (tractorsupply.com), the US rural lifestyle retailer: an
item's price at the store you pick (named in `priced_for` with the store's
price zone), one item's price at up to 25 stores in one call, exact units per
store with in-transit stock and its pickup date, and pickup and delivery
options for a ZIP; plus search, categories, brands, deals, promotions with
dates and store details. Twelve endpoints on `client.tractorsupply` (new in
0.81.0): `search`, `product`, `storePrices`, `storeStock`, `fulfillment`,
`stores`, `store`, `category`, `categories`, `brand`, `deals` and
`promotions`. 1 credit per call; `product` 2 on the first call for a store not
yet looked up; `storePrices` 1 per 5 lookups (each store's price, a store's
details when not yet known, the item: 25 new stores cost 11). `credits_used`
in the response is what was charged. Pair it with `client.acehardware`,
`client.walmart` and `client.chewy` for a price check on the same item.

- Market: US only (tractorsupply.com, USD); no method takes `country`.
- Prices: Tractor Supply prices by store, so `search`, `product`, `category`,
  `brand` and `deals` need `store` (a Tractor Supply store number, e.g.
  `"1933"`) or `zip` (the nearest store Tractor Supply lists for it is used);
  there is no default store. Every price answer carries `priced_for`
  {store_id, zone, city, state, from, zip}. Tractor Supply's terms note that
  prices may vary in different geographic markets, and the same item can be
  priced differently at different stores. Captured 2026-11-24: Producer's
  Pride 16% Layer Pellets, 50 lb (item 2340147) at $14.49 for store 1933
  (Glendive, MT, zone 81) and $20.19 for store 1923 (Port Orchard, WA, zone
  92). Some items carry a manufacturer's minimum advertised price (`mapp`) and
  show one price everywhere.
- Lists (`search`, `category`, `brand`, `deals`): 24 (default), 48, 96 or 200
  a page, pages 1-100; sorts `popular`, `rating`, `name_asc`, `name_desc`,
  `price_asc`, `price_desc`, `recent`, `new_arrivals`; filters `brand`,
  `on_sale`, `new`, `pickup`, `rating` and facet `filters`. `deals` lists
  products on sale (`type: "sale"`, default) or new arrivals (`type: "new"`).
- Items and stores: item numbers are 7 digits (`items[].item_number`), the
  input of `product`, `storePrices`, `storeStock`, `fulfillment` and
  `promotions`. `storeStock` returns units as Tractor Supply reports them (not
  a promise), status and in-transit units with the pickup date. `stores` lists
  the stores nearest a ZIP with address, hours, price zone, services (propane,
  trailer rental, PetVet, pet wash, ...) and dated store events.
- Not available: review or Q&A text (rating and count only), search
  suggestions, the weekly ad, a clearance list, price history (poll and store
  the answers), Neighbor's Club member prices, live chick availability,
  Petsense, checkout.

```typescript
// The same bag of feed priced for two stores (store or zip is required).
for (const store of ["1933", "1923"]) {
  const p = (await client.tractorsupply.product({ item_number: "2340147", store })) as any;
  console.log(store, p.data.priced_for.zone, p.data.price, p.data.mapp);
}

// One item at up to 25 stores in one call.
const sp = (await client.tractorsupply.storePrices({ item_number: "2340147", stores: ["1933", "1923"] })) as any;
console.log(sp.data.price_range);
for (const s of sp.data.stores) console.log(s.store_id, s.city, s.state, s.zone, s.price);

// Exact units at the stores nearest a ZIP, with stock in transit.
const stock = (await client.tractorsupply.storeStock({ item_number: "2340147", zip: "59301" })) as any;
console.log(stock.data.count, stock.data.in_stock_count, stock.data.total_units, stock.data.in_transit_units);

// Pickup and delivery options for one item at one store and a ZIP.
const f = (await client.tractorsupply.fulfillment({ item_number: "2340147", store: "1933", zip: "59330" })) as any;
console.log(f.data.pickup, f.data.delivery_options.map((o: any) => [o.type, o.delivery_date]));

// Lists priced for one store, and an item's promotions with dates.
const hits = (await client.tractorsupply.search({ query: "layer pellets", store: "1933" })) as any;
const sale = (await client.tractorsupply.deals({ store: "1933" })) as any;
const promos = (await client.tractorsupply.promotions({ item_number: "3609112" })) as any;
console.log(hits.data.total, sale.data.total, promos.data.promotions.map((p: any) => [p.name, p.starts, p.ends]));
```

Every call raises the request timeout to `TRACTORSUPPLY_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Michaels](https://scavio.dev/docs/michaels-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Michaels (michaels.com), the US and Canada arts and crafts retailer: units of
one SKU at the Michaels stores near a ZIP or postal code exactly as Michaels
reports them, units of up to 30 SKUs at one store, a product with every colour
and size, its price next to Michaels' own "Reg." label and its promotions with
Michaels' own start and end dates; plus search, categories, brands, deals,
stores and search suggestions. Eleven endpoints on `client.michaels` (new in
0.82.0): `search`, `product`, `storeStock`, `storeInventory`, `stores`,
`store`, `category`, `categories`, `brand`, `deals` and `suggestions`. 2
credits per call; `category` and `deals` 4 when the category is a `/shop/`
link or path (a code path costs 2). `credits_used` in the response is what was
charged. Pair it with `client.walmart` and `client.amazon` (and the
[Etsy API](https://scavio.dev/etsy-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme))
for a price check on the same item.

- Markets: `country` `"us"` (default, www.michaels.com, USD) or `"ca"`
  (canada.michaels.com, CAD); `language` `"en"` (default) or `"fr"` (with
  `"ca"` only). `stores`, `categories` and `suggestions` are US only. With
  `"ca"` a category is a code path (search facets list them).
- Prices: national per country; the store does not change them, it matters
  for stock. `was_price_text` keeps Michaels' own label; `discount_percent` is
  arithmetic on the two prices. Captured 2026-11-24: Cricut Explore 5 in Teal
  & Essential Bundle (SKU 10816737) at $199.00 next to "Reg.$249.00" on
  www.michaels.com and CAD 269.99 next to "Reg.$349.99" on
  canada.michaels.com.
- Stock: `storeStock` returns units as Michaels reports them for pickup (not a
  promise); virtual or pop-up stores appear with 0 units and `virtual: true`.
  Captured: Soft Classic Solid Yarn by Loops & Threads (SKU 10228177) at 85
  units in store 1191 (New York). `online_stock` on a product is Michaels'
  online stock, not a store's.
- Lists (`search`, `category`, `brand`, `deals`): up to 100 a page (default
  40); sorts `best_match`, `best_sellers`, `new_arrivals`, `price_asc`,
  `price_desc`, `rating`; filters `brand`, price, rating, store pickup,
  same-day, ship to me, sale, new, clearance, great buy, `seller` and facet
  `filters` ({key: [values]}). Michaels items and Marketplace items come
  together (`seller_type`); Marketplace items carry a seller id, no seller
  name. Keywords go in `q`. A UPC search answers with the product group's lead
  SKU.
- Not available: review or Q&A text (rating and count only), the weekly ad,
  coupons, classes and events, aisle locations, Marketplace seller names,
  custom framing, price history (poll and store the answers), checkout.

```typescript
// One skein's units at the Michaels stores near a ZIP.
const stock = (await client.michaels.storeStock({ sku: "10228177", zip: "10001" })) as any;
for (const s of stock.data.stores) console.log(s.store_id, s.name, s.units, s.pickup_text, s.virtual);

// Up to 30 SKUs at one store.
const inv = (await client.michaels.storeInventory({ store: "1191", skus: ["10228177", "10816737"] })) as any;
console.log(inv.data.items, inv.data.not_reported);

// Price next to Michaels' own Reg. label, promotions with dates, every variant.
const p = (await client.michaels.product({ sku: "10228177" })) as any;
console.log(p.data.price, p.data.was_price_text, p.data.online_stock, p.data.pro_pack);
console.log(p.data.promotions.map((x: any) => [x.text, x.starts, x.ends]));
console.log(p.data.variants.map((v: any) => [v.sku, v.options, v.price, v.upc]));

// The same item in Canada (CAD), and lists.
const ca = (await client.michaels.product({ sku: "10816737", country: "ca" })) as any;
const hits = (await client.michaels.search({ q: "yarn", sort: "price_asc", on_sale: true })) as any;
const xmas = (await client.michaels.deals({ q: "christmas" })) as any;
console.log(ca.data.price, ca.data.was_price_text, hits.data.total, xmas.data.total);
```

Every call raises the request timeout to `MICHAELS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Nike](https://scavio.dev/docs/nike-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nike (nike.com, including Jordan Brand): Nike's sale price next to its own
full price and discount percent as Nike gives them, every size with its GTIN,
and Nike's launch calendar with price, release start, method and a per-size
level for each launch item; the same style code priced on 62 storefronts in 42
countries, each in its own currency. Eight endpoints on `client.nike` (new in
0.83.0): `search`, `product`, `category`, `brand`, `deals`, `releases`,
`release` and `reviews`. 1 credit per call; `credits_used` in the response is
what was charged. Nike has no public API for catalog, prices or launches. Pair
it with `client.footlocker`, `client.dicks`, `client.amazon` and `client.ebay`
for a price check on the same style code.

- Markets: `country` is a two-letter storefront code (default `"us"`,
  www.nike.com; `"cn"` is www.nike.com.cn) and `language` picks the storefront
  language where a country has several (`ch`: de, en, fr, it; `be`: nl, de,
  en, fr; `ca`: en, fr; `us`: en, es; `jp`: ja, en). `releases` and `release`
  are not offered on `vn`, `cn` or `jp` in English; `reviews` is not offered
  on `cn`.
- Prices: per storefront, and they differ between markets, also inside the
  euro zone. `price`, `full_price` and `discount_percent` are as Nike gives
  them; `promotions` carry Nike's offer text with its dates. Captured
  2026-11-24: the Nike Dunk Low (style color DD1503-103) at $78.97 next to a
  $120 full price (34%) on www.nike.com, £54.99 next to £109.99 (50%) on
  nike.com/gb, €59.99 next to €119.99 (50%) on nike.com/fr and ¥17,050 on
  nike.com/jp.
- Lists (`search`, `category`, `brand`, `deals`): Nike's first page only (the
  24 product groups Nike's page shows first; `total` and `total_pages` as Nike
  gives them); sorts `featured`, `newest`, `price_high`, `price_low`; `filter`
  takes facet tokens from an earlier answer (one on `search`, up to 6 on the
  others). Keywords go in `q`.
- Sizes and launches: `product` lists every size with its GTIN and Nike's
  status (sizes, not stock levels). Launch items carry `method` (LINE or DRAW,
  as Nike labels it) and a per-size `level` (HIGH, MEDIUM, LOW or OOS as Nike
  gives it); before a launch Nike can show LOW on every size. Read-only data:
  no entry or purchase.
- Not available: store locator, in-store or pickup stock, stock levels for
  regular products, review paging or Q&A (`reviews` is the summary and the 3
  newest reviews), search suggestions, pages past the first, member prices,
  gift cards, Nike Factory store prices, Converse, checkout.

```typescript
// Price next to Nike's full price, every size with its GTIN, colorways.
const p = (await client.nike.product({ style_color: "DD1503-103" })) as any;
console.log(p.data.price, p.data.full_price, p.data.discount_percent, p.data.currency);
console.log(p.data.sizes.map((s: any) => [s.label, s.gtin, s.status]));

// The same style color on other storefronts, each in its own currency.
for (const country of ["gb", "fr", "jp"] as const) {
  const r = (await client.nike.search({ q: "DD1503-103", country })) as any;
  console.log(country, r.data.items[0]?.price, r.data.market.currency);
}

// The launch calendar: price, release start, method and per-size level.
const cal = (await client.nike.releases()) as any;
for (const l of cal.data.launches) console.log(l.style_color, l.name, l.release_start, l.method, l.sizes.map((s: any) => s.level));

// Lists and a review summary.
const jordan = (await client.nike.brand({ brand: "jordan", sort: "newest" })) as any;
const sale = (await client.nike.deals({ gender: "women" })) as any;
const r = (await client.nike.reviews({ style_color: "CW2288-111" })) as any;
console.log(jordan.data.total, sale.data.total, r.data.total_reviews, r.data.average_rating, r.data.review_summary);
```

Every call raises the request timeout to `NIKE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Staples](https://scavio.dev/docs/staples-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Staples (staples.com, the US office supply retailer; Staples Canada at
staples.ca): an ink cartridge's price next to Staples' own cost per page and
the stated page yield, copy paper per ream, and the units of one item at the
Staples stores near a ZIP exactly as Staples reports them. Twelve endpoints on
`client.staples` (new in 0.84.0): `search`, `product`, `category`,
`categories`, `deals`, `coupons`, `storeStock`, `stores`, `store`, `reviews`,
`questions` and `trending`. 1 credit per call; `credits_used` in the response
is what was charged. Staples has no public API for its catalog, prices or
store stock (Staples Business Advantage connects contract buyers' purchasing
systems). Pair it with `client.amazon`, `client.walmart`, `client.target` and
`client.bestBuy` for a price check on the same item.

- Markets: `country` is `"us"` (default, www.staples.com, USD) or `"ca"`
  (www.staples.ca, Staples Canada, CAD) and `language` is `"en"` (default) or
  `"fr"` (with `"ca"` only), on `search` and `product`; every other method is
  US only. With `"ca"`, `search` returns Staples Canada's top matches (about
  5; no paging, sort or filters) and `product` takes `item_id`, `handle` or a
  staples.ca link.
- Prices: national. The ZIP changes delivery availability and dates, the store
  changes pickup units, neither changes the price. `price` and `was_price` are
  as Staples shows them (`was_price` is Staples' Regular price, given only when
  above the price); `discount_percent` is computed by Scavio from the two.
  `price_per_unit_text` is Staples' own. Captured 2026-11-24: Hammermill Copy
  Plus (item 122374, 10 reams) at $49.99 next to Staples' Regular $83.19, at
  "$5.00/Ream", with "Offer Expires on 11/28/2026"; the HP 64XL Black High
  Yield cartridge (item 2724258, "Prints Up to 600 Pages") at Staples' own
  "$0.10 Cost Per Page".
- Lists (`search`, `category`, `deals`): 40 a page to page 250; sorts
  `best_match`, `price_low`, `price_high`, `rating`, `newest`; `brand` (up to
  5), `filters` (facet values from an earlier answer, up to 10), `min_price`,
  `max_price`, and the On Promotion / Clearance deal filters. An item number in
  `q` answers with that product. Keywords go in `q`.
- Store stock: `storeStock` lists only the stores near a US ZIP that have the
  item for pickup, nearest first, with units as Staples reports them and the
  pickup text ("Ready in 30 mins"). The same HP 64XL showed 7 stores near ZIP
  60540 with 63 units in all (12 at store 1633, Naperville). An empty list
  means no nearby store has it or it is not offered for store pickup. Staples
  returns a `threshold` value beside the units; it is passed through as given.
- Product extras: `page_yield`, `sheets_per_ream`, `promotions` and
  `offer_expires` (Staples' own texts and expiry), `coupon_codes`, ream /
  carton variants, delivery dates for a `zip` and pickup units at a `store`.
  staples.com publishes no UPC (`model` is the manufacturer part number);
  Staples Canada products carry a `barcode`.
- Reviews and Q&A: `reviews` pages up to 100 a page with 6 sorts, star and
  photo filters, verified and incentivized flags and Staples' own review
  summary; `questions` returns 10 a page with their answers. No reviewer
  names.
- Not available: the weekly ad, search suggestions, print and tech service
  prices, ink recycling rewards, Rewards member prices, price match requests,
  Staples Business Advantage contract prices, price history (poll and store
  the answers), checkout.

```typescript
// Search: 40 a page with Staples' own price per unit.
const hits = (await client.staples.search({ q: "copy paper", sort: "price_low" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.item_id, it.name, it.price, it.was_price, it.price_per_unit_text);

// One product: price per unit, page yield, promotions with expiry, delivery for a ZIP, pickup units at a store.
const p = (await client.staples.product({ item_id: "122374", zip: "60540", store: "1633" })) as any;
console.log(p.data.price, p.data.was_price, p.data.price_per_unit, p.data.price_per_unit_unit, p.data.offer_expires);
console.log(p.data.availability.pickup, p.data.availability.options.map((o: any) => [o.mode, o.date_text]));

// Units of one item at the stores near a ZIP that have it.
const ss = (await client.staples.storeStock({ item_id: "2724258", zip: "60540" })) as any;
console.log(ss.data.count, ss.data.total_units);
for (const s of ss.data.stores) console.log(s.store_number, s.address.city, s.distance_miles, s.units, s.pickup_text);

// Canada in English or French (CAD), with a barcode on the product.
const ca = (await client.staples.search({ q: "hp 67", country: "ca" })) as any;
const cp = (await client.staples.product({ handle: ca.data.items[0].handle, country: "ca" })) as any;
console.log(cp.data.name, cp.data.price, cp.data.currency, cp.data.barcode);

// Reviews (up to 100 a page), questions, coupons.
const rv = (await client.staples.reviews({ item_id: "24430099", limit: 100, sort: "newest" })) as any;
const qa = (await client.staples.questions({ item_id: "990119" })) as any;
const coupons = (await client.staples.coupons()) as any;
console.log(rv.data.total, rv.data.rating, qa.data.total, coupons.data.coupons.map((c: any) => [c.code, c.headline, c.ends]));
```

Every call raises the request timeout to `STAPLES_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Dollar Tree](https://scavio.dev/docs/dollartree-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Dollar Tree (dollartree.com, the US and Canada discount variety store chain):
an item's online case price next to its unit price, case pack, minimum order
and split-case multiple as Dollar Tree gives them, and the units of one
item at a Dollar Tree store plus its nearby stores. Ten endpoints on
`client.dollartree` (new in 0.85.0): `search`, `product`, `category`,
`categories`, `brand`, `deals`, `storeStock`, `stores`, `store` and `reviews`.
1 credit per call, `stores` 5; `credits_used` in the response is what was
charged. Dollar Tree has no public API for its catalog, prices or store stock
(suppliers work through its vendor portal and EDI). Pair it with
`client.dollarGeneral`, `client.walmart`, `client.target` and
`client.instacart` for a price check on the same item.

- Markets: every method is US only (www.dollartree.com, USD) except `store`,
  which also takes `country: "ca"` (Dollar Tree Canada store pages, English,
  no prices). Dollar Tree Canada has no shopping site.
- Prices: Dollar Tree's online unit prices from one national online price list
  (the same at every store and ZIP measured); Dollar Tree notes that prices and
  availability may vary between stores and online, and in-store shelf prices
  are not published online. Online orders are by the case: captured 2026-11-24,
  item 221159 (9-in. White Paper Plates, 40-ct. Packs) at $1.50 a unit,
  `case_pack` 30, `case_price` $45.00, `minimum_quantity` 5. A case pack or
  case price Dollar Tree gives as 0 is null, never computed; stores sell single
  units. `split_case` is `{available, multiple}`: `available` is computed by
  Scavio as `minimum_quantity < case_pack` (item 221159: true, multiple 5).
  `product` adds `split_case_fee`, Dollar Tree's raw field as given (its
  meaning is not published, so it is not a fee), and `banner_code` (DT or FD),
  not a store-brand flag.
- Lists (`search`, `category`, `brand`, `deals`): 48 a page by default (up to
  250) to page 200; sorts `relevance`, `price_low`, `price_high`, `newest`,
  `rating`; `filters` (facet ids from an earlier answer, up to 10),
  `price_point`, `rating`, `in_store_only`, `min_price`, `max_price`. An item
  number in `q` answers with that item; UPCs are not matched. `deals` types:
  `sale`, `clearance`, `new` (New Arrivals), `more_choices` (More Choices,
  Dollar Tree's multi-price assortment). No validity dates, no weekly ad.
- Store stock: `storeStock` needs a store number (from `stores`; a ZIP alone
  does not pick a store) and returns the units at that store (`store.status`
  can be null), up to about 63 nearby stores by store number (none at some
  rural stores), `ship_to_home {available, dc_number, cases, case_size,
  max_order_units, eta, express_eta, back_order}` and `ship_to_store` with its
  `dc_number`. `max_order_units` is the most units orderable for delivery, the
  same at every store, not `cases x case_size`. Item 221159 showed 116 units at
  store 5126 (New York) and 63 nearby stores, 59 of them with stock;
  `ship_to_home` came from distribution centre 99006 with 2,374 cases of 30 and
  `max_order_units` 75,570.
- Changed in 0.85.1: `split_case.fee` and `store_brand` removed,
  `split_case_fee` and `banner_code` added on `product`, `ship_to_home.units`
  replaced by `max_order_units`, `dc_number` added to `ship_to_home` and
  `ship_to_store`.
- Reviews: the newest English reviews, up to about 98 per call, with the
  rating breakdown; many are syndicated from brand sites and flagged. No other
  sort, no star filter, no Q&A, no reviewer names.
- Slow: `storeStock`, `stores` and `reviews` usually take 10-35 s, up to about
  2.5 minutes.
- Not available: search suggestions, the weekly ad, deal validity dates, Quick
  Order / bulk ordering, gift cards, Canada products and prices, price history
  (poll and store the answers), checkout.

```typescript
// Search: unit price next to Dollar Tree's own case price and case pack.
const hits = (await client.dollartree.search({ q: "paper plates", sort: "price_low" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.item_id, it.name, it.price, it.case_price, it.case_pack, it.minimum_quantity);

// One item: case price, case pack, minimum quantity, split case, online stock.
const p = (await client.dollartree.product({ item_id: "221159" })) as any;
console.log(p.data.price, p.data.case_price, p.data.case_pack, p.data.minimum_quantity, p.data.split_case, p.data.online_stock);

// Stores near a ZIP (5 credits), then units at one store and its nearby stores.
const near = (await client.dollartree.stores({ zip: "60540" })) as any;
const ss = (await client.dollartree.storeStock({ item_id: "221159", store: near.data.stores[0].store_number })) as any;
console.log(ss.data.store.units, ss.data.nearby_in_stock, ss.data.nearby_stores.length, ss.data.ship_to_home.max_order_units, ss.data.ship_to_home.eta);

// A Canada store page, and the newest reviews with syndication flags.
const ca = (await client.dollartree.store({ slug: "on/toronto/2340-eglinton-ave-west", country: "ca" })) as any;
const rv = (await client.dollartree.reviews({ item_id: "206652" })) as any;
console.log(ca.data.hours, rv.data.rating, rv.data.reviews.map((r: any) => [r.rating, r.syndicated, r.syndication_source]));
```

Every call raises the request timeout to `DOLLARTREE_TIMEOUT` (240s), and
`storeStock`, `stores` and `reviews` to `DOLLARTREE_SLOW_TIMEOUT` (300s); a
longer client timeout is never lowered. Failed calls and refused inputs are
not charged, a not-found is charged.

### [Discount Tire](https://scavio.dev/docs/discounttire-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Discount Tire (discounttire.com, the US tire and wheel retailer, America's
Tire in parts of CA, PA, NJ and NY): the price of a tire at a named store, the
same tire at other Discount Tire and America's Tire stores, the tires that fit
a vehicle with the original-equipment tire flagged and staggered front / rear
sets, and the exact units at the stores near a ZIP. Fifteen endpoints on
`client.discounttire` (new in 0.86.0): `search`, `vehicle`, `vehicleTires`,
`product`, `model`, `storeStock`, `stores`, `store`, `reviews`,
`storeReviews`, `wheels`, `browse`, `categories`, `suggestions` and
`appointments`. 1 credit per call; `credits_used` in the response is what was
charged. Discount Tire has no public product API (it runs an affiliate
programme through CJ, and fleet customers use an account portal). Pair it with
`client.walmart`, `client.samsClub` and `client.amazon` for the same tire
(match on manufacturer part number or GTIN), and with `client.autozone` and
`client.oreilly` for parts. See the
[Discount Tire API page](https://scavio.dev/discounttire-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Market: US only (www.discounttire.com, USD); Discount Tire and America's
  Tire are one catalog. No method takes a country.
- Prices are per store: `search`, `vehicleTires`, `product`, `model`, `wheels`
  and `browse` take `store` (a store code from `stores`) or `zip` (the nearest
  store is used), and every answer names the store used in `store`. Price can
  differ between stores and is not different at every store: measured
  2026-11-25, Michelin Defender 2 225/65R17 (item 108547) was $206 a tire at 9
  stores in 8 states and $205 at an America's Tire store in New Jersey; across
  45 tires, the stores measured in Texas, Florida and Washington showed no
  differences, a California store 1, a Michigan store 3 and the New Jersey
  store 13 of 32.
- `price` is per tire or wheel: Discount Tire publishes no set-of-four price
  (4 x price is arithmetic, not a Discount Tire price). Promotions are
  Discount Tire's own title and text with its end date (`ends`, ISO 8601 UTC,
  and `ends_text` as given); no start date.
- Vehicle fitment: `vehicle` is one step per call (years, makes, models with
  `vehicle_id`, trims with `trim_id`, size options with `assembly_id`, then the
  fitment with front / rear size, staggered, wheel diameters and optional
  sizes). The 2022 Ford F-150 XLT Crew Cab 2WD is `vehicle_id` 17361,
  `trim_id` 52455, `assembly_id` 0000E28B (245/70R17). `vehicleTires` and
  `wheels` take the same three ids; staggered vehicles (the 2022 Corvette
  Stingray: 245/35R19 front, 305/30R20 rear) come back as front / rear sets,
  each tire with its own per-tire price (a set is 2 front + 2 rear).
  `ranking: "treadwell"` adds Discount Tire's Treadwell ranking fields,
  Discount Tire's own estimates, as given.
- Store stock: `storeStock` gives the exact units of 1-4 items at the stores
  near a ZIP (5 stores per page, 10-150 miles); a store with 0 units can still
  say "Available as soon as <date>".
- Reviews: Discount Tire's own tire and store reviews, sorts, star filter and
  full paging; no reviewer names.
- Appointments: read only (Scavio never books); slot `start` and `end` are the
  store's local time (YYYY-MM-DDTHH:MM, no time zone).
- Not available: the deals page text, road hazard and certificate prices,
  financing, installation and fee amounts, the Treadwell chat, fleet accounts,
  Tire Rack, price history (poll and store the answers), checkout and booking.

```typescript
// Tires in one size at one store: price per tire, promotions, units there.
const hits = (await client.discounttire.search({ size: "225/65R17", store: "1009", sort: "price_low" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.item_number, it.name, it.price, it.stock?.units, it.promotions);
console.log("4 tires (arithmetic):", 4 * hits.data.items[0].price);

// The same tire at the store nearest a ZIP (echoed in store).
const p = (await client.discounttire.product({ item_number: "108547", zip: "85251" })) as any;
console.log(p.data.store.store_code, p.data.store.brand, p.data.price, p.data.gtin, p.data.manufacturer_part_number);

// Vehicle fitment, one step per call, then the tires that fit at one store.
const fit = (await client.discounttire.vehicle({ vehicle_id: "17361", trim_id: "52455", assembly_id: "0000E28B" })) as any;
console.log(fit.data.fitment.front_size, fit.data.fitment.staggered);
const vt = (await client.discounttire.vehicleTires({ vehicle_id: "17361", trim_id: "52455", assembly_id: "0000E28B", store: "1009" })) as any;
console.log(vt.data.total, vt.data.items.filter((i: any) => i.original_equipment).map((i: any) => i.name));

// Exact units at the stores near a ZIP, and one store's appointment calendar (read only).
const ss = (await client.discounttire.storeStock({ item_number: "108547", zip: "85251" })) as any;
for (const s of ss.data.stores) console.log(s.store_code, s.distance_miles, s.stock[0].units, s.stock[0].message);
const cal = (await client.discounttire.appointments({ store_code: "1009" })) as any;
console.log(cal.data.days.map((d: any) => [d.date, d.bookable, d.slot_count]));
```

Every call raises the request timeout to `DISCOUNTTIRE_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Vevor](https://scavio.dev/docs/vevor-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

VEVOR (vevor.com, the tools and equipment seller with storefronts in 13
countries): VEVOR's price on each storefront in its own currency, the was
price only while a VEVOR deal is active (with VEVOR's deal start and end),
every variant with its own price and stock, the shipping fee and delivery date
by US state or Canadian province, and the same SKU on all 13 storefronts in one
call. Eleven endpoints on `client.vevor` (new in 0.87.0): `search`, `product`,
`shipping`, `reviews`, `questions`, `suggestions`, `categories`, `category`,
`collections`, `deals` and `prices`. 1 credit per call, `prices` 3;
`credits_used` in the response is what was charged. VEVOR has no public
product API (it runs an affiliate programme through Awin and other networks;
the Pro Member, Dealer & Distributor and dropshipping programmes are sign-up
forms, not APIs). VEVOR also sells on other marketplaces: pair it with
`client.amazon`, `client.walmart`, `client.homeDepot`, `client.tractorsupply`,
`client.tiktokShop` and `client.ebay` for the same item (match on model or SKU
evidence), and with `client.harborFreight` as an alternative store, not the
same item. See the
[Vevor API page](https://scavio.dev/vevor-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Storefronts (`country`, default `us`, and `language`, default the first
  listed): `us` (www.vevor.com, USD; en, es), `ca` (www.vevor.ca, CAD; en,
  fr), `gb` (www.vevor.co.uk, GBP), `au` (www.vevor.com.au, AUD), `de`, `fr`,
  `es`, `it`, `nl` (EUR, each in its own language), `pl` (PLN), `mx` (MXN,
  es), `no` (www.vevor.co.no, EUR) and `eu` (eur.vevor.com, VEVOR's storefront
  for the other European countries, EUR; en, sv, da, fi, no, pt, cs, el, sk,
  hu, ro). Each storefront language has its own search index: send the search
  term in that language. `prices` takes `sku` only and asks every storefront.
- Price per storefront: measured 2026-11-25, one SKU (GYQXJBMQJQYPKEO1LV0) was
  195.01 USD on www.vevor.com, 233.90 CAD on www.vevor.ca, 175.90 GBP on
  www.vevor.co.uk, 170.90 EUR on www.vevor.de, 261.99 EUR on www.vevor.co.no
  and 721.90 PLN on www.vevor.pl.
- Price and stock do not change by ZIP; the shipping fee and delivery date
  change by US state (`state`, required for `us`) or Canadian province
  (`province`, required for `ca`): a welder to Alaska (AK 99501) had a $130
  fee, contiguous states were measured free.
- `was_price` is given only while a VEVOR deal is active (`deal.starts` /
  `deal.ends` as VEVOR gives them) or when VEVOR's page shows its own
  strikethrough price, otherwise null: never compute a discount from it.
- Lists: 60 items a page; totals are exact up to 100, then "100+"
  (`total_is_lower_bound`).
- Reviews: one pool shared across storefronts and a product's variants, so
  they come in many languages; up to 100 a page, sorts, star and photo
  filters; no reviewer names.
- Not available: coupon codes (VEVOR shows them only after a claim), the
  pickup store, Pro or bulk prices, financing, the ships-from warehouse,
  VEVOR's listings on other marketplaces, price history (poll and store the
  answers), checkout.

```typescript
// Search in the storefront language: price, was price during a deal, deal end, stock units.
const hits = (await client.vevor.search({ q: "welder" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.was_price, it.currency, it.deal_ends, it.stock_units);
const de = (await client.vevor.search({ q: "schweissgeraet", country: "de", sort: "price_low", in_stock: true })) as any;

// One product: deal window, variants with their own price and stock.
const p = (await client.vevor.product({ sku: "DHJMIGMMAMIGLL6WNV5" })) as any;
console.log(p.data.price, p.data.was_price, p.data.deal, p.data.variants.map((v: any) => [v.sku, v.price, v.stock_units]));

// Shipping: the state drives the fee and delivery date in the US.
const ship = (await client.vevor.shipping({ sku: "DHJMIGMMAMIGLL6WNV5", state: "AK", zip: "99501" })) as any;
console.log(ship.data.fee, ship.data.currency, ship.data.delivery);

// The same SKU on all 13 storefronts, each in its own currency (3 credits).
const pr = (await client.vevor.prices({ sku: "GYQXJBMQJQYPKEO1LV0" })) as any;
for (const s of pr.data.storefronts) console.log(s.country, s.status, s.price, s.currency, s.stock_units);

// Reviews in many languages, a category, Daily Deals.
const rv = (await client.vevor.reviews({ sku: "CKKMJ3300LBSAPPKZV1", page_size: 100, sort: "newest" })) as any;
const ice = (await client.vevor.category({ category: "40035" })) as any;
const daily = (await client.vevor.deals({ type: "daily_deals" })) as any;
```

Every call raises the request timeout to `VEVOR_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Nellis Auction](https://scavio.dev/docs/nellis-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Nellis Auction (nellisauction.com, the liquidation auction marketplace with
pickup warehouses in Las Vegas, Phoenix, Houston, Philadelphia, Denver and
Dallas): a lot's current bid and bid count next to Nellis's own Estimated
Retail Price, the buyer's premium percent, open and close times, Nellis's
condition grade, the pickup warehouse, the bid history without bidder names
and a sold lot's final price by id. Four endpoints on `client.nellis` (new in
0.88.0): `search`, `item`, `locations` and `categories`. 1 credit per call;
`credits_used` in the response is what was charged. Nellis Auction has no
public API. Pair a lot with `client.amazon` and `client.walmart` for the same
item's new price and with `client.ebay` for sold prices (match on title and
brand: Nellis shows no UPC). See the
[Nellis Auction API page](https://scavio.dev/nellis-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Shopping locations (`location`, default `las-vegas`): `las-vegas`,
  `phoenix`, `houston`, `philadelphia` (pickup in Delran, NJ), `denver` and
  `dallas` (run by Lots Of Auctions), with 13 pickup warehouses in all.
- Search lists open auctions only, as Nellis's own search does: 48, 120 or
  240 a page, 9 sorts, filters by category, brand, pickup warehouse,
  condition stars, estimated retail range, auction event, color and size,
  with Nellis's counts (`facets`).
- A closed or sold lot is read by id with `item`; a sold lot's `final_price`
  is the winning bid before Nellis's buyer's premium and tax. Captured
  2026-11-25: a sold lot (id 141100004, Estimated Retail Price 9.99) closed at
  a final price of 6 after 5 bids.
- `retail_price` is Nellis's own "Estimated Retail Price", as Nellis labels
  it, not an MSRP. The buyer's premium is, in Nellis's words, "typically 15%
  but may vary based on the auction event" (`buyer_premium_percent` per lot).
- Bids move live: `current_bid`, `bid_count` and `closes` are as of the fetch.
  `bid_history` gives time, amount and Winning or Outbid, with no bidder names.
- Not available: closed or sold lots in search, search suggestions, shipping
  (pickup only), UPC or model numbers, buy-now, reserve prices, live bid
  updates, bidding, watchlists, checkout.

```typescript
// Open auctions in one shopping location: current bid, bids, Estimated Retail Price, close time.
const hits = (await client.nellis.search({ q: "robot vacuum" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.id, it.title, it.current_bid, it.bid_count, it.retail_price, it.closes);
const phx = (await client.nellis.search({ q: "vacuum", location: "phoenix", sort: "bids_high", page_size: 48 })) as any;

// One lot, open or sold: final price of a sold lot (before the premium), bid history.
const lot = (await client.nellis.item({ id: "141100004" })) as any;
console.log(lot.data.market_status, lot.data.final_price, lot.data.retail_price, lot.data.buyer_premium_percent);
for (const b of lot.data.bid_history) console.log(b.time, b.amount, b.status);

// Pickup warehouses with hours, and live category counts.
const wh = (await client.nellis.locations({ location: "las-vegas" })) as any;
const cats = (await client.nellis.categories({ location: "houston", category: "Electronics" })) as any;
```

Every call raises the request timeout to `NELLIS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found (an unknown id, or a category with no open lots) is
charged.

### [EstateSales.net](https://scavio.dev/docs/estatesales-sales?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

EstateSales.net (estatesales.net, the US estate sale directory): estate sales,
auctions and moving sales near a ZIP code or city with the dates, sale type,
picture count and the company running it; one sale in full with every date,
terms, description and pictures; a metro's estate sale companies and one
company's profile and sales; keyword search over sales and marketplace items;
and one marketplace item with its price, bids and shipping. US only, prices in
USD. A private sale gives its city, state and ZIP only; a company's contact
details are public business data. 6 endpoints on `client.estatesales` (new in
0.99.0): `sales`, `sale`, `companies`, `company`, `search`, `item`. See the
[EstateSales.net API
page](https://scavio.dev/estatesales-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.estatesales.sales({ zip: "75201" })) as any;
console.log(res.data.total_count, res.data.count);
for (const s of res.data.sales.slice(0, 5)) console.log(s.name, s.type_name, s.city, s.starts_at_local, s.picture_count);
const sale = (await client.estatesales.sale({ sale_id: "5114622" })) as any;
console.log(sale.data.name, sale.data.location.city, sale.data.picture_count);
for (const d of sale.data.dates) console.log(d.starts_at_local, d.ends_at_local);
```

Every call raises the request timeout to `ESTATESALES_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Bring a Trailer](https://scavio.dev/docs/bringatrailer-results?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Bring a Trailer (bringatrailer.com, the online collector-car auction site):
completed auction results by keyword, make, model or location (up to 60 a
page, through the first 10,000 results of a query) with the sale price or high
bid; the price history of a model or make in one call with sell-through rate
and per-currency stats; one listing with its bids and comments (no usernames);
live auctions; make, model and location pages; and suggestions. Each lot's
amount is in its own currency, as given. 8 endpoints on `client.bringatrailer`
(new in 0.97.0): `results`, `priceHistory`, `listing`, `live`, `make`,
`model`, `location`, `suggestions`. Bring a Trailer has no public API. See the
[Bring a Trailer API
page](https://scavio.dev/bringatrailer-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const hist = (await client.bringatrailer.priceHistory({ model_id: 1833018 })) as any;
console.log(hist.data.total, hist.data.sold_count, hist.data.sell_through_rate, hist.data.stats_by_currency);
const res = (await client.bringatrailer.results({ q: "e30 m3", status: "sold" })) as any;
for (const lot of res.data.lots.slice(0, 5)) console.log(lot.title, lot.amount, lot.currency, lot.ended_at);
```

Every call raises the request timeout to `BRINGATRAILER_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Dermstore](https://scavio.dev/docs/dermstore-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Dermstore (dermstore.com, the US skincare and beauty retailer, shipping to the
US and Canada): price, RRP as Dermstore gives it and Dermstore's offer text
per product and per brand, every shade, size or strength with its own price
and stock, UPC, auto-replenish plans, the 10 latest reviews, the current
offers with their end times, and US vs Canada prices for the same SKU. Seven
endpoints on `client.dermstore` (new in 0.89.0): `search`, `list`, `product`,
`suggestions`, `offers`, `brands` and `categories`. 1 credit per call;
`credits_used` in the response is what was charged. Dermstore has no public
API; its affiliate programme runs on Awin and offers product feeds to
approved publishers. Pair a product with `client.sephora`, `client.ulta` and
`client.amazon` for the same product and size elsewhere (match on UPC, or
brand + name + size). See the
[Dermstore API page](https://scavio.dev/dermstore-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Markets (`country`, default `us`): `us` (USD, shipping to the US) and `ca`
  (Dermstore's own Canadian dollar prices, not converted).
- Search by keywords or SKU, up to 200 a page, 7 sorts, filters by brand,
  skin type, concern, SPF band, key ingredient, preference, gender, price,
  rating and discount, facets on request. A mapped keyword (sunscreen,
  retinol, eltamd) returns the page Dermstore sends it to, reported in
  `resolved_from`.
- `list` reads any Dermstore list page by path or link: a category, brand,
  `/sale`, an offer page (`/shop/black-friday/30-off`), `/gift-sets` or an
  ingredient page.
- `rrp` is Dermstore's RRP as given; `discount_percent` is computed by Scavio
  from price and RRP, only when the RRP is above the price. `offer` is
  Dermstore's own promotion text, as given; code rates differ by brand.
  Captured 2026-11-25: EltaMD UV Clear SPF 46 (1.7 fl. oz., SKU 11370303) at
  46 USD and 65.78 CAD; Medik8 offered "30% Off With Code JOY + Gift", while
  SkinCeuticals offered "Earn 10% Back + $25 Gift" (double points, as
  Dermstore states it).
- `offers` gives the end time Dermstore states (`ends`); Dermstore gives no
  start date.
- Not available: a full review feed or review paging (only the 10 latest via
  `product`), Q&A, member (VIP) prices, cart or checkout prices, price
  history, offer start dates.

```typescript
// Search: price, RRP, Dermstore's offer text per product; the same search in Canada.
const hits = (await client.dermstore.search({ q: "uv clear spf 46" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.rrp, it.discount_percent, it.offer);
const ca = (await client.dermstore.search({ q: "uv clear spf 46", country: "ca" })) as any;

// Any list page: a brand, /sale or an offer page.
const brand = (await client.dermstore.list({ path: "/brands/eltamd", include_facets: true })) as any;

// One product: variants with their own price and stock, UPC, offer banner, 10 latest reviews.
const p = (await client.dermstore.product({ sku: "13806521" })) as any;
for (const v of p.data.variants) console.log(v.sku, v.option, v.price, v.in_stock);

// Current offers with their end times.
const offers = (await client.dermstore.offers()) as any;
for (const o of offers.data.offers) console.log(o.title, o.code, o.threshold, o.ends, o.list_path);
```

Every call raises the request timeout to `DERMSTORE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found (an unknown SKU or list path) is charged.

### [Space NK](https://scavio.dev/docs/spacenk-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Space NK (spacenk.com, the London-based luxury beauty retailer, owned by Ulta
Beauty): search, category and brand listings with the price, the
struck-through price, discount and promo badges and online stock of the shade
or size shown; one product with every shade or size, EAN, promotions and
ingredients; customer reviews (no reviewer names); search-box suggestions; the
UK stores near a postcode for one product (in-store flag and Click & Collect,
not unit counts); and the gifts with purchase on the offers page. Markets uk
(GBP, default), ie (EUR), nl (EUR, Dutch copy) and au (AUD), each priced in
its own currency; the US market is not offered (Space NK's US path shows UK
prices). Brand ids are Space NK's own (from `brands`); `stores` is UK only and
takes a `product_id`; reviews are kept per master product id (starting with
M); `offers` is uk or ie. 9 endpoints on `client.spacenk` (new in 0.97.0):
`search`, `category`, `brand`, `brands`, `product`, `reviews`, `suggestions`,
`stores`, `offers`. Space NK has no public API. See the [Space NK API
page](https://scavio.dev/spacenk-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `search`, `category` and `brand` with `full: true`
up to 5 (one more call per product filled). `credits_used` in the response is
what was charged.

```typescript
const hits = (await client.spacenk.search({ query: "vitamin c serum", market: "uk" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.currency);
const p = (await client.spacenk.product({ product_id: "MUK200057800", market: "ie" })) as any;
console.log(p.data.price, p.data.currency, p.data.stock_count, p.data.variants.length);
const near = (await client.spacenk.stores({ product_id: "MUK200057800", postcode: "W1D 1BS" })) as any;
for (const s of near.data.stores.slice(0, 3)) console.log(s.name, s.distance_miles, s.in_store_available);
```

Every call raises the request timeout to `SPACENK_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Lookfantastic](https://scavio.dev/docs/lookfantastic-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Lookfantastic (lookfantastic.com, THG's beauty retailer with 10 country
sites): keyword or SKU search and any list page (category, brand, sale, Black
Friday) with the price, RRP, discount, offer text and filters (brand, skin
type, concern, SPF, key ingredient, formulation, price, rating, discount); one
product with every variant's own price and stock and its barcode (EAN-13 or
UPC, as given); search suggestions; the voucher-codes page with end times; the
A-Z brand directory and the category tree. `market` picks the site (gb for
lookfantastic.com with 22 currencies, de, fr, es, it, nl, pl, at, ie, eu) and
`currency` one of that site's own currencies. The search keyword is `q`. 7
endpoints on `client.lookfantastic` (new in 0.97.0): `search`, `list`,
`product`, `suggestions`, `offers`, `brands`, `categories`. Lookfantastic has
no public API. See the [Lookfantastic API
page](https://scavio.dev/lookfantastic-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const hits = (await client.lookfantastic.search({ q: "glow tonic", market: "gb", currency: "EUR" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.rrp, it.discount_percent, it.currency);
const p = (await client.lookfantastic.product({ sku: "11200055", market: "de" })) as any;
console.log(p.data.price, p.data.barcode, p.data.variants.map((v: any) => [v.option, v.price]));
```

Every call raises the request timeout to `LOOKFANTASTIC_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Cult Beauty](https://scavio.dev/docs/cultbeauty-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Cult Beauty (cultbeauty.co.uk, THG's beauty retailer): keyword or SKU search
and any list page with the price, RRP, discount, offer text and filters
(brand, skin type, concern, SPF, key ingredient, formulation, range, price,
rating, discount); one product with every variant's own price and stock and
its barcode; search suggestions; the voucher-codes page with end times; the
A-Z brand directory and the category tree. `market` is gb (cultbeauty.co.uk)
or intl (cultbeauty.com), each in 12 currencies; `offers` is not available on
intl (a 400, not charged). 7 endpoints on `client.cultbeauty` (new in 0.97.0):
`search`, `list`, `product`, `suggestions`, `offers`, `brands`, `categories`.
Cult Beauty has no public API. See the [Cult Beauty API
page](https://scavio.dev/cultbeauty-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const hits = (await client.cultbeauty.search({ q: "glow tonic", market: "gb" })) as any;
const p = (await client.cultbeauty.product({ sku: hits.data.items[0].sku, market: "intl", currency: "USD" })) as any;
console.log(p.data.name, p.data.price, p.data.rrp, p.data.currency, p.data.in_stock, p.data.barcode);
```

Every call raises the request timeout to `CULTBEAUTY_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [YesStyle](https://scavio.dev/docs/yesstyle-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

YesStyle (yesstyle.com, the Hong Kong-based online store for Asian beauty and
fashion): keyword search, category, brand and deal lists (Black Friday, flash
sales, clearance, price drops) up to 100 a page with the price, list price,
discount and YesStyle's labels; one product with its sale end date,
ingredients and (with `include_variants`) every shade or size; reviews with
the star summary; suggestions; the brand list and the shipping countries.
YesStyle sets prices per shipping country: `country` (39 countries; 153 on
reviews and suggestions) and the country is checked on every answer. 9
endpoints on `client.yesstyle` (new in 0.97.0): `search`, `category`, `brand`,
`brands`, `deals`, `product`, `reviews`, `suggestions`, `markets`. YesStyle
has no public API. See the [YesStyle API
page](https://scavio.dev/yesstyle-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: `search`, `category`, `brand`, `deals` and `product` 2 (`product` 3
with `include_variants`); `brands`, `reviews`, `suggestions`, `markets` 1.
`credits_used` in the response is what was charged.

```typescript
const hits = (await client.yesstyle.search({ query: "snail mucin", country: "us" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.currency);
const p = (await client.yesstyle.product({ product_id: "1052684695", country: "gb", include_variants: true })) as any;
console.log(p.data.price, p.data.currency, p.data.sale_end_date, p.data.availability);
```

Every call raises the request timeout to `YESSTYLE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Notino](https://scavio.dev/docs/notino-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Notino (notino.com, the Brno-based online perfume and cosmetics store with 27
country shops): keyword search, category, brand and promo lists (24 a page)
with the price, RRP where shown and stock level; one product with every
variant's price, EAN and the lowest price of the last 30 days; reviews; the
brand directory; search suggestions; and Notino's stores in the 8 markets that
have them. `market` is one of 27 storefronts, each in its own language and
currency; gb (notino.co.uk) costs 2 credits per call. 10 endpoints on
`client.notino` (new in 0.97.0): `search`, `product`, `reviews`, `category`,
`brand`, `promo`, `brands`, `suggestions`, `stores`, `store`. Notino has no
public API. See the [Notino API
page](https://scavio.dev/notino-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each (2 on gb); `category`, `brand` and `promo` 3 (4 on
gb) for any page after the first, a sort or a filter; a `search` Notino
answers with a brand or category page read with the page, sort or filters 3 (4
on gb); `reviews` beyond the newest 8 1 on every storefront. `credits_used` in
the response is what was charged.

```typescript
const hits = (await client.notino.search({ query: "vitamin c serum", market: "de" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.currency, it.stock_level);
const p = (await client.notino.product({ url: "https://www.notino.de/dior/sauvage-eau-de-parfum-fuer-herren/" })) as any;
for (const v of p.data.variants) console.log(v.variant_name, v.ean, v.price, v.lowest_price_30d);
```

Every call raises the request timeout to `NOTINO_TIMEOUT` (240s; `reviews`
`NOTINO_REVIEWS_TIMEOUT`, 250s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged.

### [Douglas](https://scavio.dev/docs/douglas-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Douglas (douglas.de, the Dusseldorf-based beauty retailer): keyword search,
category, brand and deal lists (sale, Beauty / Black Friday) with the price,
the was price, the RRP and the lowest price of the last 30 days; one product
by base or variant code (optionally each variant's EAN); stores and one
store's hours; the review summary (review texts are not available);
suggestions and the brand directory. 15 storefronts in 13 countries (`market`;
it costs 2 credits). Store stock is not available; listings can be slow (the
request timeout is raised to at least 250s). 10 endpoints on `client.douglas`
(new in 0.97.0): `search`, `category`, `brand`, `deals`, `product`, `stores`,
`store`, `reviewSummary`, `suggestions`, `brands`. Douglas has no public API.
See the [Douglas API
page](https://scavio.dev/douglas-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each (2 on it; `stores` and `store` 1 on it too);
`product` with `variants_ean` 1 more per variant looked up (2 on it), up to
10. `credits_used` in the response is what was charged.

```typescript
const hits = (await client.douglas.search({ query: "mascara", market: "at" })) as any;
for (const it of hits.data.items.slice(0, 5)) console.log(it.base_code, it.name, it.price, it.was_price, it.lowest_price_30d);
const p = (await client.douglas.product({ code: "5000005003", market: "de" })) as any;
console.log(p.data.price, p.data.currency, p.data.rrp, p.data.lowest_price_30d, p.data.ean);
```

Every call raises the request timeout to `DOUGLAS_TIMEOUT` (250s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Boots](https://scavio.dev/docs/boots-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Boots (boots.com, the UK health and beauty retailer, and boots.ie in Ireland):
one product by link or 8-digit id with the price, the was price, the saving,
the unit price, its shades or sizes and the offers Boots names; whether the
Boots stores near a postcode or a point have it (in stock or out of stock per
store, no unit counts); stores near a postcode or a town; and one store's page
with its hours. Markets uk (GBP) and ie (EUR). Search is not available yet:
start from a product link. 4 endpoints on `client.boots` (new in 0.97.0):
`product`, `storeStock`, `stores`, `store`. Boots has no public API. See the
[Boots API
page](https://scavio.dev/boots-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; 2 when the answer comes on a second attempt (3 for
two-step lookups). `credits_used` in the response is what was charged.

```typescript
const p = (await client.boots.product({ url: "https://www.boots.com/no7-protect-and-perfect-intense-advanced-serum-30ml-10288490" })) as any;
console.log(p.data.price, p.data.was_price, p.data.saving, p.data.unit_price_text, p.data.catentry_id);
const st = (await client.boots.storeStock({ item_code: p.data.product_id, catentry_id: p.data.catentry_id, postcode: "NG2 3AA" })) as any;
for (const s of st.data.stores.slice(0, 5)) console.log(s.name, s.distance_miles, s.availability);
```

Every call raises the request timeout to `BOOTS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Carrefour](https://scavio.dev/docs/carrefour-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Carrefour grocery prices by store, promotions, Nutri-Score and stores. Nine
endpoints on `client.carrefour` (new in 0.51.0), 1 credit each: `search`,
`product`, `reviews`, `category`, `promotions`, `suggestions`, `stores`,
`storeAvailability`, `store`. carrefour.fr (France) serves every endpoint;
`search` and `product` also take `country` `ar` (Argentina, ARS), `ro`
(Romania, RON) or `be` (Belgium, EUR, `language` fr or nl; 2 credits). Data
comes back in the market's language: French titles, labels and ingredients
on fr.

- Without `store` a price is carrefour.fr's national online price; pass a
  store ref from `stores` (`store_ref` or `pickup_refs[].ref`) or
  `storeAvailability` (`stores[].store.ref`) for that store's shelf price
  and assortment (Nutella 400 g: 3.99 national, 3.69 at two stores, 4.61 at
  another). The response says which (`store`, `price_scope`).
- `search`, `category` and `promotions` share one grid (30 items per page on
  fr; ar and ro 24, be 36) with `total`, `total_pages` and every facet;
  filter by `brand`, `promotion`, `nutriscore`, `organic`,
  `carrefour_brands` or `min_price` / `max_price`, sort by `relevance`,
  price, unit price or `top_rated` (ar and ro: relevance and the price
  sorts; be: relevance).
- Each item carries `price`, `unit_price` with `unit_price_label` (per kg /
  L), `nutriscore`, `ecoscore` and `promotion` (`type`, `label`,
  `loyalty_only` for loyalty-card prices, `discounted_price`,
  `initial_price`, `quantity`, `starts_at`, `ends_at`). On multi-buy deals
  ("Le 2ème à -50%") the prices cover `quantity` items and
  `discounted_price` is null when the site does not price the deal.
- `product` adds ingredients, allergens, nutrition per 100 g and per
  portion, the marketplace seller and offers, and the rating distribution.
- `promotions` lists `catalogue`, `immediate`, `loyalty` (member prices) or
  `festive` (the site's seasonal selection) items, optionally for one aisle.
- `reviews` returns 1-50 verified-purchase reviews (default 10) with 4
  sorts, a star filter and `offset` paging.
- `storeAvailability` is yes / no per store near a postal code, no price.
  `store` returns services, hours, the next pickup slots as shown and, at
  stores with a fuel station, fuel prices per litre with update times.
- No Q&A, printed leaflet, delivery-slot booking, cart, loyalty account data
  or price history: to track prices, poll and store your own. Spain, Italy,
  Poland, Brazil and the Middle East sites are not covered.

```ts
const res = (await client.carrefour.search({ query: "nutella" })) as any;
console.log(res.data.total, res.data.store, res.data.price_scope, res.data.currency);
for (const i of res.data.items.slice(0, 5)) {
  console.log(i.ean, i.title, i.price, i.unit_price_label, i.nutriscore, i.promotion);
}

const st = (await client.carrefour.stores({ postal_code: "69003" })) as any;
for (const s of st.data.stores.slice(0, 3)) console.log(s.store_ref, s.name, s.banner, s.distance_km, s.slug);
const local = (await client.carrefour.search({ query: "nutella", store: "840093" })) as any;
console.log(local.data.store, local.data.price_scope, local.data.total);

const p = (await client.carrefour.product({ ean: "3017620422003" })) as any;
console.log(p.data.title, p.data.price, p.data.unit_price, p.data.ingredients, p.data.allergens);
for (const n of p.data.nutrition.per_100.values) console.log(n.nutrient, n.quantity);

const promo = (await client.carrefour.promotions({ type: "loyalty", category: "Boissons" })) as any;
for (const i of promo.data.items.slice(0, 3)) {
  console.log(i.title, i.promotion.label, i.promotion.loyalty_only, i.promotion.discounted_price, i.promotion.ends_at);
}

const av = (await client.carrefour.storeAvailability({ ean: "3017620422003", postal_code: "69003" })) as any;
console.log(av.data.available_count, av.data.stores.slice(0, 3).map((s: any) => [s.store.ref, s.available]));

const store = (await client.carrefour.store({ slug: "venissieux" })) as any;
console.log(store.data.store.name, store.data.store.next_slots);
for (const f of store.data.fuel?.prices ?? []) console.log(f.fuel, f.price_per_litre, f.updated_at);

const be = (await client.carrefour.search({ query: "chocolat", country: "be", language: "nl" })) as any;
console.log(be.data.country, be.data.language, be.data.currency, be.data.total);
```

Every call raises the request timeout to `CARREFOUR_TIMEOUT` (120s) and
never lowers a longer client timeout; failed calls are not charged. A
not-found is a charged 404.

### [Allegro](https://scavio.dev/docs/allegro-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Allegro offers, every seller's price for one product, sellers and seller
feedback. Seven endpoints on `client.allegro` (new in 0.52.0), 2 credits
each: `search`, `offer`, `product`, `productOffers`, `seller`,
`sellerFeedback`, `category`. Every endpoint takes `country`: `pl`
(allegro.pl, PLN, default), `cz` (allegro.cz, CZK), `sk` (allegro.sk, EUR)
or `hu` (allegro.hu, HUF). Titles, parameters and labels come back in the
site's language (Polish on pl).

- An offer is one seller's listing (`offer_id`); a catalogue product
  (`product_id`) groups many sellers' offers. `productOffers` lists every
  seller's price for one product (price, price with delivery, condition,
  seller, Smart!, `is_featured` for the buy box): the price-monitoring call.
- `search`, `category` and `seller` share one grid: 60 organic offers per
  page (sponsored slots on top), up to 100 pages, exact `total` and every
  facet. Sort by relevance, price, price with delivery, `popularity`,
  `ending_soonest` or `newest`; filter by `min_price` / `max_price`,
  `condition`, `smart`, and on pl only `buying_format` (`buy_now` /
  `auction`) and `deals` (Allegro's deals zone, Black Weeks included while
  it runs); the pl-only filters are a 400 elsewhere.
- Each item carries `price`, `price_with_delivery`, `condition`,
  `is_auction`, `discount_percent`, `lowest_price_30d`, the seller
  (`super_seller`, `positive_feedback_percent`, `is_business`),
  `sold_count`, `smart`, `placement` (regular, promoted, sponsored or
  featured) and `source` (`allegro_lokalnie` for Allegro Lokalnie offers
  inside pl results).
- `lowest_price_30d` is the EU disclosure Allegro shows next to a discount
  (the lowest price in the 30 days before it): null without a discount, and
  not a price history. `sold_count` is null on auctions and on cz, sk and hu
  offer pages.
- `offer` adds the auction state (current price, minimum next bid, ends at,
  has bids; no bid history), every parameter with GTIN and brand, delivery
  methods, returns, warranty and `company_name` for business sellers.
  `product` returns `lowest_price`, `offer_count`, the featured offer, the
  star distribution, review aspects and the first 20 reviews as shown.
- `seller` returns id, login, `is_business` and the seller's categories
  (`slug` feeds `category`); super seller status, positive percent and
  member since come from `sellerFeedback` (20 ratings per page, no buyer
  identity).
- No search suggestions, bidding, buying or checkout, Allegro Lokalnie as
  its own source, Smart! account data, seller revenue, seller addresses or
  tax ids, price history or reviews past the first 20: to track prices, poll
  and store your own.

```ts
const res = (await client.allegro.search({ query: "laptop", sort: "price_low_to_high", condition: "new" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency, res.data.language);
for (const i of res.data.items.slice(0, 5)) {
  console.log(i.offer_id, i.title, i.price, i.price_with_delivery, i.sold_count, i.seller.login, i.placement);
}

const o = (await client.allegro.offer({ offer_id: "18801787032" })) as any;
console.log(o.data.price, o.data.original_price, o.data.lowest_price_30d, o.data.discount_percent);
console.log(o.data.stock, o.data.sold_count, o.data.seller.login, o.data.seller.company_name);

const p = (await client.allegro.product({ product_id: "90d08230-e02a-4210-913d-d417453321b8" })) as any;
console.log(p.data.title, p.data.lowest_price, p.data.offer_count, p.data.rating.average);
const offers = (await client.allegro.productOffers({
  product_id: p.data.product_id,
  sort: "price_with_delivery_low_to_high",
})) as any;
for (const of of offers.data.offers.slice(0, 5)) {
  console.log(of.seller.login, of.price, of.price_with_delivery, of.smart, of.is_featured);
}

const s = (await client.allegro.seller({ login: "Yupilo_pl", query: "lenovo", category: "komputery" })) as any;
console.log(s.data.seller.is_business, s.data.categories.map((c: any) => [c.name, c.slug]));
const fb = (await client.allegro.sellerFeedback({ login: "Yupilo_pl" })) as any;
console.log(fb.data.summary.positive_percent, fb.data.summary.super_seller, fb.data.summary.member_since);

const hu = (await client.allegro.search({ query: "laptop", country: "hu" })) as any;
console.log(hu.data.currency, hu.data.items[0].title, hu.data.items[0].price);
```

Every call raises the request timeout to `ALLEGRO_TIMEOUT` (120s; sk and hu
calls can take up to about a minute) and never lowers a longer client
timeout; failed calls are not charged. A not-found is a charged 404.

### [bol.com](https://scavio.dev/docs/bolcom-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

bol.com competitor prices for the Netherlands and Belgium (EUR): the buy box
and the lowest-priced competing offers on a product, product lookup by id, link or EAN,
sellers, listings and deals. Nine endpoints on `client.bolcom` (new in
0.67.0), 2 credits each (`product` by `ean` 4): `search`, `product`,
`offers`, `seller`, `sellerProducts`, `category`, `brand`, `deals` and
`campaign`.

- Storefronts on every endpoint: nl-nl (`country: "nl"`, default, Dutch),
  be-nl (`country: "be"`, Dutch) and be-fr (`country: "be"`,
  `language: "fr"`, French). Product, EAN, category, seller and offer ids are
  the same on every storefront; prices, offers and stock can differ between
  the Netherlands and Belgium. On be-fr bol's own texts are French, some
  partner titles and the review topics stay Dutch, and review texts are
  bol's translation.
- `product_id` is a 16-digit string: never send it as a number.
- `product` returns the buy box (price, `reference_price` with
  `reference_price_type` `rrp` or `most_shown_price`, seller rating out of
  10, shipping cost, delivery promise), `offer_count`, cheapest new, fastest
  new, cheapest second-hand and refurbished grades, the rating distribution,
  bol's AI review topics and the first 10 reviews (pooled across the product
  family, no reviewer names). `offers` lists the 10 lowest-priced offers,
  lowest price first, with counts by condition for all its offers and
  `has_more` when bol has more (no paging); the buy box is not marked there
  (`buy_box.offer_id` names it).
- `seller` returns the rating out of 10 with up to four sub-ratings, positive
  percent, review totals, product count and the public EU trader data
  (company, city, country, registration and VAT number; no street address).
- `search` stops at page 10 and sorts by relevance (default), popularity,
  price, rating or wishlist (no newest); other sorts can narrow the result
  set, and price sorts follow bol's own ordering. `sellerProducts`,
  `category`, `brand` and `campaign` default to popularity, page 1 to 500;
  a campaign item's offer is its buy box, which does not always carry the
  campaign's label. `deals` links the day deal on the asked storefront.
  `brand_facet_id`
  (search / category filter) and `brand_id` (`brand`) are different id
  spaces.
- No search suggestions, review paging, seller review texts, price history or
  30-day lowest price, pickup points or Select member prices: to track
  prices, poll and store your own.

```ts
const p = (await client.bolcom.product({ product_id: "9300000239314960" })) as any;
console.log(p.data.buy_box.price, p.data.buy_box.reference_price, p.data.offer_count, p.data.fastest_new);

const offers = (await client.bolcom.offers({ product_id: "9300000240171936", country: "be" })) as any;
for (const o of offers.data.offers) console.log(o.seller.name, o.price, o.condition, o.shipping_cost);

const byEan = (await client.bolcom.product({ ean: "4242005483976", country: "be", language: "fr" })) as any; // 4 credits
const seller = (await client.bolcom.seller({ seller_id: "1770745" })) as any;
const stock = (await client.bolcom.sellerProducts({ seller_id: "1767374", sort: "price_asc" })) as any;
const deals = (await client.bolcom.deals()) as any;
const promo = (await client.bolcom.campaign({ campaign_id: deals.data.day_deal.campaign_id })) as any;
```

Every call raises the request timeout to `BOLCOM_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [OLX](https://scavio.dev/docs/olx-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

OLX Europe classifieds: used goods, cars, real estate and jobs. Nine
endpoints on `client.olx` (new in 0.54.0), 1 credit each: `search`,
`offer`, `seller`, `sellerAds`, `filters`, `categories`, `locations`,
`suggestions`, `similar`. OLX Europe only: `country` is `pl` (olx.pl, PLN,
default), `ro` (olx.ro, RON), `pt` (olx.pt, EUR), `bg` (olx.bg, EUR), `ua`
(olx.ua, UAH), `kz` (olx.kz, KZT) or `uz` (olx.uz, UZS); `filters` and
`similar` are pl, ro, pt, bg and ua only. OLX Brasil, olx.in and other
OLX-branded sites are not covered. Titles, params and labels come back in
the site's language (Polish on pl; Russian by default on kz and uz, with
`language: "kk"` / `"uz"` for Kazakh or Uzbek on `search`, `sellerAds` and
`offer`).

- `search` and `sellerAds` share one grid: up to 50 ads per page (default
  40; promoted ads come on top, each flagged `is_promoted` with
  `promoted_position`; `include_promoted: false` drops them). OLX lets anyone
  page through the first 1,000 results only (`total_capped`); kz and uz hide
  large totals (`total` null). A query with no exact match returns the
  closest ads.
- Sort by `relevance`, `newest` (last refresh, not first posting: sellers
  can refresh an ad), `price_low_to_high` or `price_high_to_low`; filter by
  `min_price` / `max_price`, `condition`, `seller_type` (`private` /
  `business`), `olx_delivery` (not on kz or uz), `with_photos`,
  `region_id` / `city_id` / `district_id` with `distance_km`, and the
  category's own `filter_*` keys discovered with `filters`.
- When the site converts a price (olx.uz y.e. to UZS, EUR to RON on ro,
  USD / EUR to UAH on ua), `price.value` is the converted figure and
  `original_value` / `original_currency` keep what the seller entered. Jobs
  carry `salary`.
- Private sellers' names, phone numbers, emails, exact map positions,
  last-seen times and car VINs are never returned, and phone numbers and
  emails in ad text are replaced; `business_name` is set for business
  sellers only. OLX shows no seller ratings or reviews.
- An ended ad answers the same 404 as a missing one ("not found or no
  longer active"). No view counts, phone numbers, messaging, delivery
  prices, checkout, average prices, notifications or price history: to
  watch for new listings or track prices, poll `sort: "newest"` and store
  your own.

```ts
const res = (await client.olx.search({ query: "iphone", sort: "newest", seller_type: "private" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.promoted_count, res.data.currency);
for (const i of res.data.items.slice(0, 5)) {
  console.log(i.id, i.title, i.price.value, i.condition, i.location.city, i.refreshed_at, i.is_promoted);
}

// Discover a category's filters, then search with them.
const f = (await client.olx.filters({ category_id: 84 })) as any;
for (const flt of f.data.filters.slice(0, 5)) console.log(flt.key, flt.label, flt.kind, flt.send_as);
const cars = (await client.olx.search({
  category_id: 84,
  filters: { "filter_float_year:from": 2018, "filter_float_milage:to": 100000 },
})) as any;

// Places for the location filters.
const loc = ((await client.olx.locations({ query: "Warszawa" })) as any).data.locations[0];
const near = (await client.olx.search({ query: "rower", city_id: loc.city_id, distance_km: 30 })) as any;

// One ad, its seller, the seller's ads and similar ads.
const ad = (await client.olx.offer({ offer_id: "1107557408" })) as any;
console.log(ad.data.title, ad.data.price, ad.data.category.breadcrumb, ad.data.seller);
const s = (await client.olx.seller({ user_id: 2547532895 })) as any;
console.log(s.data.is_business, s.data.business_name, s.data.member_since, s.data.active_ads);
const ads = (await client.olx.sellerAds({ user_id: 2547532895, sort: "price_low_to_high" })) as any;
const sim = (await client.olx.similar({ offer_id: "1107557408" })) as any;

// olx.uz: Russian titles by default; y.e. prices come converted to UZS.
const uz = (await client.olx.search({ query: "iphone", country: "uz" })) as any;
for (const i of uz.data.items) {
  if (i.price.original_currency) console.log(i.price.value, i.price.currency, i.price.original_value, i.price.original_currency);
}
```

Every call raises the request timeout to `OLX_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged. A not-found is
a charged 404.

### [Kroger](https://scavio.dev/docs/kroger-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Kroger, QFC, Fred Meyer and Jay C Food Stores grocery data. Eight endpoints on `client.kroger`
(six new in 0.55.0): `search` and `product` cost 2 credits, `prices` 3, and
`stores`, `category`, `deals`, `coupons` and `suggestions` 1 each. Every
endpoint takes `banner`: `kroger` (kroger.com, default), `qfc` (QFC, qfc.com:
Washington and Oregon), `fred_meyer` (Fred Meyer, fredmeyer.com: the
Pacific Northwest and Alaska, grocery plus general merchandise, apparel and
home) or `jaycfoods` (Jay C Food Stores, jaycfoods.com: southern Indiana,
new in 0.112.0). Other Kroger banners (Ralphs, King Soopers, Fry's, Harris Teeter,
Smith's...) are not supported yet.

- Prices are integer cents (`price` 399 = $3.99) and differ by banner and by
  store.
- `search`, `product`, `category` and `deals` return the prices, promotions,
  stock and aisle of a store the site chooses for the request (`store`; it can
  change between calls). For one store, take a `location_id` from `stores()`
  and pass it as `store_id` to `prices()` (up to 25 UPCs). QFC store ids start
  with 705, Fred Meyer ids with 701; 024 ids are Jay C Food Stores or Kroger
  stores, told apart by the store's own record, so a Jay C `store_id` works
  without `banner`.
- `search`, `category` and `deals` serve the first page only (up to 24
  products), with no sort: `page` above 1 is a 400 and is not charged.
- Ratings are average, count and star distribution; review text is not
  available. `stores()` returns fuel center locations, not fuel prices.
- `coupons()` lists the digital coupons at one store, 24 per page
  (`has_more`); nothing is clipped and no account is used. `deals()` is the
  weekly digital deals list; the printed weekly ad circular is not available.

```typescript
// Search: prices are those of the store the site chose (data.store).
const res = (await client.kroger.search({ query: "coffee", banner: "qfc" })) as any;
console.log(res.data.total, res.data.store.location_id, res.data.store.name);
for (const p of res.data.products.slice(0, 5)) console.log(p.upc, p.name, p.price, p.promo_price);

// One specific store: find it, then price up to 25 UPCs there.
const st = (await client.kroger.stores({ zip: "97201", banner: "fred_meyer" })) as any;
const storeId = st.data.stores[0].location_id;
const pr = (await client.kroger.prices({ store_id: storeId, upcs: ["0001111050438"] })) as any;
for (const i of pr.data.items) console.log(i.upc, i.price, i.promo_price, i.in_stock, i.quantity, i.aisle);

// Product, a category, this week's digital deals, coupons and suggestions.
const milk = (await client.kroger.product({ upc: "0001111050438", banner: "fred_meyer" })) as any;
const beer = (await client.kroger.category({ taxonomy_id: "08190", slug: "Import-Beer", banner: "qfc" })) as any;
const deals = (await client.kroger.deals({ banner: "qfc" })) as any;
const coupons = (await client.kroger.coupons({ store_id: "70100011", category: "Dairy" })) as any;
const sugg = (await client.kroger.suggestions({ query: "almond mi", banner: "qfc" })) as any;
console.log(milk.data.store_location, beer.data.total, deals.data.deals_week, coupons.data.total_at_store, sugg.data.suggestions);
```

Every call raises the request timeout to `KROGER_TIMEOUT` (120s; search and
prices can take up to about a minute) and never lowers a longer client
timeout; failed calls are not charged. An unknown UPC or store id is a
charged 404.

### [Publix](https://scavio.dev/docs/publix-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Publix grocery data by store: the weekly ad with BOGO deals, Extra Savings,
digital coupons, the deli and bakery order-ahead menu (Pub Subs) with store
prices, product search, category listings, nutrition facts and store
locations. Eleven endpoints on `client.publix` (new in 0.56.0), 1 credit
each: `search`, `product`, `category`, `categories`, `weeklyAd`,
`extraSavings`, `coupons`, `savingsSearch`, `orderAhead`, `stores` and
`suggestions`.

- Every price endpoint is store-scoped: pass `store_id`, a Publix store
  number from `stores()` (string or number). Prices and promotions differ by
  store: a Publix Chicken Tender Sub measured $12.09 in Miami (store 1614)
  and $11.99 in Atlanta (store 1825).
- Publix does not show regular shelf prices online. `price` is a number only
  for items on promotion (weekly ad, BOGO, multi-buy, Extra Savings) and for
  order-ahead items, and `null` otherwise; it is never estimated. Multi-buys
  ("2 for $5.00") carry `bundle` {quantity, price}.
- Weekly ads run Thursday to Wednesday in Florida and Wednesday to Tuesday in
  Georgia and North Carolina (`weekly_ad_break_day` per store); English ad
  only. About 700 items per store, about 230 of them BOGO.
- `search` and `category` serve 48 items per page, `orderAhead` 60.
  Products are keyed by Publix item code: Publix does not publish UPCs,
  ingredients, allergens or reviews online.
- `coupons()` lists the store's digital coupons; nothing is clipped and no
  account is used. No cart or ordering.

```typescript
// Find a store: store_id feeds every other call.
const st = (await client.publix.stores({ zip: "33101", limit: 5 })) as any;
const storeId = st.data.stores[0].store_id;
console.log(storeId, st.data.stores[0].name, st.data.stores[0].weekly_ad_break_day);

// This week's ad at that store: BOGO, sale prices, multi-buys.
const ad = (await client.publix.weeklyAd({ store_id: storeId, bogo_only: true })) as any;
console.log(ad.data.ad.start_date, ad.data.ad.end_date, ad.data.count);
for (const i of ad.data.items.slice(0, 5)) console.log(i.title, i.savings_text, i.deal_type, i.price);

// Search: price is a number only when Publix shows one.
const res = (await client.publix.search({ query: "chicken", store_id: storeId, on_sale: true })) as any;
for (const p of res.data.items.slice(0, 5)) console.log(p.item_code, p.title, p.aisle, p.price, p.price_text, p.promo);

// Pub Subs with this store's prices, a product with nutrition, savings across feeds.
const subs = (await client.publix.orderAhead({ store_id: storeId })) as any;
const sub = (await client.publix.product({ item_code: "90355", store_id: storeId })) as any;
const hits = (await client.publix.savingsSearch({ query: "coffee", store_id: storeId })) as any;
console.log(subs.data.items[0].price, sub.data.nutrition, hits.data.items.map((h: any) => h.saving_type));
```

Every call raises the request timeout to `PUBLIX_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged. An unknown item
code or store id is a charged 404.

### [IKEA](https://scavio.dev/docs/ikea-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

IKEA product data across 55 markets: IKEA prices by country for one article
number, search, product detail, reviews, categories, deal lists, stores,
stock by store, bulk item lookup and As-is (second-hand) offers. Twelve
endpoints on `client.ikea` (new in 0.57.0), 1 credit each: `search`,
`product`, `reviews`, `category`, `categories`, `deals`, `suggestions`,
`stores`, `stock`, `items`, `compare` and `asIs`. `compare` costs 1 credit
per market that answered.

- `country` is the market code (default `us`). `search` and `product` cover
  55 markets: the 50 ikea.com markets (us ca gb ie de at ch fr be nl dk se no
  fi ee lv lt pl cz sk hu hr si rs ro pt es it il ae sa kw qa bh om jo eg ma
  in my sg ph th jp kr au nz mx cl co) plus cn (ikea.cn), pr (Puerto Rico), do
  (Dominican Republic), es_islands (Canary and Balearic islands, with
  `island`) and is (Iceland). `category`, `deals`, `suggestions` and `items`
  serve the 50 ikea.com markets plus cn; `reviews`, `categories`, `stores`,
  `stock` and `compare` the 50 ikea.com markets; `asIs` us, gb, de, fr, se,
  jp, nl, es, it, pl, au, ch and at. Ukraine, Greece, Cyprus, Bulgaria, Hong
  Kong, Taiwan, Indonesia and Turkey are not available.
- `language` is one of the market's languages (ca en/fr, be nl/fr/en, ch
  de/fr/it/en, us en/es ...). Data comes in that language and prices in the
  market's own currency, never converted: on 2026-11-13 KALLAX 80275887 was
  EUR 49.99 in de and nl, EUR 59.99 in fr and SEK 599 in se.
- Some markets (us, ca, jp, au, kr, in, my, sg, ph ...) sell the same product
  under a different article number, so `found` is false there in `compare`.
- `reviews` returns the 20 most recent reviews the product page shows (no
  paging, sort or star filter). Ratings are what each market's site shows:
  many markets share one pool (KALLAX: 8,241 in Germany, Spain, Sweden),
  others have their own (France 2,760, Italy 1,887) and some show none
  (Estonia, Latvia, Lithuania, Israel, Iceland). `stock`
  is a level per store (in_stock_high, in_stock_low, out_of_stock), not a
  quantity.
- Puerto Rico, Dominican Republic and the islands return the first 40 search
  results only; franchise products (pr, do, es_islands, is) return basic
  detail. Pass article numbers as strings to keep leading zeros.

```typescript
// IKEA prices by country: one article number on up to 10 markets, each in its own currency.
const cmp = (await client.ikea.compare({ item_no: "80275887", countries: ["de", "fr", "se", "nl", "es", "it"] })) as any;
for (const m of cmp.data.markets) console.log(m.country, m.found, m.currency, m.price, m.previous_price, m.price_tag);

// Search one market, sorted; a full product with packaging and variants.
const res = (await client.ikea.search({ query: "kallax", country: "de", sort: "price_asc" })) as any;
for (const p of res.data.items.slice(0, 5)) console.log(p.item_no, p.name, p.type_name, p.price, p.price_tag);
const prod = (await client.ikea.product({ item_no: "20522046" })) as any;
console.log(prod.data.name, prod.data.price, prod.data.currency, prod.data.packaging.number_of_packages);

// Stock level (not a quantity) at one store, the 20 newest reviews, As-is offers.
const stock = (await client.ikea.stock({ item_nos: ["20522046", "20631663"], store_id: "399" })) as any;
console.log(stock.data.items.map((i: any) => [i.item_no, i.store_availability.status]));
const reviews = (await client.ikea.reviews({ item_no: "80275887", country: "de" })) as any;
const asIs = (await client.ikea.asIs({ store_id: "257" })) as any;
console.log(reviews.data.rating_count, asIs.data.total, asIs.data.offers[0].min_price);
```

Every call raises the request timeout to `IKEA_TIMEOUT` (120s), `product` and
`reviews` to `IKEA_PRODUCT_TIMEOUT` (180s: a product page can take up to about
100 seconds), and never lowers a longer client timeout; failed calls are not
charged. An unknown article number, category or store id is a charged 404.

### [Wayfair](https://scavio.dev/docs/wayfair-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Wayfair product data for wayfair.com, wayfair.ca (English or French),
wayfair.co.uk and wayfair.ie, plus Wayfair's US sites AllModern, Birch Lane,
Joss & Main and Perigold. Four endpoints on `client.wayfair` (new in 0.58.0),
1 credit each: `search`, `product`, `category` and `deals`.

- `country` is the market (default `us`, `ca`, `gb`, `ie`); `language` is
  `en` or `fr` on `ca`; `site` picks a US banner site (allmodern, birchlane,
  jossandmain, perigold) on `search`, `product` and `category`. Wayfair no
  longer sells in Germany or Austria.
- Prices are numbers in the market's currency, never converted. `was_price`
  is Wayfair's strikethrough price: Wayfair's terms state it is the
  manufacturer's suggested price or the highest price Wayfair offered or sold
  the item at in the past, and its Sale label means a discount against a
  price in the previous 90 days. Wayfair shows no price history, so poll
  `price`, `sale_price`, `was_price` and `badge` to build one.
- Option choices carry no price: call `product` with `option_id` for each
  option's price and stock. `product` returns the 5 reviews the page shows
  plus the rating histogram and review summary (no review paging), and a
  delivery estimate for `zip` (us and ca only).
- Keyword pages return 30 results (category pages 48) and `total` is
  approximate. `brand` takes brand ids (`items[].brand.id`), not names.
  `deals` lists the current sale events; use `on_sale`, `closeout` or
  `open_box` on `search` or `category` for products.

```typescript
// Search, sorted and filtered; a keyword that matches a category says so in redirected_to.
const res = (await client.wayfair.search({ query: "office chair", sort: "price_asc", on_sale: true })) as any;
for (const p of res.data.items.slice(0, 5)) console.log(p.sku, p.name, p.price, p.was_price, p.price_label, p.badge);

// One product: price, was price, badge, 5 reviews and the delivery estimate for a ZIP.
const prod = (await client.wayfair.product({ sku: "W005006988", zip: "10001" })) as any;
console.log(prod.data.price, prod.data.was_price, prod.data.percent_off, prod.data.rating_histogram);
console.log(prod.data.delivery.map((d: any) => [d.name, d.date_min, d.text]));

// One option's price and stock, a category grid, another market, and the sale events.
const opt = (await client.wayfair.product({ sku: "W005006988", option_id: "1820607042" })) as any;
const cat = (await client.wayfair.category({ category_id: "413892", sort: "rating" })) as any;
const uk = (await client.wayfair.search({ query: "sofa", country: "gb" })) as any;
const events = (await client.wayfair.deals()) as any;
console.log(opt.data.price, cat.data.category.name, uk.data.currency, events.data.count);
```

Every call raises the request timeout to `WAYFAIR_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged. An unknown SKU
or category is a charged 404.

### [Ashley Furniture](https://scavio.dev/docs/ashley-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Ashley Furniture product data for ashleyfurniture.com, plus search and product
on Ashley's licensed storefronts in Canada, Mexico, the Philippines, Saudi
Arabia and Turkey. Six endpoints on `client.ashley` (new in 0.59.0):
`search`, `product`, `category`, `deals`, `stores` and `store`.

- `search` and `product` cost 2 credits on `us` (the default) and `mx` and 1
  credit on `ca`, `ph`, `sa` and `tr`; `category`, `deals`, `stores` and
  `store` are us only at 2 credits.
- Prices are numbers in the market's currency, never converted.
  `regular_price` is Ashley's own Regular Price, which Ashley's terms define
  as its highest advertised price in store and online, offered to customers
  using special long-term financing.
- Ashley prices vary by region and there is no ZIP input: every us answer
  returns `priced_for` (`zipcode`, `price_zone`), the ZIP and price zone
  Ashley priced that answer for, so two calls can come back priced for
  different zones and consecutive pages can overlap slightly.
- `product` returns the first 10 reviews the page shows plus the rating
  histogram, customer photos and Q&A (no review paging). Search facets are
  informational: filter with `category`.
- On the licensed storefronts `search` returns up to 10 matches (`tr` its
  first results page) with no paging or sort, and `product` takes `handle`
  (with `country`) or `url`, not `sku`.
- `deals` events are `black_friday` (default), `clearance` and `hot_buys`.
  `stores` takes `lat` and `lng` only (no ZIP or city lookup) and lists stores
  alphabetically; call `store` for the address, phone and hours.

```typescript
// Search (us): 48 per page, exact total, and the ZIP / price zone the answer was priced for.
const res = (await client.ashley.search({ query: "sofa", sort: "price_asc" })) as any;
console.log(res.data.total, res.data.priced_for);
for (const p of res.data.items.slice(0, 5)) console.log(p.sku, p.name, p.price, p.regular_price);

// One product: price vs Regular Price, stock, the first 10 reviews and the histogram.
const prod = (await client.ashley.product({ sku: "5950418" })) as any;
console.log(prod.data.price, prod.data.regular_price, prod.data.stock.status, prod.data.rating_histogram);

// A category grid with a facet filter, and the Black Friday deals.
const cat = (await client.ashley.category({ path: "furniture/living-room/sofas", filters: { facetUpholsteryDesign: "Chaise" } })) as any;
const deals = (await client.ashley.deals({ event: "black_friday" })) as any;
console.log(cat.data.total, deals.data.event_name, deals.data.total);

// Stores near a point, then one store's hours; a licensed storefront by handle.
const near = (await client.ashley.stores({ lat: 40.7506, lng: -73.9972, radius: 25 })) as any;
const store = (await client.ashley.store({ store_id: near.data.stores[0].store_id })) as any;
const mx = (await client.ashley.product({ handle: "cashton-sofa", country: "mx" })) as any;
console.log(store.data.phone, store.data.hours[0], mx.data.currency, mx.data.price);
```

Every call raises the request timeout to `ASHLEY_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged. An unknown item
number, category or store is a charged 404.

### [Maisons du Monde](https://scavio.dev/docs/maisonsdumonde-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Maisons du Monde (furniture and home decor) product data for nine storefronts.
Nine endpoints on `client.maisonsdumonde` (new in 0.60.0), 1 credit each:
`search`, `product`, `category`, `deals`, `reviews`, `stores`, `store`,
`availability` and `seller`.

- Markets (`country`, default `fr`) and languages (`language`, default the
  market's first): fr (French), be (French or Dutch), lu (French), nl (Dutch),
  de (German), es (Spanish), it (Italian), pt (Portuguese), all in EUR, and ch
  (French, German or Italian) in CHF. `search`, `product`, `category`, `deals`
  and `reviews` serve all nine; `stores`, `store` and `availability` serve fr,
  be, de, es, it, pt and ch (not nl or lu); `seller` and the `seller` /
  `sold_by` filters serve the marketplace markets fr, de, es and it.
- Prices are numbers in the market's currency, never converted, and can differ
  by market: measured on 2026-11-14 on about 170 discounted sofas, Luxembourg,
  the Netherlands, Germany, Spain, Italy and Portugal matched France on every
  item, Belgium differed on 19, and Switzerland is priced separately in CHF
  (round mirror 204172: 74.99, now 37.45 EUR on every euro market; 91.90, now
  45.95 CHF). Read each market you report. `was_price` is the
  crossed-out price shown next to a discount. Maisons du Monde shows no 30-day
  lowest price and no price history, so poll to track changes.
- Grids (search, category, deals, seller) are 40 per page with the exact
  total, sorted by relevance, price or rating; items carry `sold_by` (mdm or
  marketplace) but not the seller name (`product` has it). The German site does
  not sort keyword results, so a sorted search on `de` comes back in relevance
  order with a note.
- `reviews` are pooled across every market and shown translated into the
  request language, with cursor paging and no star filter; a product with no
  reviews is a charged 404.
- Store stock: `stores` (by postcode) for the store id, then `availability`
  (Maisons du Monde items only). Home delivery is a from-price per product and
  market (no postcode-exact cost). `deals` events are `black_friday` and
  `second_chance` (fr). No search suggestions.

```typescript
// Search: price next to the crossed-out price, and who sells each item.
const res = (await client.maisonsdumonde.search({ query: "table" })) as any;
for (const p of res.data.items.slice(0, 5)) console.log(p.id, p.name, p.price, p.was_price, p.sold_by);

// The same product in France and in Switzerland (CHF, German).
const fr = (await client.maisonsdumonde.product({ id: "204172" })) as any;
const ch = (await client.maisonsdumonde.product({ id: "204172", country: "ch", language: "de" })) as any;
console.log(fr.data.price, fr.data.was_price, ch.data.price, ch.data.currency);

// Black Friday, and reviews pooled across markets with cursor paging.
const bf = (await client.maisonsdumonde.deals({ country: "es" })) as any;
const rev = (await client.maisonsdumonde.reviews({ id: "186339", sort: "rating_asc" })) as any;
console.log(bf.data.total, rev.data.rating_histogram, rev.data.next_cursor);

// Stores near a postcode, then one item's stock at a store and the delivery from-price.
const near = (await client.maisonsdumonde.stores({ postcode: "75011" })) as any;
const stock = (await client.maisonsdumonde.availability({ id: "204172", store_id: near.data.stores[0].id })) as any;
console.log(stock.data.in_stock, stock.data.quantity, stock.data.delivery);
```

Every call raises the request timeout to `MAISONSDUMONDE_TIMEOUT` (120s) and
never lowers a longer client timeout; failed calls are not charged, a
not-found is charged.

### [Trendyol](https://scavio.dev/docs/trendyol-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Trendyol (Turkey's largest online marketplace) and its international
storefronts: 35 markets. Twelve endpoints on `client.trendyol` (new in
0.61.0), 1 credit each: `search`, `product`, `category`, `brand`, `reviews`,
`questions`, `seller`, `deals`, `coupons`, `rankings`, `suggestions` and
`delivery`.

- Markets (`country`, default `tr`) and languages (`language`, default the
  market's first): tr (TRY; tr, en or ar), de and at (EUR; de), fr, be, hr,
  dk, ee, fi, it, lv, lt, nl, pt, si, es, se and lu (EUR; en), bg (EUR; bg or
  en), gr (EUR; el or en), sk (EUR; sk or en), cz (CZK; cs or en), hu (HUF; hu
  or en), pl (PLN; pl or en), ro (RON; ro or en), rs (RSD; sr or en), ua (UAH;
  uk or en), md (MDL; ro or en), ae (AED; en or ar), sa (SAR; ar or en), qa,
  kw, om and bh (QAR, KWD, OMR, BHD; ar or en) and az (AZN; tr). `deals` and
  `coupons` are tr only; `rankings` is not on the 15 English-language EU
  storefronts, which have no ranking lists; `delivery`'s `city_id` /
  `district_id` are tr only (Istanbul 133, Sisli 54; there is no city list).
- `product` returns the `buy_box` seller and `other_sellers`: every other
  seller's price, seller score (out of 10), badges and lowest-price badge.
  Trendyol's developer FAQ says the buy box is chosen by algorithm metrics,
  not price alone, so compare the two rather than assuming the buy box is the
  lowest price.
- The international storefronts have their own price lists, not a currency
  conversion of the Turkish price (measured on 2 products on 2026-11-15), and
  their items are sold by Trendyol itself or by other sellers (check `buy_box`
  and `other_sellers`).
- `lowest_price_badge` is the site's "lowest price of the last N days" tag (7,
  10, 14, 30 or 90 days): a day count, not a numeric 30-day lowest price.
  There is no price history, so poll to track changes.
- Grids (search, category, brand, deals, seller products) are 36 per page, at
  most 138 pages; `total` stops at 100,000 (`total_capped`). Sponsored cards
  are flagged `sponsored`, kept, and repeat across pages. Search cards give
  favourites and orders as the site's rounded text.
- Coupons belong to each seller's listing: the buy box often has none while
  another seller has some, so pass `seller_id` from `other_sellers`.
- Reviews carry the site's masked author only; no seller e-mail, tax number or
  address is returned.

```typescript
// One product: the buy-box seller and every other seller's price and score.
const p = (await client.trendyol.product({ content_id: 975557855 })) as any;
console.log(p.data.buy_box.seller.name, p.data.buy_box.seller.score, p.data.buy_box.price, p.data.currency);
for (const o of p.data.other_sellers) console.log(o.seller.name, o.seller.score, o.price, o.lowest_price_badge);

// Search: 36 per page, sponsored cards flagged.
const res = (await client.trendyol.search({ query: "telefon", sort: "price_asc" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.count, res.data.sponsored_count);

// Reviews, coupons on one listing, a top-100 list and a delivery estimate.
const rev = (await client.trendyol.reviews({ content_id: 975557855, sort: "newest" })) as any;
const cp = (await client.trendyol.coupons({ content_id: 1164743007 })) as any;
const top = (await client.trendyol.rankings({ category_id: 56 })) as any;
const dl = (await client.trendyol.delivery({ content_id: 975557855, city_id: 133, district_id: 54 })) as any;
console.log(rev.data.rating_histogram, cp.data.coupons, top.data.items[0], dl.data.listings[0].delivery);
```

Every call raises the request timeout to `TRENDYOL_TIMEOUT` (120s) and never
lowers a longer client timeout; failed calls are not charged, a not-found is
charged.

### [Mercado Libre](https://scavio.dev/docs/mercadolibre-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Five endpoints, new in 0.21.0: `reviews` costs 1 credit, the other four 2. The
`best-sellers` endpoint is `bestSellers()`. Mexico (`mx`), Brazil (`br`,
Mercado Livre), Argentina (`ar`) and Colombia (`co`); prices come back in MXN,
BRL, ARS or COP. Chile is not supported. Docs: [search](https://scavio.dev/docs/mercadolibre-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [product](https://scavio.dev/docs/mercadolibre-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [reviews](https://scavio.dev/docs/mercadolibre-reviews?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [questions](https://scavio.dev/docs/mercadolibre-questions?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [best sellers](https://scavio.dev/docs/mercadolibre-best-sellers?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme); overview at the [Mercado Libre API](https://scavio.dev/mercadolibre-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) page.

```typescript
// Keyword search: about 48 rows per page, up to 42 pages.
const found = await client.mercadolibre.search({
  country: "mx",
  query: "iphone 15",
  condition: "new",
  free_shipping: true,
  sort: "price_asc",       // relevance (default), price_asc or price_desc
});

// A seller's catalogue: by numeric seller_id (filters and paging work), or by
// nickname (first page, unfiltered, plus the seller_id).
await client.mercadolibre.search({ country: "mx", seller_id: "527927603", min_discount: 20 });
await client.mercadolibre.search({ country: "mx", seller_nickname: "MERCADOLIBRE ELECTRONICA_MX" });

// One product or listing: buy-box seller with reputation, variations, star
// distribution, specs. Exactly one of url, product_id or item_id.
await client.mercadolibre.product({ product_id: "MLM1027172667" });

// Reviews, 15 per page, optionally by star rating (1 credit).
await client.mercadolibre.reviews({ product_id: "MLM1027172667", rating: 1 });

// Buyer questions with the seller's answers; page with next_offset.
await client.mercadolibre.questions({ item_id: "MLM3571336480" });

// Top 20 best sellers in a category (mx, ar or co; not Brazil).
await client.mercadolibre.bestSellers({ country: "mx", category_id: "MLM1055" });
```

A query reaches about 2,000 results (42 pages of 48), so slice by price range,
condition or seller to go further. Units sold are lower bounds
(`sold_quantity_min`, e.g. "+1000 vendidos"), not exact counts, and sort is
relevance or price only. Search rows carry `brand`, `rating` and `review_count`
for organic listings; most sponsored rows return `review_count: null`.
Mercado Libre may narrow a query to a category, brand
or line on its own, and Brazil and Argentina may auto-apply a "new" condition;
`auto_applied_filters` lists what it applied. `product` returns only the
buy-box seller. Reviews translated into the site's language keep
`original_text`. Questions carry answer dates but no question dates. A
zero-result search is an empty, billed page; an unknown product, item or seller
nickname, or a listing with no public questions, is a billed 404.

### [KaBuM!](https://scavio.dev/docs/kabum-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

KaBuM! (kabum.com.br, the Brazilian computer and electronics retailer):
keyword search and category listings (up to 100 a page, 5 sorts, facets) with
the card price, the Pix price (Pix is Brazil's instant payment) and the
running offer with its units left; the department and category tree; one
product with its spec sheet and, for a marketplace item, the seller's business
name, CNPJ and score; shipping options and dates to a CEP (a Brazilian postal
code); reviews with KaBuM!'s own summary (no reviewer names); and the Black
Friday and standing offers campaigns. Prices in BRL as shown to a visitor who
is not signed in, never a Prime price. 7 endpoints on `client.kabum` (new in
0.103.0): `search`, `category`, `categories`, `product`, `shipping`,
`reviews`, `offers`. See the [KaBuM! API
page](https://scavio.dev/kabum-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.kabum.search({ query: "cadeira gamer" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.price, it.cash_price, it.list_price, it.stock);
const deals = (await client.kabum.offers({ campaign: "blackfriday" })) as any;
console.log(deals.data.campaign.name, deals.data.campaign.ends_at);
for (const it of deals.data.items.slice(0, 5)) console.log(it.name, it.cash_price, it.offer_units_left, it.ends_at);
```

Every call raises the request timeout to `KABUM_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Magazine Luiza](https://scavio.dev/docs/magalu-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Magazine Luiza (magazineluiza.com.br, Magalu, the Brazilian retailer and
marketplace): keyword search, category and deal listings (40 a page, 8 sorts,
brand, seller, price, rating and attribute filters) with the price, the Pix
price (Pix is Brazil's instant payment), the coupon, the deal end time and the
seller; one product with installments, coupons, the seller's business data,
variants, specs and questions; reviews (no reviewer names); search
suggestions; Magalu stores by state and city; and one store with its address
and phone. Prices in BRL; shipping by CEP and store stock are not published. 8
endpoints on `client.magalu` (new in 0.103.0): `search`, `category`, `deals`,
`product`, `reviews`, `suggestions`, `stores`, `store`. See the [Magazine
Luiza API
page](https://scavio.dev/magalu-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.magalu.search({ query: "geladeira frost free" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.title, it.price, it.pix_price, it.coupon, it.deal_ends_at, it.seller.name);
const item = (await client.magalu.product({ product_id: "238058800" })) as any;
console.log(item.data.title, item.data.price, item.data.pix_price, item.data.pix_discount_percent);
console.log(item.data.best_installment.description, item.data.seller.name, item.data.coupons);
```

Every call raises the request timeout to `MAGALU_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Casas Bahia](https://scavio.dev/docs/casasbahia-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Casas Bahia (casasbahia.com.br) and its Extra (extra.com.br) and Ponto
(pontofrio.com.br) storefronts, chosen with site: keyword search and category
listings (20 a page, 5 sorts, facet filters, own-store filter) with brand,
rating and status; list items carry no prices, so read product with an item's
sku; one product with the price, the Pix price (Pix is Brazil's instant
payment), installment plans and every seller's offer, specs, dimensions and
the page's reviews and questions; and the category menu. Prices in BRL. 4
endpoints on `client.casasbahia` (new in 0.103.0): `search`, `category`,
`product`, `categories`. See the [Casas Bahia API
page](https://scavio.dev/casasbahia-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.casasbahia.search({ query: "geladeira frost free", site: "casasbahia" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.sku, it.title, it.brand, it.status); // list items carry no prices
const item = (await client.casasbahia.product({ sku: "55066339" })) as any;
console.log(item.data.name, item.data.price, item.data.pix_price, item.data.offer_count);
for (const s of item.data.sellers) console.log(s);
```

Every call raises the request timeout to `CASASBAHIA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Buscape](https://scavio.dev/docs/buscape-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Buscape and Zoom (buscape.com.br, zoom.com.br, Brazil's price comparison
sites; one catalog, chosen with site): keyword search, category and deal
listings with each product's lowest price and stores; one product with its
specs, the editors' pros and cons and store reviews (no reviewer names); every
store's offer for a product with cash and installment prices; up to 12 months
of the daily lowest price; the current lowest price; the campaign landing
pages; a store's coupons; search suggestions; and shipping estimates to a CEP
(a Brazilian postal code). Prices in BRL; store and coupon links are not
returned. 12 endpoints on `client.buscape` (new in 0.103.0): `search`,
`category`, `categories`, `product`, `offers`, `priceHistory`, `lowestPrice`,
`deals`, `dealLanding`, `store`, `suggestions`, `shipping`. See the [Buscape
API
page](https://scavio.dev/buscape-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const offers = (await client.buscape.offers({ product_id: "13994006", sort: "price_asc" })) as any;
console.log(offers.data.total, offers.data.store_count, offers.data.best_offer.price);
for (const o of offers.data.offers.slice(0, 5)) console.log(o.store.name, o.price, o.installment_total, o.stock);
const hist = (await client.buscape.priceHistory({ product_id: "12755140" })) as any;
console.log(hist.data.lowest.price, hist.data.lowest.date, hist.data.latest.price);
for (const p of hist.data.points.slice(-7)) console.log(p.date, p.price);
```

Every call raises the request timeout to `BUSCAPE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Drogasil and Droga Raia](https://scavio.dev/docs/rdsaude-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Drogasil and Droga Raia (drogasil.com.br, drogaraia.com.br, the pharmacy
chains of RD Saude, chosen with site): keyword, product code or EAN search,
category and deal listings (Oferta do Dia, % Especial, coupons, Black Friday)
with the price, list price and discount; the category tree; one product with
its variants and kits; prices for up to 48 product codes in one call; store
pickup yes or no for up to 5 product x store checks; stores near a CEP (a
Brazilian postal code) or by state, city and services; reviews with the site's
own summary (no reviewer names); and search suggestions. Regulatory flags are
returned exactly as the site gives them. Prices in BRL, the site's default
online price. 11 endpoints on `client.rdsaude` (new in 0.103.0): `search`,
`category`, `categories`, `product`, `prices`, `storeAvailability`, `stores`,
`storesSearch`, `reviews`, `deals`, `suggestions`. See the [Drogasil and Droga
Raia API
page](https://scavio.dev/rdsaude-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rdsaude.search({ query: "protetor solar" })) as any;
console.log(res.data.site_name, res.data.total, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.brand, it.price, it.list_price, it.in_stock);
const pickup = (await client.rdsaude.storeAvailability({ skus: ["38155"], store_ids: ["200", "210"], site: "drogaraia" })) as any;
for (const sku of pickup.data.skus) console.log(sku.name, sku.stores.map((s: any) => [s.store_id, s.pickup_available]));
```

Every call raises the request timeout to `RDSAUDE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Leroy Merlin](https://scavio.dev/docs/leroymerlin-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Leroy Merlin (the home improvement retailer) in Brazil, Italy, Spain,
Portugal, Poland, Romania and France (country br, it, es, pt, pl, ro or fr):
keyword search (not France) and category listings with the price, original
price and promotion; one product with its specs, deliveries and marketplace
offers; exact store units with the aisle (Brazil only); stores and one store
with its hours; reviews (no reviewer names); and, for Brazil, shipping quotes
to a CEP (a Brazilian postal code), CEP lookup, the 28 price regions and the
department tree; search suggestions (it, es, pt, pl) and the Italian offers
listing. Brazil prices are set per region (region required). European listings
carry full details for the products the page shows in full and the rest as
ids. Prices in BRL, EUR, PLN or RON. 13 endpoints on `client.leroymerlin` (new
in 0.103.0): `search`, `category`, `product`, `storeStock`, `stores`, `store`,
`reviews`, `shipping`, `cep`, `regions`, `categories`, `suggestions`,
`offers`. See the [Leroy Merlin API
page](https://scavio.dev/leroymerlin-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: billed on what the request spent in its market: 1 credit in Brazil,
Italy and Romania (Italian product and category pages 2), 2 in Spain, Portugal
and Poland, 5 in France. `credits_used` in the response is what was charged.

```typescript
const res = (await client.leroymerlin.search({ country: "br", query: "furadeira", region: "grande_sao_paulo" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const p of res.data.products.slice(0, 5)) console.log(p.id, p.name, p.price, p.original_price, p.unit, p.in_stock);
const stock = (await client.leroymerlin.storeStock({ country: "br", id: "85277934", region: "rio_de_janeiro" })) as any;
console.log(stock.data.unit, stock.data.total_units, stock.data.in_stock_count);
for (const st of stock.data.stores) console.log(st.name, st.units, st.aisle, st.pickup_in_store);
```

Every call raises the request timeout to `LEROYMERLIN_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Natura](https://scavio.dev/docs/natura-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Natura (the Brazilian beauty brand of Natura &Co) on its own storefronts in
Brazil, Argentina, Chile, Colombia, Mexico and Peru (country br, ar, cl, co,
mx or pe): keyword search, category and Black Friday campaign listings (up to
100 a page, the market's own sorts, the site's refinements and a price range)
with the sale price, the struck-through price and the discount; the category
menu; one product with every shade's price and stock flag, installments, kit
contents, ingredients and the rating with the 3 latest reviews (no reviewer
names); search suggestions; and the Natura stores in Brazil by state, city,
CEP prefix (a CEP is a Brazilian postal code) and store type. Prices in each
market's currency as shown to a visitor who is not signed in (no consultant or
regional prices). 7 endpoints on `client.natura` (new in 0.103.0): `search`,
`category`, `categories`, `product`, `suggestions`, `stores`, `deals`. See the
[Natura API
page](https://scavio.dev/natura-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.natura.search({ query: "perfume" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.discount_percent);
const item = (await client.natura.product({ product_id: "NATBRA-194225" })) as any;
console.log(item.data.name, item.data.price, item.data.list_price, item.data.in_stock, item.data.low_stock);
for (const s of item.data.shades) console.log(s.shade, s.price, s.in_stock);
```

Every call raises the request timeout to `NATURA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [O Boticario and Eudora](https://scavio.dev/docs/boticario-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

O Boticario and Eudora (boticario.com.br, eudora.com.br, the beauty brands of
Grupo Boticario, chosen with brand): keyword search, category and deal
listings (Beauty Week, the site's Black Friday event, and the promotions hub;
36 a page, 7 sorts, product brand, line, category, rating, price and facet
filters) with the card price, the Pix price (Pix is Brazil's instant payment),
the was price, deal badges and each item's countdown end; the category menu;
each campaign's dates and coupon codes from the promotions conditions page;
one product by slug, link or SKU with its online stock count, every shade and
size, kit contents and the review summary; current prices for up to 10 SKUs;
reviews by SKU or for every shade together (no reviewer names); pickup stores
near a CEP (a Brazilian postal code); a product's delivery options at a CEP
and whether store pickup is offered there; and search suggestions. Prices in
BRL. 11 endpoints on `client.boticario` (new in 0.103.0): `search`,
`category`, `categories`, `deals`, `promotions`, `product`, `prices`,
`reviews`, `stores`, `pickup`, `suggestions`. See the [O Boticario and Eudora
API
page](https://scavio.dev/boticario-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `search`, `category`, `categories`, `deals`,
`promotions` and `product` 2 when the page needs a second route; `prices` 1
per 5 SKUs. `credits_used` in the response is what was charged.

```typescript
const res = (await client.boticario.search({ query: "perfume" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.pix_price, it.was_price, it.badges);
const prices = (await client.boticario.prices({ skus: ["B01863", "B48734", "B2022081233"] })) as any;
for (const it of prices.data.items) console.log(it.sku, it.found, it.price, it.was_price, it.pix_price);
const quote = (await client.boticario.pickup({ cep: "01310-100", sku: "B2022081233" })) as any;
console.log(quote.data.click_and_collect, quote.data.delivery.map((d: any) => [d.description, d.shipping_cost]));
```

Every call raises the request timeout to `BOTICARIO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Centauro](https://scavio.dev/docs/centauro-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Centauro (centauro.com.br, the sporting-goods retailer of Grupo SBF): keyword
search, category and deal listings (Black Friday, outlet, Mega Oferta; 36 a
page, 4 sorts, filtered by brand, size, gender, sport, store, sold-by and any
facet) with the price, list price, discount, the Pix price (Pix is Brazil's
instant payment) where the site shows one and the other colours; one product
(model + colour) with every size's sku, EAN, price, stock flag and seller;
delivery options and store pickup for one size to a CEP (a Brazilian postal
code), with each nearby store's stock flag and pickup time; stores near a CEP;
and search suggestions. Prices in BRL; stock flags, not unit counts. 7
endpoints on `client.centauro` (new in 0.103.0): `search`, `category`,
`deals`, `product`, `freight`, `stores`, `suggestions`. See the [Centauro API
page](https://scavio.dev/centauro-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.centauro.search({ query: "tenis corrida" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.currency);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.discount_percent, it.pix_price);
const item = (await client.centauro.product({ product_id: "9976EA51" })) as any;
for (const s of item.data.sizes.slice(0, 5)) console.log(s.size, s.sku, s.price, s.in_stock, s.seller.name);
const fr = (await client.centauro.freight({ sku: "9976EA510375", cep: "01310-100" })) as any;
for (const o of fr.data.delivery_options) console.log(o.type, o.label, o.cost, o.estimated_text);
for (const st of fr.data.stores.slice(0, 5)) console.log(st.name, st.in_store_stock, st.pickup_text);
```

Every call raises the request timeout to `CENTAURO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Enjoei](https://scavio.dev/docs/enjoei-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Enjoei (enjoei.com.br, Brazil's second-hand fashion marketplace): keyword
search and category listings (30 a page, paged by cursor, 4 sorts, filtered by
brand, clothing, waist and shoe size, price, condition, listing age, store
kind and discount) with the price, the price before the seller's discount,
condition, size and the free-shipping flag; the category tree; one listing
with its make-an-offer range, installments, sizes, brand, condition and
photos; a seller's shop with its counters, rating and on-time delivery
history; a shop's listings on sale, its sold listings (up to 50 pages, no sold
date) and its buyer reviews (no reviewer names); and search suggestions.
Sellers appear by @handle only (no names, avatars or cities). Prices in BRL as
shown to a visitor who is not signed in; no shipping quotes (they need a
signed-in buyer) and no colour filter (put the colour in the query). 9
endpoints on `client.enjoei` (new in 0.104.0): `search`, `category`,
`categories`, `product`, `shop`, `shopListings`, `shopSold`, `shopReviews`,
`suggestions`. See the [Enjoei API
page](https://scavio.dev/enjoei-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.enjoei.search({ query: "vestido farm" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.id, it.title, it.price, it.original_price, it.condition, it.size, it.shipping.free);
const more = (await client.enjoei.search({ query: "vestido farm", cursor: res.data.next_cursor })) as any;
const item = (await client.enjoei.product({ product_id: "153252795" })) as any;
console.log(item.data.title, item.data.price, item.data.list_price, item.data.offer.min_price, item.data.installments_text);
const shop = (await client.enjoei.shop({ handle: "utstore" })) as any;
console.log(shop.data.counters.sold, shop.data.rating, shop.data.review_count, shop.data.average_shipping_time);
```

Every call raises the request timeout to `ENJOEI_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Atacadao](https://scavio.dev/docs/atacadao-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Atacadao (atacadao.com.br, the Brazilian cash-and-carry wholesale chain of
Grupo Carrefour Brasil): keyword search and category listings at the store you
choose (up to 100 a page, 8 sorts, filtered by category, brand, price,
collection and any facet) with the unit price, every quantity tier (the price
drops at 3+ or 6+ units, for example), the case size and the bulk unit price;
one product by sku, EAN, product id, slug or link, priced at one store; the
filter values with the store's own counts; search suggestions and top
searches; the department tree; pickup stores near a CEP (a Brazilian postal
code) or a point; the store directory by state and city with hours and
services; one store in full; and a store's current flyers (linked as PDFs, not
opened). Without a store_id, prices are those of the site's default store
(Vila Maria, Sao Paulo; priced_store_id says which). Prices in BRL; no stock
units, reviews or price history, and the business (CNPJ) channel is not
covered. 10 endpoints on `client.atacadao` (new in 0.104.0): `search`,
`category`, `product`, `storesNear`, `stores`, `store`, `flyers`, `facets`,
`suggestions`, `categories`. See the [Atacadao API
page](https://scavio.dev/atacadao-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.atacadao.search({ query: "arroz", store_id: "atacadaobr340" })) as any;
console.log(res.data.total, res.data.priced_store_id);
for (const it of res.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.bulk_unit_price, it.units_per_box, it.price_tiers);
const item = (await client.atacadao.product({ ean: "7896079431158", store_id: "atacadaobr340" })) as any;
console.log(item.data.name, item.data.available_at_store, item.data.price, item.data.price_tiers);
const near = (await client.atacadao.storesNear({ cep: "01310-100" })) as any;
for (const st of near.data.stores.slice(0, 5)) console.log(st.store_id, st.name, st.distance_km, st.address.city);
```

Every call raises the request timeout to `ATACADAO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Carrefour Brasil](https://scavio.dev/docs/carrefourbr-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Carrefour Brasil (carrefour.com.br: the Mercado grocery site and the www
marketplace, chosen with site): keyword or EAN search, category and collection
listings (15 a page, up to 50 pages, 8 sorts, facet filters and a price range)
with the price, list price, single-payment price, discount, seller and
availability flag; one product with every seller's offer, payment-method
prices (such as the Carrefour card or Pix, Brazil's instant payment),
promotions, specs and variants; delivery and pickup options for one item to a
CEP (a Brazilian postal code); the pickup stores by state and city; search
suggestions and top searches; the coupon page; and the department menu. On
Mercado a CEP or store gives that region's prices and assortment, otherwise
the site's default prices; www prices are national. Prices in BRL;
availability flags, not unit counts. Separate from the `carrefour` namespace
(Carrefour France). 9 endpoints on `client.carrefourbr` (new in 0.104.0):
`search`, `category`, `collection`, `product`, `delivery`, `stores`,
`suggestions`, `coupons`, `categories`. See the [Carrefour Brasil API
page](https://scavio.dev/carrefourbr-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.carrefourbr.search({ query: "arroz", cep: "01310-100" })) as any;
console.log(res.data.total, res.data.price_scope, res.data.region.cep);
for (const it of res.data.items.slice(0, 5)) console.log(it.item_id, it.name, it.price, it.list_price, it.spot_price, it.discount_percent, it.seller.name);
const item = (await client.carrefourbr.product({ item_id: "1972" })) as any;
console.log(item.data.name, item.data.ean, item.data.price, item.data.price_scope);
for (const o of item.data.payment_offers) console.log(o.name, o.discount_percent, o.price);
const dl = (await client.carrefourbr.delivery({ item_id: "1972", cep: "01310-100" })) as any;
for (const o of dl.data.options) console.log(o.channel, o.name, o.price, o.estimate);
```

Every call raises the request timeout to `CARREFOURBR_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Terabyteshop](https://scavio.dev/docs/terabyte-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Terabyteshop (terabyteshop.com.br, Brazil's PC-parts store): keyword search
(up to 100 a page; the site's search ignores sorting, so Scavio sorts the
returned page) and category, brand and deal listings (black_friday, open_box
or free_shipping; 30 a page, in the site's order or by price, filtered by
sub-category and spec attributes) with the card price, the Pix price (Pix is
Brazil's instant payment), the list price, installments, units sold and the
running offer; one product with every card plan, warranty, specs, the running
deal's units left and the 5 newest reviews; a product's reviews, 5 a page (no
reviewer names); the active coupons, one category's coupons or one code with
the products it covers; the top search terms; and the Full Custom PC builder:
its platforms, each platform's component groups and each group's options with
availability per distribution center (builder prices are the builder's own and
can differ from the product page). Prices in BRL; no shipping quotes, stores
or stock unit counts (availability flags, units sold and a deal's units left
instead). 9 endpoints on `client.terabyte` (new in 0.105.0): `search`,
`product`, `reviews`, `category`, `brand`, `deals`, `coupons`,
`trendingSearches`, `pcBuilder`. See the [Terabyteshop API
page](https://scavio.dev/terabyte-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.terabyte.search({ query: "rtx 5060" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.pix_price, it.list_price, it.units_sold, it.available);
const item = (await client.terabyte.product({ product_id: "41251" })) as any;
console.log(item.data.name, item.data.price, item.data.pix_price, item.data.installment.count, item.data.installment.amount);
console.log(item.data.offer.campaign, item.data.offer.units_left, item.data.availability);
const opts = (await client.terabyte.pcBuilder({ platform_id: "18613", group_id: "21065" })) as any;
for (const o of opts.data.options) console.log(o.product_id, o.name, o.pix_price, o.availability_by_distribution_center);
```

Every call raises the request timeout to `TERABYTE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Cobasi](https://scavio.dev/docs/cobasi-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Cobasi (cobasi.com.br, the Brazilian pet store of Grupo Petz Cobasi): keyword
search, category, brand and deals listings (20 a page, up to page 50; search
narrowed by any facet such as brand, size, age or flavour) with the price, the
regular price and every SKU (size); one product with each SKU's EAN, price,
installments and price per kg, plus the subscription (Compra Programada) price
and frequencies only when the product can be subscribed; reviews and shopper
questions with Cobasi's answers, 4 a page (no reviewer or asker names); pickup
and delivery for one SKU at a CEP (a Brazilian postal code): the nearby stores
that can hand it over and the delivery options with cost and time; search
suggestions; the store directory (about 250 stores) by state and city; and one
store's hours and services. Prices in BRL; availability is a pickup / delivery
flag, not a unit count; no Pix prices, per-store prices or marketplace
sellers. 11 endpoints on `client.cobasi` (new in 0.105.0): `search`,
`category`, `brand`, `deals`, `product`, `reviews`, `questions`,
`availability`, `suggestions`, `stores`, `store`. See the [Cobasi API
page](https://scavio.dev/cobasi-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.cobasi.search({ query: "ração golden" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.skus.map((s: any) => s.name));
const item = (await client.cobasi.product({ product_id: "3934097" })) as any;
for (const s of item.data.skus) console.log(s.sku_id, s.name, s.price, s.list_price, s.can_subscribe, s.subscription_price, s.price_per_measure);
const av = (await client.cobasi.availability({ sku_id: "934097", cep: "01310-100" })) as any;
console.log(av.data.pickup.available, av.data.pickup.store_count);
for (const o of av.data.delivery) console.log(o.name, o.price, o.estimate);
```

Every call raises the request timeout to `COBASI_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Netshoes](https://scavio.dev/docs/netshoes-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Netshoes (netshoes.com.br, Brazil's sporting-goods store, part of Magalu):
keyword search (100 a page) and list pages (45 a page; tenis-black-friday by
default) in the site's 7 sorts, filtered by any facet and a price range; one
product with every size's sku, EAN, card price, Pix price (Pix is Brazil's
instant payment; set where a Pix promotion applies) and every seller's offer;
every seller's offer for one size; the online stock count for one size and
seller (not a store count); delivery options for one size to a CEP (a
Brazilian postal code); reviews, 13 a page, by stars or with photos, and
shopper questions (no reviewer or asker names); the daily deal (Barato do Dia;
it carries no prices, send a product_id to product); a marketplace seller's
company details and rating; and the popular searches. The product price can
differ by a few reais from the buy-box price that shipping and inventory
return (the site refreshes it when the page opens). Prices in BRL. 11
endpoints on `client.netshoes` (new in 0.105.0): `search`, `list`, `product`,
`offers`, `inventory`, `shipping`, `reviews`, `questions`, `dailyDeal`,
`seller`, `popularSearches`. See the [Netshoes API
page](https://scavio.dev/netshoes-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.netshoes.search({ query: "tenis corrida" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.brand, it.price, it.list_price, it.discount_percent);
const item = (await client.netshoes.product({ product_id: "FBA-82XQ-006" })) as any;
for (const s of item.data.sizes) console.log(s.sku, s.size, s.available, s.price, s.pix_price, s.offer_count);
const inv = (await client.netshoes.inventory({ sku: "FBA-82XQ-006-38" })) as any;
console.log(inv.data.quantity, inv.data.in_stock, inv.data.seller.name);
const ship = (await client.netshoes.shipping({ sku: "FBA-82XQ-006-38", cep: "01310-100" })) as any;
for (const o of ship.data.options) console.log(o.type, o.cost, o.free, o.min_days, o.max_days);
```

Every call raises the request timeout to `NETSHOES_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Estante Virtual](https://scavio.dev/docs/estantevirtual-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Estante Virtual (estantevirtual.com.br, Brazil's used and new book
marketplace, part of Magalu): keyword search, category and list pages (44 a
page in the site's 6 sorts, filtered by used / new, author, publisher, year,
seller city, price and more) with each book's lowest price and used and new
copy counts; the book for an ISBN-10 or ISBN-13; one book with its
lowest-priced used and new copy and its reviews (no reviewer names); every
copy of a book on sale (up to 50 a page, by price, with the seller's own
condition notes; sellers adds each copy's seller); one copy; the delivery
quote for a copy to a CEP (a Brazilian postal code); a sebo or bookseller
(shop name, seller_type private or business, city and state only, rating and a
page of its catalogue), its catalogue and its buyer reviews; and the seller
directory by state and city. Prices in BRL; no search suggestions, questions,
stores, was price or Pix prices. 12 endpoints on `client.estantevirtual` (new
in 0.105.0): `search`, `isbn`, `book`, `copies`, `copy`, `shipping`, `seller`,
`sellerBooks`, `sellerReviews`, `sellers`, `category`, `list`. See the
[Estante Virtual API
page](https://scavio.dev/estantevirtual-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `copies` with `sellers` ceil((1 + copies) / 5) (10
copies = 3). `credits_used` in the response is what was charged.

```typescript
const res = (await client.estantevirtual.search({ query: "dom casmurro" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.kind, it.book_id, it.title, it.author, it.lowest_price, it.copies.used, it.copies.new);
const hit = (await client.estantevirtual.isbn({ isbn: "9788535914849" })) as any;
console.log(hit.data.book.book_id, hit.data.book.lowest_price, hit.data.listing_count);
const cp = (await client.estantevirtual.copies({ book_id: "017-4778-000-BK", condition: "used", page_size: 10 })) as any;
for (const c of cp.data.items) console.log(c.copy_id, c.price, c.year, c.has_invoice, c.condition_notes);
const quote = (await client.estantevirtual.shipping({ copy_id: "GME-2437-000", cep: "01310-100" })) as any;
for (const o of quote.data.options) console.log(o.service, o.cost, o.min_days, o.max_days);
```

Every call raises the request timeout to `ESTANTEVIRTUAL_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [C&A Brasil](https://scavio.dev/docs/cea-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

C&A Brasil (cea.com.br, the Brazilian arm of the C&A fashion chain): keyword
search, category, brand (the site's Marcas filter: C&A labels such as Clock
House or Yessica, and partner brands) and promotion collection listings (24 a
page, up to 50 pages deep, in the site's 8 sorts) with the lowest in-stock
price, the list price, the Pix price (Pix is Brazil's instant payment), the
best installment plan and every size with its own price and available_quantity
(the site's capped figure: a round 100, 10000 or 99999 means plenty, 0 none);
the filter values with product counts; search suggestions and top searches;
the department tree; one product by product id, size sku, slug or link with
each payment method's longest plan (e.g. C&A Pay), every size's seller and the
specifications; the delivery quote for one size at a CEP (a Brazilian postal
code): the delivery options with price and estimate, and the stores near the
CEP that can hand that size over; and the pickup points near a CEP, which
include third-party pickup lockers and counters (Clique Retire) next to the
C&A stores; and one product's customer reviews by product id, as the product
page shows them (up to 100 a page, newest or most helpful, positive, negative,
with photos or one star rating), with the star histogram, the size and colour
bought, fit answers, photos and the store's reply (reviewer names are never
returned; reviews can lag the page by up to 4 hours). Prices in BRL; promotion
collections are given by id only; no EAN or store unit counts. 11 endpoints on
`client.cea` (new in 0.106.0; `reviews` new in 0.107.0): `search`, `category`,
`brand`, `deals`, `facets`, `suggestions`, `categories`, `product`,
`shipping`, `stores`, `reviews`. See the [C&A Brasil API
page](https://scavio.dev/cea-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.cea.search({ query: "vestido" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.pix_price, it.sizes.map((s: any) => [s.size, s.available_quantity]));
const item = (await client.cea.product({ product_id: "4536055" })) as any;
for (const s of item.data.sizes) console.log(s.sku, s.size, s.available, s.price, s.seller.name);
const ship = (await client.cea.shipping({ sku: "6493983", cep: "01310100" })) as any;
for (const o of ship.data.delivery_options) console.log(o.name, o.price, o.estimate);
for (const st of ship.data.pickup_stores) console.log(st.name, st.distance_km, st.estimate);
const rv = (await client.cea.reviews({ product_id: "3700395", filter: "negative" })) as any;
console.log(rv.data.rating.average, rv.data.rating.histogram, rv.data.review_counts.negative);
for (const r of rv.data.reviews) console.log(r.rating, r.date, r.purchase_date, r.attributes, r.purchased);
```

Every call raises the request timeout to `CEA_TIMEOUT` (240s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Lojas Renner](https://scavio.dev/docs/renner-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Lojas Renner (lojasrenner.com.br, the Brazilian fashion retailer): keyword
search, category and product lists (by default the list of every discounted
product; 48 a page, pages 1-200, in the site's 8 sorts, filtered by refinement
ids for category, seller, brand, size, colour, gender and the states with
stock) with the price, the list price, the installment, the stock level (the
unit count the site lists for the product), the units sold in the last 15 days
as the site lists them and the seller (Lojas Renner or a partner store); one
product with the Cartão Renner plan next to other cards, the aggregate rating
and each size's availability flags (flags, not unit counts); price and stock
flags for one size; and the stores for a CEP's (a Brazilian postal code) city
or region (stores outside the CEP's state that the site returns are left out
and reported in a note); and one product's customer reviews by product id or
link, as the product page shows them (up to 100 a page, newest or most
helpful, positive, negative, with photos or one star rating), with size and
fit answers, photos and the store's reply (the store's average and count, no
star histogram; reviewer names are never returned; reviews can lag the page by
up to 4 hours). Prices in BRL; listings are slow at the source (usually 30-200
s); no shipping quotes or search suggestions. 7 endpoints on `client.renner`
(new in 0.106.0; `reviews` new in 0.107.0): `search`, `category`, `deals`,
`product`, `skuPrice`, `stores`, `reviews`. See the [Lojas Renner API
page](https://scavio.dev/renner-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.renner.search({ query: "camiseta" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.list_price, it.stock_level, it.sold_last_15_days, it.seller);
const item = (await client.renner.product({ product_id: "931758127" })) as any;
console.log(item.data.price, item.data.installments.store_card, item.data.installments.credit_card, item.data.rating, item.data.review_count);
for (const s of item.data.sizes) console.log(s.size, s.sku, s.available, s.omni_stock);
const one = (await client.renner.skuPrice({ product_id: "931758127", sku: "931758135" })) as any;
console.log(one.data.size, one.data.price, one.data.list_price, one.data.available, one.data.max_quantity);
const rv = (await client.renner.reviews({ product_id: "846044605", sort: "most_helpful" })) as any;
console.log(rv.data.total, rv.data.rating.average, rv.data.rating.count, rv.data.has_more);
for (const r of rv.data.reviews) console.log(r.rating, r.date, r.recommends, r.helpful_votes, r.photos.length);
```

Every call raises the request timeout to `RENNER_TIMEOUT` (300s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Pichau](https://scavio.dev/docs/pichau-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Pichau (pichau.com.br, Brazil's PC-parts store): keyword search, category,
brand and deal listings (black_friday, open_box or another campaign by slug;
36 a page, in the site's order, by price or by name, filtered by the listing's
own facets) with the card price, the Pix price (Pix is Brazil's instant
payment), the list price, installments, stock status, the running offer's end
time, units left and units sold, EAN and warranty (a keyword the site sends to
one of its categories returns that category's grid, with redirected_to); one
product with specs, MPN, EAN, NCM and the distribution center; the live
product page (slower, usually 30-160 s) with the live offer, the benchmark FPS
the site shows on PCs and a prebuilt PC's or kit's component list; reviews, 10
a page, by stars or with photos and videos (no reviewer names); every card
plan (Pichau discounts short card plans too); the active and upcoming coupons;
the category menu; and the search box suggestions (also 30-160 s). Prices in
BRL; no shipping quotes, stores, stock unit counts or PC builder. 11 endpoints
on `client.pichau` (new in 0.106.0): `search`, `category`, `brand`, `deals`,
`product`, `productLive`, `reviews`, `installments`, `coupons`, `categories`,
`suggestions`. See the [Pichau API
page](https://scavio.dev/pichau-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.pichau.search({ query: "rtx 5060" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.redirected_to);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.pix_price, it.list_price, it.stock_status, it.ean);
const item = (await client.pichau.product({ url_key: "placa-de-video-inno3d-geforce-rtx-5060-twin-x2-8gb-gddr7-128-bit-n50602-08d7-195071n-nac" })) as any;
console.log(item.data.name, item.data.pix_price, item.data.offer.ends_at, item.data.offer.units_left, item.data.offer.units_sold);
const live = (await client.pichau.productLive({ url_key: "pc-gamer-pichau-isis-vi-amd-ryzen-5-5500-geforce-rtx-5060-8gb-16gb-ddr4-ssd-m-2-480gb-57268" })) as any;
console.log(live.data.benchmark.overall_score, live.data.benchmark.games.map((g: any) => [g.title, g.full_hd_fps]));
for (const c of live.data.components) console.log(c.group, c.choice_count, c.selected?.name);
const plans = (await client.pichau.installments({ product_id: 61004, price: 3717.64 })) as any;
for (const p of plans.data.installments) console.log(p.count, p.amount, p.total, p.discount_percent);
```

Every call raises the request timeout to `PICHAU_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Dafiti](https://scavio.dev/docs/dafiti-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Dafiti (dafiti.com.br, the Brazilian fashion marketplace): keyword search (the
site matches loosely, so a search with no close match can still list related
products), department or category, brand and outlet listings (48 a page plus
the site's sponsored slots, in the site's 5 sorts) with the price, the list
price, the Pix price where the site shows one, the card price, the most
installments and whether a partner store sells it; one product by product_id,
sku or link with the seller by store name, the specs and every size with units
(exact from 0 to 10; above that the site gives more than 10, not a count) and
the delivery type (Dafiti's own stock, a partner store's stock delivered by
Dafiti, or sent by the partner store); and every size of one sku, faster than
product, for a stock check; and one product's customer reviews by sku (or
product_id or link, slower), as the product page shows them (up to 100 a page,
newest or most helpful, positive, negative, with photos or one star rating),
with the star histogram, size and comfort answers, photos and the store's
reply (reviewer names are never returned; reviews can lag the page by up to 4
hours). Prices in BRL; no shipping quotes or search suggestions. 7 endpoints
on `client.dafiti` (new in 0.106.0; `reviews` new in 0.107.0): `search`,
`category`, `brand`, `deals`, `product`, `sizes`, `reviews`. See the [Dafiti API
page](https://scavio.dev/dafiti-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.dafiti.search({ query: "vestido" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.sponsored_count);
for (const it of res.data.items.slice(0, 5)) console.log(it.sku, it.name, it.brand, it.price, it.list_price, it.card_price, it.marketplace);
const item = (await client.dafiti.product({ product_id: "15221282" })) as any;
console.log(item.data.availability, item.data.price, item.data.pix_price, item.data.seller.store_name);
for (const s of item.data.sizes) console.log(s.size, s.sku, s.units, s.more_than_10, s.delivery_type);
const sz = (await client.dafiti.sizes({ sku: "AS296SCU17ARY" })) as any;
console.log(sz.data.size_count, sz.data.sizes_in_stock);
const rv = (await client.dafiti.reviews({ sku: "SA232SHF08PKSX", rating: 1 })) as any;
console.log(rv.data.rating.histogram, rv.data.review_counts);
for (const r of rv.data.reviews) console.log(r.rating, r.title, r.date, r.store_reply);
```

Every call raises the request timeout to `DAFITI_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Riachuelo](https://scavio.dev/docs/riachuelo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Riachuelo (riachuelo.com.br, the Brazilian fashion retailer): keyword search,
category and campaign listings (24 a page, pages 1-500, in the site's 6 sorts,
filtered by the listing's own filters for size, colour, gender, subcategory,
brand and category group) with the price, the list price, the discount, the
promotion tag, the seller and every colour and size with its sold-out flag and
units, as the listing card carries them (the search total includes sold-out
products); by default the deals listing is a department's Black Friday page (a
seasonal page, so it changes or ends with the campaign), or any other campaign
page by path; and one product by sku or link with composition, attributes, the
rating summary and the reviews the product page itself shows (no reviewer
names). Prices in BRL; the product page lists no stock per size, and there are
no shipping quotes, store stock or search suggestions. 4 endpoints on
`client.riachuelo` (new in 0.106.0): `search`, `category`, `deals`, `product`.
See the [Riachuelo API
page](https://scavio.dev/riachuelo-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.riachuelo.search({ query: "vestido" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.sku, it.name, it.price, it.list_price, it.sold_out, it.variations.map((v: any) => [v.size, v.units]));
const item = (await client.riachuelo.product({ sku: "16519710" })) as any;
console.log(item.data.name, item.data.price, item.data.list_price, item.data.availability, item.data.rating.average, item.data.rating.count);
for (const r of item.data.reviews) console.log(r.rating, r.size, r.date, r.text);
const deals = (await client.riachuelo.deals({ department: "masculino" })) as any;
console.log(deals.data.campaign, deals.data.total);
```

Every call raises the request timeout to `RIACHUELO_TIMEOUT` (180s; `search`
`RIACHUELO_SEARCH_TIMEOUT`, 300s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged.

### [Petz](https://scavio.dev/docs/petz-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Petz (petz.com.br, the Brazilian pet store of Grupo Petz Cobasi): keyword
search, category, brand and deals listings (the Promoções page or one of its
themed collections, with no validity dates published; 20 a page, pages 1-50,
by relevance, price or newest; a search counts at most 1,000 products) with
the price, the list price, the Assinatura Petz subscription price, the Clubz
loyalty member price, stock_units (capped at 100, with stock_capped) and every
size or variant with its own price; one product by product_id or link with
specs, the rating summary, the 3 latest reviews (no reviewer names) and each
variant's prices and stock; and the store directory, about 270 stores with
address, phone, hours and whether online orders can be picked up there,
narrowed by state and city, plus one store by slug or link. Prices in BRL; no
per-store stock or prices, prices by CEP, review paging, search suggestions,
Pix prices, installments or shipping. 7 endpoints on `client.petz` (new in
0.106.0): `search`, `category`, `brand`, `deals`, `product`, `stores`,
`store`. See the [Petz API
page](https://scavio.dev/petz-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.petz.search({ query: "ração golden" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.price, it.subscription_price, it.clubz?.price, it.stock_units, it.stock_capped);
const item = (await client.petz.product({ product_id: "191628" })) as any;
console.log(item.data.name, item.data.price, item.data.list_price, item.data.rating.average, item.data.rating.count);
for (const v of item.data.variations) console.log(v.name, v.price, v.subscription_price, v.stock_units, v.available);
const stores = (await client.petz.stores({ state: "SP" })) as any;
for (const st of stores.data.stores.slice(0, 5)) console.log(st.name, st.address.city, st.pickup, st.hours);
```

Every call raises the request timeout to `PETZ_TIMEOUT` (300s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Global Industrial](https://scavio.dev/docs/globalindustrial-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Global Industrial (globalindustrial.com, the US industrial-equipment and MRO
supplier; Global Industrial Canada at globalindustrial.ca with `market: "ca"`,
prices in CAD): keyword, item number or part number search (up to 42 products
with the full total, optionally one brand; a keyword can land on a category or
a product page, and `landed_on` says which), a category by path (a leaf
category lists its products by product group), one brand's products, one
product by link, slug, item number or manufacturer part number, and the
clearance section. Every item carries the price of one selling unit, the pieces
in it, the per-piece unit price and the site's quantity breaks; a MAP-priced
item shows no price on the page ("See price in cart"), so its price fields are
null and `map_pricing` is true. `msrp` is not shown on the page and can sit
below the price. Results come in the site's own order (no sort), and reviews
and questions are not included. 5 endpoints on `client.globalindustrial` (new
in 0.108.0): `search`, `category`, `brand`, `product`, `clearance`. See the
[Global Industrial API
page](https://scavio.dev/globalindustrial-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.globalindustrial.search({ query: "nitrile gloves" })) as any;
console.log(res.data.landed_on, res.data.total, res.data.count);
for (const it of res.data.items.slice(0, 5)) console.log(it.item_number, it.name, it.price, it.package_quantity, it.unit_price, it.price_type, it.availability);
const item = (await client.globalindustrial.product({ item: "652508" })) as any;
console.log(item.data.name, item.data.price, item.data.unit_price, item.data.map_pricing);
for (const qb of item.data.quantity_breaks) console.log(qb.qty_start, qb.qty_end, qb.unit_price, qb.package_price);
const ca = (await client.globalindustrial.product({ item: "652508", market: "ca" })) as any;
console.log(ca.data.currency, ca.data.price);
```

Every call raises the request timeout to `GLOBALINDUSTRIAL_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [MSC Industrial Supply](https://scavio.dev/docs/msc-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

MSC Industrial Supply (mscdirect.com, the US metalworking and MRO distributor):
keyword, manufacturer part number or MSC# search and a category by navid (24 a
page, up to page 400, in MSC's 6 sorts) with the price as MSC shows it, the
quantity it is for (each, or per 100), a unit price computed by Scavio, the
minimum order quantity and the order multiple; one product by MSC# or link
with specifications, documents, compliance notices and the alternates MSC
lists; the Clearance Specials or Web Specials list; and MSC's distribution,
inventory and service locations (not pickup stores) with their published
business phone numbers, narrowed by type, state and country. Prices in USD as
shown to a visitor who is not signed in; review text, account pricing and
per-branch stock are not returned. 5 endpoints on `client.msc` (new in
0.108.0): `search`, `category`, `product`, `clearance`, `locations`. See the
[MSC Industrial Supply API
page](https://scavio.dev/msc-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.msc.search({ query: "drill bit", sort: "price" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.has_more);
for (const it of res.data.items.slice(0, 5)) console.log(it.msc_number, it.name, it.price_text, it.unit_price, it.minimum_order_quantity, it.order_multiple);
const item = (await client.msc.product({ msc_number: "00647354" })) as any;
console.log(item.data.name, item.data.price, item.data.price_per_quantity, item.data.unit_price, item.data.availability);
const locs = (await client.msc.locations({ state: "PA" })) as any;
for (const loc of locs.data.locations) console.log(loc.name, loc.types, loc.address.city);
```

MSC pages are slow: `search`, `category` and `product` raise the request
timeout to `MSC_SLOW_TIMEOUT` (300s), `clearance` and `locations` to
`MSC_TIMEOUT` (180s), and never lower a longer client timeout; failed calls and
refused inputs are not charged, a not-found is charged.

### [Zoro](https://scavio.dev/docs/zoro-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Zoro (zoro.com, the US online industrial and business supply store, part of
Grainger): keyword, part number or Zoro number search, a category, and one
brand's products (36 a page, up to page 100, in Zoro's order) with the price
of one selling unit, the pieces in it and the order-multiple price, labelled
as given by the page or computed; one product by Zoro number or link with
specifications, documents, variants and shipping restrictions; its
availability as the product page shows it (status and delivery estimate;
Zoro shows no unit counts); and its reviews, the rating summary and the first
5 reviews the page shows, newest first, without reviewer names. Prices in USD;
search suggestions and filters are not returned. 6 endpoints on `client.zoro`
(new in 0.108.0): `search`, `category`, `brand`, `product`, `availability`,
`reviews`. See the [Zoro API
page](https://scavio.dev/zoro-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.zoro.search({ query: "3m n95 respirator" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.redirected_to);
for (const it of res.data.items.slice(0, 5)) console.log(it.zoro_no, it.name, it.unit_price, it.price_unit, it.package_qty, it.order_multiple_price, it.order_multiple_price_source);
const item = (await client.zoro.product({ zoro_no: "G2426514" })) as any;
console.log(item.data.name, item.data.mfr_no, item.data.unit_price, item.data.availability);
const av = (await client.zoro.availability({ zoro_no: "G2426514" })) as any;
console.log(av.data.status, av.data.delivery_estimate, av.data.orderable);
const rv = (await client.zoro.reviews({ zoro_no: "G2426514" })) as any;
console.log(rv.data.average_rating, rv.data.review_count, rv.data.rating_histogram);
for (const r of rv.data.reviews) console.log(r.rating, r.headline, r.created_at);
```

Every call raises the request timeout to `ZORO_TIMEOUT` (180s;
`availability` and `reviews` `ZORO_SLOW_TIMEOUT`, 240s, they are slower) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [B-Stock](https://scavio.dev/docs/bstock-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

B-Stock (bstock.com, the liquidation marketplace where retailers sell returns
and overstock): search the open lots by keyword, storefront, category,
condition, inventory type, buying format, region, shipment type and
manufacturer (up to 200 a call, paged with offset); one lot with its auction
state, current bid, next minimum bid, the seller's stated retail value, units,
pallets, shipping and the public manifest preview (the first 10 rows and the
total; the full manifest needs a signed-in buyer account); the storefronts
with open listings; and the search filters with their counts. Open listings
only: closed and sold lots are not available. Amounts are in each listing's
currency (USD, EUR or GBP). No bidder data. 4 endpoints on `client.bstock`
(new in 0.109.0): `search`, `lot`, `storefronts`, `filters`. See the [B-Stock
API
page](https://scavio.dev/bstock-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.bstock.search({ q: "laptop" })) as any;
console.log(res.data.total, res.data.has_more);
for (const it of res.data.listings.slice(0, 5)) console.log(it.listing_id, it.title, it.current_bid, it.bids, it.retail_value, it.units, it.end_time);
const lot = (await client.bstock.lot({ id: "6b05cd6821e9e20881d2a998" })) as any;
console.log(lot.data.title, lot.data.auction.current_bid, lot.data.auction.next_minimum_bid, lot.data.retail_value, lot.data.manifest.items_total);
const sf = (await client.bstock.storefronts()) as any;
for (const s of sf.data.storefronts.slice(0, 5)) console.log(s.name, s.open_listings);
```

Every call raises the request timeout to `BSTOCK_TIMEOUT` (180s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [McMaster-Carr](https://scavio.dev/docs/mcmaster-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

McMaster-Carr (mcmaster.com, the US industrial-supply catalog), United States,
prices in USD: one part by McMaster-Carr part number or link with the price
for one order unit, the pack price and the per-piece price labelled, quantity
breaks, the delivery promise the page shows, specifications and compliance; a
keyword or category page with the part-number rows (price, price basis Pkg. or
Each, per-piece price, specs), the product families with their counts and
slugs, and the facets; and the top-level categories. McMaster-Carr sells under
its own part numbers: no manufacturer part numbers, UPCs, reviews, stores or
deals. Large families can be slow (up to about 3 minutes): narrow them with a
category slug. A part number the site does not know is an unbilled error after
about 2 minutes. 3 endpoints on `client.mcmaster` (new in 0.109.0): `product`,
`search`, `categories`. See the [McMaster-Carr API
page](https://scavio.dev/mcmaster-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const part = (await client.mcmaster.product({ part_number: "91251A540" })) as any;
console.log(part.data.title, part.data.unit_of_measure, part.data.package_price, part.data.unit_price, part.data.delivery_message);
const res = (await client.mcmaster.search({ query: "hose clamps", per_page: 10 })) as any;
console.log(res.data.heading, res.data.total, res.data.rows_on_page, res.data.has_more);
for (const it of res.data.items) console.log(it.part_number, it.price, it.price_basis, it.package_quantity, it.unit_price);
for (const fam of res.data.product_families.slice(0, 5)) console.log(fam.name, fam.product_count, fam.slug);
```

Every call raises the request timeout to `MCMASTER_TIMEOUT` (180s; `search`
`MCMASTER_SEARCH_TIMEOUT`, 300s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged.

### [Sally Beauty](https://scavio.dev/docs/sallybeauty-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Sally Beauty (sallybeauty.com, the US and Canadian beauty supply chain) and
CosmoProf (its professional beauty distributor), chosen by `site` (`sally-us`,
`sally-ca`, `cosmoprof-us`, `cosmoprof-ca`): keyword search, category and
clearance listings (24 a page, sorted and filtered by facet or price), one
product with price, regular price, promotions, sizes and the exact online
units, the exact units per Sally Beauty store near a ZIP or postal code, store
locations, the search box suggestions, the brand directory, and reviews (the
first 8 with the totals and questions, no reviewer names). CosmoProf prices,
availability and store stock are for licensed professionals, so they are null;
store stock and reviews are Sally Beauty only. Sally Beauty UK and Ireland are
not covered. 9 endpoints on `client.sallybeauty` (new in 0.109.0): `search`,
`category`, `clearance`, `product`, `stores`, `storeStock`, `suggestions`,
`brands`, `reviews`. See the [Sally Beauty API
page](https://scavio.dev/sallybeauty-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.sallybeauty.search({ query: "purple shampoo" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.brand, it.price, it.price_min, it.price_max, it.rating);
const item = (await client.sallybeauty.product({ product_id: "SBS-302313" })) as any;
console.log(item.data.name, item.data.price, item.data.list_price, item.data.availability.online_units);
const stock = (await client.sallybeauty.storeStock({ product_id: "SBS-302313", postal_code: "90012" })) as any;
for (const st of stock.data.stores.slice(0, 5)) console.log(st.name, st.distance_miles, st.stock.units);
```

Every call raises the request timeout to `SALLYBEAUTY_TIMEOUT` (180s;
`reviews` `SALLYBEAUTY_REVIEWS_TIMEOUT`, 240s) and never lowers a longer
client timeout; failed calls and refused inputs are not charged, a not-found
is charged.

### [Liquidation.com](https://scavio.dev/docs/liquidation-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Liquidation.com (liquidation.com, the US online liquidation auction site of
Liquidity Services): search the open auctions by keyword, category, lot size,
condition, US region, auction type and seller (at least one), sorted by close
time, current bid, items or title; one open auction with the current and
minimum bid, buyer's premium, quantity, condition, shipping terms and the
seller's handle and statistics; the item manifest with its columns as the
seller lists them (price columns keep the seller's label); and a seller's
closed auctions with their final bids (the site shows no close date and
ignores keywords on closed lots). Amounts in USD, or CAD for lots in the
Brampton, ON warehouse. Bidder identities are never returned. 4 endpoints on
`client.liquidation` (new in 0.109.0): `search`, `lot`, `manifest`, `closed`.
See the [Liquidation.com API
page](https://scavio.dev/liquidation-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.liquidation.search({ q: "laptop" })) as any;
console.log(res.data.total, res.data.has_more);
for (const it of res.data.results.slice(0, 5)) console.log(it.id, it.title, it.seller, it.current_bid, it.bids, it.est_retail, it.closes_at);
const lot = (await client.liquidation.lot({ id: "21648824" })) as any;
console.log(lot.data.title, lot.data.current_bid, lot.data.minimum_bid, lot.data.buyers_premium_pct, lot.data.seller.handle);
const closed = (await client.liquidation.closed({ seller: "Titan Electronics" })) as any;
for (const it of closed.data.results.slice(0, 5)) console.log(it.title, it.final_bid, it.bids, it.est_retail);
```

Every call raises the request timeout to `LIQUIDATION_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Ferguson](https://scavio.dev/docs/ferguson-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Ferguson (ferguson.com, the US plumbing, HVAC and waterworks distributor), US
only, prices in USD as shown to a visitor who is not signed in: keyword search
and category listings (24 a page, best match or best selling) with item
numbers, Ferguson and manufacturer part numbers, brands, ratings and shipping
flags, and one product by item number or link with the price, list price,
price per unit, package quantities, variants, specs, certifications and
documents. Search and category results carry no prices: the product endpoint
has them. Items Ferguson prices for signed-in customers only answer price null
with a note. Ferguson prices by region, so the same item can read a different
price on another read. No store stock, reviews or questions. 3 endpoints on
`client.ferguson` (new in 0.110.0): `search`, `category`, `product`. See the
[Ferguson API
page](https://scavio.dev/ferguson-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: search and category 2, product 4 (2 when the page names no price);
  a keyword Ferguson sends to a category, asked for a later page or
  `best_selling`, can cost 4. `credits_used` in the response is what was
  charged.

```typescript
const res = (await client.ferguson.search({ q: "pex tubing" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.categories.slice(0, 3).map((c: any) => c.path));
for (const it of res.data.items.slice(0, 5)) console.log(it.item, it.name, it.brand, it.part_number, it.price_shown);
const cat = (await client.ferguson.category({ category: "water-heaters/tankless-water-heaters", sort: "best_selling" })) as any;
console.log(cat.data.name, cat.data.total);
const item = (await client.ferguson.product({ item: "4606091" })) as any;
console.log(item.data.name, item.data.price, item.data.list_price, item.data.unit_of_measure, item.data.note);
```

Every call raises the request timeout to `FERGUSON_TIMEOUT` (240s; product
`FERGUSON_PRODUCT_TIMEOUT`, 180s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged (2
credits).

### [SupplyHouse.com](https://scavio.dev/docs/supplyhouse-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

SupplyHouse.com (supplyhouse.com, the US online plumbing, HVAC and electrical
supply store), United States, prices in USD: keyword, part number or SKU
search, category pages and brand listings (48 a page) with the unit price and
box price labelled, quantity-break prices and SupplyHouse's Total Available;
one product with lead times per warehouse, specs, documents, alternatives and
accessories; customer reviews and questions (10 a page, newest first, no
names); and the top-level departments. Prices SupplyHouse does not show on the
page answer null with `price_hidden`. Pages are slow (usually 20-120 s, up to
about 240). 7 endpoints on `client.supplyhouse` (new in 0.110.0): `search`,
`category`, `brand`, `product`, `reviews`, `questions`, `categories`. See the
[SupplyHouse.com API
page](https://scavio.dev/supplyhouse-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.supplyhouse.search({ query: "hot surface igniter" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.name, it.unit_price, it.box_price, it.total_available);
const item = (await client.supplyhouse.product({ product_id: "PXLE038" })) as any;
console.log(item.data.unit_price, item.data.box_price, item.data.box_quantity, item.data.total_available);
for (const lt of item.data.lead_times) console.log(lt.quantity, lt.promise_date, lt.sources.map((s: any) => s.source_id));
const rv = (await client.supplyhouse.reviews({ product_id: "PXLE038" })) as any;
console.log(rv.data.average_rating, rv.data.rating_count, rv.data.rating_histogram);
const qa = (await client.supplyhouse.questions({ product_id: "007-F5" })) as any;
for (const q of qa.data.questions.slice(0, 3)) console.log(q.question.slice(0, 60), q.answers.map((a: any) => a.is_expert));
```

Every call raises the request timeout to `SUPPLYHOUSE_TIMEOUT` (250s;
categories `SUPPLYHOUSE_CATEGORIES_TIMEOUT`, 180s) and never lowers a longer
client timeout; failed calls and refused inputs are not charged, a not-found
is charged.

### [DigiKey](https://scavio.dev/docs/digikey-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

DigiKey (digikey.com, the electronic component distributor) in three markets:
us (USD), ca (CAD) and de (EUR, German labels, prices without VAT). Search by
keyword or part number: DigiKey answers with exact part matches and the
categories holding them; with a leaf `category_id` it returns that category's
first 25 rows (DigiKey's page 1 only, so narrow with keywords and DigiKey's own
`filters`; `filter_check` says per filter whether the page shows it applied),
with price breaks per packaging, stock, lifecycle status, datasheet and specs.
One product by link or DigiKey part number adds the manufacturer's standard
lead time, RoHS / REACH / MSL / ECCN / HTSUS, documents, related parts and the
substitutes DigiKey's page lists. Stock is one number for every market, as the
page shows it when fetched. Search serves us and de. 3 endpoints on
`client.digikey` (new in 0.111.0): `search`, `product`, `categories`. See the
[DigiKey API page](https://scavio.dev/digikey-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call; a product looked up by DigiKey part number is held at 4
  (2 when it lands straight on a digikey.com product page). `credits_used` in
  the response is what was charged.

```typescript
const res = (await client.digikey.search({ query: "LM7805" })) as any;
console.log(res.data.result_type, res.data.categories.map((c: any) => [c.id, c.name, c.product_count]));
const rows = (await client.digikey.search({ query: "LM317", category_id: "699", filters: { "-1": ["296"], "-2": ["5"] } })) as any;
console.log(rows.data.total, rows.data.filter_check);
for (const it of rows.data.items.slice(0, 5)) console.log(it.digikey_part_number, it.mpn, it.quantity_available, it.pricing[0].price_breaks.slice(0, 3));
const part = (await client.digikey.product({ digikey_part_number: "497-1575-5-ND" })) as any;
console.log(part.data.mpn, part.data.lifecycle_status, part.data.standard_lead_time_weeks, part.data.substitutes.length);
```

Every call raises the request timeout to `DIGIKEY_TIMEOUT` (300s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged what it spent.

### [Mouser Electronics](https://scavio.dev/docs/mouser-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Mouser Electronics (mouser.com, the electronic component distributor) in two
markets: us (USD) and uk (mouser.co.uk, GBP). Search by keyword or part number,
across the catalog or within a category (25 parts a page in Mouser's own order,
no sort), with price breaks per packaging, stock, on-order quantities and
dates, factory lead time and lifecycle; one part by Mouser part number or the
search row's `url` (a Mouser part number with a "/" needs the url) with the
full price table, specifications, documents, trade codes and country of
origin; the category tree (us; its paths work in a uk search); and a
manufacturer's profile. Stock as the page shows it when fetched. 4 endpoints on
`client.mouser` (new in 0.111.0): `search`, `product`, `categories`,
`manufacturer`. See the [Mouser Electronics API
page](https://scavio.dev/mouser-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.mouser.search({ query: "LM7805" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.manufacturers.map((m: any) => m.name));
const part = (await client.mouser.product({ mouser_part_number: "595-NE555P" })) as any;
console.log(part.data.price, part.data.in_stock_quantity, part.data.factory_lead_time_weeks, part.data.compliance.eccn);
for (const g of part.data.price_table) console.log(g.heading, g.breaks.map((b: any) => [b.quantity, b.unit_price]));
const mfr = (await client.mouser.manufacturer({ manufacturer: "texas-instruments" })) as any;
console.log(mfr.data.name, mfr.data.ecia_authorized, mfr.data.categories.length);
```

Every call raises the request timeout to `MOUSER_TIMEOUT` (300s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [RS Components](https://scavio.dev/docs/rscomponents-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

RS Components (rs-online.com, RS Group's electronic and industrial component
distributor) in three markets: uk (GBP), de (EUR, German text) and au (AUD).
Search by keyword, MPN or RS stock number, category and brand listings (20 a
page, no sort) with the unit price and the pack price labelled, pack size,
stock status and the site's filters listed with counts (RS applies them in the
browser, so they are not sent back as filters); one product by stock number or
link with price breaks, the VAT-inclusive unit price, the market's own stock
with its ship-date schedule, RoHS, country of origin, datasheets and specs.
Prices exclude VAT; stock differs per market, as the page shows it when
fetched. RS Americas (us.rs-online.com) is a different site and is not
covered. 4 endpoints on `client.rscomponents` (new in 0.111.0): `search`,
`product`, `category`, `brand`. See the [RS Components API
page](https://scavio.dev/rscomponents-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rscomponents.search({ query: "BC547" })) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.stock_number, it.mpn, it.unit_price, it.pack_price, it.pack_size, it.stock_status);
const item = (await client.rscomponents.product({ stock_number: "221-5535" })) as any;
console.log(item.data.unit_price, item.data.unit_price_inc_vat, item.data.uom_message);
for (const s of item.data.availability.schedule) console.log(s.quantity, s.ship_date);
const brand = (await client.rscomponents.brand({ brand: "texas-instruments", country: "de" })) as any;
console.log(brand.data.currency, brand.data.total);
```

Every call raises the request timeout to `RSCOMPONENTS_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Meijer](https://scavio.dev/docs/meijer-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Meijer (meijer.com, the Midwest grocery and general-merchandise chain:
Michigan, Ohio, Indiana, Illinois, Kentucky, Wisconsin; US only, USD). Search,
item lookup by Meijer id or UPC / EAN (both are returned), department listings
and deals collections, all priced at the store you choose (`store_id` from
`stores`) with stock status and aisle; the departments and collections; stores
within 50 miles of a ZIP and one store's hours and services; a store's current
weekly ad page by page; its mPerks coupons (listed, never clipped); and an
item's first page of reviews with the rating summary (no reviewer names).
Prices differ by store: `store_used` names the store the page used, and
without `store_id` Meijer picks a store by location. Search lists 52 items on
page 1 and the next 48 on page 2; departments and collections return their
first 52 items with the total. Nutrition and allergens are not on the page
(null). Not covered: search suggestions, gas prices, prescription prices and
Meijer Express stations. 10 endpoints on `client.meijer` (new in 0.114.0):
`search`, `product`, `category`, `categories`, `deals`, `stores`, `store`,
`weeklyAd`, `coupons`, `reviews`. See the [Meijer API page](https://scavio.dev/meijer-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const stores = (await client.meijer.stores({ zip: "47274" })) as any;
console.log(stores.data.stores.map((s: any) => [s.store_id, s.name, s.address.city]));
const res = (await client.meijer.search({ query: "large eggs", store_id: 295 })) as any;
console.log(res.data.store_used, res.data.total);
for (const it of res.data.items.slice(0, 5)) console.log(it.meijer_id, it.name, it.price, it.regular_price, it.stock_status);
const milk = (await client.meijer.product({ upc: "041250102007", store_id: 167 })) as any;
console.log(milk.data.name, milk.data.price, milk.data.aisle, milk.data.stock_status);
const ad = (await client.meijer.weeklyAd({ store_id: 224 })) as any;
console.log(ad.data.region, ad.data.ad.valid_from, ad.data.ad.valid_to, ad.data.block_count);
const coupons = (await client.meijer.coupons({ store_id: 295 })) as any;
console.log(coupons.data.total, coupons.data.coupons.slice(0, 3).map((c: any) => [c.title, c.ends]));
```

Captured 2026-11-28: Meijer Whole Milk, Gallon (Meijer id 4125010200) was 2.99
USD at Jeffersonville IN (#167), aisle B-16-52-4, and 2.88 USD at Franklin IN
(#295); the Cincinnati OH (#224) weekly ad (region CIN) had 35 pages and 339
offers. Every call raises the request timeout to `MEIJER_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [AliExpress](https://scavio.dev/aliexpress-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

AliExpress keyword search and category browse (60 items per full page, sorted
by best match, orders or price; filters for price, ship-from country, free
shipping, destination country and currency), one product with every SKU
variant group and the seller, buyer reviews with English translations and the
rating breakdown, and a seller's storefront profile and catalogue (30 items per
page). `ship_to` changes prices, VAT, delivery estimates and which items appear
at all, so send it explicitly. With `min_price` or `max_price` set,
`total_results` is null. 6 endpoints on `client.aliexpress` (new in 0.115.0):
`search`, `category`, `reviews`, `product`, `seller`, `sellerProducts`.

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.aliexpress.search({ query: "usb c hub", ship_to: "US", currency: "USD" })) as any;
console.log(res.data.total_results, res.data.products_count);
for (const p of res.data.products.slice(0, 5)) console.log(p.product_id, p.title, p.price, p.sold_text, p.ship_from);
const item = (await client.aliexpress.product({ product_id: res.data.products[0].product_id })) as any;
console.log(item.data.title, item.data.price, item.data.original_price, item.data.review_count);
for (const g of item.data.variants) console.log(g.name, g.options);
const reviews = (await client.aliexpress.reviews({ product_id: "1005006677984952", page_size: 5 })) as any;
console.log(reviews.data.summary.average_rating, reviews.data.total_reviews, reviews.data.reviews_pool);
```

Captured 2026-11-29: "usb c hub" (default sort) returned 60 products of
12,897; the top result (8 in 1 USB C Hub Adapter, product 1005007097276065)
was 1.09 USD with "5K+ sold" from CN, and its product page listed 4 Color
variants and 532 reviews. Product 1005006677984952 had 4,629 reviews averaging
4.9, pooled across sellers (`reviews_pool` merged_similar_products).
`search`, `category` and `reviews` raise the request timeout to
`ALIEXPRESS_TIMEOUT` (90s); `product`, `seller` and `sellerProducts` typically
answer in 20-60 seconds and raise it to `ALIEXPRESS_DETAIL_TIMEOUT` (240s).
Neither lowers a longer client timeout.

### [METRO / Makro](https://scavio.dev/metro-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

METRO / Makro (METRO AG's cash-and-carry wholesale online shops across Europe;
pick the national shop with `country`, 19 markets). Search, one article with
its variants and packs, category listings, the category tree, the articles on
promotion at a store, every store of a market, one store's address and hours,
and the shop's "frequently bought together" articles. Prices are per store
(`store_id` from `stores`; default: the shop's own default store), net and
gross with the VAT rate, per pack (`bundles`), with quantity tiers,
promotions with dates, strike-through prices, deposits and the comparison
price per kg or litre, in the market's currency. Prices are shown in 10
markets (nl, es, bg, hu, kz, md, pl, ro, rs, ua) and for non-food only in
France; the other 8 shops (de, at, hr, cz, it, pt, sk, tr) show prices to
logged-in business customers only, so there every price is null
(`price_hidden_reason` login_required) and the product data is returned.
Stock is a status per pack, not a unit count. Not covered: reviews (the shops
have none), search suggestions, leaflets and the METRO Markets marketplace. 8
endpoints on `client.metro` (new in 0.117.0): `search`, `product`,
`category`, `categories`, `deals`, `stores`, `store`,
`recommendations`. See the [docs](https://scavio.dev/docs/metro-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.metro.search({ query: "koffie", country: "nl", store_id: "00001" })) as any;
console.log(res.data.store_brand, res.data.currency, res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5))
  for (const b of it.bundles) console.log(it.article_id, b.label, it.name, b.price?.net, b.price?.gross);
const art = (await client.metro.product({ country: "nl", article_id: "BTY-X13731" })) as any;
const pack = art.data.variants[0].bundles[0];
console.log(art.data.name, pack.ean, pack.availability, pack.price.promotions);
const stores = (await client.metro.stores({ country: "es" })) as any;
console.log(stores.data.count, stores.data.stores.slice(0, 3).map((s: any) => [s.store_id, s.city]));
```

Captured 2026-11-30: on Makro Netherlands (store 00001) "koffie" matched 806
articles; Douwe EGBERTS Excellent Gold 500 g (BTY-X13731) was 8.47 EUR net /
9.23 gross (9% VAT) under a 25% promotion ending 2026-12-01, list price 12.31
gross, and the 4 PAK was 36.92 gross. Makro Spain lists 37 stores; Makro
Poland had 1,246 articles on promotion at store 00095. Every call raises the
request timeout to `METRO_TIMEOUT` (120s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Ankorstore](https://scavio.dev/ankorstore-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Ankorstore (ankorstore.com, the European wholesale marketplace where
independent shops buy from brands; storefronts in English, French, German,
Spanish and Italian). Keyword search and category listings for one visitor
country (GB, FR, DE, ES, IT: prices and the brands shown follow it, up to 100
products a page), one product with its attributes and its brand's terms, a
brand's public profile (minimum first order and reorder, lead time, location,
countries it ships to) and the category tree. This is the public view a
visitor without an account sees: the retail price (MSRP), Ankorstore's
retail-to-wholesale margin band, the pack multiple and a stock flag.
Wholesale prices are not returned: Ankorstore shows them to signed-in
retailers only, so `wholesale_price` is always null. 5 endpoints on
`client.ankorstore` (new in 0.117.0): `search`, `product`, `brand`,
`categories`, `category`. See the [docs](https://scavio.dev/docs/ankorstore-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: `search` and `category` 5, `product`, `brand` and `categories` 1. `credits_used` in the response is what was charged.

```typescript
const res = (await client.ankorstore.search({ query: "candle", language: "en", country: "GB" })) as any;
console.log(res.data.market.currency, res.data.total, res.data.count);
for (const p of res.data.products.slice(0, 5)) console.log(p.name, p.retail_price.amount, p.margin.label, p.brand.name);
const brand = (await client.ankorstore.brand({ brand: "small-foot-12652" })) as any;
console.log(brand.data.name, brand.data.minimum_order.first_order, brand.data.lead_time_days);
```

Captured 2026-11-30: "candle" for a UK visitor hit Ankorstore's 10,000-result
cap; the first product (LC Flower Bike, by Home Fashion) listed an MSRP of
10.85 GBP in the 2.0_2.5 margin band. The brand small foot (Bremen, Germany)
asked 150 EUR for a first order and 100 EUR for a reorder, with a 3-5 day lead
time. `search` and `category` typically take 20-45 seconds and raise the
request timeout to `ANKORSTORE_LISTING_TIMEOUT` (180s); the other calls raise
it to `ANKORSTORE_TIMEOUT` (120s). Neither lowers a longer client timeout.

### [Veepee](https://scavio.dev/veepee-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Veepee marketplace (veepee.fr's public marketplace catalogue: home, leisure
and beauty products from partner sellers; France only, EUR). The category
tree, a category's products (48 a page, sorted by relevance or price,
filtered by brand, colour, gender, product type and price), one product with
its variants, seller, delivery and return terms, and a brand's products (24 a
page). The struck-through reference price comes back under the page's own
label, `lowest_price_30_days` or `comparison_price`. Veepee's flash sales and
keyword search are reserved for signed-in members and are not covered. 4
endpoints on `client.veepee` (new in 0.117.0): `categories`, `category`,
`product`, `brand`. See the [docs](https://scavio.dev/docs/veepee-category?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.veepee.category({
  category: "maison/petit-electromenager-11228/aspirateur-11281",
  brand: "Dyson",
  price_min: 200,
  price_max: 600,
})) as any;
for (const it of res.data.items.slice(0, 5)) console.log(it.name, it.price, it.lowest_price_30_days, it.comparison_price);
const item = (await client.veepee.product({ item_id: "bppf98101260", category: "maison/art-de-la-table-11291" })) as any;
console.log(item.data.name, item.data.price, item.data.variants.map((v: any) => [v.name, v.price]));
console.log(item.data.seller.name, item.data.delivery.price, item.data.delivery.free_from);
```

Captured 2026-11-30: Dyson vacuums between 200 and 600 EUR returned 28 items;
the V15 Detect Absolute was 469 EUR against a 30-day lowest price of 799
(-41%). Cuisinox's "Gourmet - Poêle" started at 59.90 EUR (24 cm; 28 cm
69.90, 32 cm 79.90) against a comparison price of 85.60, with delivery at
4.50 EUR, free from 70 EUR. Every call raises the request timeout to
`VEEPEE_TIMEOUT` (120s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Alibaba.com](https://scavio.dev/alibaba-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Alibaba.com (the global B2B marketplace where buyers source from manufacturers
and wholesale suppliers). Product search with the site's filters (supplier
country, Trade Assurance, Verified Supplier, price range, highest MOQ,
category, store rating, sample orders), one product in full, supplier search,
one supplier's company profile and product list, category listings with their
subcategories, and search suggestions. A product carries its quantity price
tiers, MOQ and order multiple, lead time per quantity band, sample price,
variants with stock per ships-from location, specs, certifications and the
supplier's business metrics. `language` picks one of 16 display languages over
the same catalogue and `currency` one of 10 display currencies; suppliers set
prices in USD and every `*_usd` field keeps that price. `category` is shown in
USD only. Not covered: review text, top-ranking and deals pages, and image
search. 7 endpoints on `client.alibaba` (new in 0.118.0): `search`,
`product`, `suppliers`, `supplier`, `supplierProducts`, `category`,
`suggestions`. See the [docs](https://scavio.dev/docs/alibaba-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.alibaba.search({ query: "led strip lights" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.price.text, it.moq.text);
const item = (await client.alibaba.product({ product_id: "11000028381310" })) as any;
console.log(item.data.trade_price_type, item.data.unit, item.data.moq, item.data.order_multiple);
for (const t of item.data.price.tiers) console.log(t.min_quantity, t.max_quantity, t.unit_price);
const shop = (await client.alibaba.supplier({ supplier: item.data.supplier.shop_host })) as any;
console.log(shop.data.years_on_platform, shop.data.performance.on_time_dispatch_rate);
```

Captured 2026-12-02: "led strip lights" matched 311,878 products (48 a page).
An IP67 COB LED strip (product 11000028381310) was quoted FOB per meter at
1.80 USD for 5-495 meters, 1.60 for 500-995 and 1.45 from 1,000, MOQ 5 in
multiples of 5, with a 25-day lead time up to 5,000 meters and 38,319 sold.
Its supplier, on Alibaba.com for 15 years with a 4.8 store rating, showed a
100.0% on-time dispatch rate against an industry average of 93.6%. Every call
raises the request timeout to `ALIBABA_TIMEOUT` (180s) and never lowers a
longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [1688.com](https://scavio.dev/1688-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

1688.com (Alibaba's China domestic wholesale marketplace, where factories sell
in bulk in CNY). Keyword search with paging, five sorts and the site's own
filters (price range, minimum order quantity, supplier province and city),
one offer in full and the reviews shown on an offer page. `language` zh
(default) and zh-tw return the domestic catalogue in CNY; en, ru, th, pt, es,
tr, ja, ko, vi, km and id return the site's overseas view with
machine-translated titles and prices in USD (search only). An offer carries
its price breaks by order quantity, MOQ, total stock, the SKU table with each
SKU's stock, pack sizes and weights, shipping promise and the supplier's
business card. Reviews are the first page the offer shows (usually 3 to 7)
with the offer's review summary; there is no star per review, only the
offer's average. When 1688.com asks for a verification step, the call fails
with a 502 and is not charged. Not covered: shop pages, full review history,
Taobao and Tmall, search suggestions and the category tree. 3 endpoints on
`client.alibaba1688` (new in 0.118.0; the API path stays `/api/v1/1688/...`):
`search`, `product`, `productReviews`. See the [docs](https://scavio.dev/docs/1688-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.alibaba1688.search({ query: "保温杯", sort: "sales" })) as any;
console.log(res.data.currency, res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 5)) console.log(it.product_id, it.price_min, it.moq, it.unit);
const en = (await client.alibaba1688.search({ query: "thermos cup", language: "en" })) as any;
console.log(en.data.currency, en.data.items[0].price_min);
const offer = (await client.alibaba1688.product({ offer_id: "844959449618" })) as any;
console.log(offer.data.price_breaks, offer.data.moq, offer.data.total_stock);
const rv = (await client.alibaba1688.productReviews({ offer_id: "821623781953" })) as any;
console.log(rv.data.review_summary.average_star, rv.data.count);
```

Captured 2026-12-02: 保温杯 (vacuum flask) sorted by sales hit 1688.com's
2,000-offer cap (34 pages of 60), the top offer at 9.50 CNY with an MOQ of 1;
"thermos cup" in the English view led with an offer at 1.37 USD. Offer
844959449618 priced 17 CNY for 1-99 pieces, 16 for 100-199 and 15 from 200,
with 4,872 units in stock across 6 SKUs, from a factory with a 47.7%
three-month repeat rate. Every call raises the request timeout to
`ALIBABA1688_TIMEOUT` (180s) and never lowers a longer client timeout.

### [Mercato](https://scavio.dev/mercato-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Mercato (the US online marketplace for independent grocers, butchers,
bakeries and specialty food shops). Search the stores near a ZIP for a
product (each store with up to 15 matching products at its own price), list
the stores serving a ZIP, read one store's page, its products (keywords,
category, sort, paging), its discounted items, its category tree, its reviews
(no reviewer names) and its published business details, one store's listing
of a product (price, price per pound for weighed items, sale price and end
time, ingredients, nutrition), one product across the stores near a ZIP, and
a store's delivery and pickup windows for the next 30 days (nothing is
booked). Prices are set per store, in USD. `search`, `stores`,
`productGlobal` and `deliverySlots` need a 5-digit `zip`. Mercato shows no
UPC or SKU: `store_product_id` (one store's listing) and `product_id` (the
product across stores) are the ids. US only. 11 endpoints on
`client.mercato` (new in 0.118.0): `search`, `stores`, `store`,
`storeProducts`, `deals`, `product`, `productGlobal`, `categories`,
`storeReviews`, `storeInfo`, `deliverySlots`. See the [docs](https://scavio.dev/docs/mercato-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.mercato.search({ query: "olive oil", zip: "11201" })) as any;
console.log(res.data.total_stores);
for (const s of res.data.stores.slice(0, 3))
  console.log(s.name, s.distance_miles, s.products.slice(0, 2).map((p: any) => [p.name, p.price_text]));
const item = (await client.mercato.product({ store_product_id: 2898940 })) as any;
console.log(item.data.name, item.data.price, item.data.price_unit, item.data.estimated, item.data.seller.name);
const across = (await client.mercato.productGlobal({ product_id: 55043, zip: "11201" })) as any;
console.log(across.data.store_used.name, across.data.offer.price_text, across.data.other_stores_count);
const slots = (await client.mercato.deliverySlots({ store_id: 782, zip: "02481" })) as any;
console.log(slots.data.delivery_slots_available, slots.data.pickup_slots_available);
```

Captured 2026-12-02: "olive oil" near ZIP 11201 (Brooklyn) found 166 stores;
the nearest, Sahadi's in Brooklyn Heights, had 53 matching products, Graza
Sizzle Extra Virgin Olive Oil (25.3 fl oz) at 19.75 USD. Its roasted unsalted
almonds (store product 2898940) were 9.00 USD each at 9.00 USD per lb, a
weighed item whose final price depends on its weight. Filippo Berio Extra
Virgin Olive Oil (50.7 fl oz, product 55043) was 15.99 USD at the store the
site showed first for that ZIP, with 6 other stores listing it. Every call
raises the request timeout to `MERCATO_TIMEOUT` (120s; `productGlobal`
`MERCATO_PRODUCT_GLOBAL_TIMEOUT`, 180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Coles](https://scavio.dev/coles-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Coles (coles.com.au, one of Australia's two largest supermarket chains).
Product search with Coles' sorts and brand, allergen, dietary and special
filter counts, one product in full (ingredients, allergens, nutrition,
country-of-origin label, sizes), category and brand listings, the category
tree, this week's specials (every special, half price or multibuy) and the
Coles store finder. Prices, stock units and aisles are per store: send
`store_id` for the store you choose (default 7674); `store_used` says which
store the page priced at. Prices, was prices, savings and multibuy offers are
returned as shown by Coles; Scavio computes no saving. Not covered: promotion
end dates (Coles shows none), reviews and Flybuys member prices. Australia
only, AUD. 8 endpoints on `client.coles` (new in 0.121.0): `search`,
`product`, `category`, `categories`, `specials`, `brand`, `store`, `stores`.
See the [docs](https://scavio.dev/docs/coles-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.coles.search({ query: "milk" })) as any;
console.log(res.data.store_used, res.data.total);
for (const it of res.data.items.slice(0, 3)) console.log(it.product_id, it.name, it.price, it.unit_price_text, it.stock_units);
const item = (await client.coles.product({ product_id: 8150288, store_id: 313 })) as any;
console.log(item.data.store_used, item.data.price, item.data.was_price, item.data.aisle.text);
const half = (await client.coles.specials({ type: "half_price" })) as any;
console.log(half.data.items.slice(0, 3).map((i: any) => [i.name, i.price, i.was_price, i.save_text]));
```

Captured in December 2026: "milk" at the default store 7674 matched 324
products; Coles Full Cream Milk 3L (product 8150288) was 4.95 AUD, $1.65/ 1L,
with 5,003 units at that store. The half price specials held 1,357 products, a
BBQ Box Kit at 15 AUD with a was price of 30 as shown by Coles. Every call
raises the request timeout to `COLES_TIMEOUT` (120s; `stores`
`COLES_STORES_TIMEOUT`, 180s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Woolworths Australia](https://scavio.dev/woolworths-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Woolworths Australia (woolworths.com.au, Australia's largest supermarket
chain; not Woolworths New Zealand or Woolworths South Africa). Product search
with five sorts, one product in full (ingredients, allergens, nutrition,
Health Star Rating, the Australian country-of-origin label, variants), the
category tree, category listings, the five specials groups, search
suggestions, stores near a postcode or suburb, one store, whether a product
shows as available at the 5 stores nearest a postcode or a point (yes or no;
Woolworths shows no unit counts there) and product reviews (no reviewer
names). Prices are the national online price; was prices and promotion tags
are returned verbatim as shown by Woolworths. Per-store prices and Everyday
Rewards member prices are not returned. Australia only, AUD. 10 endpoints on
`client.woolworths` (new in 0.121.0): `search`, `product`, `categories`,
`category`, `specials`, `suggestions`, `stores`, `store`, `storeStock`,
`reviews`. See the [docs](https://scavio.dev/docs/woolworths-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `category` and `specials` 2; `storeStock` 2 with `latitude` and `longitude`, 3 with a `postcode`. `credits_used` in the response is what was charged.

```typescript
const res = (await client.woolworths.search({ query: "milk", sort: "unit_price_asc" })) as any;
console.log(res.data.total, res.data.max_page);
const item = (await client.woolworths.product({ stockcode: 88436 })) as any;
console.log(item.data.name, item.data.price, item.data.health_star_rating, item.data.country_of_origin);
const stock = (await client.woolworths.storeStock({ stockcode: 208064, postcode: "6160" })) as any;
console.log(stock.data.available_count, stock.data.stores.map((s: any) => [s.name, s.in_store_available]));
```

Captured in December 2026: "milk" matched 287 products. Dairy Farmers Full
Cream Milk 2L (stockcode 88436) was 4.70 AUD, $2.35 / 1L, with a Health Star
Rating of 4 and 100% Australian ingredients. The Half Price group held 2,666
products. Stockcode 208064 showed as available at all 5 stores nearest
postcode 6160 (Fremantle). Every call raises the request timeout to
`WOOLWORTHS_TIMEOUT` (120s; `category`, `specials` and `storeStock`
`WOOLWORTHS_SLOW_TIMEOUT`, 180s) and never lowers a longer client timeout.

### [Bunnings](https://scavio.dev/bunnings-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Bunnings (Australia and New Zealand's largest home improvement and hardware
chain; bunnings.com.au and bunnings.co.nz). Product search with nine sorts and
the brand and promotion-label filters, one product in full, one product's
price and stock at up to 10 stores in one call, category and brand listings,
the department menu, products carrying one promotion label, one store, the
store locator, product reviews (no reviewer names) and search suggestions.
Prices follow the store's pricing region and stock is per store with exact
units and aisle and bay: send `store_id`; `store` says which store and pricing
region answered. Bunnings shows no was price, so none is returned; promotion
labels are returned verbatim. `country` au (AUD, default) or nz (NZD). 11
endpoints on `client.bunnings` (new in 0.121.0): `search`, `product`, `stock`,
`category`, `categories`, `brand`, `specials`, `store`, `stores`, `reviews`,
`suggestions`. See the [docs](https://scavio.dev/docs/bunnings-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `stock` 1 per store answered. `credits_used` in the response is what was charged.

```typescript
const item = (await client.bunnings.product({ item_number: "8032174", store_id: "2325" })) as any;
console.log(item.data.store.pricing_region, item.data.price, item.data.stock.in_store_units, item.data.stock.aisle_bay);
const stock = (await client.bunnings.stock({ item_number: "8032174", store_ids: ["6400", "2435", "2325"] })) as any;
for (const s of stock.data.stores) console.log(s.name, s.pricing_region, s.price, s.in_store_units, s.aisle_bay);
```

Captured in December 2026: the same 90 x 45mm H3 treated pine 3.0m (item
8032174) was 23.13 AUD at Mentone (VIC metro pricing), 27.57 AUD at Joondalup
(WA metro, 43 units, aisle 404 bay 6) and 35.49 AUD at Alice Springs (NT, 42
units, aisle 401 bay 10). Every call raises the request timeout to
`BUNNINGS_TIMEOUT` (120s; `stores`, `reviews` and `suggestions`, which take
15-50s, `BUNNINGS_SLOW_TIMEOUT`, 180s) and never lowers a longer client
timeout.

### [Tesco](https://scavio.dev/tesco-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Tesco (the UK's largest supermarket; tesco.com and tesco.ie). Product search
with the shop's three sorts, one product in full (Clubcard Price with its
dates, ingredients, allergens, nutrition and the 10 most recent reviews,
without reviewer names), category listings, the category tree one level at a
time, every product on offer (optionally Clubcard Prices only), the products
in one promotion and stores near a postcode, Eircode or town. Scavio fetches
the public Tesco page on request and returns what the page shows. Prices are
the national online price per market; Clubcard Prices and offer texts are
returned as shown by Tesco, with their dates. Not covered: store or postcode
prices, search suggestions and delivery slots. `country` gb (tesco.com, GBP,
the default) or ie (tesco.ie, EUR). 7 endpoints on `client.tesco` (new in
0.121.0): `search`, `product`, `category`, `categories`, `offers`, `offer`,
`stores`. See the [docs](https://scavio.dev/docs/tesco-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call in gb, 1 in ie. `credits_used` in the response is what was charged.

```typescript
const item = (await client.tesco.product({ product_id: "284384444" })) as any;
console.log(item.data.price, item.data.unit_price, item.data.clubcard_price, item.data.rating.average);
const deal = (await client.tesco.offer({ promotion_id: "103531952", country: "ie" })) as any;
console.log(deal.data.promotion.description, deal.data.promotion.end, deal.data.total);
```

Captured in December 2026: Cadbury Dairy Milk Chocolate Fingers 114g (product
284384444) was 2.25 GBP on tesco.com with a Clubcard Price of 1.00 GBP valid
2026-12-02 to 2027-01-05 as shown by Tesco. On tesco.ie, promotion 103531952
(Any 2 for €4 Clubcard Price - Selected Tesco Fruits) held 3 products. Every
call raises the request timeout to `TESCO_TIMEOUT` (120s) and never lowers a
longer client timeout.

### [Sainsbury's](https://scavio.dev/sainsburys-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Sainsbury's (one of the UK's largest supermarket chains; sainsburys.co.uk).
Product search with four sorts, a brand filter and an offers filter, one
product in full (Nectar Price with the non-Nectar price and its dates,
ingredients, allergy advice, nutrition), product reviews (no reviewer names),
the whole category tree, category listings, offers (one multibuy's product
list, or the products on offer for a query or a category), stores near a
latitude and longitude (the locator takes a point, not a postcode), one store
and the trending searches. Prices are the national online price in GBP;
Nectar Prices, was prices and offers are returned as shown by Sainsbury's.
Not covered: store prices, search suggestions, store stock and delivery
slots. 9 endpoints on `client.sainsburys` (new in 0.121.0): `search`,
`product`, `reviews`, `categories`, `category`, `offers`, `stores`, `store`,
`trending`. See the [docs](https://scavio.dev/docs/sainsburys-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const item = (await client.sainsburys.product({ product_uid: 7327949 })) as any;
console.log(item.data.name, item.data.price, item.data.nectar.price, item.data.nectar.end);
const multi = (await client.sainsburys.offers({ promotion_id: "10779119" })) as any;
console.log(multi.data.promotion.offer, multi.data.total);
const near = (await client.sainsburys.stores({ lat: 51.5014, lng: -0.1419 })) as any;
console.log(near.data.total, near.data.stores.slice(0, 3).map((s: any) => [s.code, s.name, s.type]));
```

Captured in December 2026: Nescafe Gold Blend Intense Instant Coffee 190g
(product 7327949) was 8.35 GBP, with a Nectar Price of 6.00 GBP from
2026-11-25 to 2026-12-15 as shown by Sainsbury's. Promotion 10779119 (Buy any
2 for £9.00 with Nectar) held 12 products. Every call raises the request
timeout to `SAINSBURYS_TIMEOUT` (120s) and never lowers a longer client
timeout.

### [Asda](https://scavio.dev/asda-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Asda (one of the UK's largest supermarket chains; asda.com groceries).
Product search with six sorts and the shop's own query suggestions, one
product in full (Asda Rewards value, GTIN, ingredients, allergens, nutrition,
store availability), aisle and shelf listings, the grocery menu, the multibuy
and Rollback offer lists, stores near a postcode or town, one store page, and
fuel prices: petrol and diesel prices in pence per litre per Asda filling
station near a postcode, with the date Asda gives for them. Prices are the
national online price in GBP; Rollback, was prices, multibuys and Asda Rewards
values are returned as shown by Asda. Ratings are the aggregate only. Not
covered: per-store prices and George clothing. 8 endpoints on `client.asda`
(new in 0.121.0): `search`, `product`, `category`, `categories`, `offers`,
`stores`, `store`, `fuelPrices`. See the [docs](https://scavio.dev/docs/asda-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.asda.search({ query: "semi skimmed milk" })) as any;
for (const it of res.data.items.slice(0, 3)) console.log(it.name, it.price, it.was_price, it.offer_type);
const fuel = (await client.asda.fuelPrices({ postcode: "CF10 1EP" })) as any;
for (const st of fuel.data.stations.slice(0, 3)) console.log(st.name, st.unleaded, st.diesel, st.unit, st.effective_date);
```

Captured in December 2026: "semi skimmed milk" matched 26 products; Long Life
Semi Skimmed Milk 6 x 1 Litre was 6.00 GBP with a was price of 6.14 GBP
(Dropped) as shown by Asda. Near CF10 1EP (Cardiff) 17 Asda filling stations
listed prices, the Leckwith Road Superstore at 150.7p unleaded and 185.7p
diesel per litre on 2026-12-04. Every call raises the request timeout to
`ASDA_TIMEOUT` (120s; `search`, `category` and `offers`, which take 10-60s,
`ASDA_SLOW_TIMEOUT`, 180s) and never lowers a longer client timeout.

### [Marktplaats](https://scavio.dev/marktplaats-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Marktplaats (marktplaats.nl, the Netherlands' largest classifieds
marketplace) plus its Belgian sites 2dehands.be (Dutch) and 2ememain.be
(French), chosen with `site`. Search live ads by keywords and/or a top-level
category with condition, facet values, an asking-price range, a postcode and
radius and five sorts; a subcategory's listing page; one ad (asking price,
bidding with bid amounts and times only, shipping options, attributes); one
seller (business name for business sellers only) and a seller's live ads; the
category tree; search suggestions; and the price guide: the asking-price
range (low, mid, high bands) of current ads similar to a query on
marktplaats.nl. These are asking prices of live ads, not sold prices or a
market value. Paid placements are flagged. Private sellers' names, bidders,
contact details, coordinates and licence plates are never returned. EUR. 8
endpoints on `client.marktplaats` (new in 0.121.0): `search`, `browse`,
`listing`, `seller`, `sellerListings`, `categories`, `suggestions`,
`priceGuide`. See the [docs](https://scavio.dev/docs/marktplaats-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `sellerListings` page 2 and later up to 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.marktplaats.search({ query: "iphone 13", sort: "price_asc" })) as any;
console.log(res.data.site, res.data.total);
for (const it of res.data.items.slice(0, 3)) console.log(it.id, it.title, it.price, it.price_type, it.paid_placement);
const guide = (await client.marktplaats.priceGuide({ query: "playstation 5" })) as any;
for (const b of guide.data.bands) console.log(b.band, b.min_price, b.max_price, b.average_price);
```

Captured in December 2026: "iphone 13" matched 5,172 live ads on
marktplaats.nl. The price guide for "playstation 5" showed asking-price bands
of 12-500 EUR (average 233.04, 123 similar ads), 525-850 (720.81, 261) and
875-1,400 (1,083.38, 92). Every call raises the request timeout to
`MARKTPLAATS_TIMEOUT` (120s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Cdiscount](https://scavio.dev/cdiscount-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Cdiscount (cdiscount.com, the French store and marketplace). Product search and
category listings in the site's own order (no other sort is offered) with its
facet filters, one product in full (taxes, offers summary, variants, specs,
rating criteria, the five reviews and the questions the page shows), every
offer of one product from Cdiscount and its marketplace sellers, and one
seller's shop with its rating, sales count and legal details (for a sole
trader, just the legal form). Strike prices come with the label Cdiscount shows
(Prix de comparaison, Prix le + bas sur 30j). No reviewer or asker names; no
seller e-mail, phone or address. France, EUR. 5 endpoints on `client.cdiscount`
(new in 0.122.0): `search`, `product`, `offers`, `category`, `seller`. See the
[docs](https://scavio.dev/docs/cdiscount-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call; `offers` 5. `credits_used` in the response is what was charged.

```typescript
const res = (await client.cdiscount.search({ query: "aspirateur dyson" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 3)) console.log(it.product_id, it.name, it.price, it.strike_price, it.seller.name);
const item = (await client.cdiscount.product({ product_id: "airpods5" })) as any;
console.log(item.data.title, item.data.price, item.data.taxes.eco_participation, item.data.offers_summary);
const offers = (await client.cdiscount.offers({ product_id: "dys1691797538506" })) as any;
console.log(offers.data.offers.map((o: any) => [o.price, o.condition, o.seller.name]));
```

Captured in December 2026: "aspirateur dyson" matched 91 products. APPLE
AirPods 5 (product airpods5) was 139 EUR sold by Cdiscount, with a 0.98 EUR
eco-participation and a 4.59 rating from 27 reviews. The Dyson V8 Absolute had
2 offers, sorted by price from 299 EUR. Every call raises the request timeout
to `CDISCOUNT_TIMEOUT` (120s; `offers` `CDISCOUNT_SLOW_TIMEOUT`, 180s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [OTTO](https://scavio.dev/otto-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

OTTO (otto.de, Germany). Product search with OTTO's own sorts (topseller,
price, largest reduction as shown, newest, rating) and every facet as a filter,
the filter panel for a search or category, category listings by rule, the
category menu, campaign deals (Deal der Woche, Angebote der Woche and the rest)
and reduced products, one product in full (variations, delivery, shipping,
returns, seller), product reviews with sort and star filter, search suggestions
and one marketplace seller. Prices, the UVP and discount labels are returned as
shown by OTTO; Scavio computes no saving. Germany, EUR. 9 endpoints on
`client.otto` (new in 0.122.0): `search`, `filters`, `category`, `categories`,
`deals`, `product`, `reviews`, `suggestions`, `seller`. See the
[docs](https://scavio.dev/docs/otto-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `product` 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.otto.search({ query: "kaffeevollautomat", brand: "de-longhi", sort: "preis-aufsteigend" })) as any;
console.log(res.data.total, res.data.last_page, res.data.next_offset);
for (const it of res.data.items.slice(0, 3)) console.log(it.product_id, it.name, it.price, it.uvp, it.discount_label);
const item = (await client.otto.product({ product_id: "2094820830" })) as any;
console.log(item.data.name, item.data.price, item.data.uvp_text, item.data.seller.name, item.data.rating);
const deals = (await client.otto.deals({ deal: "deal-der-woche" })) as any;
console.log(deals.data.total);
```

Captured in December 2026: "kaffeevollautomat" filtered to De'Longhi matched
131 products, and the Deal der Woche held 191. The Samsung GU55U7099HU 55-inch
TV (product 2094820830) was 349 EUR with "UVP 749,00 €" as shown by OTTO, sold
by OTTO, rated 4.6 from 112 reviews. Every call raises the request timeout to
`OTTO_TIMEOUT` (120s) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [MediaMarkt](https://scavio.dev/mediamarkt-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

MediaMarkt (Germany, Austria, the Netherlands, Belgium in Dutch or French,
Switzerland in German, French or Italian, Spain, Poland, Hungary, Turkey),
MediaWorld (Italy, `country: "it"`) and Saturn (Germany, `site: "saturn"`), in
each market's language and currency. Product search with six sorts, brand,
seller, campaign, refurbished, price and site filters, category listings, the
category tree, one product in full (offers, delivery, energy label, the other
chain's price, rating), campaign deal pages, brand pages, the store list and
one store with its hours. Strike prices are returned with their type and label
as shown by the retailer (for example the manufacturer's UVP in Germany). Stock
per store and search suggestions are not available. 8 endpoints on
`client.mediamarkt` (new in 0.122.0): `search`, `category`, `categories`,
`product`, `deals`, `brand`, `stores`, `store`. See the
[docs](https://scavio.dev/docs/mediamarkt-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; 2 in Spain (`country: "es"` or a mediamarkt.es link). `credits_used` in the response is what was charged.

```typescript
const res = (await client.mediamarkt.search({ query: "iphone 16", sort: "price_asc", seller: "mediamarkt" })) as any;
console.log(res.data.storefront, res.data.total, res.data.max_page);
const item = (await client.mediamarkt.product({ product_id: 2919001 })) as any;
console.log(item.data.name, item.data.price.amount, item.data.price.strike_price.label);
console.log(item.data.other_chain.chain, item.data.other_chain.price, item.data.rating);
const it = (await client.mediamarkt.stores({ country: "it" })) as any;
console.log(it.data.storefront, it.data.count);
```

Captured in December 2026: "iphone 16" on mediamarkt.de, sold by MediaMarkt and
sorted by price, matched 348 products. The BOSCH WGG244ZECO washing machine
(product 2919001) was 499 EUR with a struck UVP of 1,179 EUR as shown by
MediaMarkt, 499 EUR at Saturn too, and rated 4.77 from 362 reviews. MediaWorld
(Italy) listed 157 stores. Every call raises the request timeout to
`MEDIAMARKT_TIMEOUT` (180s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Fnac](https://scavio.dev/fnac-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Fnac (fnac.com, fnac.be in French or Dutch, fnac.pt, fnac.es and fnac.ch),
chosen with `site`; prices in EUR, CHF on fnac.ch. Product search, category,
hub and deal pages (Ventes Flash, Bons plans) with the site's sorts and facet
filters, the category and deal page map, one product in full (eco-part,
availability, marketplace summary and featured offers), the marketplace offers
of one product (new, used or refurbished; a used offer's seller name is
withheld where Fnac withholds it), product reviews, a product's stock at the
Fnac stores near a point or postcode, and the stores themselves. Prices are the
public prices shown to a visitor who is not logged in; strike prices as shown
by Fnac. 9 endpoints on `client.fnac` (new in 0.122.0): `search`, `category`,
`categories`, `deals`, `product`, `offers`, `reviews`, `storeStock`, `stores`.
See the
[docs](https://scavio.dev/docs/fnac-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `reviews` 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.fnac.search({ query: "iphone 15" })) as any;
console.log(res.data.total, res.data.total_pages);
const item = (await client.fnac.product({ prid: 18573408 })) as any;
console.log(item.data.title, item.data.price, item.data.availability.store_text, item.data.marketplace.offers);
const stock = (await client.fnac.storeStock({ prid: 18573408, postcode: "69002" })) as any;
console.log(stock.data.count, stock.data.availability_counts);
for (const s of stock.data.stores.slice(0, 3)) console.log(s.name, s.distance_km, s.stock_label);
```

Captured in December 2026: "iphone 15" on fnac.com matched 11,425 products. The
Apple iPhone 15 128 GB (prid 18573408) was 809.99 EUR, with 40 used offers from
403.99 EUR. Near postcode 69002 (Lyon) the site listed its stock at 25 stores.
Every call raises the request timeout to `FNAC_TIMEOUT` (180s) and never lowers
a longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Darty](https://scavio.dev/darty-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Darty (darty.com, France). Product search, category listings and a category's
Bons Plans page with five sorts, Darty's category map, one product in full
(strike price with Darty's own label and explanation, delivery, click and
collect, other offers), every offer of one product from Darty and its
marketplace sellers, reviews after purchase or long-term reviews, click and
collect availability for a product near a French postcode, one store, the store
directory by region or city, and search suggestions. Strike prices and their
labels (e.g. Prix le plus bas sur 30j) are returned verbatim as shown by Darty.
France, EUR. 11 endpoints on `client.darty` (new in 0.122.0): `search`,
`category`, `categories`, `deals`, `product`, `offers`, `reviews`,
`storeStock`, `store`, `stores`, `suggestions`. See the
[docs](https://scavio.dev/docs/darty-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `offers` 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.darty.search({ query: "lave linge" })) as any;
console.log(res.data.total, res.data.total_pages);
const item = (await client.darty.product({ codic: 7460252 })) as any;
console.log(item.data.title, item.data.price, item.data.strike_price, item.data.strike_price_label);
const stock = (await client.darty.storeStock({ codic: 7460252, zip_code: "75001" })) as any;
for (const s of stock.data.stores.slice(0, 3)) console.log(s.name, s.distance_km, s.pickup_text);
const reviews = (await client.darty.reviews({ codic: 7460252, type: "long_term" })) as any;
```

Captured in December 2026: "lave linge" matched 1,440 products. The Electrolux
EW2F7814FA washing machine (codic 7460252) was 399.99 EUR with a struck 479.99
EUR labelled "Prix le plus bas sur 30j" as shown by Darty. Near postcode 75001
the site listed 5 stores for click and collect, the nearest 200 m away. Every
call raises the request timeout to `DARTY_TIMEOUT` (180s) and never lowers a
longer client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Currys](https://scavio.dev/currys-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Currys (currys.co.uk, GBP, `country: "gb"`, and currys.ie, EUR, `country: "ie"`).
Product search and listing pages (categories, brand pages, deal pages) with
five sorts, brand, type, rating, price and facet filters, one product in full,
product reviews, stores near a latitude and longitude, search suggestions and
the category map. Was prices and save texts are returned verbatim as shown by
Currys, with the date window the site gives. Delivery options by postcode and
store stock are not available. 7 endpoints on `client.currys` (new in 0.122.0):
`search`, `category`, `product`, `reviews`, `stores`, `suggestions`,
`categories`. See the
[docs](https://scavio.dev/docs/currys-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `search` 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.currys.search({ query: "samsung galaxy buds" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 3)) console.log(it.id, it.name, it.price, it.was_price_text, it.rating);
const item = (await client.currys.product({ id: 10274386 })) as any;
console.log(item.data.name, item.data.price, item.data.save_text, item.data.was_price_text);
const near = (await client.currys.stores({ lat: 53.4794, lng: -2.2453 })) as any;
console.log(near.data.stores.slice(0, 3).map((s: any) => [s.name, s.distance_miles]));
```

Captured in December 2026: "samsung galaxy buds" matched 315 products on
currys.co.uk. The JVC LT-40CR350 40-inch TV (id 10274386) was 169 GBP with
"Save £50.99" and "Was £219.99 (from 06/05/26 to 29/09/26)" as shown by Currys.
The nearest store to central Manchester was Manchester Arndale, 0.3 miles away.
Every call raises the request timeout to `CURRYS_TIMEOUT` (180s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [PcComponentes](https://scavio.dev/pccomponentes-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

PcComponentes (pccomponentes.com and its .pt, .fr, .it, .de and .be
storefronts, chosen with `country`; Belgium in Dutch or French). Product search
with seven sorts and price, condition, seller type and brand filters, one
product in full (every offer, stock units and Spain store stock folded in,
strike price and the site's own 30, 60 and 90-day lowest prices as shown by
PcComponentes, PcComponentes' own review summary), product reviews, the
category map, category and brand listings, the weekly top offers (Spain only)
and one marketplace seller's store. Prices are EUR including VAT. 8 endpoints
on `client.pccomponentes` (new in 0.122.0): `search`, `product`, `reviews`,
`categories`, `category`, `brand`, `deals`, `seller`. See the
[docs](https://scavio.dev/docs/pccomponentes-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.pccomponentes.search({ query: "ssd 1tb", sort: "price_asc", condition: "new" })) as any;
console.log(res.data.total, res.data.total_pages);
const item = (await client.pccomponentes.product({ product_id: 307638 })) as any;
console.log(item.data.name, item.data.price, item.data.strike_price, item.data.stock_units, item.data.lowest_prices);
for (const o of item.data.offers.slice(0, 3)) console.log(o.seller, o.price, o.availability);
const fr = (await client.pccomponentes.product({ product_id: 307638, country: "fr" })) as any;
console.log(fr.data.site, fr.data.price);
```

Captured in December 2026: "ssd 1tb" (new, by price) matched 289 products on
pccomponentes.com. The Crucial BX500 1TB (product 307638) was 169.95 EUR with a
PVPR of 196.33 EUR and 18 units in stock, and a 30-day lowest price of 172.07
EUR, as shown by PcComponentes. Every call raises the request timeout to
`PCCOMPONENTES_TIMEOUT` (180s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Albert Heijn](https://scavio.dev/albertheijn-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Albert Heijn (ah.nl, the Netherlands, and ah.be, Belgium, chosen with
`country`; Dutch, EUR). Product search with the shop's eleven orders and brand,
diet, allergy, Nutri-Score, price band, product type and Bonus filters, one
product in full, this week's Bonus offers (and next week's from midweek) by
Bonus category, the products of one Bonus group, the category tree, category
listings, stores in a city and one store. Bonus prices and was prices are
returned as shown by Albert Heijn; a Gall & Gall customer-card price is
returned apart as `member_price`. The personal Bonus Box is not included. 8
endpoints on `client.albertheijn` (new in 0.122.0): `search`, `product`,
`bonus`, `bonusGroup`, `categories`, `category`, `stores`, `store`. See the
[docs](https://scavio.dev/docs/albertheijn-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.albertheijn.search({ query: "kaas", sort: "PRICE_LOW_HIGH", bonus: true })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 3)) console.log(it.product_id, it.title, it.price, it.was_price, it.nutri_score);
const bonus = (await client.albertheijn.bonus({ category: "kaas" })) as any;
console.log(bonus.data.period, bonus.data.promotions.slice(0, 3).map((p: any) => [p.title, p.product_count]));
const be = (await client.albertheijn.search({ query: "melk", country: "be" })) as any;
console.log(be.data.country, be.data.total);
```

Captured in December 2026: "kaas" with the Bonus filter matched 87 products on
ah.nl. Bonus week 49 (2026-11-30 to 2026-12-06) held 6 cheese promotions, among
them "Alle Old Amsterdam" across 20 products. Every call raises the request
timeout to `ALBERTHEIJN_TIMEOUT` (180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Jumbo Supermarkten](https://scavio.dev/jumbo-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Jumbo Supermarkten (jumbo.com online groceries, the Netherlands, EUR). Product
search with the shop's four orders (popularity, price, price per kg / l /
piece) and category, brand, on-offer and attribute filters, one product in
full, the current offers (week and season), the products of one promotion, the
category tree one level at a time, category listings, stores near a town or
city and one store. Offer prices are returned as shown by Jumbo. 8 endpoints on
`client.jumbo` (new in 0.122.0): `search`, `product`, `offers`, `offer`,
`categories`, `category`, `stores`, `store`. See the
[docs](https://scavio.dev/docs/jumbo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.jumbo.search({ query: "melk", sort: "unit_price_asc" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 3)) console.log(it.sku, it.title, it.price, it.promo_price, it.unit_price, it.unit);
const offers = (await client.jumbo.offers()) as any;
console.log(offers.data.count, offers.data.groups);
const near = (await client.jumbo.stores({ city: "Eindhoven" })) as any;
```

Captured in December 2026: "melk" matched 331 products. The offers page held
165 promotions, 140 for the week and 25 for the season. Every call raises the
request timeout to `JUMBO_TIMEOUT` (180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [JB Hi-Fi](https://scavio.dev/jbhifi-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

JB Hi-Fi (jbhifi.com.au, AUD, `country: "au"`, and jbhifi.co.nz, NZD,
`country: "nz"`). Product search, collection (category), brand and deal listings
with eight sorts and facet filters, one product in full, a product's
availability at chosen stores or the stores nearest a postcode (in stock and on
display flags per store; JB Hi-Fi shows no unit counts), the store list, the
category menus, the current catalogues, search suggestions and product reviews.
A was price is returned only when JB Hi-Fi shows one. SKUs and store ids differ
between the two markets. 11 endpoints on `client.jbhifi` (new in 0.122.0):
`search`, `product`, `storeStock`, `stores`, `category`, `brand`, `deals`,
`categories`, `catalogues`, `suggestions`, `reviews`. See the
[docs](https://scavio.dev/docs/jbhifi-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `storeStock` with a `postcode` 2, `reviews` by `sku` alone 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.jbhifi.search({ query: "airpods" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const it of res.data.items.slice(0, 3)) console.log(it.sku, it.title, it.price, it.was_price, it.in_stock_store_count);
const stock = (await client.jbhifi.storeStock({ handle: "apple-airpods-5", store_id: [99, 2] })) as any;
console.log(stock.data.in_stock_count, stock.data.stores.map((s: any) => [s.name, s.in_stock, s.on_display]));
const nz = (await client.jbhifi.search({ query: "airpods", country: "nz" })) as any;
```

Captured in December 2026: "airpods" matched 205 products on jbhifi.com.au.
Apple AirPods 5 was 219 AUD and showed as in stock at 214 stores; both stores
asked for (99 Claremont Quarter, WA, and 2 Camberwell, VIC) had it in stock.
Every call raises the request timeout to `JBHIFI_TIMEOUT` (120s; `search`,
`storeStock`, `stores`, `category`, `brand`, `deals`, `catalogues`, `reviews`
`JBHIFI_SLOW_TIMEOUT`, 180s) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [El Corte Ingles](https://scavio.dev/elcorteingles-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

El Corte Ingles (elcorteingles.es, Spain, and elcorteingles.pt, Portugal,
chosen with `country`; EUR). Product search with the site's ten sorts (search
takes no filters), one product in full (variants, availability, delivery
estimate, returns), a product's stock at stores of a Spanish province or at
chosen stores (in stock and pickup flags with dates; El Corte Ingles shows no
unit counts), the store list, the category tree, category and brand listings
with facet filters, a category's discount page, search suggestions and reviews
(Spain only). The struck price is the PVPR, the supplier's recommended retail
price, returned as shown by El Corte Ingles. 10 endpoints on
`client.elcorteingles` (new in 0.122.0): `search`, `product`, `storeStock`,
`stores`, `categories`, `category`, `brand`, `deals`, `suggestions`, `reviews`.
See the
[docs](https://scavio.dev/docs/elcorteingles-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.elcorteingles.search({ query: "funda movil" })) as any;
console.log(res.data.total, res.data.total_pages);
const item = (await client.elcorteingles.product({ id: "A200840930" })) as any;
console.log(item.data.title, item.data.price, item.data.pvpr, item.data.discount_percent);
console.log(item.data.availability.delivery_date, item.data.seller.name);
const stock = (await client.elcorteingles.storeStock({ id: "A200998377", province: "08" })) as any;
console.log(stock.data.in_stock_count, stock.data.stores.slice(0, 3).map((s: any) => [s.name, s.in_stock, s.pickup_date]));
```

Captured in December 2026: the LG OLED48G66LS 48-inch TV (A200840930) was 1,149
EUR with a PVPR of 1,899 EUR (39%) as shown by El Corte Ingles. A bath towel
(A200998377) was in stock at 2 of the 7 stores of province 08 (Barcelona).
Every call raises the request timeout to `ELCORTEINGLES_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Big W](https://scavio.dev/bigw-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Big W (bigw.com.au, the Australian discount department store chain; AUD).
Product search with six sorts and in-stock, category, brand, deal and sold-by
filters, search suggestions, one product in full, prices for up to 150 product
codes in one call, category and brand listings, the category tree, deal
listings (clearance, price drop, big deal, lowest price in 7 or 14 days, new,
special: Big W's own labels), stores near a postcode, suburb or point, and a
product's stock at up to 10 stores (in stock, low stock or out of stock as Big
W shows it; no unit counts) with delivery options for a postcode. Prices are
national by default or per state (`state`); was prices, was dates, savings and
labels are returned as shown by Big W. 10 endpoints on `client.bigw` (new in
0.122.0): `search`, `suggestions`, `product`, `prices`, `category`,
`categories`, `brand`, `deals`, `stores`, `storeStock`. See the
[docs](https://scavio.dev/docs/bigw-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `product` 2; `storeStock` 2, 3 with a `delivery_postcode` and no `delivery_suburb`. `credits_used` in the response is what was charged.

```typescript
const res = (await client.bigw.search({ query: "air fryer", sort: "price_asc" })) as any;
console.log(res.data.total, res.data.max_page);
const prices = (await client.bigw.prices({ codes: ["6000502", "6017521", "447607"], state: "WA" })) as any;
console.log(prices.data.items.map((i: any) => [i.code, i.name, i.price, i.was_price]));
const stock = (await client.bigw.storeStock({ code: "6017521", store_id: ["0130", "0121"], delivery_postcode: "2171" })) as any;
console.log(stock.data.in_stock_count, stock.data.stores.map((s: any) => [s.store_id, s.in_store_status]));
const clearance = (await client.bigw.deals({ type: "clearance" })) as any;
```

Captured in December 2026: "air fryer" matched 3,639 products. The Breville
Easy Flow kettle (code 6000502) was 69 AUD in WA. Product 6017521 showed as in
stock at both stores asked for, with a minimum delivery fee of 8 AUD to
postcode 2171. Every call raises the request timeout to `BIGW_TIMEOUT` (120s;
`product`, `categories`, `storeStock` `BIGW_SLOW_TIMEOUT`, 180s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [GOAT](https://scavio.dev/goat-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

GOAT (goat.com, the sneaker and apparel marketplace; one global catalogue,
product text in English). Product search by keywords or style code with four
sorts and condition, brand, category, product type, gender, color, year, size,
price, instant-ship, under-retail and collection filters, one product in full
with a row per size, shoe condition and box condition (lowest price,
instant-ship lowest price, last sale and stock status, in GOAT's own codes),
the same size prices on their own, a product's recent sales (newest first, 20
a page, in US dollars in every market; no buyer data), the brands and the
category tree with GOAT's counts, the products GOAT recommends on a product's
page, and the countries and currencies GOAT lists. Prices are returned as
shown by GOAT in the market currency chosen by `country` and `currency` (14
currencies), with GOAT's own US dollar figure next to each; Scavio computes
none. GOAT shows no sellers. 8 endpoints on `client.goat` (new in 0.123.0):
`search`, `product`, `prices`, `sales`, `brands`, `categories`, `related`,
`countries`. See the
[docs](https://scavio.dev/docs/goat-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `product` 2 (1 when the size prices do not answer); `countries` 0. `credits_used` in the response is what was charged.

```typescript
const res = (await client.goat.search({ query: "jordan 4" })) as any;
console.log(res.data.total, res.data.has_more);
for (const it of res.data.items.slice(0, 3)) console.log(it.id, it.name, it.retail_price, it.lowest_price, it.instant_ship_lowest_price);
const item = (await client.goat.product({ product_id: 1730008 })) as any;
console.log(item.data.name, item.data.sku, item.data.retail_price, item.data.count, item.data.in_stock_count);
for (const r of item.data.prices.slice(0, 3)) console.log(r.size, r.shoe_condition, r.box_condition, r.lowest_price, r.last_sold_price, r.stock_status);
const jp = (await client.goat.prices({ product_id: "1068308", country: "JP" })) as any;
console.log(jp.data.currency, jp.data.prices.slice(0, 3).map((r: any) => [r.size, r.lowest_price, r.lowest_price_usd]));
const sales = (await client.goat.sales({ slug: "990v6-made-in-usa-castlerock-m990gl6" })) as any;
console.log(sales.data.sales.slice(0, 3).map((s: any) => [s.size, s.price, s.purchased_at]), sales.data.next_cursor);
```

Captured in December 2026: "jordan 4" matched 1,040 products. The Air Jordan 4
Retro OG 'Bred' 2026 (product 1730008, style IX8180 001, retail 230 USD) had 36
size and condition rows, 29 in stock; in size 10, new with the box in good
condition, GOAT showed a lowest price of 241 USD, an instant-ship lowest price
of 269 USD and a last sale of 241 USD. In Japan, size 10 of product 1068308
(slug 990v6-made-in-usa-castlerock-m990gl6) showed a lowest price of 39,930
JPY, GOAT's own figure 245.73 USD. Its recent sales came 20 a page in US
dollars, the newest a size 10 at 179 USD. Every call raises the request
timeout to `GOAT_TIMEOUT` (120s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged.

### [StockX](https://scavio.dev/stockx-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

StockX (stockx.com, the resale marketplace for sneakers, apparel, collectibles,
trading cards and electronics). US market only, prices in US dollars. Search by
keywords or style id with four sorts and category, brand, gender, condition,
color, below-retail, Available Now, Xpress Ship, price and size filters; one
product's catalogue (style id, colorway, retail price, release date as listed,
every size with its conversions); the per-size market numbers (lowest ask,
highest bid and last sale, ask counts and lowest asks per shipping speed, the
price with StockX's processing fee, the annual average, volatility, sales count
and price premium, and the 90-day and 72-hour sales counts); a category's or a
brand's listing; and the filters StockX offers with its counts. Every figure is
returned as shown by StockX; Scavio computes none. Product-level numbers in
listings are taken across all sizes, so a highest bid can be above the lowest
ask. StockX caps a listing at 1,000 results, some release dates are
placeholders far ahead, and promoted tiles are kept in place with `is_ad` true.
StockX shows no sellers or buyers, so none are returned. StockX's own developer
API needs an approved seller account and an API key. 6 endpoints on
`client.stockx` (new in 0.123.0): `search`, `product`, `market`, `category`,
`brand`, `filters`. See the
[docs](https://scavio.dev/docs/stockx-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call; `market` 2 with `style_id`, 4 with `url_key` or `url` alone, 2 more when the size ladder runs onto a second page. `credits_used` in the response is what was charged.

```typescript
const res = (await client.stockx.search({ query: "jordan 4", sort: "most_active" })) as any;
console.log(res.data.total, res.data.total_capped, res.data.page_count, res.data.has_more);
for (const it of res.data.items.slice(0, 3)) console.log(it.url_key, it.title, it.is_ad, it.market.lowest_ask, it.market.highest_bid, it.market.last_sale);
const item = (await client.stockx.product({ url_key: "nike-dunk-low-retro-white-black-2021" })) as any;
console.log(item.data.title, item.data.style_id, item.data.retail_price, item.data.release_date, item.data.size_count);
const mk = (await client.stockx.market({ style_id: "IX8180-001", size_type: "men" })) as any;
console.log(mk.data.url_key, mk.data.matched_by, mk.data.count, mk.data.pages_read);
const row = mk.data.sizes.find((r: any) => r.size === "US M 10");
console.log(row.lowest_ask, row.highest_bid, row.last_sale, row.asks.standard.count, row.asks.standard.lowest_ask_with_processing_fee);
console.log(row.annual.sales_count, row.annual.price_premium, row.last_72_hours.sales_count);
const filters = (await client.stockx.filters()) as any;
console.log(filters.data.categories.slice(0, 3).map((c: any) => [c.slug, c.count]));
```

Captured in December 2026: "jordan 4" sorted most active hit StockX's cap of
1,000 results (25 pages of 40); the first page carried 48 tiles, 8 of them
promoted. The Jordan 4 Retro OG Bred (2026) led with a lowest ask of 218 USD, a
highest bid of 250 USD and a last sale of 252 USD, taken across all sizes. The
Nike Dunk Low Retro White Black Panda (style DD1391-100) listed a retail price
of 115 USD, a release date of 2021-03-10 and 24 sizes. By style id IX8180-001
the market call matched that Jordan 4 and returned 25 men's sizes from one
page; in US M 10 StockX showed a lowest ask of 234 USD (248.02 USD with the
processing fee, 216 standard asks), a highest bid of 225 USD, a last sale of
234 USD, 1,197 sales over the year at a price premium of 0.017 and 239 sales in
the last 72 hours. Every call raises the request timeout to `STOCKX_TIMEOUT`
(180s) and never lowers a longer client timeout; failed calls and refused
inputs are not charged, a not-found is charged.

### [SSENSE](https://scavio.dev/ssense-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

SSENSE (ssense.com, the luxury and designer fashion retailer). 36 storefront
countries, chosen with `country` (default us), each in the currency SSENSE
shows for it, with `language` where a country has two (ca and ch en or fr, jp
en or ja, kr en or ko, cn en or zh); text comes back in that language as the
storefront shows it, not translated. Prices and sale depth differ by country.
Search by keywords within a department (`gender`: men, women or
everything-else), optionally within one designer, one category or the sale;
one designer's products; one category's products; the sale; every designer in
SSENSE's designer filter; and the category tree with the product count SSENSE
shows for each. Seven sorts, and `color` and `size` filters checked against the
listing's own filter (an unknown size or colour is refused with a 400, not
charged). Price, regular price, sale price, `price_source` (full_price or
markdown) and `final_sale` are returned as shown by SSENSE; Scavio computes no
discount. One product returns stock per size: exact units where the page shows
them, otherwise in stock plus the low-stock number SSENSE shows
(`stock_detail` says which), with garment measurements per size. A listing's
`total` can be null when SSENSE shows only the number of pages
(`total_pages`). SSENSE shows no reviews, so none are returned. SSENSE offers
no public API. 7 endpoints on `client.ssense` (new in 0.123.0): `search`,
`product`, `designer`, `category`, `sale`, `designers`, `categories`. See the
[docs](https://scavio.dev/docs/ssense-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.ssense.search({ query: "hoodie", gender: "men", sort: "price_desc" })) as any;
console.log(res.data.currency, res.data.total, res.data.total_pages, res.data.count, res.data.facets.sale_count);
for (const it of res.data.items.slice(0, 3)) console.log(it.id, it.brand.name, it.name, it.price, it.regular_price, it.sale_price);
const item = (await client.ssense.product({ id: "19660831" })) as any;
console.log(item.data.brand.name, item.data.name, item.data.style_code, item.data.currency);
console.log(item.data.price, item.data.regular_price, item.data.sale_price, item.data.price_source, item.data.final_sale);
console.log(item.data.stock_detail, item.data.variants.map((v: any) => [v.size, v.in_stock, v.low_stock]));
const sale = (await client.ssense.sale({ gender: "women", sort: "discount_desc" })) as any;
console.log(sale.data.total, sale.data.items[0].price, sale.data.items[0].regular_price, sale.data.items[0].final_sale);
const cats = (await client.ssense.categories({ gender: "women" })) as any;
console.log(cats.data.categories.map((c: any) => [c.slug, c.product_count]));
const designers = (await client.ssense.designers({ gender: "men" })) as any;
console.log(designers.data.count, designers.data.designers[0].slug);
```

Captured in December 2026 on the US storefront (USD): "hoodie" in the men's
department sorted by price, high to low, returned 120 products on page 1 of
11 with `total` null (SSENSE showed only the page count) and a sale count of
1,004; it led with a TOM FORD jacket at 3,390 USD, and the third row, a Rick
Owens jacket, showed 2,673 USD against a regular price of 2,970 USD. Product
19660831, a VETEMENTS hoodie (style code 262669M202006), showed 655 USD
against a regular price of 1,310 USD, `price_source` markdown and
`final_sale` false; `stock_detail` was in_stock_low_stock, with sizes XS to
XL in stock and low-stock numbers of 3, 2, 1 and 3 on XS to L. The women's
sale sorted by deepest discount counted 15,878 products and led with a 29 USD
T-shirt regularly 195 USD, marked final sale. The women's category tree
listed clothing (13,973 products), accessories (4,268), shoes (4,249) and bags
(2,676); the men's designer filter listed 342 designers. Every call raises the
request timeout to `SSENSE_TIMEOUT` (180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Vestiaire Collective](https://scavio.dev/vestiaire-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Vestiaire Collective (vestiairecollective.com, the pre-owned luxury fashion
marketplace). One catalogue for every market: the buyer `country` (US, GB,
FR, DE, IT, ES, NL, SE, DK, CH, KR, HK, JP, SG, AU, CA; default US),
`currency` (12) and `language` (10) are chosen per call and echoed as
`market`. Item page prices depend on the buyer country, listings rank local
items first, and names, conditions and categories come back in the market
language as the site shows them. Search by keywords with four sorts and
`availability` (for sale, sold or all), filtered by designer, model,
universe, category, condition (the site's own grades), colour, material,
seller, size, where the item is, seller badge, vintage, direct shipping,
price bucket (0-100, 100-500 or 500+ in the market currency; the site offers
no exact minimum or maximum) and price drop; sold listings; one item; a
seller's public profile and listings; the designer directory and one
designer's listings; the category tree; one category's listings by id or by
catalog page path; and search suggestions. Prices are returned as shown by
Vestiaire Collective; `original_price` is the seller's own earlier price for
the item, never a retail price, and `price_drop_percent` is the site's own
figure. Sold listings are the ones Vestiaire Collective still shows, a
partial record. Vestiaire Collective counts at most 10,000 results
(`total_capped`) and serves results up to offset 1,000, so about 1,050
results are reachable per query: narrow with filters for more. Private
sellers are returned without name, username or picture; business sellers
with their shop name and username. There are no public seller reviews, price
history or fee breakdown, so none are returned. Vestiaire Collective offers
no public API. 10 endpoints on `client.vestiaire` (new in 0.123.0):
`search`, `sold`, `product`, `seller`, `sellerListings`, `brands`, `brand`,
`categories`, `category`, `suggestions`. See the
[docs](https://scavio.dev/docs/vestiaire-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `category` by `path` 2 (the catalog page is read
  first). `credits_used` in the response is what was charged.

```typescript
const res = (await client.vestiaire.search({ query: "chanel bag", limit: 12 })) as any;
console.log(res.data.market, res.data.total, res.data.total_capped, res.data.count, res.data.price_stats);
for (const it of res.data.items.slice(0, 3))
  console.log(it.id, it.brand.name, it.name, it.price.formatted, it.original_price?.formatted, it.price_drop_percent);
const item = (await client.vestiaire.product({ id: "74535422" })) as any;
console.log(item.data.name, item.data.price.formatted, item.data.original_price.formatted, item.data.condition.name);
console.log(item.data.measurements_text, item.data.authentication.included);
const s = item.data.seller;
console.log(s.segment, s.country_iso, s.products_sold, s.products_listed, s.sales_history);
const sold = (await client.vestiaire.sold({ query: "hermes birkin", limit: 12 })) as any;
console.log(sold.data.total, sold.data.items.slice(0, 2).map((i: any) => [i.name, i.price.formatted]));
const seller = (await client.vestiaire.seller({ seller_id: "19199976" })) as any;
console.log(seller.data.segment, seller.data.badges, seller.data.products_sold, seller.data.products_listed, seller.data.followers);
const cats = (await client.vestiaire.categories({ universe: "women" })) as any;
console.log(cats.data.universes[0].top_categories.slice(0, 3).map((t: any) => [t.top_category_id, t.name, t.count]));
const sug = (await client.vestiaire.suggestions({ query: "birk" })) as any;
console.log(sug.data.suggestions.slice(0, 3).map((x: any) => x.text));
```

Captured in December 2026 on the US market (USD): "chanel bag" reached
Vestiaire Collective's count of 10,000 results (`total_capped` true) with
listed prices from 105 to 95,300 USD. Its second row, a Chanel
Timeless/Classique leather crossbody bag (item 74535422), showed 987 USD
against the seller's own earlier price of 1,313 USD, a price drop of 25% as
shown. That item was graded "Good condition", measured width 7.3 in, height
4 in and depth 1.2 in, and `authentication.included` was false (the page
offered it as an option at checkout). Its seller was a private (C2C) seller
in the US, returned by id only, with 149 products sold and 45 listed, and a
six-month record of 163 sold, 156 shipped and 7 cancelled. "hermes birkin"
returned 689 sold listings still shown, led by a Birkin 25 leather bag at
16,903 USD (the listing's last price as shown). Seller 19199976, a business
(B2C) seller in Germany with the pro and direct-shipping badges, showed
14,231 products sold, 7,277 listed and 25,235 followers. The women's category
tree had 5 top categories, 52 categories and 144 subcategories, led by
clothing (209,937 listings counted, for sale and sold) and bags (96,955);
"birk" suggested birkin, birkin 25 and birkenstock. Every call raises the
request timeout to `VESTIAIRE_TIMEOUT` (120s) and never lowers a longer
client timeout; failed calls and refused inputs are not charged, a not-found
is charged.

### [eBid](https://scavio.dev/ebid-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

eBid (ebid.net, the online auction and fixed-price marketplace, founded in
the UK). One shared listing pool served through 23 country sites and the
`eu` hub, chosen per call with `country` (default `uk`); translated sites
answer in their own language, and every answer echoes `country` and `site`
(code, name, currency, language). Prices are returned as shown by eBid in
the seller's currency, with eBid's own estimate in the site currency when
the seller lists in another one (`converted`, `price_estimate`). Search
live listings (59 a page, eBid's own `total`, 9 sorts) filtered by category,
condition, price range in the site currency, buy-now only, item location,
postcode and distance, seller feedback score and description match; ended
listings (`completed`); one listing, live, ended or sold, with its bid
history (time and amount only) and the sale outcome as shown (method, date
and amount); the category tree with live listing counts; a member's public
profile, feedback (50 a page) and live listings; one store with its
listings; store search by name or owner and the store directory; and a
site's home page (featured, closing soon, new listings, and recently sold
on the uk and us sites only). Ended is not sold: eBid's ended list includes
listings that closed unsold, and a listing that ended with 0 bids did not
sell; open it with `listing` for its bids and the sale outcome. Bidder,
buyer and asker usernames are never returned, feedback never names the
other party, and profiles carry no town or profile text. eBid runs a
developer portal that needs registration and a token. 10 endpoints on
`client.ebid` (new in 0.123.0): `search`, `completed`, `listing`,
`categories`, `seller`, `sellerFeedback`, `sellerListings`, `store`,
`stores`, `home`. See the
[docs](https://scavio.dev/docs/ebid-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.ebid.search({ query: "lego", sort: "price_asc" })) as any;
console.log(res.data.site.currency, res.data.total, res.data.page_size, res.data.pages);
console.log(res.data.categories.slice(0, 3).map((c: any) => [c.name, c.category_id, c.count]));
for (const it of res.data.items.slice(0, 2)) {
  const price = it.buy_now_price ?? it.bid_price;
  console.log(it.listing_id, it.title, price.text, price.converted, it.shipping.text);
}
const ended = (await client.ebid.completed({ query: "lego" })) as any;
console.log(ended.data.total, ended.data.sort);
for (const it of ended.data.items.slice(0, 2))
  console.log(it.title, it.price.text, it.price_estimate.text, it.closed_at);
const item = (await client.ebid.listing({ id: "230666573" })) as any;
console.log(item.data.status, item.data.title, item.data.bid_price.text, item.data.bid_price.estimate.text);
console.log(item.data.bids, item.data.reserve_text, item.data.condition_text, item.data.item_location, item.data.views);
console.log(item.data.shipping.services[0].text, item.data.bid_history, item.data.sale);
const seller = (await client.ebid.seller({ username: "gusfirefly", country: "us" })) as any;
const s = seller.data;
console.log(s.feedback_score, s.positive_percent, s.positive, s.neutral, s.negative);
console.log(s.account_status, s.member_since, s.listings_running, s.seller_country);
const fb = (await client.ebid.sellerFeedback({ username: "gusfirefly", country: "us" })) as any;
console.log(fb.data.page_size, fb.data.has_more, fb.data.items.slice(0, 2).map((f: any) => [f.rating, f.role, f.comment]));
const store = (await client.ebid.store({ store: "CoinOtter" })) as any;
console.log(store.data.name, store.data.total, store.data.store_categories.slice(0, 2).map((c: any) => [c.name, c.count]));
const cats = (await client.ebid.categories({ path: "coins-banknotes" })) as any;
console.log(cats.data.name, cats.data.category_id, cats.data.total_listings, cats.data.subcategories.slice(0, 2).map((c: any) => [c.name, c.count]));
```

Captured in December 2026: on the uk site (GBP) "lego" counted 1,276 live
listings (59 a page, 22 pages), with Toys & Hobbies (category 17, 680
listings) leading the category counts. A Star Wars AT-AT building guide
showed a buy-now price of £14.65, eBid's estimate converted from the
seller's currency (`converted` true), with free shipping. "lego" ended
listings numbered 375, newest closed first; the first two, closed on 5
December 2026, were priced US$29.00 and US$45.00 by their seller with eBid's
estimates of £22.36 and £34.69 (ended, not necessarily sold). Listing
230666573, an Australian 1935 one penny coin, was live at a bid price of
A$0.45 (about £0.23) with 0 bids, No Reserve, Used, located in Australia,
104 views and Economy Air shipping to the United Kingdom at A$6.50 (£3.32);
its bid history was empty and it had no sale. On the us site, member
gusfirefly showed a feedback score of 27,718 at 100% positive (27,763
positive, 43 neutral, 45 negative), the PLATINUM tier, member since 8
November 2010, 266 listings running and the United States as country; the
newest feedback rows were positive with the member as SELLER. Store
CoinOtter listed 322 items under its own categories (Farthing 78, Penny
97), and the Coins & Banknotes category (642) counted 31,871 live listings,
Banknotes 1,720 of them. Every call raises the request timeout to
`EBID_TIMEOUT` (180s) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [Bonanza](https://scavio.dev/bonanza-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Bonanza (bonanza.com, the US fixed-price marketplace; no auctions). Prices
are returned in USD as shown by Bonanza; with `currency` (CAD, GBP, EUR,
MXN, AUD, BRL or INR) Bonanza's own display conversion is returned at the
rate it states (`currency.rate_usd`), labelled as converted. Search listings
by keyword and / or category (60 a page plus the Featured rows Bonanza
places on top, flagged `featured`; 5 sorts; price range, free shipping and
item-specific `traits` filters); listings sold within the last year
(`sold`, the price shown on the sold listing; Bonanza shows no sale date,
so none is returned); the refinements Bonanza shows (`filters`: categories,
item specifics and price ranges with counts); one listing with condition,
stock, item specifics, shipping, variations, the seller's booth and, with
`include_description`, the seller's description as plain text; the
category list and one category's listings; a seller's booth (24 listings a
page, searchable, with an optional `include_profile`); a user's feedback
(star counts, dated rows with the item, never the buyer's name); search box
suggestions; and coupons (`deals`: the coupons page, or listings that carry
a seller coupon). With a price range, free shipping or traits Bonanza
serves only page 1 (`first_page_only` true, `has_more` false), and some
categories serve only page 1 as well. `ebay_price_stated_by_seller` is the
price the seller states the item sells for on eBay, as Bonanza shows it;
Bonanza does not check it. A booth's feedback figure includes ratings
imported from other marketplaces (`feedback.imported_from_other_sites`).
Avatars, contact links and buyer or reviewer names are never returned, and
emails and phone numbers in free text are replaced by `[removed]`.
Bonanza's API needs developer registration. 10 endpoints on
`client.bonanza` (new in 0.123.0): `search`, `sold`, `filters`, `listing`,
`categories`, `category`, `booth`, `sellerFeedback`, `suggestions`,
`deals`. See the
[docs](https://scavio.dev/docs/bonanza-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `listing` with `include_description` and `booth` with `include_profile` 2. `credits_used` in the response is what was charged.

```typescript
const res = (await client.bonanza.search({ query: "nintendo switch", sort: "price_asc" })) as any;
const d = res.data;
console.log(d.total, d.page_size, d.total_pages, d.featured_count, d.first_page_only);
for (const it of d.items.filter((i: any) => !i.featured).slice(0, 2))
  console.log(it.listing_id, it.title, it.price, it.shipping.text);
const sold = (await client.bonanza.sold({ query: "pokemon" })) as any;
console.log(sold.data.total, sold.data.sold_note);
console.log(sold.data.items.slice(0, 2).map((it: any) => [it.title, it.price]));
const filters = (await client.bonanza.filters({ query: "nintendo switch" })) as any;
console.log(filters.data.traits.slice(0, 3).map((t: any) => [t.name, t.trait_id, t.values.length]));
const item = (await client.bonanza.listing({ listing_id: "776539556", include_description: true })) as any;
const l = item.data;
console.log(l.status, l.price, l.price_range, l.condition, l.stock_text);
console.log(l.shipping.text, l.ebay_price_stated_by_seller, l.bcredits_price);
console.log(l.seller.booth, l.seller.user_id, l.seller.transactions, l.description_status);
const booth = (await client.bonanza.booth({ booth: "RetroGamersUS", query: "zelda", include_profile: true })) as any;
console.log(booth.data.total, booth.data.feedback_count, booth.data.membership, booth.data.profile.joined);
const fb = (await client.bonanza.sellerFeedback({ user_id: "32059770" })) as any;
console.log(fb.data.feedback, fb.data.stars["5"], fb.data.rows.slice(0, 2).map((r: any) => [r.rating, r.left_by, r.date]));
const cat = (await client.bonanza.category({ category_id: "139973", sort: "newest" })) as any;
console.log(cat.data.total, cat.data.total_pages, cat.data.count, cat.data.featured_count);
console.log(((await client.bonanza.suggestions({ term: "kitchenaid" })) as any).data.terms.slice(0, 3));
const deals = (await client.bonanza.deals()) as any;
console.log(deals.data.mode, deals.data.coupon_count, deals.data.coupons.slice(0, 2).map((c: any) => [c.discount, c.booth]));
```

Captured in December 2026: "nintendo switch" sorted by price counted 765
listings (60 a page, 13 pages) with 8 Featured rows on top; the first
organic rows were priced $2 (calculated shipping) and $3.43 ($7.49
shipping) as shown by Bonanza. "pokemon" returned 61 listings sold in the
last year, the first two shown sold at $478 and $567, with no sale dates.
The "nintendo switch" filters listed item specifics such as Color, Brand
and Model. Listing 776539556, a Super Nintendo game, was available at
$29.99 (variations $29.99 - $36.99), Brand New, 999 in stock, $5.50 via
USPS Ground Advantage; the seller stated a $32.99 eBay price and Bonanza
showed a bCredits price of $26.99; booth RetroGamersUS showed 2,070 Bonanza
transactions. That booth had 35 listings matching "zelda", a feedback
figure of 3,146 (2,983 of them imported from other marketplaces, 164 on
Bonanza), Bonanza Gold Pro Member, joined 3 May 2018; 3,128 of its ratings
were five stars. Category 139973 (Video Games) counted 18,527 listings
over 167 pages. "kitchenaid" suggested kitchenaid dishwasher control and
kitchenaid food processor, and the coupons page featured 10 coupons across
18 categories, such as $1 off and 10% off. Every call raises the request
timeout to `BONANZA_TIMEOUT` (180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Discogs](https://scavio.dev/discogs-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Discogs (discogs.com, the music database and record marketplace for
vinyl, CDs and cassettes; one global site, visitor figures in USD as shown
by Discogs). Search the Discogs database (25 a page; `type` all, release,
master, artist or label, with format, genre, style, country, year and
decade filters; search rows carry no prices); one release with its
tracklist, formats, labels and catalogue numbers, identifiers, credits,
have / want counts, rating, the marketplace's for-sale count and lowest
price, and the release page's Statistics box as shown by Discogs (last sold
date and the lowest / median / highest sold price; the full sales history
needs a Discogs login and is not returned); one master release with the
first 40 of its versions (`versions_total` gives the full count); one
artist or label with its profile and the first 25 of its discography
(`discography_total` / `releases_total` give the full count; a label keeps
the business contacts Discogs lists); the marketplace offers for one
release (25, 50, 100 or 250 a page, filtered by ships-from country, media
grade or seller currency), each in the seller's own currency with the
"about $X" USD figure Discogs shows, media and sleeve condition, ships-from
country and the seller's public username, id and rating; one marketplace
listing; a marketplace search across every seller (the first 25 listings
only, with the total, facets and price buckets; later pages are not
available); a seller's storefront (rating, payment methods, ships-from
country, inventory, listings, and the business name and registration id
when Discogs shows a Business Seller block); and a seller's feedback (3 /
6 / 12-month counts, rating, comment and dates, filterable by rating).
Buyer names, avatars, seller locations and seller terms are never
returned. Discogs runs a developer API that needs a registered app for most
uses, with per-minute limits. 10 endpoints on `client.discogs` (new in 0.123.0): `search`,
`release`, `master`, `releaseListings`, `listing`, `marketplaceSearch`,
`artist`, `label`, `seller`, `sellerFeedback`. See the
[docs](https://scavio.dev/docs/discogs-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const res = (await client.discogs.search({ query: "nirvana nevermind", type: "release", format: "Vinyl" })) as any;
console.log(res.data.total, res.data.total_pages, res.data.per_page);
for (const r of res.data.results.slice(0, 2))
  console.log(r.release_id, r.title, r.released, r.country, r.labels[0].catalog_number);
const rel = ((await client.discogs.release({ release_id: "249504" })) as any).data;
console.log(rel.title, rel.country, rel.released, rel.community.have, rel.community.want);
console.log(rel.statistics);
console.log(rel.marketplace.for_sale_count, rel.marketplace.lowest_price);
const offers = ((await client.discogs.releaseListings({ release_id: "249504", sort: "price_asc" })) as any).data;
console.log(offers.total, offers.has_more);
for (const o of offers.listings.slice(0, 2))
  console.log(o.price, o.currency, o.media_condition, o.ships_from, o.about_total_usd);
const master = ((await client.discogs.master({ master_id: "13814" })) as any).data;
console.log(master.title, master.versions_total, master.versions_count, master.marketplace.lowest_price);
const item = ((await client.discogs.listing({ listing_id: "3742297405" })) as any).data;
console.log(item.price, item.currency, item.shipping.price_usd, item.media_condition, item.ships_from);
console.log(item.release.title, item.release.released, item.seller.username);
const market = ((await client.discogs.marketplaceSearch({ query: "miles davis kind of blue", format: "Vinyl", sort: "price_asc" })) as any).data;
console.log(market.total, market.count, market.more_on_discogs, market.price_buckets.slice(0, 2));
const artist = ((await client.discogs.artist({ artist_id: "125246" })) as any).data;
console.log(artist.name, artist.discography_total, artist.discography_count, artist.marketplace.for_sale_count);
const label = ((await client.discogs.label({ label_id: "281" })) as any).data;
console.log(label.name, label.releases_total, label.releases_count, label.parent_label.name);
const seller = ((await client.discogs.seller({ username: "recordsale-de" })) as any).data;
console.log(seller.rating_percent, seller.ratings_count, seller.inventory_total, seller.business_name);
const fb = ((await client.discogs.sellerFeedback({ username: "decks.de" })) as any).data;
console.log(fb.counts, fb.recent.negative, fb.feedback.slice(0, 2).map((r: any) => [r.rating, r.feedback_date]));
```

Captured in December 2026: "nirvana nevermind" as vinyl releases counted
297 results over 12 pages. Release 249504, the 1987 UK 7" of Never Gonna
Give You Up, showed 4,200 have and 598 want, 117 copies for sale from
$0.65, and a Statistics box of lowest $0.45, median $2.58 and highest
$11.69 sold, as shown by Discogs; its 118 offers sorted by price started at
GBP 0.50 (Very Good, ships from the United Kingdom, about $42.21 with
shipping as shown by Discogs) and SEK 10. Master 13814 (Nevermind) had 893
versions, of which the first 40 are returned, with a lowest price of $0.50.
Listing 3742297405 was a 1969 German release of Can's Monster Movie at
EUR 6,585.60 in Good condition, shipped from Germany. The marketplace
search for "miles davis kind of blue" on vinyl counted 2,742 listings and
returned the first 25. Artist 125246 (Nirvana) had 130 main releases (the
first 25 returned) and 22,839 items for sale; label 281 (Blue Note) had
19,846 releases under Capitol Music Group. Seller recordsale-de showed a
99.8% rating from 399,558 ratings and 1,364,066 items, as the business
recordsale & musicberlin GmbH; seller decks.de had 36,269 ratings (38
negative, 7 of them in the last 12 months). Every call raises the request
timeout to `DISCOGS_TIMEOUT` (180s) and never lowers a longer client
timeout; failed calls and refused inputs are not charged, a not-found is
charged.

### [Whatnot](https://scavio.dev/whatnot-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Whatnot (whatnot.com, the live-shopping marketplace: live auction shows
and buy it now listings). Every list is the first page only, because
Whatnot loads more by scrolling and has no page parameter; narrow with
filters, sorts or price bands instead. Search listings by keyword (24 a
page; sorts relevance, price_asc, price_desc, newest; filters
buying_format, price_min / price_max, condition, category, ship_from,
premier_shop) with Whatnot's total (counts stop at 600,000 for very broad
queries and `total_note` says so) and facets; `country` us (default), gb,
ca, de, au, fr, nl or at reads `search` and `listing` as a visitor in that
market. Prices are in the listing's own currency, as shown by Whatnot (USD,
GBP, CAD, EUR or AUD); Whatnot does not convert them for price sorts or
filters. In another market only the default best-match order puts that
market's local sellers first; with an explicit sort rows come from all
sellers, many of them in USD. One listing with its price, price type
(starting price for an auction, buy it now price), condition, attributes,
the show it is sold in, the seller and more of the seller's listings
(shipping cost is not returned: Whatnot prices it for a buyer address).
Live shows by keyword (live or upcoming, sorted by Whatnot's
recommendation or viewers, filtered by category tag ids); one category's
shows (live first, then upcoming, with `live_count` / `upcoming_count`);
one show (title, status, start time, viewers, tags, and its shop's first
items with flash-sale and giveaway counts); Whatnot's top-level categories
with subcategories and show counts. A seller profile (rating, review
count, followers, sold count, average ship days, Premier Shop, badges,
live now; display name and bio only for accounts Whatnot marks as business
sellers), a seller's shop (the first 20 listings with facets), a seller's
latest reviews (overall, shipping, packaging and accuracy ratings, text,
seller response and date; reviewers are never returned) and a seller
search by username (accounts without sales are left out). Bidder, buyer,
reviewer, viewer and chat names, avatars and pickup addresses are never
returned. Live bids, timers and winners are shown only to signed-in
viewers, and sold prices and price history are not shown to visitors, so
none of them is returned. Whatnot's own Seller API covers a seller's own
data, uses a per-seller token and is not accepting new applicants. 10 endpoints on `client.whatnot` (new in 0.123.0): `search`,
`listing`, `shows`, `categoryShows`, `show`, `categories`, `seller`,
`sellerShop`, `sellerReviews`, `sellerSearch`. See the
[docs](https://scavio.dev/docs/whatnot-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `search` and `listing` with `country` set to another market (gb, ca, de, au, fr, nl or at) 2. `credits_used` in the response is what was charged.

```typescript
const res = ((await client.whatnot.search({ query: "charizard", sort: "price_desc", buying_format: "auction" })) as any).data;
console.log(res.market, res.total, res.count, res.has_more);
for (const it of res.items.slice(0, 2)) console.log(it.title, it.format, it.price, it.price_type);
const item = ((await client.whatnot.listing({ id: "TGlzdGluZ05vZGU6MjY5MjIwMDYwNg==" })) as any).data;
console.log(item.title, item.format, item.price, item.condition, item.accepts_offers);
console.log(item.attributes, item.seller.rating, item.seller.review_count, item.more_from_seller.length);
const shows = ((await client.whatnot.shows({ query: "jordan", status: "upcoming" })) as any).data;
console.log(shows.live_total, shows.upcoming_total, shows.count);
const cat = ((await client.whatnot.categoryShows({ category: "pokemon_cards" })) as any).data;
console.log(cat.category.label, cat.category.tag_id, cat.live_total, cat.upcoming_total, cat.live_count);
const show = ((await client.whatnot.show({ id: "21a2274f-7e60-4982-abb0-f808b6aa220f" })) as any).data;
console.log(show.status, show.viewers, show.categories, show.shop.total, show.shop.count);
for (const c of ((await client.whatnot.categories()) as any).data.categories.slice(0, 2))
  console.log(c.name, c.label, c.tag_id, c.show_count, c.subcategories.length);
const seller = ((await client.whatnot.seller({ username: "clovrcards" })) as any).data;
console.log(seller.display_name, seller.rating, seller.review_count, seller.followers, seller.sold_count);
const shop = ((await client.whatnot.sellerShop({ username: "clovrcards" })) as any).data;
console.log(shop.total, shop.count, shop.items.slice(0, 1).map((i: any) => [i.title, i.price]));
const reviews = ((await client.whatnot.sellerReviews({ username: "clovrcards" })) as any).data;
console.log(reviews.total, reviews.reviews.slice(0, 2).map((r: any) => [r.overall, r.shipping, r.reviewed_at]));
const found = ((await client.whatnot.sellerSearch({ query: "sneakers" })) as any).data;
console.log(found.count, found.accounts_left_out, found.sellers.slice(0, 2).map((s: any) => [s.followers, s.sold_count, s.rating]));
```

Captured in December 2026 as a US visitor: "charizard" auction listings
sorted by price, highest first, counted 511 matches and returned the first
24; the top starting price was JPY 10,800,000 for a graded Crystal
Charizard card, ahead of rows at USD 12,000, each in its seller's currency
as shown by Whatnot. Listing 2692200606, a used pair of Jordan 1 Low in
size 14M, was buy it now at USD 949 with offers accepted, from a seller
rated 4.8 over 7,918 reviews, with 10 more of the seller's listings.
Upcoming shows for "jordan" counted 4,970 (127 live). The pokemon_cards
category (tag 907, under Trading Card Games) had 435 live and 88,691
upcoming shows, and its first page was 24 live shows. The show
21a2274f-7e60-4982-abb0-f808b6aa220f was live with 111 viewers, its shop
holding 404 items (the first 24 returned, 6 of them flash sales). The
categories endpoint listed 24 top-level categories, the first Women's
Fashion with 61,519 shows and 21 subcategories. The business seller
clovrcards (Clovr Cards) showed a rating of 5 from 31,690 reviews, 236,269
followers and 126,054 items sold; its shop held 32 listings (the first 20
returned) and its reviews returned the latest 24 of 31,690, without
reviewer names. A seller search for "sneakers" returned 23 sellers and
left out 1 account without sales. Every call raises the request timeout
to `WHATNOT_TIMEOUT` (180s) and never lowers a longer client timeout;
failed calls and refused inputs are not charged, a not-found is charged.

### [Grailed](https://scavio.dev/grailed-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Grailed (grailed.com, the menswear and womenswear resale marketplace for
designer, streetwear and vintage clothing; one global storefront, prices
in US dollars as shown by Grailed). Search listings for sale (40 a page,
pages 1-25, 1,000 results per query as on Grailed; sorts most_relevant,
latest_activity, new, heat, price_asc, price_desc; filters designers,
category, size, condition, department, strata, location (ships from),
badges and price_min / price_max) with Grailed's total, facets and price
range. One listing (by `listing_id` or `url`) with its price, earlier
prices, size, condition, designers, category, photos, the shipping price
per buyer region and the seller's public stats; on a sold listing
`sold_price` and `sold_shipping_price` as shown by Grailed, and the
seller rating left on it without who left it. Up to 30 similar listings.
A seller's rated sales, newest first, 25 a page: rating, note and tags,
date and the listing with `sold_price_incl_shipping` as the feed shows
it; sales without a rating do not appear. A seller's public stats (by
`seller_id`, `listing_id` or `url`; by `seller_id` the seller needs at
least one rated sale, otherwise a charged 404 asks for a `listing_id`)
and a seller's listings for sale (the first 30 and the total; there is
no next page). A designer's page (bio, followers, total and the first 40
listings; designer pages ignore sort, so use `search` with `designers`
for other orders and deeper pages), a category page (total and the first
40 listings), Grailed's designer directory (7,315 designers, filtered by
`query`) and the category tree with size charts. Sellers are returned by
id and username with their public stats; real names, avatars, addresses,
payment details, buyer identities and listing descriptions are never
returned. Keyword search of sold listings and seller profile pages need
a Grailed sign-in and are not available. Grailed has no public API. 10 endpoints on `client.grailed` (new in 0.123.0): `search`,
`listing`, `similar`, `sellerSales`, `seller`, `sellerListings`,
`designer`, `category`, `designers`, `categories`. See the
[docs](https://scavio.dev/docs/grailed-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `search` pages 6-10 2, 11-15 3, 16-20 4 and 21-25 5; `sellerListings` by `seller_id` 2 (by `listing_id` or `url` 1). `credits_used` in the response is what was charged.

```typescript
const res = ((await client.grailed.search({ query: "rick owens geobasket", sort: "price_asc" })) as any).data;
console.log(res.total, res.total_pages, res.count, res.has_more, res.price_range);
for (const it of res.items.slice(0, 2)) console.log(it.title, it.price, it.designer_names, it.size, it.condition, it.location);
const item = ((await client.grailed.listing({ listing_id: 106008416 })) as any).data;
console.log(item.title, item.status, item.price, item.sold_price, item.sold_shipping_price);
console.log(item.condition, item.shipping.us, item.seller.rating_average, item.seller.rating_count);
const similar = ((await client.grailed.similar({ listing_id: 114379905 })) as any).data;
console.log(similar.count, similar.items.slice(0, 2).map((i: any) => [i.title, i.price]));
const sales = ((await client.grailed.sellerSales({ seller_id: 11211389 })) as any).data;
for (const s of sales.sales.slice(0, 2)) console.log(s.rating, s.tags, s.rated_at, s.listing.title, s.listing.sold_price_incl_shipping);
const seller = ((await client.grailed.seller({ listing_id: 114379905 })) as any).data.seller;
console.log(seller.location, seller.sold_count, seller.rating_average, seller.rating_count, seller.badges);
const shop = ((await client.grailed.sellerListings({ listing_id: 114379905 })) as any).data;
console.log(shop.total, shop.count, shop.items.slice(0, 2).map((i: any) => [i.title, i.price]));
const designer = ((await client.grailed.designer({ slug: "rick-owens" })) as any).data;
console.log(designer.designer.name, designer.follower_count, designer.total, designer.count);
const cat = ((await client.grailed.category({ slug: "low-top-sneakers" })) as any).data;
console.log(cat.category.category_paths, cat.total, cat.count, cat.facets.designers.slice(0, 3));
console.log(((await client.grailed.designers({ query: "margiela" })) as any).data.designers);
const tree = ((await client.grailed.categories()) as any).data;
console.log(tree.count, tree.categories.slice(0, 3).map((c: any) => [c.path, c.subcategories.length]));
console.log(tree.size_charts.footwear[0]);
```

Captured in December 2026: "rick owens geobasket" sorted by price,
lowest first, counted 1,152 listings for sale over 25 pages of 40, priced
from USD 162 to USD 14,321; the first was a worn pair in size 8 at USD
162, shipping from Asia. Listing 106008416, an Eastpak x Walter Van
Beirendonck mini bag in new condition, was sold: `sold_price` USD 220 and
`sold_shipping_price` USD 39 as shown by Grailed, from a seller rated 5
over 48 ratings. Listing 114379905 had 30 similar listings, the first two
Maison Margiela Replica GAT low tops at USD 699. The rated sales of seller
11211389 returned 25 a page, newest first; the first was that same bag at
USD 259 with shipping included as the feed shows it, rated 5 with the
tags item-as-described and fast-shipper, without who left the rating. The
seller of listing 114379905 showed 5,845 sales and a 4.9 average over
2,328 ratings, and its listings for sale returned the first 30 of 3,421
(the listing passed is left out of both). The rick-owens designer page
counted 59,345 listings for sale and 1,320,163 followers and returned the
first 40; the low-top-sneakers category counted 313,215, with Nike first
in the designer facet at 39,381. "margiela" matched 1 of 7,315 designers
(Maison Margiela, 48,462 listings), and the category tree held 14
top-level categories (6 menswear, 8 womenswear) with their size charts.
Every call raises the request timeout to `GRAILED_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are
not charged, a not-found is charged.

### [Curtsy](https://scavio.dev/curtsy-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Curtsy (curtsyapp.com, the US women's clothing resale app; US listings,
prices in US dollars as shown by Curtsy). Search listings for sale by
keywords (24 a page, pages 1-100; sorts featured, recent, popularity,
price_asc, price_desc; optionally within a `category` path or up to 5
`brand_id`s; filters size, shoe_size, pant_size, color, price_min /
price_max, nwt, free_shipping, occasion, formality, length and sleeve). A
brand name in the keywords opens that brand's page, reported as
`page_type` and `redirected_to`. One brand's, one category's or one of
Curtsy's editorial collections' listings with the same sorts and pages.
Curtsy shows no totals: `has_more` is true when a page came back full or
nearly full (20 or more), because Curtsy leaves out listings that sold
after the page was built. One listing (by `id` or `url`) with `price`,
`price_with_fees` (the price with Curtsy's buyer fee, as shown by
Curtsy), `buyer_fee`, `retail_price` (as entered on the listing),
`shipping_price`, condition, size, brand, category, badges, images and
the seller's public stats; `include_comments: true` adds the comments
(text and date only). Up to 50 similar listings. A seller's closet (the
listings for sale, 50 a page, and the public stats) and all the reviews
Curtsy shows for a seller in one answer (rating, label, text, date,
shipped label, compliments and problems; reviews Curtsy marks private
are dropped and counted in `private_dropped`). Curtsy's brand directory
(about 5,000 brands, by letter), the category tree (3 levels), search
suggestions and trending searches. Every seller is a private individual:
only the seller id and the closet's public stats (joined, last seen,
sales, purchases, positive ratings, time to ship, response time, loves,
item and review counts) are returned, never a name, handle, photo,
birthday, bio or body measurement, and never who wrote a review or a
comment. Sold listings and sold prices are not shown on Curtsy without
an account and are not available. A price sort on the largest brands can
take Curtsy over a minute and ends in an uncharged 502; recent,
popularity and featured answer in seconds. Curtsy publishes no public
API. 12 endpoints on `client.curtsy` (new in 0.123.0): `search`,
`product`, `similar`, `brand`, `category`, `collection`, `closet`,
`sellerReviews`, `brands`, `categories`, `suggestions`, `trending`. See the
[docs](https://scavio.dev/docs/curtsy-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `product` with `include_comments` 2 (1 when the comments do not answer, `comments_read` false). `credits_used` in the response is what was charged.

```typescript
const ct = client.curtsy;
const res = ((await ct.search({ query: "red dress", sort: "price_asc" })) as any).data;
console.log(res.page_type, res.redirected_to, res.count, res.has_more);
for (const it of res.items.slice(0, 2)) console.log(it.id, it.price, it.shipping_price, it.size, it.seller_id);
const item = ((await ct.product({ id: "XKLVmgckr0", include_comments: true })) as any).data;
console.log(item.title, item.condition, item.size, item.brand.name);
console.log(item.price, item.price_with_fees, item.buyer_fee, item.retail_price, item.shipping_price);
console.log(item.badges, item.seller.seller_id, item.seller.positive_ratings, item.comments_read);
const similar = ((await ct.similar({ id: "XKLVmgckr0" })) as any).data;
console.log(similar.count, similar.items.slice(0, 2).map((i: any) => [i.title, i.price, i.price_with_fees]));
const brand = ((await ct.brand({ brand: "free-people" })) as any).data;
console.log(brand.brand.name, brand.count, brand.has_more);
console.log(brand.items.slice(0, 2).map((i: any) => [i.price, i.price_with_fees]));
const cat = ((await ct.category({ category: "/footwear", size: "8" })) as any).data;
console.log(cat.category.name, cat.size_filter, cat.filters.shoe_size, cat.subcategories.length);
const col = ((await ct.collection({ id: "NJWfxwpxrH", slug: "hiking-layers" })) as any).data;
console.log(col.collection.name, col.collection.curated_by_curtsy, col.count);
const closet = ((await ct.closet({ seller_id: "0C7Dv1HWNQ" })) as any).data;
const s = closet.seller;
console.log(s.joined, s.sales, s.positive_ratings, s.time_to_ship, closet.count, closet.has_more);
const reviews = ((await ct.sellerReviews({ seller_id: "vY8q0ubhYQ" })) as any).data;
console.log(reviews.review_count, reviews.count, reviews.private_dropped);
for (const r of reviews.reviews.slice(0, 2)) console.log(r.rating, r.rating_label, r.date, r.shipped_label);
const brands = ((await ct.brands({ letter: "f" })) as any).data;
console.log(brands.total_brands, brands.count, brands.brands.slice(0, 3).map((b: any) => [b.name, b.route]));
const tree = ((await ct.categories()) as any).data;
console.log(tree.top_level, tree.count, tree.categories.slice(0, 3).map((c: any) => c.path));
const sug = ((await ct.suggestions({ query: "lulu" })) as any).data;
console.log(sug.suggestions.slice(0, 4).map((x: any) => [x.type, x.text]));
console.log(((await ct.trending()) as any).data.searches);
```

Captured in December 2026: "red dress" opened Curtsy's /style/red-dress
page (`page_type` search); sorted by price, lowest first, the first page
held 24 listings from USD 1, with `has_more` true. Listing XKLVmgckr0,
Free People barrel flare jeans in size 26 marked Never Worn, was USD 35:
`price_with_fees` USD 39.50 with a `buyer_fee` of USD 4.50 as shown by
Curtsy, `retail_price` USD 98.01 as entered on the listing, shipping USD
0 and a cart_adds badge of 3; its seller, by id only, showed 97% positive
ratings, and the comments were read. Curtsy showed 50 similar listings,
the first two Free People barrel jeans at USD 70 (USD 77.64 and USD 77.48
with Curtsy's buyer fee, as shown by Curtsy). The free-people brand page
returned 24 listings with `has_more` true. The /footwear category with
size 8 sent the size as a shoe size (`size_filter` shoe_size) and listed
9 subcategories. The Hiking Layers collection, curated by Curtsy,
returned 24 listings. Closet 0C7Dv1HWNQ showed a seller who joined in
Mar 2025 with 4 sales, 100% positive ratings and 1.2 days to ship, and 15
listings for sale on one page. For seller vY8q0ubhYQ Curtsy counted 88
reviews: 82 were returned and 6 private ones dropped; the first two were
rated 5 (Positive), shipped in 2 days and in 1 day, without who wrote
them. The letter f held 176 of 5,086 brands, the category tree 14
top-level categories and 498 in all, "lulu" returned 10 suggestions led
by the brands lulus and lulu, and Curtsy showed 10 trending searches.
Every call raises the request timeout to `CURTSY_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are
not charged, a not-found is charged.

### [Reverb](https://scavio.dev/reverb-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Reverb (reverb.com, the music gear marketplace for guitars, pedals,
synths and pro audio; new, used and vintage). One global store priced
for the buyer: `currency` USD (default), GBP, EUR, JPY, AUD or CAD,
`shipping_region` the buyer's country as a 2-letter code (default the
Continental U.S.; a multi-country region is refused) and `language` en,
de, fr, es, it or ja (Reverb's condition names and filter labels only;
listing titles stay as the seller wrote them). Prices, shipping and
totals are Reverb's own for that buyer, and the market is echoed back.
Search listings by keywords or filters (condition, `make`,
`product_type` and `category`, price and year range, `item_region`,
`country_of_origin`, deals, on sale, free shipping, accepts offers, local
pickup, Preferred Sellers, handmade and the facet filter tokens; sorts
best_match, newest, price_low, price_high), 60 a page up to 166 pages
(about 9,960 results per search, as on Reverb), with facets. Listings a
seller promoted are flagged `bumped`; Reverb mixes them into each page,
so a page can hold more rows than `total` counts. `sold: true` lists the
listings Reverb shows as sold, with the list price as shown and no sale
date. One listing (by `id` or `url`) with the price in the buyer
currency, condition, specs, shipping, views and watchers, the seller's
description and the shop; a sold or ended listing answers `live` false.
A catalog product (by `slug` or `url`) with its Price Guide ids, and the
live listings of that product (30 a page, sorted in Reverb's own order).
Reverb's Price Guide: products by name, the estimated value (low,
middle and high, now and 30 days ago) per used condition, completed
sales (date, condition and price, no buyer or seller) and monthly
averages, always Reverb's estimated value as shown by Reverb, never
Scavio's. A shop by storefront `slug` (business shops also name, city,
region and description), its listings (`status` live, sold or all; sold
returns sold and ended listings together, as the shop page mixes them,
with the list price as shown and no sale date), the feedback its owner
received (rating, message, date, item title, role) and the reviews of a
catalog product (title, text, rating, date, helpful votes, verified
purchase). Search suggestions, Reverb's brand directory (A to Z, about
995 makes; `slug` is the `make` filter) and the category tree with
listing counts for the shipping region. Private shops are returned by
shop id and storefront slug only: never a shop name, city or
description, and never an avatar or who left feedback or a review. Not
available: the nearest sort (it needs the buyer's location), feedback by
shop id and the Price Guide by product slug (`product` returns the Price
Guide ids). Reverb's API needs developer registration and an API key. 15 endpoints on `client.reverb` (new in 0.123.0): `search`,
`listing`, `product`, `productListings`, `priceGuideSearch`,
`priceGuide`, `priceGuideTransactions`, `priceGuideHistory`, `shop`,
`shopListings`, `sellerFeedback`, `productReviews`, `suggestions`,
`brands`, `categories`. See the
[docs](https://scavio.dev/docs/reverb-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `listing` 2 (1 for a sold or ended listing), `shop` 2, `sellerFeedback` 2, `productReviews` 2 by `slug` or `url` (1 by `product_id`). `credits_used` in the response is what was charged.

```typescript
const rv = client.reverb;
const res = ((await rv.search({ query: "fender stratocaster", condition: "used", sort: "price_low" })) as any).data;
console.log(res.total, res.total_pages, res.count, res.has_more, res.currency);
for (const it of res.listings.slice(0, 2)) console.log(it.listing_id, it.price, it.condition.label, it.bumped, it.shop.business);
const item = ((await rv.listing({ id: 95766244 })) as any).data;
console.log(item.live, item.title, item.condition.label, item.price, item.original_price);
console.log(item.price_ribbon, item.shipping[0].price, item.price_guide_id);
console.log(item.shop.name, item.shop.business, item.shop.rating_percent);
const product = ((await rv.product({ slug: "boss-ds-1-distortion" })) as any).data;
console.log(product.product_id, product.title, product.year, product.price_guide_ids, product.reviews);
const offers = ((await rv.productListings({ slug: "boss-ds-1-distortion", condition: "used" })) as any).data;
console.log(offers.total, offers.count, offers.condition_counts.slice(0, 3).map((c: any) => [c.condition, c.count]));
const pg = ((await rv.priceGuideSearch({ query: "boss ds-1" })) as any).data;
console.log(pg.total, pg.products.slice(0, 1).map((p: any) => [p.title, p.price_guide_ids, p.estimated_value]));
const est = ((await rv.priceGuide({ price_guide_id: 881 })) as any).data;
for (const e of est.estimates.slice(0, 2)) console.log(e.condition, e.low, e.middle, e.high, e.middle_30_days_ago, e.currency);
const tx = ((await rv.priceGuideTransactions({ price_guide_id: 881 })) as any).data;
console.log(tx.total, tx.transactions.slice(0, 3).map((t: any) => [t.date.slice(0, 10), t.condition, t.price]));
const hist = ((await rv.priceGuideHistory({ price_guide_id: 881 })) as any).data;
console.log(hist.since, hist.count, hist.months[0], hist.months[hist.months.length - 1]);
const shop = ((await rv.shop({ slug: "guitarpedalshoppe" })) as any).data;
console.log(shop.name, shop.city, shop.business, shop.feedback_count, shop.rating_percent, shop.live_listings);
const listed = ((await rv.shopListings({ slug: "guitarpedalshoppe" })) as any).data;
console.log(listed.status, listed.total, listed.count, listed.has_more);
const fb = ((await rv.sellerFeedback({ slug: "guitarpedalshoppe" })) as any).data;
console.log(fb.total, fb.rating_percent, fb.feedback.slice(0, 2).map((f: any) => [f.rating, f.date.slice(0, 10), f.received_as]));
const reviews = ((await rv.productReviews({ product_id: 61 })) as any).data;
console.log(reviews.review_count, reviews.average_rating, reviews.ratings[reviews.ratings.length - 1]);
for (const r of reviews.reviews.slice(0, 2)) console.log(r.title, r.rating, r.helpful_votes, r.verified_purchase);
const sug = ((await rv.suggestions({ query: "fender jazz" })) as any).data;
console.log(sug.suggestions.slice(0, 3).map((s: any) => s.query));
const brands = ((await rv.brands({ query: "fender" })) as any).data;
console.log(brands.total, brands.brands.map((b: any) => [b.name, b.slug]));
const cats = ((await rv.categories()) as any).data;
console.log(cats.count, cats.categories.slice(0, 2).map((c: any) => [c.slug, c.count, c.subcategories.length]));
```

Captured in December 2026: used "fender stratocaster", lowest price
first, counted 18,589 listings over 166 pages for a buyer in the
Continental U.S.; the first page held 53 listings from USD 1.99. Listing
95766244, a Fender Stratocaster in Very Good condition, was USD 501.49
on sale from USD 589.99 ("$88.50 off" as shown), with USD 89.99 shipping
and Price Guide id 195788, from GuitarPedalShoppe, a business shop in
Plymouth, MA with a 98% rating. The boss-ds-1-distortion product (id 61)
carried Price Guide id 881 and 248 reviews averaging 4.7; 217 of its 331
listings were used, 30 on the first page. A Price Guide search for "boss
ds-1" found 15 products. For id 881 Reverb's estimated value, as shown
by Reverb, was USD 42 / 47 / 52 in Mint (middle USD 54 thirty days
earlier) and USD 35 / 40 / 44 in Excellent; the Price Guide listed
10,534 completed sales, the newest an Excellent one at USD 50 on
2026-12-03, and monthly averages from December 2024 (115 sales, USD
43.91) to December 2026 (5 sales so far, USD 37.03). The
GuitarPedalShoppe shop, a physical store, showed 11,143 feedback at 98%
and 1,091 live listings shipping to the US (45 on the first page); its
two newest feedback entries were rated 5, received as seller, without
who left them. Product 61 showed 248 reviews, 197 of them 5 stars; the
first, "A Mandatory Pedal", had 27 helpful votes. "fender jazz" returned
7 suggestions led by "fender jazz bass v", "fender" matched 1 of 995
makes, and the category tree held 16 root categories, the largest
Accessories with 665,720 listings.
Every call raises the request timeout to `REVERB_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are
not charged, a not-found is charged.

### [Shopify stores](https://scavio.dev/shopify-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Any store built on Shopify, read by its domain (`domain`, the bare
hostname such as example.com or shop.example.com, required on
every endpoint; IP addresses, localhost, internal names, paths, ports
and users are refused before any call and not charged). Scavio is not
affiliated with Shopify; each store's own terms apply. The store's
identity (name, city, province, country, primary currency, the countries
it ships to, its published product and collection counts; Shopify
reports large catalogs as 25000+), its catalog newest published first
(up to 250 a page; `page` times `limit` at most 25,000), one product by
`handle` or product `url` (variants with price, compare-at price,
availability, SKU, barcode and weight), its published collections
(`products_count` is the store's own figure and can be higher than what
the collection lists), one collection's products in the store's default
order or one of 8 sorts (sorted pages follow the store's theme, often 16
to 24 rows), the store's own search (sorts, `available_only`,
`price_min` and `price_max` in the store's currency; no total, about the
first 1,000 results, `page` up to 100), its search-box suggestions (up
to 10 products, collections and queries, no paging) and the products it
recommends with one product (by `product_id` or `handle`, up to 10).
Prices and compare-at prices as shown by the store; availability true or
false only, never a stock count. `country` (a 2-letter code) on every
endpoint asks for that market: the store answers in the currency it
prices that market in, and a country the store does not serve falls back
silently to its primary market, so read `market.currency` for what you
got; without `country` the answer is what a visitor from the United
States sees. A store whose storefront is a custom site answers search
and sorted collection pages with a charged 422, and its product
availability can be null with a note. Not a Shopify store (400),
password protected (403), not found (404) and a catalog that cannot be
read (422) are charged; refused inputs and failed calls are not. Reviews
are not offered (stores run them through separate review apps).
Shopify's Admin API needs the store owner's access, and its Storefront
API needs a token issued by each store. 8 endpoints on `client.shopify` (new in 0.123.0): `store`,
`products`, `product`, `collections`, `collectionProducts`, `search`,
`suggestions`, `recommendations`. See the
[docs](https://scavio.dev/docs/shopify-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const sh = client.shopify;
const store = ((await sh.store({ domain: "www.leatherman.com" })) as any).data;
const info = store.store;
console.log(info.name, info.city, info.country, info.currency, info.ships_to_countries.length);
console.log(info.published_products, info.published_collections_count, store.catalog_readable);
const latest = ((await sh.products({ domain: "shop.pbs.org", limit: 5 })) as any).data;
console.log(latest.count, latest.has_more, latest.market.currency);
for (const p of latest.products.slice(0, 2)) console.log(p.title, p.price_min, p.available, p.variant_count);
const product = ((await sh.product({ domain: "www.leatherman.com", handle: "curl" })) as any).data.product;
console.log(product.id, product.title, product.product_type, product.price_min, product.available);
const v = product.variants[0];
console.log(v.title, v.sku, v.barcode, v.price, v.available, v.weight, v.weight_unit);
const cols = ((await sh.collections({ domain: "www.leatherman.com", limit: 10 })) as any).data;
console.log(cols.count, cols.has_more, cols.collections.slice(0, 3).map((c: any) => [c.handle, c.products_count]));
const ranked = ((await sh.collectionProducts({ domain: "www.leatherman.com", handle: "multi-tools", sort: "price-ascending" })) as any).data;
console.log(ranked.order, ranked.count, ranked.has_more);
console.log(ranked.products.slice(0, 3).map((p: any) => [p.title, p.variant_title, p.price]));
const found = ((await sh.search({ domain: "www.leatherman.com", query: "knife" })) as any).data;
console.log(found.count, found.has_more, found.products.slice(0, 2).map((p: any) => [p.title, p.price]));
const hints = ((await sh.suggestions({ domain: "www.leatherman.com", query: "knife", limit: 5 })) as any).data;
console.log(hints.products.map((p: any) => p.title), hints.collections.map((c: any) => c.handle), hints.queries.map((q: any) => q.text));
const recs = ((await sh.recommendations({ domain: "www.leatherman.com", product_id: 7818495262813 })) as any).data;
console.log(recs.count, recs.products.slice(0, 3).map((p: any) => [p.title, p.price, p.available]));
```

Captured in December 2026, without `country`: www.leatherman.com is
Leatherman, in Portland, US, priced in USD, shipping to 28 countries,
with 124 published products and 74 published collections, its catalog
readable. The newest products on shop.pbs.org (5 a page) began with the
PBS 1970s Single Color Garment Dyed Shirt at USD 29.99 (available, 6
variants). The Curl (product 7818495262813, a Multi-Tool) was USD 89.95
and not available; its one variant, Stainless Steel, had SKU 832930,
barcode 037447007521 and weighed 212.62 g. The first 10 collections
began with adventure-gift-guide (4 products by the store's count) and
all (120). The multi-tools collection by price-ascending gave 24
products on page 1, led by the Leatherman Gift Card at USD 10 ($10.00),
then Rev and Wingman at USD 44.95 and 49.95. A store search for "knife"
gave 16 rows on page 1, led by the Skeletool KB at USD 39.95. The
suggestions for "knife" were 3 products led by Knifeless Rebar, the
collection folding-knife and the query "knifeless rebar". The store
recommended 5 products with the Curl, led by Rebar at USD 99.95.
Every call raises the request timeout to `SHOPIFY_TIMEOUT` (180s) and
never lowers a longer client timeout; failed calls and refused inputs are
not charged, a not-found is charged.

### [Hot Topic and BoxLunch](https://scavio.dev/hottopic-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Hot Topic and BoxLunch (hottopic.com and boxlunch.com, one company), the
US store, prices in USD. `brand` picks the store on every endpoint:
`hottopic` (the default) or `boxlunch`; product, category and store ids
are per brand. Keyword search and category pages (departments, sale and
clearance, license and band pages; a `path` from `categories`, a
category link or a `category_id`), up to 120 a page, in the site's six
sorts (featured, best_sellers, new_arrivals, price_asc, price_desc,
top_rated) with `filters` (license, band, size, gender, product type,
color, rating, plus brand on Hot Topic or silhouette on BoxLunch; values
from an answer's `facets`), `clearance`, `min_price` / `max_price` and
`store_id` (items available for pickup at that store); the site menu;
one product by `pid` or product `url` (variants with SKU, color, size,
list price and availability, the pre-order shipping window, the
ship-to-me line, promotions and rating); the search box's suggestions;
the brand's stores near a US ZIP or a point (Hot Topic lists US and
Canadian stores, BoxLunch US stores; 25, 50 or 100 miles); one product's
availability at the stores near a ZIP or a point as the product page's
store panel shows it (pickup today, ship to store or unavailable, In
Stock or Low Stock, the ready time, presale and backorder flags; no unit
counts; for apparel send the variant SKU of one size); and the newest
reviews (up to 8) of one product with its review statistics, never the
reviewer's name, nickname or location. `price` is the price as shown by
Hot Topic / BoxLunch, `was_price` the struck list price shown next to
it, `price_is_from` marks a "From" price (lowest size); `promotions` are
the site's own text and are never applied to a price, and the site's
price sort may not follow the promotional price. Hot Topic publishes no
public API. 8 endpoints on `client.hottopic` (new in 0.123.0): `search`,
`category`, `categories`, `product`, `suggestions`, `stores`,
`storeStock`, `reviews`. See the
[docs](https://scavio.dev/docs/hottopic-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ht = client.hottopic;
const found = ((await ht.search({ query: "funko" })) as any).data;
console.log(found.total, found.count, found.has_more, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.pid, i.name, i.price, i.was_price, i.promotions);
const pops = ((await ht.category({ path: "/toys-collectibles/funko/pop-vinyl/", sort: "new_arrivals" })) as any).data;
console.log(pops.total, pops.count, pops.items.slice(0, 2).map((i: any) => [i.name, i.price]));
const menu = ((await ht.categories({ brand: "boxlunch" })) as any).data;
console.log(menu.section_count, menu.category_count, menu.categories.slice(0, 3).map((c: any) => c.name));
const product = ((await ht.product({ pid: "35215555" })) as any).data;
console.log(product.name, product.price, product.was_price, product.rating);
console.log(product.max_order_quantity, product.restrictions, product.variant_count);
console.log(product.variants.slice(0, 3).map((v: any) => [v.sku, v.size, v.list_price, v.availability]));
const hints = ((await ht.suggestions({ query: "funk" })) as any).data;
console.log(hints.found, hints.suggestions.map((s: any) => [s.text, s.in]));
const stores = ((await ht.stores({ zip: "60601" })) as any).data;
console.log(stores.count, stores.stores.slice(0, 2).map((s: any) => [s.store_id, s.name, s.distance_mi]));
const stock = ((await ht.storeStock({ pid: "36606204", zip: "11234" })) as any).data;
console.log(stock.count, stock.counts);
for (const s of stock.stores.slice(0, 2)) console.log(s.store_id, s.name, s.distance_mi, s.availability, s.stock_level, s.ready_time);
const reviews = ((await ht.reviews({ pid: "35215555" })) as any).data;
console.log(reviews.total_reviews, reviews.text_reviews, reviews.average_rating, reviews.count);
console.log(reviews.reviews.slice(0, 2).map((r: any) => [r.rating, r.submitted_at, r.verified_purchaser]));
```

Captured in December 2026 on Hot Topic unless noted: a search for
"funko" gave 1,410 results, 20 a page, led by the Funko Disney X Formula
1 Pop! Rides Super Deluxe Mickey Mouse & Formula 1 Car Vinyl Figure at
USD 34.90 with no struck price, and eight filters (gender, license,
band, color, size, rating, brand, product type). The Pop Vinyl category
by new_arrivals held 1,270 items; its second, the Funko Elden Ring Pop!
Games Ranni The Witch Vinyl Figure, was USD 15.90 with two promotion
texts as shown by Hot Topic. The BoxLunch menu had 12 sections and 619
category links, beginning with Holiday, New and Toys & Collectibles.
Product 35215555, the Dungeons & Dragons Hell Creature Hoodie, showed
USD 23.60 with a struck list price of USD 58.99, a 4.6 rating, at most
5 per order and Final Sale, No Returns; its 7 sizes each listed at USD
58.99, XS out_of_stock and the other six online_only. The suggestions
for "funk" were 3 of the 11 the box found, led by Funkoween in Funko.
Within 25 miles of ZIP 60601 there were 8 Hot Topic stores, nearest
Lincolnwood Town Center (store 0585) at 9.89 miles. Product 36606204
within 50 miles of ZIP 11234 was at 19 stores: 16 pickup today, none
ship to store and 3 unavailable; the nearest, Kings Plaza (store 0809,
0.55 miles), showed Low Stock, ready for pickup in 3 - 4 hours. The
hoodie had 6 ratings (5 with text) averaging 5, and the 5 newest came
back, the latest dated 2026-12-02 from a verified purchaser.
Every call raises the request timeout to `HOTTOPIC_TIMEOUT` (180s; reviews
take 30 to 80 seconds) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Spencer's and Spirit Halloween](https://scavio.dev/spencers-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Spencer's and Spirit Halloween (spencersonline.com and
spirithalloween.com, one company), the US store, prices in USD and the
same online and in every store. `brand` picks the store on every
endpoint: `spencers` (the default) or `spirithalloween`; product,
category and store ids are per brand. Keyword search and category pages
(departments, licenses and fandoms, sale and clearance; a `path` from
`categories`, a category link or a `category_id`), 24 or 48 a page, in
the site's six sorts (featured, newest, top_rated, price_asc,
price_desc, best_sellers) with `filters` (one value per facet, names and
values from an answer's `facets`, up to 5) and `in_stock`; a keyword the
site answers with a category page returns that category's items
(`redirected_to`); the site menu; one product by `product_id` or product
`url` with every color and size (variants with their own price, original
price, ship-to-me units and availability, and which delivery options the
page offers); the search box's suggestions with its top products and
categories; the brand's stores from its store locator by `zip` (the
stores of the nearest cities in the ZIP's state within 10, 25, 50 or 100
miles; stores across a state line are not included), by `state` (its
cities), by `state` and `city` or by a locator link; store pickup for
one product near a ZIP or a city as the product page's store picker
shows it (up to 10 nearest stores for one variant, the exact units per
variant at one store, and the same-day delivery check with a ZIP); and
one page (6, newest first, up to page 10) of a product's reviews with
the review summary, never the reviewer's name, nickname, location or
photo captions. `price` and `original_price` are the prices as shown by
Spencer's / Spirit Halloween, `on_sale` marks a price below the original
price, and `promotions` are the site's own text, never applied to a
price. Spirit Halloween stores are seasonal: store pickup runs only
while its Halloween stores are open (about August to October), and
off-season the store locator lists its Spirit Christmas pop-ups with
their planned open and close dates. No public developer API is offered
for either store. 8 endpoints on `client.spencers` (new in 0.123.0):
`search`, `category`, `categories`, `product`, `suggestions`, `stores`,
`storeStock`, `reviews`. See the
[docs](https://scavio.dev/docs/spencers-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const sp = client.spencers;
const found = ((await sp.search({ query: "hoodie", page_size: 24 })) as any).data;
console.log(found.total, found.total_pages, found.count, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.product_id, i.name, i.price, i.original_price, i.on_sale);
const lamps = ((await sp.category({ category_id: "310", sort: "price_desc", page_size: 24 })) as any).data;
console.log(lamps.total, lamps.total_pages, lamps.items.slice(0, 2).map((i: any) => [i.name, i.price]));
const menu = ((await sp.categories({ brand: "spirithalloween" })) as any).data;
console.log(menu.section_count, menu.category_count, menu.categories.slice(0, 3).map((c: any) => c.name));
const product = ((await sp.product({ product_id: "279305" })) as any).data;
console.log(product.name, product.price, product.original_price, product.rating);
console.log(product.ship_to_me_units, product.fulfillment, product.variant_count);
console.log(product.variants.map((v: any) => [v.variant_id, v.size, v.ship_to_me_units, v.availability]));
const hints = ((await sp.suggestions({ query: "lava" })) as any).data;
console.log(hints.suggestions, hints.total_products, hints.categories.slice(0, 2).map((c: any) => c.name));
const stores = ((await sp.stores({ zip: "60504", radius: 25 })) as any).data;
console.log(stores.count, stores.stores.map((s: any) => [s.store_id, s.name, s.city, s.distance_mi]));
const stock = ((await sp.storeStock({ product_id: "175091", zip: "33101" })) as any).data;
console.log(stock.count, stock.available_count, stock.store_units, stock.same_day_delivery);
for (const s of stock.stores.slice(0, 2)) console.log(s.store_id, s.name, s.city, s.distance_mi, s.available, s.pickup_text);
const reviews = ((await sp.reviews({ product_id: "175091" })) as any).data;
console.log(reviews.total_reviews, reviews.rating_count, reviews.average_rating, reviews.pages_total);
console.log(reviews.reviews.slice(0, 2).map((r: any) => [r.rating, r.created_at, r.verified_buyer]));
```

Captured in December 2026 on Spencer's unless noted: a search for
"hoodie" gave 124 results in 6 pages of 24, with five filters (color,
price, license, size, product type). The Lava Lamps category (310) by
price_desc held 64 items; its first, the 16.3 Inch Opalescent Pearl Lava
Lamp, was USD 49.99 with an original price of USD 49.99 (not on sale),
a 4.7 rating from 16 reviews and 266 units online as the site's search
index lists them. The Spirit Halloween menu had 11 sections and 753
category links, beginning with Christmas, Gifting and Halloween
Costumes. Product 279305, the Sleep Token Hoodie, was USD 49.99 with a
5 rating from 6 reviews and 413 units to ship; its 4 sizes were all
in_stock, the XXL size with 9 units to ship, and the page offered ship to
me, store pickup and same-day delivery. The suggestions for "lava" were
5 terms led by "lava lamp", with 65 matching products and the Lava
Lamps category first. Within 25 miles of ZIP 60504 there were 4
Spencer's stores, nearest Fox Valley Mall in Aurora (store 00889) at
1.75 miles. Product 175091, the 16 Inch Black Base Magma Lava Lamp, near
ZIP 33101 was available for pickup at all 8 stores listed; the nearest,
Dolphin in Miami (store 00622, 11.59 miles), showed 9 units of the
variant, and no store was in same-day delivery range. The lamp had 74
reviews and 84 ratings averaging 4.99 in 13 pages, the newest dated
2026-05-09 from a verified buyer.
Every call raises the request timeout to `SPENCERS_TIMEOUT` (180s; stores,
store stock and reviews take up to 15, 20 and 45 seconds) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Party City](https://scavio.dev/partycity-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Party City today is partycity.com: an online store (US only, prices in
USD) with pickup at franchise stores and Party City at Staples
locations. Party City's own product search, 24 a page, sorted by
relevance or price, with `in_stock` and facet `filters` (occasion,
themes, characters, color, material and more; keys and values from an
answer's `facets`, one value or up to 5 per key, up to 6 keys) and the
total the site states (the search reaches about the first 1,000
results); the search box's suggestions (products, collections and
queries); one product by `handle` or product `url` with every variant
(sku, which is Party City's item number, UPC barcode where listed,
price, `compare_at_price` and online availability); the published
collections (categories, themes, occasions, characters) with their
product counts; one collection's products in its default order (up to
250 a page) or in one of 8 sorts as the site's own collection page
shows it (36 a page when measured); store pickup for one variant
(`variant_id`, or a product `handle` / `url` with `sku`): the franchise
stores the site lists with its own availability text, address and
business phone, with no unit counts or store prices, and the list order
carries no meaning; locations from the store locator (Party City at
Staples shop-in-shops and franchise stores) by `zip` (the 3 nearest
locator cities in the ZIP's state within 10, 25, 50 or 100 miles;
locations across a state line are not included), by `state` (its
cities), by `state` and `city` or by a locator link, with weekly hours
and services; a product's rating summary and its first 5 reviews, never
the reviewer's name, location or photos; and the site's current
promotions with their own terms and dates. Prices are as shown by Party
City; `compare_at_price` is the store's own struck-through price, never
a saving Scavio computed. 9 endpoints on `client.partycity` (new in
0.123.0): `search`, `suggestions`, `product`, `collections`,
`collectionProducts`, `pickup`, `stores`, `reviews`, `deals`. See the
[docs](https://scavio.dev/docs/partycity-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const pc = client.partycity;
const found = ((await pc.search({ query: "birthday balloons", filters: { occasion: "Birthday Party" } })) as any).data;
console.log(found.total, found.count, found.has_more, found.facets.map((f: any) => f.key));
for (const i of found.products.slice(0, 2)) console.log(i.handle, i.title, i.price, i.currency, i.variant_id);
const hints = ((await pc.suggestions({ query: "plate" })) as any).data;
console.log(hints.queries.map((q: any) => q.text), hints.products.slice(0, 2).map((p: any) => p.title));
const product = ((await pc.product({ handle: "modern-birthday-latex-balloons-15ct" })) as any).data.product;
console.log(product.title, product.price_min, product.compare_at_price_min, product.available);
console.log(product.variants.map((v: any) => [v.id, v.sku, v.barcode, v.price]));
const cols = ((await pc.collections()) as any).data;
console.log(cols.count, cols.collections.slice(0, 3).map((c: any) => [c.handle, c.products_count]));
const rows = ((await pc.collectionProducts({ handle: "balloons", sort: "price-ascending" })) as any).data;
console.log(rows.collection.title, rows.count, rows.has_more, rows.products.slice(0, 2).map((r: any) => [r.title, r.price]));
const pickup = ((await pc.pickup({ variant_id: "52439124738327" })) as any).data;
console.log(pickup.product_title, pickup.variant_text, pickup.count);
for (const s of pickup.stores.slice(0, 2)) console.log(s.name, s.city, s.state, s.pickup_available, s.availability_text);
const stores = ((await pc.stores({ zip: "75201", radius: 25 })) as any).data;
console.log(stores.count, stores.stores.map((s: any) => [s.store_id, s.name, s.city, s.distance_mi]));
const reviews = ((await pc.reviews({ handle: "34in-number-balloon" })) as any).data;
console.log(reviews.review_count, reviews.average_rating, reviews.star_distribution);
console.log(reviews.reviews.map((r: any) => [r.rating, r.created_at, r.verified_buyer]));
const deals = ((await pc.deals()) as any).data;
console.log(deals.count, deals.deals.map((d: any) => [d.title, d.valid_text]));
```

Captured in December 2026: a search for "birthday balloons" with the
occasion filter Birthday Party gave a total of 695, 24 on the first
page with 16 facets; its first row, Black, Gold & White Better With Age
Birthday Latex Balloons, 12in, 15ct, was USD 6. The suggestions for
"plate" were 5 queries led by "plate plates", 4 products and 1
collection. The Modern Birthday Latex Balloons, 15ct, had one variant
(sku AM111402-PC, UPC 192937557624) at USD 6 with no struck-through
price, available online. There were 208 published collections. The
Balloons collection by price-ascending gave 36 rows on page 1 with more
to come, led by Adhesive Balloons Tabs, 0.5in, 100pc at USD 1. Pickup
for variant 52439124738327 (34in Number (0-9) Balloon, Color: White
Gold, Number: 0) listed 5 franchise stores, the first Balcones Woods in
Austin, TX, "Pickup available, usually ready within 2 hours". Within 25
miles of ZIP 75201 there were 5 locations, nearest Party City at
Staples Dallas (store S1750) at 5.9 miles. The 34in Number Balloon had
4 reviews averaging 3. The promotions page listed 3 offers, the first
valid from November 9, 2026 through December 31, 2026.
Every call raises the request timeout to `PARTYCITY_TIMEOUT` (180s;
collection products, stores and reviews take up to 15, 15 and 40
seconds) and never lowers a longer client timeout; failed calls and
refused inputs are not charged, a not-found is charged.

### [Five Below](https://scavio.dev/fivebelow-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Five Below (fivebelow.com), US only, prices in USD. Five Below's own
product search, 24 a page in the site's order (the search page has no
sort menu), with the total, total pages and facets (when the site
answers a keyword with a category page, `redirected_to_category` names
it); one category's products by `path` (from `categories`) or category
`url`, 24 a page, sorted `featured` (default), `best_seller`,
`new_arrivals`, `price_asc` or `price_desc` (the category page's own
sort menu; Clearance is a category); the site's category map (650
paths); one product by `slug` or product `url` with every variant
(sku, which is Five Below's item number, UPC, price, color, style,
size, the site's product and price state, order limit, release date);
`avg_units_sold_past_7_days` and `avg_units_sold_past_14_days` on the
product and on search and category rows are Five Below's own published
average units sold over the past 7 / 14 days, as given by the site;
Scavio derives nothing from them (a listing normally carries only the
7-day figure; product has both); exact units per SKU of one product at one store and at the online ship
center, as Five Below's product page shows them; the store directory
(by `state` its cities, by `state` and `city` or a directory link its
stores, with the stores' public phones and weekly hours); one store by
its page link or by `state`, `city` and `store_id` (address, phone,
coordinates, weekly and holiday hours, services); and the search box's
suggestions (up to 5) with the up to 5 searches it shows when empty.
Prices are as shown by Five Below and national (no store price); the
site shows no was or compare-at price: `on_clearance` is its own
clearance flag and `sticker` its own multi-buy text. `in_stock_online`
is a flag, not a unit count. Store stock is a two-step flow: `stores`
-> `store` -> `storeStock` with the store's `store_id`, `latitude` and
`longitude`; one store per request, stores near a ZIP code are not
offered, and coordinates where the site answers another store are a
charged 404 that names it. 8 endpoints on `client.fivebelow` (new in
0.123.0): `search`, `category`, `categories`, `product`, `storeStock`,
`stores`, `store`, `suggestions`. See the
[docs](https://scavio.dev/docs/fivebelow-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const fb = client.fivebelow;
const found = ((await fb.search({ query: "headphones" })) as any).data;
console.log(found.total, found.total_pages, found.count, found.facets.map((f: any) => f.name));
for (const i of found.products.slice(0, 2)) console.log(i.slug, i.name, i.price, i.currency, i.in_stock_online);
const rows = ((await fb.category({ path: "tech/headphone-shop", sort: "price_asc" })) as any).data;
console.log(rows.name, rows.total, rows.has_more, rows.products.slice(0, 2).map((r: any) => [r.name, r.price]));
const cats = ((await fb.categories()) as any).data;
console.log(cats.count, cats.categories.slice(0, 3).map((c: any) => [c.path, c.level]));
const product = ((await fb.product({ slug: "bluetooth-elite-wireless-headphones-with-mic" })) as any).data.product;
console.log(product.name, product.style_number, product.price_min, product.variant_count);
console.log(product.variants.slice(0, 3).map((v: any) => [v.sku, v.upc, v.color, v.price]));
const city = ((await fb.stores({ state: "TX", city: "Dallas" })) as any).data;
console.log(city.count, city.stores.map((s: any) => [s.store_id, s.location_name, s.url]));
const store = ((await fb.store({ url: "https://locations.fivebelow.com/ny/astoria/22-23-31st-street" })) as any).data.store;
console.log(store.store_id, store.store_name, store.phone, store.services);
const stock = ((await fb.storeStock({
  slug: "bluetooth-elite-wireless-headphones-with-mic",
  store_id: store.store_id,
  latitude: store.latitude,
  longitude: store.longitude,
})) as any).data;
console.log(stock.store.name, stock.ship_center.name, stock.count);
console.log(stock.variants.slice(0, 3).map((v: any) => [v.sku, v.style, v.store_units, v.ship_center_units]));
const hints = ((await fb.suggestions({ query: "slime" })) as any).data;
console.log(hints.suggestions.map((s: any) => s.text), hints.trending.map((t: any) => t.text));
```

Captured in December 2026: a search for "headphones" gave a total of
137 in 6 pages, 24 on the first page with 10 facets; its first row,
the Bluetooth Elite Wireless Headphones With Mic, was USD 8 with 17
variants. The Headphones category (`tech/headphone-shop`) by
`price_asc` gave a total of 98, led by the Silicone Headphone
Accessory at USD 3. The category map listed 650 paths. The headphones
product (style number 9097983, brand bass jaxx) had 17 variants at USD
8. At store 8116 (31st St Queens NY, Astoria, NY) the Black variant
(sku 9097984) showed 9 units at the store and 84 at Ship Center
Indiana; 3 of the 17 SKUs had units at that store. The Dallas, TX
directory page listed 7 stores. Store 8116 listed buy online and pick
up in store, helium inflated balloons and same day delivery, open
since 2023-10-06. The suggestions for "slime" were led by "slime kit",
and the empty box showed 5 searches led by "christmas".
Every call raises the request timeout to `FIVEBELOW_TIMEOUT` (180s;
search, category, suggestions and store stock take up to about 40
seconds) and never lowers a longer client timeout; failed calls and
refused inputs are not charged, a not-found is charged.

### [Family Dollar](https://scavio.dev/familydollar-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Family Dollar (familydollar.com, the US variety store chain), US only,
prices in USD. Keyword search, 48 a page, sorted `relevance`
(default), `price_low`, `price_high`, `newest` or `rating`, filtered
by `category`, `deals` (`sale` or `clearance`; `deals` alone lists
every sale or clearance item, so `q` is optional with it), `brand`,
`price_point`, `rating` (1-4 stars and up), `in_store_only`, a price
range or any facet value id in `filters`; one category listing by
`dimension_id`, id or category link, paged and filtered the same way
(clearance is a category); the category tree; one item by item number
(`FD` and digits) or product link with the list and sale price as
shown, unit price text, case price and case pack, minimum quantity,
UPCs, the clearance, new, SNAP and in-store-only flags, the rating and
review count, specifications and its online stock; the online stock
answer alone (`onlineStock`); the units of one item on hand at one
store (`storeStock`, with the store's `store_id` from `stores` or
`store`) with Family Dollar's own status, the list and promo price the
product page received for that store, and ship-to-store lines from the
distribution centre Family Dollar names (units, whole cases, estimated
date); the 12 stores nearest a US ZIP with hours, coordinates, the
pickup flag and services (EBT, WIC, ATM, propane and more); the store
directory by state, city or store page (`url` or `slug`); the 8 newest
reviews with the rating breakdown (no paging, no reviewer names; brand
responses as text and date only); the digital coupons as the coupon
page lists them to a visitor who is not signed in (offer, terms and
dates as shown); and the weekly ad for one store (`store_number` and
`store_id` together) with each item's price text, pre and post text
and validity dates exactly as the ad prints them. Prices are as shown
by Family Dollar: online prices come from one national list, most
items show out of stock online while a store's own stock differs, and
weekly ad prices are regional. 11 endpoints on `client.familydollar`
(new in 0.123.0): `search`, `category`, `categories`, `product`,
`onlineStock`, `storeStock`, `stores`, `store`, `reviews`, `coupons`,
`weeklyAd`. See the
[docs](https://scavio.dev/docs/familydollar-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const fd = client.familydollar;
const found = ((await fd.search({ q: "paper towels" })) as any).data;
console.log(found.total, found.count, found.facets.slice(0, 4).map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.item_id, i.name, i.price, i.case_price, i.case_pack);
const rows = ((await fd.category({ category: "2434039999", sort: "price_low" })) as any).data;
console.log(rows.category, rows.total, rows.total_pages, rows.items.slice(0, 2).map((i: any) => [i.name, i.price]));
const tree = ((await fd.categories({ category: "fd-household" })) as any).data;
console.log(tree.count, tree.categories.slice(0, 3).map((c: any) => [c.id, c.name, c.dimension_id]));
const product = ((await fd.product({ item_id: "FD3000628" })) as any).data;
console.log(product.name, product.price, product.rating, product.review_count, product.online_stock);
const online = ((await fd.onlineStock({ item_id: "FD1402341" })) as any).data;
console.log(online.status, online.units);
const near = ((await fd.stores({ zip: "79603" })) as any).data;
console.log(near.count, near.stores.slice(0, 3).map((s: any) => [s.store_id, s.store_number, s.distance_miles]));
const store = ((await fd.store({ slug: "tx/abilene/866-grape-street" })) as any).data.store;
console.log(store.store_id, store.store_number, store.address.line1, store.services.ebt);
const stock = ((await fd.storeStock({ item_id: "FD1402341", store_id: store.store_id, zip: "79601", state: "TX" })) as any).data;
console.log(stock.store.units, stock.store.status, stock.store_price, stock.ship_to_store);
const reviews = ((await fd.reviews({ item_id: "FD3000628" })) as any).data;
console.log(reviews.rating, reviews.review_count, reviews.rating_breakdown, reviews.reviews.length);
const coupons = ((await fd.coupons({ category: "fd-household" })) as any).data;
console.log(coupons.total, coupons.count, coupons.coupons.slice(0, 2).map((c: any) => [c.offer, c.brand]));
const ad = ((await fd.weeklyAd({ store_number: "1722", store_id: "21722" })) as any).data;
console.log(ad.ad.name, ad.ad.valid_from, ad.count);
console.log(ad.items.slice(0, 3).map((i: any) => [i.name, i.pre_price_text, i.price_text]));
```

Captured in December 2026: a search for "paper towels" gave a total of
36, all on the first page, with 10 facets; its first row, the Viva
Signature Cloth 1-Ply Towels (item FD3099443), was USD 2.95 with a
case of 24 at USD 70.80, shown out of stock online. The Laundry Care
category (`2434039999`) by `price_low` gave a total of 336 in 7 pages,
led by the Plastic Children's Hangers, 7 pk. at USD 1.15. The
Household department (`fd-household`) listed 10 sub-categories, 59
at every level. Item FD3000628 (Sparkle Paper Towel White 6 Double
Rolls) was USD 8, rated 4.75 from 16,655 reviews, out of stock online.
Item FD1402341 showed IN_STOCK online with 1,060 units. ZIP 79603
listed 12 stores, the nearest at 8.39 miles. Store 23635 (store number
3635, 866 Grape Street, Abilene, TX) listed EBT, propane and bill pay.
At that store item FD1402341 (Snuggle Crystals Morning Breeze,
4/11.5oz) showed 3 units on hand, LIMITED_STOCK, with a store list
price of USD 4.20 and a promo price of USD 3.78 (online USD 4), and
ship-to-store from distribution centre 9560 showed 232 units in 58
cases of 4, estimated 2026-12-18. The newest 8 reviews of item
FD3000628 came with a 4.75 rating from 16,656 reviews, 13,635 of them
5 stars. The coupon page listed 231 coupons, 65 of them in
`fd-household`. The weekly ad for store 1722 (Abilene, TX) had 4
flyers, the Current Ad valid December 6 to 12, 2026 with 121 items.
Every call raises the request timeout to `FAMILYDOLLAR_TIMEOUT` (180s;
store stock, stores, reviews, coupons and the weekly ad take about 15
to 30 seconds) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [Office Depot](https://scavio.dev/officedepot-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Office Depot and OfficeMax share one online store (officedepot.com;
officemax.com is the same site), US only, prices in USD. Keyword, item
number or manufacturer number search, 24 a page up to page 100, sorted
`relevance` (default), `newest`, `rating`, `price_asc` or
`price_desc` and refined with up to 3 tokens in `filters`, exactly as
an earlier answer gives them in `facets` (brand, color, availability
and the Featured Items On Sale, Clearance and Pickup & Save); one
category listing by id, path or link (`url`), sorted, refined and
paged the same way, with the category's own tree (brand pages and
deals are refinements of a category); one item by item number (`sku`)
or product link with the price, the regular price and the site's own
savings figures as shown, bulk price tiers, the subscription price,
the quantity shown available online, the delivery message, the
same-day, pickup, delivery-only, walk-in, clearance and overstock
flags, specifications, images, breadcrumbs, alternate items, variants
and review counts; the reviews of one item as its page shows them (the
4 newest written reviews and the photo reviews the page loads, with
the rating distribution; no paging, no reviewer names); what the
search box suggests for a text (20 suggestions and categories); and
one Office Depot or OfficeMax store by store number (address, the
store's public phone, hours and services). Prices are as shown by
Office Depot to a visitor who is not signed in; business account
contract prices are not covered, and `online_quantity` is not a
store's stock. Not offered: store stock or store prices, store search
by ZIP or city, review paging, question and answer text. 6 endpoints
on `client.officedepot` (new in 0.123.0): `search`, `category`,
`product`, `reviews`, `suggestions`, `store`. See the
[docs](https://scavio.dev/docs/officedepot-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const od = client.officedepot;
const found = ((await od.search({ query: "stapler" })) as any).data;
console.log(found.total, found.total_pages, found.facets.slice(0, 4).map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.sku, i.name, i.price, i.regular_price, i.online_quantity);
const deals = ((await od.category({ category: "electronics/N-9021", filters: ["Featured_Items--On_Sale"], sort: "price_desc" })) as any).data;
console.log(deals.category.name, deals.total, deals.items.slice(0, 2).map((i: any) => [i.sku, i.price, i.regular_price]));
console.log(deals.categories.slice(0, 3).map((c: any) => c.name));
const product = ((await od.product({ sku: "196517" })) as any).data;
console.log(product.name, product.price, product.regular_price, product.savings.text);
console.log(product.subscription, product.online_quantity, product.delivery_message);
const reviews = ((await od.reviews({ sku: "196517" })) as any).data;
console.log(reviews.rating, reviews.review_count, reviews.total_written, reviews.reviews.length);
console.log(reviews.photo_reviews_total, reviews.rating_distribution);
const hints = ((await od.suggestions({ query: "toner" })) as any).data;
console.log(hints.suggestions.slice(0, 3).map((s: any) => s.text), hints.categories.map((c: any) => [c.id, c.name]));
const store = ((await od.store({ store_id: "3248" })) as any).data.store;
console.log(store.brand, store.address.city, store.phone, store.hours[0], store.services.shredding);
```

Captured in December 2026: a search for "stapler" gave a total of 120
in 5 pages with 11 facets, led by the Swingline Standard Staplers (item
7380230) at USD 8.99 with 27 shown available online. The Electronics
category (`electronics/N-9021`) refined to On Sale and sorted
`price_desc` gave a total of 283 in 12 pages, led by an Elite Screens
120-inch projection screen (item 363348) at USD 671.99 with a regular
price of USD 873.49, and its tree listed 12 sub-categories. Item 196517
(Boise X-9 Multi-Use Printer & Copy Paper, 10 reams) was USD 48.99
with a regular price of USD 71.89 and the site's own savings figure of
$22.90 through 12/26/26, a subscription price of USD 46.54 (5%),
9,762 shown available online and Next Business Day Delivery, rated
4.68 from 20,121 reviews. Its reviews came as the 4 newest of 19,886
written reviews and 50 of 217 photo reviews, with 16,555 five-star
ratings. The suggestions for "toner" were 20, led by "brother toner",
with 3 categories led by Ink & Toner (`1819363`). Store 3248 (Office
Depot, Sterling, VA) listed USPS, shredding and curbside pickup. Every
call raises the request timeout to `OFFICEDEPOT_TIMEOUT` (180s;
search, category, product, reviews and suggestions take about 10 to 60
seconds) and never lowers a longer client timeout; failed calls and
refused inputs are not charged, a not-found is charged.

### [Quill](https://scavio.dev/quill-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Quill (quill.com, the US online office supply retailer), US only,
prices in USD, online only (no stores). Keyword, item number or model
number search, 24 a page up to page 100, sorted `best_match`
(default), `price_asc`, `price_desc`, `rating` or `on_sale` and
refined with up to 5 tokens in `filters`, exactly as an earlier answer
gives them in `facets` (brand, category, delivery speed, price range,
rating, product attributes; a token can hold spaces and commas, e.g.
`Number of Reams_8,400-Ream`, and is sent as is); a search that Quill
answers with one product or one category page says so in
`redirected_to_product` or `redirected_to_category`, and a search with
no results is an empty answer. One category listing (`cbc`, `cbk`,
`cbl`, `cbd`) or department page (`cbu`) by path or link (`url`),
sorted, refined and paged the same way, with the page's own category
links; the first page of Quill's Hot Deals (up to 48, no input) with
the deal price as shown on that page, which can differ from the item's
own page, and a selection and total that change from one answer to the
next; one item by SKU (`sku`) or product link with the price, was price
and percent-off text as shown, the selling unit and per-unit price,
quantity price tiers, the subscribe + save offer, availability, the
delivery estimate, free shipping and returns terms, rating, key and
full specifications, description bullets, breadcrumbs and the
compatible printers for ink and toner; the reviews of one item, 10 a
page, sorted `newest` (default), `helpful`, `rating_desc` or
`rating_asc` (`sort_shown` is the order Quill applied), with the
rating distribution, verified buyer flag and helpful votes, never who
wrote them; and what the search box suggests for a text (keywords and
top products with prices). Prices are as shown by Quill to a visitor
who is not signed in; Rewards+ member and business account prices are
not covered. Not offered: stores, question and answer text, delivery
dates by ZIP, Hot Deals pages after the first. 6 endpoints on
`client.quill` (new in 0.123.0): `search`, `category`, `deals`,
`product`, `reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/quill-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ql = client.quill;
const found = ((await ql.search({ query: "copy paper" })) as any).data;
console.log(found.total, found.total_pages, found.facets.slice(0, 4).map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.sku, i.name, i.price, i.unit, i.unit_price_text);
const paper = ((await ql.category({ category: "copy-paper/cbc/228", filters: ["Brand_Hammermill"], sort: "price_asc" })) as any).data;
console.log(paper.category.name, paper.total, paper.categories.slice(0, 3).map((c: any) => [c.name, c.count]));
const deals = ((await ql.deals()) as any).data;
for (const i of deals.items.slice(0, 2)) console.log(i.sku, i.price, i.was_price, i.percent_off_text);
const product = ((await ql.product({ sku: "200885" })) as any).data;
console.log(product.name, product.price, product.unit_conversion, product.subscribe_save);
console.log(product.delivery_estimate, product.returns, product.key_specs.slice(0, 2));
const reviews = ((await ql.reviews({ sku: "200885", sort: "newest" })) as any).data;
console.log(reviews.rating, reviews.review_count, reviews.total_pages, reviews.rating_distribution[0]);
for (const r of reviews.reviews.slice(0, 3)) console.log(r.date, r.rating, r.title, r.verified_buyer);
const hints = ((await ql.suggestions({ query: "toner" })) as any).data;
console.log(hints.keywords.slice(0, 3), hints.products.map((p: any) => [p.sku, p.price]));
```

Captured in December 2026: a search for "copy paper" gave a total of
2,005 in 84 pages with 20 facets, led by Quill Brand 8.5" x 11" Copy
Paper, 10 reams (SKU 200885) at USD 72.99 per carton ($7.30/Ream as
shown) with next-day delivery, rated 4.6 from 4,354 reviews. The Copy
& Printer Paper category (`copy-paper/cbc/228`) gave a total of 1,754
in 74 pages with 19 facets and 18 category links, led by 10 Ream copy
paper (86). The Hot Deals page listed 48 of 1,671 deals, led by Quill
Brand Multipurpose Copy Paper (SKU 163147) at USD 64.99 with a was
price of USD 84.99 and "24% off" as shown. Item 200885 read USD 72.99
per carton (1 carton = 10 each), subscribe + save "Extra 5% off" at
USD 69.34, delivery "Tomorrow, Dec 7", free shipping and free returns
within 30 days, with 5 key specs and 18 specifications. Its reviews
came 10 a page over 436 pages, rated 4.6 from 4,355 reviews, 3,432 of
them 5 stars (79%). The suggestions for "toner" were 14 keywords and 2
products, led by an HP 148X black high yield toner cartridge (SKU
55426809) at USD 281.99. Every call raises the request timeout to
`QUILL_TIMEOUT` (180s; Quill can take up to about 60 seconds) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [T.J. Maxx](https://scavio.dev/tjmaxx-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

T.J. Maxx (tjmaxx.tjx.com, the US off-price retailer's online store),
US only, prices in USD, online assortment only. Keyword search up to
180 a page (`page_size`, default 180) up to page 200, sorted
`relevance` (the site's featured order, default), `newest`,
`brand_asc`, `brand_desc`, `price_asc` or `price_desc` and refined
with up to 8 ids in `filters`, exactly as an earlier answer gives them
in `facets` (category, size, color, price; each value carries a
`selected` flag), sent as an array; a search with no results is an
empty answer. One category listing by path, N- id or link (`url`),
including clearance and new arrivals, sorted, refined and paged the
same way, with breadcrumbs and the page's own subcategory links; the
main menu; one item by style id (`style_id`) or product link with the
price, `price_type`, the clearance flag, the original price and the
Compare At price as shown by T.J. Maxx with the site's own explanation
of it (`compare_at_help_text`), the exact units T.J. Maxx shows as
available online per SKU and in total, colors, sizes, the shipping
surcharge, detail bullets, breadcrumbs and images (an optional
`color_id` picks the color; a collection id starting COL returns the
collection and its items); the brand behind a grid tile whose brand is
hidden (`brand_hidden`); the store directory (every US store it lists,
including Puerto Rico) filtered by `state`, `city`, the start of a
`zip` and `features` (`delivery_service`, `homegoods`, `the_runway`),
in the directory's own order; and one store by `store_id` or store
page link with hours, features, position and the page's own nearby
stores. Not offered: stores near a ZIP by distance, search
suggestions, reviews and questions (the site has none), store stock,
store prices or pickup, UPCs. 7 endpoints on `client.tjmaxx` (new in
0.123.0): `search`, `category`, `categories`, `product`,
`revealBrand`, `stores`, `store`. See the
[docs](https://scavio.dev/docs/tjmaxx-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const tj = client.tjmaxx;
const found = ((await tj.search({ query: "throw blanket" })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 2)) console.log(i.style_id, i.brand, i.title, i.price, i.compare_at_price_text);
const under25 = ((await tj.search({ query: "throw blanket", filters: ["58827"], sort: "price_asc" })) as any).data;
console.log(under25.total, under25.filters_applied);
const clearance = ((await tj.category({ category: "clearance/_/N-3951437597", sort: "newest" })) as any).data;
console.log(clearance.category.name, clearance.total, clearance.subcategories.slice(0, 3).map((s: any) => s.name));
const menu = ((await tj.categories()) as any).data;
console.log(menu.categories.map((c: any) => c.name));
const lamp = ((await tj.product({ style_id: "1001204350" })) as any).data;
console.log(lamp.name, lamp.price, lamp.price_type, lamp.compare_at_price_text, lamp.online_units_total);
for (const k of lamp.skus) console.log(k.sku_id, k.color.name, k.size.name, k.online_units);
const hidden = found.items.filter((i: any) => i.brand_hidden);
if (hidden.length) console.log(((await tj.revealBrand({ style_id: hidden[0].style_id })) as any).data.brand);
const pa = ((await tj.stores({ state: "PA" })) as any).data;
console.log(pa.directory_total, pa.total, pa.stores.slice(0, 3).map((s: any) => s.store_id));
const store = ((await tj.store({ store_id: "611" })) as any).data;
console.log(store.name, store.address.city, store.hours, store.features, store.nearby_stores.length);
```

Captured in December 2026: a search for "throw blanket" gave a total of
816 in 5 pages of 180 with 4 facets (category, size, color, price),
led by a MARTHA STEWART Chenille Santa Hat Throw Blanket (style
1001068078) at USD 34.99 with a Compare At price of $48 as shown by
T.J. Maxx; 21 of the 180 tiles had the brand hidden. The clearance
category (`clearance/_/N-3951437597`) gave a total of 13,889 in 78
pages with 14 subcategory links, led by an MV FASHION Made In Italy
Loose Fit Unstructured Blazer at USD 22.00, original price USD 39.99
and a Compare At price of $58 as shown. The main menu had 11 top links,
from new arrivals to trending now. Style 1001204350, an 18.5x26 Table
Lamp With Linen Shade by ESTATE BY HUDSON VALLEY LIGHTING, read USD
119.99 (`price_type` regular) with a Compare At price of $225 as shown
and 22 units shown as available online in its one SKU (White/Brass,
OS). The hidden brand of style 1001243798 was NAUTICA. The directory
listed 1,374 stores, 60 of them in Pennsylvania; store 611 (Abington,
PA) opens Mon-Thu 8:00AM-11:00PM and Fri-Sun 7:00AM-11:00PM, has the
delivery_service feature and lists 3 nearby stores. Every call raises
the request timeout to `TJMAXX_TIMEOUT` (180s; a search without
results can take up to about 60 seconds) and never lowers a longer
client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Albertsons, Safeway, Vons, Jewel-Osco and 8 more Albertsons Companies banners](https://scavio.dev/albertsons-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Twelve Albertsons Companies grocery banners on one namespace, one
banner per request with `banner`: `safeway` (Safeway, default), `vons`
(Vons), `pavilions` (Pavilions), `albertsons` (Albertsons),
`jewelosco` (Jewel-Osco), `acmemarkets` (ACME Markets), `shaws`
(Shaw's), `starmarket` (Star Market), `tomthumb` (Tom Thumb),
`randalls` (Randalls), `carrsqc` (Carrs) and `haggen` (Haggen). US
only, prices in USD, as each banner's site shows them to a visitor who
is not signed in. One product by `product_id` (the same id works on
every banner) or product link, priced at the banner's default store
(`store_id` in the answer says which store; the product page does not
take a store), with `price`, `regular_price`, unit prices and `promo`:
the promotion exactly as shown, with its own label (Club Card Price,
Member Price or Sale Price), its amount, the text verbatim and its end
date; plus the UPC, aisle, the units shown for delivery, pickup and in
store, nutrition, allergens, ingredients, images, the review rollup
and the first page of reviews (never reviewer names). A product the
store does not sell comes back with `available` false and every price
null. One department (`department` from `categories`, or a department
link) at one store (`store_id` from `stores`): the department page's
own product carousels at that store's prices and stock, up to 14
products each with the carousel's own total, and the department's
aisles with their ids. The departments (with a `store_id`, each with
its `department_id`). The grocery stores near a 5-digit `zip` from the
banner's store locator, nearest first, with the business phone, hours,
holiday hours, services and pharmacy flag; a ZIP with none is an empty
answer. The current weekly ad of the banner's default store and its
division (`weeklyAd` takes no store): the opened publication's items
with the price line as the ad prints it and the ad's own deal line,
plus the names and dates of the other publications it lists. The
search box's suggestions for what a shopper has typed. Scavio computes
no discount or saving. Not offered: keyword search, the deals listings
and coupons. 6 endpoints on `client.albertsons` (new in 0.123.0):
`product`, `department`, `categories`, `stores`, `weeklyAd`,
`suggestions`. See the
[docs](https://scavio.dev/docs/albertsons-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ab = client.albertsons;
const oat = ((await ab.product({ product_id: "960536091" })) as any).data;
console.log(oat.name, oat.store_id, oat.price, oat.regular_price, oat.unit_price, oat.unit);
console.log(oat.promo.label, oat.promo.price, oat.promo.ends_at, oat.aisle.aisle);
console.log(oat.inventory, oat.rating.average, oat.reviews_total, oat.reviews.length);
const near = ((await ab.stores({ zip: "60657", banner: "jewelosco" })) as any).data;
for (const s of near.stores.slice(0, 3)) console.log(s.store_id, s.location_name, s.address.street, s.distance_miles, s.phone);
const menu = ((await ab.categories({ banner: "vons", store_id: "2053" })) as any).data;
console.log(menu.count, menu.departments.slice(0, 4).map((d: any) => [d.department_id, d.department]));
const cereal = ((await ab.department({ department: "breakfast-cereal", store_id: "1635" })) as any).data;
console.log(cereal.subcategories.map((a: any) => a.name));
for (const c of cereal.carousels) console.log(c.title, c.total, c.items[0].name, c.items[0].price, c.items[0].promo);
const ad = ((await ab.weeklyAd({ banner: "vons" })) as any).data;
const pub = ad.publications[0];
console.log(ad.store.name, ad.store.division, pub.name, pub.valid_from, pub.valid_to, pub.count);
for (const i of pub.items.slice(0, 3)) console.log(i.name, i.pre_price_text, i.price_text, i.post_price_text, i.sale_story);
const typed = ((await ab.suggestions({ query: "chees" })) as any).data;
console.log(typed.suggestions.slice(0, 5).map((s: any) => s.text));
```

Captured in December 2026: product 960536091 on Safeway, Oatly Full
Fat Oatmilk - 64 Oz, was priced at the banner's default store 3132 at
USD 4.99 (`regular_price` 5.99, USD 0.08 per fl.oz) with a promo
labelled Club Card Price ending 2026-12-29, in the Dairy aisle (Milk &
Cream, Milk Alternatives), 39 units shown for delivery, pickup and in
store, rated 4.79 from 19 reviews (6 returned). Jewel-Osco listed 27
grocery stores near ZIP 60657, nearest store 3514 (Broadway &
Addison, 3531 N Broadway St, Chicago) at 0.57 miles, open 06:00 to
midnight and closed on 2026-12-25. Vons store 2053 had 20 departments,
from Baby Care to Wine, Beer & Spirits. The Breakfast & Cereal
department at Safeway store 1635 had 6 aisles and two carousels
(Trending now and Best sellers, 813 products each, 14 shown), led by
Nature Valley Oats n Honey Crunchy Granola Bars - 6-1.49 Oz at USD
2.99 (`regular_price` 5.99) with a Club Card Price promo ending
2026-12-08, in Aisle 5. The Vons weekly ad (default store Vons Midway
Dr, San Diego, division SoCal) opened Weekly Ad - SoCal, valid
2026-12-02 to 2026-12-08 with 205 items, such as CLIF Bars at 7.99
Member Price. Safeway's search box gave 20 suggestions for "chees",
starting with cheese (Dairy, Eggs & Cheese, Lucerne), cheesecake and
cheese slices. Every call raises the request timeout to
`ALBERTSONS_TIMEOUT` (180s; the weekly ad and suggestions take about
15-60 seconds) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [Skate Warehouse](https://scavio.dev/skatewarehouse-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Skate Warehouse (skatewarehouse.com, the US online skate shop), US
only, prices in USD, online only (no store prices or store stock).
Keyword search, 20, 50 (default) or 100 a page (`page_size`) up to page
200, sorted `relevance` (default), `price_asc`, `price_desc`,
`name_asc` or `name_desc` and filtered with up to 8 `filters`: an array
of `{ facet, value }` objects exactly as an earlier answer gives them
in `facets` (Brand, Size, Color, Price, New, Clearance, Bestseller and
type-specific facets, each value with its count), sent unchanged (a
value can contain a comma). Search returns the site's full filtered
list of matches, which can hold more items than the site's quick
search box, since that box sends some words straight to a category
page. One category, brand or clearance listing by code (`category`,
e.g. `SALESHOE`, `BONESBR`), category page (`decks.html`) or link
(`url`), sorted, filtered and paged the same way, with the page's own
sub-category links; `product_type` (for example `Shoes`, `Wheels`,
`Decks`) adds the filters the site offers within that type, and
`category.name` is null for a category sent by code. One product by
`code` or link (optional `color`) with every size and color the page
offers to buy: price, GTIN-13 and the stock text exactly as shown
(`in_stock_text` is "Yes", a number or "6+"; `in_stock_units` is set
only when a plain number is shown), plus the MSRP and the site's own
"You Save" line as shown, the sale badge, the deal line, the style
number, the season code, the description bullets, the rating, the star
distribution and the reviews. All of a product's reviews in one answer
(rating, title, text, date, the site's own "Would Recommend" mark;
never reviewer names or places). Every brand on the brands page (149
in December 2026) and the category menu. Prices are as shown by Skate
Warehouse; Scavio computes no saving of its own. 6 endpoints on
`client.skatewarehouse` (new in 0.123.0): `search`, `category`,
`product`, `reviews`, `brands`, `categories`. See the
[docs](https://scavio.dev/docs/skatewarehouse-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const sw = client.skatewarehouse;
const found = ((await sw.search({ query: "bones reds bearings", sort: "price_asc", page_size: 20 })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 3)) console.log(i.code, i.name, i.price_text, i.flags, i.rating);
const brand = found.facets[1].values[0].filter; // { facet: "Brand", value: "Bones Bearings" }
console.log(((await sw.search({ query: "bones reds bearings", filters: [brand] })) as any).data.filters_applied);
const shoes = ((await sw.category({ category: "SALESHOE", sort: "price_asc", page_size: 20 })) as any).data;
console.log(shoes.category.code, shoes.total, shoes.total_pages);
for (const i of shoes.items.slice(0, 2)) console.log(i.name, i.price_text, i.msrp_text, i.flags);
const truck = ((await sw.product({ code: "INELSTR", color: "SI" })) as any).data;
console.log(truck.full_name, truck.brand, truck.price, truck.price_high, truck.style_number);
for (const k of truck.skus) console.log(k.sku, k.price, k.in_stock_text, k.in_stock_units, k.gtin13);
const wheels = ((await sw.reviews({ code: "SFBNWH" })) as any).data;
console.log(wheels.name, wheels.rating, wheels.review_count);
for (const r of wheels.reviews) console.log(r.rating, r.title, r.date, r.would_recommend);
const brands = ((await sw.brands()) as any).data;
console.log(brands.count, brands.brands.filter((b: any) => b.popular).slice(0, 5).map((b: any) => b.name));
const menu = ((await sw.categories()) as any).data;
console.log(menu.count, menu.categories.slice(0, 4).map((c: any) => [c.name, c.group, c.code ?? c.path]));
```

Captured in December 2026: a search for "bones reds bearings" sorted
`price_asc` (20 a page) gave a total of 7 on one page with 3 facets
(Bestseller, Brand, Price), from a Bones Swiss Type Filled Sticker Red
at $2.99 to Bones Ceramic Super Reds Bearings at $79.95; Bones Reds
Bearings (code BSREDBR) read $24.95 with the Best Seller badge, rated 5
from 3 reviews. The SALESHOE category sorted `price_asc` gave a total
of 34 in 2 pages of 20, led by Adidas Campus ADV Shoes
Cardboard/Black/White at $40.00 with an MSRP of $100.00 as shown and
the site's badge "Clearance -60%". Product INELSTR in color SI, the
Independent Stage 11 Standard Truck Silver (style number 33131982,
season 26Q2-C1), read $20.95 to $30.95 across 6 truck sizes from 7.75"
to 9", each with the stock text "6+" as shown (so `in_stock_units` is
null) and its GTIN-13, with the notice "Trucks sold individually. For
a pair (2 trucks) please select Quantity 2.". Spitfire Burners Wheels
(SFBNWH) had 2 reviews, both 5 stars. The brands page listed 149
brands, 12 of them in its Popular Brands block, led by Independent,
Nike SB and Spitfire, and the category menu 47 links, from the Holiday
Gift Guide and Clearance to Decks (`decks.html`) and Complete
Skateboards. Every call raises the request timeout to
`SKATEWAREHOUSE_TIMEOUT` (180s; most calls answer in a few seconds)
and never lowers a longer client timeout; failed calls and refused
inputs are not charged, a not-found is charged.

### [Books-A-Million](https://scavio.dev/booksamillion-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Books-A-Million (booksamillion.com, the US bookstore chain), US only,
prices in USD. Keyword search (a title, an author or an ISBN), 20 a
page up to page 500, sorted `relevance` (default), `bestseller`,
`release_date`, `price_asc` or `price_desc` and filtered with up to 6
`filters`: an array of `{ facet, value }` objects exactly as an earlier
answer gives them in `facets` (product type, subject, author, format,
series, price range, age range, language, new releases, each value with
its count), one value per facet, sent unchanged (a value can contain a
comma, e.g. the author `Frost, Mark`); `in_stores_only: true` keeps the
items the site marks as available in its stores. The site counts at
most 10,000 results (`total_capped` says when that cap is hit). `deals`
is the same search on the site's Bargains product type (equal to
`search` with the filter `product_type` = `Bargains`, so a
`product_type` filter is refused there), bestselling first, with the
struck-through retail price as shown. One product by `id` (ISBN-13,
ISBN-10 or the site's id), `isbn` or link (`url`) with the price shown,
the online, in-store, Millionaire's Club and retail prices and the
site's own `savings_pct` / `savings_amt` as shown by Books-A-Million
(online and in-store prices can differ for the same book), ISBN-13,
ISBN-10, UPC, format, publisher, dates, dimensions, page count, other
formats, subject paths, online availability, promotions and notices.
`storeStock` gives the exact copies on hand (`units_on_hand`) at the
stores within 50 miles of a US `zip`, with each store's status line,
address, phone, hours and distance; `stores` the stores near a ZIP. The
site's store locator lists at most 5 stores even when it counts more
(`total_results` is its count, `count` the stores listed), and
`units_on_hand` is null for items where the site shows no unit counts
(some non-book items). `lists` reads a curated list (bestsellers, coming
soon, staff and seasonal picks) by name or link, every item in the
site's order. `reviews` gives 10 reviews a page, newest first, with the
review summary (average, counts, star histogram, share who recommend
it, tags); never reviewer names or places. Scavio computes no saving of
its own. 7 endpoints on `client.booksamillion` (new in 0.123.0):
`search`, `deals`, `product`, `storeStock`, `stores`, `lists`,
`reviews`. See the
[docs](https://scavio.dev/docs/booksamillion-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const bam = client.booksamillion;
const found = ((await bam.search({
  query: "cookbook",
  filters: [
    { facet: "product_type", value: "Books" },
    { facet: "bisac_descriptions", value: "Courses & Dishes - General" },
  ],
  in_stores_only: true,
})) as any).data;
console.log(found.total, found.total_capped, found.total_pages, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 3)) console.log(i.id, i.title, i.format, i.price, i.availability_text);
const deals = ((await bam.deals({ filters: [{ facet: "bisac_descriptions", value: "Fantasy - General" }] })) as any).data;
for (const i of deals.items.slice(0, 3)) console.log(i.title, i.format, i.price, i.retail_price);
const author = deals.facets[1].values[0].filter; // { facet: "authors", value: "Frost, Mark" }
console.log(((await bam.deals({ filters: [author] })) as any).data.filters_applied);
const book = ((await bam.product({ id: "9780593201886" })) as any).data;
console.log(book.title, book.online_price, book.store_price, book.club_price, book.retail_price);
console.log(book.saving_text, book.savings_pct, book.savings_amt, book.notices);
const stock = ((await bam.storeStock({ zip: "32801", id: "9780441172719" })) as any).data;
console.log(stock.total_results, stock.count, stock.stores_with_units);
for (const s of stock.stores) console.log(s.store_id, s.short_name, s.distance_mi, s.availability, s.units_on_hand);
const near = ((await bam.stores({ zip: "30303" })) as any).data;
console.log(near.total_results, near.stores.slice(0, 2).map((s: any) => [s.short_name, s.phone, s.hours]));
const fiction = ((await bam.lists({ list: "bestfiction" })) as any).data;
console.log(fiction.name, fiction.count, fiction.items.slice(0, 3).map((i: any) => [i.title, i.price, i.saving_text]));
const reviews = ((await bam.reviews({ id: "9780441172719" })) as any).data;
console.log(reviews.summary.average_rating, reviews.summary.review_count, reviews.total_pages);
for (const r of reviews.reviews.slice(0, 3)) console.log(r.rating, r.title, r.created_at, r.would_recommend, r.verified_buyer);
```

Captured in December 2026: a search for "cookbook" filtered to
`product_type` Books and the subject "Courses & Dishes - General", with
`in_stores_only: true`, gave a total of 189 in 10 pages of 20 with 6
facets (New Releases, Format, Series, Author, Price Range, Language),
led by Best of the Best from Bell's Best Cookbook (paperback, $17.95,
"In Stock") and Tasting History (hardcover, $32.50). The bargain books
in "Fantasy - General" were 7, bestselling first, led by Alliance: The
Paladin Prophecy Book 2 (Bargain - Paperback) at $3.97 with the retail
price $9.99 struck through, and its Author facet listed the value
"Frost, Mark". Frank Herbert's Dune Saga 6-Book Boxed Set
(9780593201886) read $89.60 online and for Millionaire's Club members,
$112.00 in stores and $112.00 retail, with the site's "Save 20%"
($22.40) and the notice "Item may not be eligible for special
discounts or coupons.". For Dune (9780441172719) near ZIP 32801 the
locator counted 6 stores and listed 5, 4 of them with copies: 0 at
Kissimmee (The Loop), 14.19 miles away ("OUT OF STOCK"), 3 at Orlando
(Posner Commons), 4 at Leesburg, 3 at Merritt Island and 3 at Viera.
Near ZIP 30303 it counted 7 stores and listed 5, nearest Sandy Springs
at 8.82 miles. The Bestselling Fiction list held 63 items, led by A
Court of Splintered Harmony (hardcover, $24.00, "Save 25%"). Dune had
an average rating of 4.78 from 50 ratings and 43 reviews (5 pages of
10). Every call raises the request timeout to `BOOKSAMILLION_TIMEOUT`
(180s; search and reviews can take about 15-35 seconds) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Disney Store](https://scavio.dev/disneystore-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Disney Store (disneystore.com, the US store), US only, prices in USD
(`country` takes `us` only). Keyword search and listing pages (a
category, brand, character, franchise or movie page, or `/sale/`, by
`path` or link) share the same controls: the site's four sorts
(`most_popular`, `newest`, `price_asc`, `price_desc`; omitted, the site's
default order), `page` and `page_size` up to 48 (24 by default),
`on_sale`, `min_price` / `max_price` and up to 6 `filters` as an object
of filter name to one value or an array of values (`product_type`,
`character`, `franchise`, `movie_show`, `gender`, `age`, `size`,
`brand`, `toys_by_age`, `department`), with values from an answer's
`facets`. Filters are sent unchanged: a value with a comma, such as
`Cars, Trains & RC Toys`, is one value and is never split. The site
sends some keywords to a character, brand or category page:
`redirected_to` names it and the items are that page's, with your sort,
filters and page kept. A guessed listing path the site sends elsewhere
also answers with `redirected_to`. `product` by `pid` (case-sensitive; a
master id ends in M) or link gives the price, badges, every size and
color with its variant id and price, details, features, images and the
rating. `availability` gives one product or variant's price, was price,
the date the shown price ends (e.g. a sale's end date), pre-order,
back-order and low-stock flags, the maximum quantity and the promotion
text as shown; stock is flags only, the site shows no unit counts (for a
master id send `options`, e.g. `{ size: "M" }`). `suggestions` returns
the search box's terms and products, `reviews` the newest reviews of a
product, up to 8 (older reviews are not offered), with the totals and
rating breakdown and no reviewer names, nicknames or places (customer
photo links are kept), and `categories` the site menu. Prices are as
shown by Disney Store; Scavio computes no saving. 7 endpoints on
`client.disneystore` (new in 0.123.0): `search`, `listing`, `product`,
`availability`, `suggestions`, `reviews`, `categories`. See the
[docs](https://scavio.dev/docs/disneystore-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ds = client.disneystore;
const found = ((await ds.search({ query: "lightsaber", page_size: 24 })) as any).data;
console.log(found.total, found.has_more, found.redirected_to, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.was_price, i.rating, i.badges);
const toys = ((await ds.search({ query: "stitch", filters: { product_type: ["Cars, Trains & RC Toys", "Plush"] } })) as any).data;
console.log(toys.filters, toys.count);
const plush = ((await ds.listing({ path: "/toys-plush/plush/", sort: "newest" })) as any).data;
console.log(plush.canonical_url, plush.total, plush.price_range);
const shirt = ((await ds.product({ pid: "5201058381487M" })) as any).data;
console.log(shirt.name, shirt.price, shirt.variant_count, shirt.max_quantity);
for (const v of shirt.options[0].values) console.log(v.value, v.variant_id, v.price, v.selectable);
const stock = ((await ds.availability({ pid: "5201058381487M", options: { size: "M" } })) as any).data;
console.log(stock.pid, stock.price, stock.price_ends_at, stock.availability_messages);
console.log(stock.low_stock, stock.pre_order, stock.back_order, stock.promotions);
const typed = ((await ds.suggestions({ query: "elsa" })) as any).data;
console.log(typed.terms.map((t: any) => [t.text, t.kind, t.path]), typed.product_count);
const reviews = ((await ds.reviews({ pid: "419079084116" })) as any).data;
console.log(reviews.total_reviews, reviews.average_rating, reviews.rating_distribution, reviews.count);
for (const r of reviews.reviews.slice(0, 3)) console.log(r.rating, r.title, r.submitted_at, r.recommended);
const menu = ((await ds.categories()) as any).data;
console.log(menu.section_count, menu.category_count, menu.categories.map((c: any) => c.name));
```

Captured in December 2026: a search for "lightsaber" counted 58 items
(24 on the first page, prices from $19 to $401), led by the Obi-Wan
Kenobi Legacy LIGHTSABER Set at $249.99, with six facets (Product Type,
Gender, Age, Franchise, Movie/Show, Character). The Plush listing
(`/toys-plush/plush/`) sorted newest held 353 items, led by the Mickey
Mouse Basketball Plush mini bean bag at $19.99 with the site's "New"
badge. The Sorcerer Mickey Mouse Pullover Sweatshirt for Adults
(5201058381487M) read $69.99 in 6 sizes (S to 3XL) with a maximum
quantity of 20; its size M (variant 452012202871) was available, "In
Stock", not low stock, pre-order or back-order, priced from 2026-07-27
with no end date. "elsa" suggested the Elsa character page and 6
products, led by the Elsa Costume for Kids at $59.99. Product
419079084116 had 9 ratings averaging 5, of which 8 had text, and all 8
came back. The menu held 8 sections and 183 links. Every call raises
the request timeout to `DISNEYSTORE_TIMEOUT` (180s; a page of 48 can
take about 30 seconds, reviews about 15) and never lowers a longer
client timeout; failed calls and refused inputs are not charged, a
not-found is charged.

### [Build-A-Bear](https://scavio.dev/buildabear-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Build-A-Bear Workshop (buildabear.com, the US store), prices in USD
(`country` takes `us` only). Keyword search and listing pages (a
category, character or collection page, `/new-arrivals` or `/sale`, by
`path` or link) share the same controls: the site's six sorts
(`best_match`, `best_sellers`, `newest`, `alphabetical`, `price_desc`,
`price_asc`; omitted, the site's default order), `page` and `page_size`
up to 48 (12 by default), `min_price` / `max_price` (a price band from
the answer's `price_bands`) and up to 8 `filters` as an object of the
site's own refinement ids to one value or an array of values (several
values of one id match any of them), with the ids and values from an
answer's `facets` (`facets[].attribute`, e.g. `color` or
`filtersAnimal`, and `options[].value`; the site shows no counts).
Filters are sent unchanged: a value with a comma is one value and is
never split. The site sends some keywords (a character or collection)
to its listing page: `redirected_to` names it and the items are that
page's, with your sort, filters and page applied. `product` by `pid`
(a string; keep the leading zeros, e.g. `"028682"`; a gift set id joins
several ids with underscores) or link gives the price, availability,
the in-store pickup flags, UPC, promotions, the parts of a gift set
(`bundle_items`), the average rating, breadcrumbs, FAQs and images.
`stores` lists the workshops near a US ZIP or a point (`latitude` /
`longitude`) within 15, 30 (default) or 50 miles; the US store's finder
also lists Canadian workshops, returned as listed with their `country`.
Each workshop has its published business phone, the `build_party` flag
and `hours` as the site lists them: a dated list of days, as given,
which can lag. `storeAvailability` tells which nearby workshops have a
product: yes or no per workshop only, no unit counts. `suggestions`
returns the search box's did-you-mean spelling and products, and
`categories` the site menu. Reviews are not available. Prices are as
shown by Build-A-Bear; Scavio computes no saving. 7 endpoints on
`client.buildabear` (new in 0.123.0): `search`, `listing`, `product`,
`stores`, `storeAvailability`, `suggestions`, `categories`. See the
[docs](https://scavio.dev/docs/buildabear-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const bab = client.buildabear;
const found = ((await bab.search({ query: "stitch", sort: "price_asc" })) as any).data;
console.log(found.total, found.has_more, found.redirected_to, found.facets.map((f: any) => f.attribute));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.was_price, i.in_stock, i.badges);
const bears = ((await bab.search({ query: "bear", filters: { filtersAnimal: ["Teddy Bears", "Bunnies"], color: "Pink" } })) as any).data;
console.log(bears.filters, bears.count, bears.price_bands.map((b: any) => [b.label, b.min_price, b.max_price]));
const plush = ((await bab.listing({ path: "/stuffed-animals", sort: "best_sellers", page_size: 24 })) as any).data;
console.log(plush.canonical_url, plush.total, plush.count);
const stitch = ((await bab.product({ pid: "028682" })) as any).data;
console.log(stitch.name, stitch.price, stitch.availability, stitch.upc, stitch.rating);
console.log(stitch.available_for_in_store_pickup, stitch.sellable_in_store, stitch.promotions.map((p: any) => p.name));
const gift = ((await bab.product({ pid: "35078_35060" })) as any).data;
for (const part of gift.bundle_items) console.log(part.pid, part.name, part.price, part.available);
const near = ((await bab.stores({ zip: "63103", radius: 50 })) as any).data;
for (const w of near.stores.slice(0, 3)) console.log(w.store_id, w.name, w.city, w.state, w.country, w.build_party, w.hours.slice(0, 2));
const have = ((await bab.storeAvailability({ pid: "028682", zip: "10001" })) as any).data;
console.log(have.nearby_store_count, have.in_stock_count, have.not_in_stock_at.map((w: any) => w.name));
const typed = ((await bab.suggestions({ query: "poke" })) as any).data;
console.log(typed.did_you_mean.map((d: any) => d.text), typed.products.map((p: any) => [p.name, p.price]));
const menu = ((await bab.categories()) as any).data;
console.log(menu.section_count, menu.category_count, menu.categories.map((c: any) => c.name));
```

Captured in December 2026: Build-A-Bear sent the keyword "stitch" to
its Stitch character page (`/stuffed-animals/shop-by-character/stitch`),
which held 27 items; sorted price low to high, the first 12 were led by
Disney's Stitch 6-in-1 Sound at $7.50, with 13 facets and 3 price bands.
The Stuffed Animals listing (`/stuffed-animals`) sorted by best sellers
held 553 items, led by the Timeless Teddy Bear at $30, with 10 facets
and 6 price bands. The Disney Stitch Plush (028682) read $42, "In
Stock", available for in-store pickup, UPC 889794060274, an average
rating of 5 and 7 FAQs. The Moodicorn Unicorn Plush Gift Set
(35078_35060) read $49.50 with the site's "Sold Out" badge; its parts
were the Moodicorn Unicorn Plush at $36 (not available) and the Black
and Pink Skull Dress at $13.50 (available). Within 50 miles of ZIP
63103 the site listed 6 workshops, led by Build-A-Bear Workshop at
Union Station in Saint Louis. Within 30 miles of ZIP 10001, 13 of 15
nearby workshops had the Stitch plush. "poke" suggested "pokemon" and 5
products, led by the Pokémon Giant-Sized Gengar Plush Bundle at $149.
The menu held 8 sections and 185 categories. Every call raises the
request timeout to `BUILDABEAR_TIMEOUT` (180s; most calls answer in 1
to 8 seconds) and never lowers a longer client timeout; failed calls
and refused inputs are not charged, a not-found is charged.

### [Hallmark](https://scavio.dev/hallmark-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Hallmark (hallmark.com, the US store), prices in USD (`country` takes
`us` only). Keyword search and listing pages (a category, collection or
theme page, `/sale/` or a pre-order listing, by `path` or link) share
the same controls: the site's eight sorts (`featured`, `best_sellers`,
`newest`, `top_rated`, `price_asc`, `price_desc`, `our_picks`,
`trending`; omitted, the site's default order), `page` and `page_size`
up to 99 (99 by default), `min_price` / `max_price` (a price band from
the answer's `price_bands`) and up to 8 `filters` as an object of the
site's own refinement ids to one value or an array of values (several
values of one id match any of them), with the ids and values from an
answer's `facets` (`facets[].attribute`, e.g. `occasion`, `recipient`
or `Customer Rating`, and `options[].value`, each with the site's own
count). Values are plain text, e.g. `"For Her"` or `"4,5"`, and are
sent unchanged: a value with a comma is one value and is never split.
The site sends some keywords to a listing page: `redirected_to` names it
and the items are that page's, with your sort, filters and page applied;
an item number can land straight on its `product`. Each item carries
`units_available_online`, the site's own exact online unit count,
returned as the site's figure and never totalled. `product` by item
number (`pid`) or link gives the price, the was price and the site's own
`discount_percent` as shown, `units_available_online` and the site's
"Only N left" text, availability flags, pre-order, the delivery
estimate, specs and the rating; member prices are not offered. `stores`
lists Hallmark stores (most are independently owned Gold Crown stores)
near a US ZIP or a point (`latitude` / `longitude`), 8 per page up to
page 10, within the site's own 120-mile radius (there is no radius
option), each with its published business phone, weekly hours and
pickup flags. `storeAvailability` gives one product's status at those
stores as the site shows it (in stock, out of stock, ships to store with
its dates, call for availability, the site's own low-stock words): no
unit counts per store. `reviews` returns 4 per page in 4 sorts and
never names who wrote them. `suggestions` returns the search box's
phrases, products, categories and popular searches, and `categories`
the site menu. Prices are as shown by Hallmark; Scavio computes no
saving. 8 endpoints on `client.hallmark` (new in 0.123.0): `search`,
`listing`, `product`, `stores`, `storeAvailability`, `reviews`,
`suggestions`, `categories`. See the
[docs](https://scavio.dev/docs/hallmark-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const hmk = client.hallmark;
const found = ((await hmk.search({ query: "keepsake ornament", sort: "best_sellers", page_size: 24 })) as any).data;
console.log(found.total, found.has_more, found.redirected_to, found.facets.map((f: any) => f.attribute));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.was_price, i.availability, i.units_available_online);
const sale = ((await hmk.listing({ path: "/sale/", page_size: 24 })) as any).data;
console.log(sale.canonical_url, sale.total, sale.price_bands.map((b: any) => [b.label, b.min_price, b.max_price, b.count]));
const recipient = sale.facets.find((f: any) => f.attribute === "recipient");
console.log(recipient.options.map((o: any) => [o.value, o.count]));
const gifts = ((await hmk.listing({ path: "/sale/", filters: { recipient: ["For Her", "For Him"] }, sort: "price_asc" })) as any).data;
console.log(gifts.filters, gifts.total, gifts.items.slice(0, 3).map((i: any) => [i.name, i.price, i.was_price, i.badges]));
const ornament = ((await hmk.product({ pid: "5QXR8102" })) as any).data;
console.log(ornament.name, ornament.price, ornament.was_price, ornament.discount_percent, ornament.availability_messages);
console.log(ornament.units_available_online, ornament.low_stock_message, ornament.highlight, ornament.rating, ornament.review_count);
console.log(ornament.delivery_options.map((d: any) => [d.name, d.arrives]), ornament.specs.slice(0, 2));
const near = ((await hmk.stores({ zip: "64108" })) as any).data;
console.log(near.radius_miles, near.has_more);
for (const s of near.stores.slice(0, 3)) console.log(s.store_id, s.name, s.city, s.state, s.distance, s.phone, s.store_pickup, s.ship_to_store);
const status = ((await hmk.storeAvailability({ pid: "5QXR8102", zip: "64108" })) as any).data;
for (const s of status.stores) console.log(s.name, s.distance, s.product.status, s.product.label, s.product.in_stock);
const said = ((await hmk.reviews({ pid: "5QXR8102", sort: "newest" })) as any).data;
console.log(said.has_more, said.reviews.map((r: any) => [r.rating, r.title, r.date, r.bought_for]));
const typed = ((await hmk.suggestions({ query: "snoopy" })) as any).data;
console.log(typed.phrases, typed.products.map((p: any) => [p.pid, p.name, p.price]), typed.categories.map((c: any) => c.path));
const menu = ((await hmk.categories()) as any).data;
console.log(menu.section_count, menu.category_count, menu.categories.map((c: any) => c.name));
```

Captured in December 2026: Hallmark sent the keyword "keepsake
ornament" to its Keepsake Ornaments listing
(`/ornaments/keepsake-ornaments/`), which held 585 items with 11 facets;
sorted by best sellers, the first page of 24 was led by the Sweet Decade
2026 Ornament at $19.99 with 19,999 units available online as the site
gave them. The sale listing (`/sale/`) held 118 items with 10 facets
and 5 price bands, led by the Suns Out Mugs Out Mug, 16 oz. at $8.49
with a was price of $16.99, the site's SALE badge and 12 units online.
The Sweet Decade 2026 Ornament (5QXR8102) read $19.99, "In Stock",
"Only 19,800 left", Continuing Series, a rating of 5 from 36 reviews and
shipping that "Arrives 12/14–12/16", with store pickup offered. Near ZIP
64108 the site listed 8 stores on the first page within its 120-mile
radius, with more pages; for the same ornament, 5 of those 8 showed "In
stock", 2 "Call for availability" and the nearest "Ships to store
12/14–12/16". Its 4 newest reviews were rated 5, 5, 4 and 5. "snoopy"
suggested the phrase "snoopy", 3 products led by the Peanuts® Spotlight
on Snoopy The Perfect Gift Ornament at $20.99, and the Snoopy category.
The menu held 8 sections and 272 links. Every call raises the request
timeout to `HALLMARK_TIMEOUT` (180s; most calls answer in 2 to 9
seconds) and never lowers a longer client timeout; failed calls and
refused inputs are not charged, a not-found is charged.

### [Entertainment Earth](https://scavio.dev/entertainmentearth-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Entertainment Earth (entertainmentearth.com, the US store), prices in
USD (`country` takes `us` only). Keyword search and listing pages (a
theme, product type, company, character, collection or shop page, or a
combination, by `path` such as `/s/godzilla/t` or by link) share the
same controls: the site's seven sorts (`best_sellers`, `price_asc`,
`price_desc`, `newly_added`, `hot_off_the_truck`, `name_asc`,
`name_desc`; omitted, the site's default order), `page`, `page_size` of
60 (default), 99 or 198 (the site's own page sizes), `availability`
(`in_stock` or `pre_order`) and up to 8 `filters` as an object of facet
names to one value or an array of values (several values of one facet
match any of them), with the names and values from an answer's `facets`
(`facets[].attribute`, e.g. `Theme`, `Product Type` or `Company`, and
`options[].value`, each with the site's own count). Values are plain
text as the facets show them, e.g. `"Monsters, Inc."` or `"Vinyl
Figures"`, and are sent unchanged: a value with a comma is one value
and is never split. `applied_filters` is the site's own echo of what it
applied; a value the site ignored gets a note. A keyword the site
answers with one of its landing pages returns that page's items and its
`landing_page`; an item number can land straight on its `product`. Each
item carries the price and the was price as shown, the site's own stock
words (`availability`, e.g. In Stock, Sold Out or Estimated to Arrive in
February 2027), the pre-order `arrival_month` exactly as shown (a month
and year, never a day) and the site's company, theme, product type and
character labels. `product` by item number (`sku`) or link gives the
price, the was price and the site's own savings words as shown, stock
and pre-order flags, sizes for apparel, the UPC, company, theme, type,
character, collection, studio, age, country of origin, package size and
weight, the site's shipping notes and its related items; the site shows
no reviews. `categories` returns the site's A-Z pages of companies,
themes, product types or characters (`kind`; `letter` `top` for its Top
100, `all`, a letter or `#`) with each category's item count as shown.
`deals` returns the site's deals page with its current offers, or with
`section: "not_mint"` its discounted Not Mint listing with struck
prices (sorts, paging, filters and availability apply to `not_mint`
only). `dropZone` returns the site's Drop Zone launch calendar with the
date and time (Pacific Time) as shown, without a year. `suggestions`
returns the search box's own suggestions (shops, themes, collections,
characters, companies and items); a suggestion's count is the site's own
field and is not always the listing's total. Prices are as shown by
Entertainment Earth; Scavio computes no saving. 7 endpoints on
`client.entertainmentearth` (new in 0.123.0): `search`, `listing`,
`product`, `categories`, `deals`, `dropZone`, `suggestions`. See the
[docs](https://scavio.dev/docs/entertainmentearth-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ee = client.entertainmentearth;
const found = ((await ee.search({ query: "black series", sort: "price_desc", page_size: 99 })) as any).data;
console.log(found.total, found.has_more, found.landing_page, found.facets.map((f: any) => f.attribute));
for (const i of found.items.slice(0, 3)) console.log(i.sku, i.name, i.price, i.was_price, i.availability, i.arrival_month);
const pops = ((await ee.listing({ path: "/s/funko/c", filters: { Theme: "Monsters, Inc.", "Product Type": "Vinyl Figures" } })) as any).data;
console.log(pops.total, pops.applied_filters, pops.items.slice(0, 3).map((i: any) => [i.name, i.price, i.arrival_month]));
const figure = ((await ee.product({ sku: "SUP82734Z" })) as any).data;
console.log(figure.name, figure.brand, figure.price, figure.was_price, figure.availability, figure.arrival_month);
console.log(figure.upc, figure.studio, figure.age, figure.country_of_origin, figure.package, figure.free_usa_shipping);
console.log(figure.shipping_notes, figure.specs.slice(0, 4).map((s: any) => [s.name, s.value]), figure.also_bought.length);
const themes = ((await ee.categories({ kind: "theme", letter: "g" })) as any).data;
console.log(themes.title, themes.categories.slice(0, 5).map((c: any) => [c.name, c.count, c.path]));
const notMint = ((await ee.deals({ section: "not_mint", sort: "price_asc" })) as any).data;
console.log(notMint.total, notMint.items.slice(0, 3).map((i: any) => [i.name, i.price, i.was_price]));
const calendar = ((await ee.dropZone()) as any).data;
console.log(calendar.drops.slice(0, 5).map((d: any) => [d.status, d.date, d.time, d.label]));
const typed = ((await ee.suggestions({ query: "godz" })) as any).data;
console.log(typed.suggestions.map((s: any) => [s.term, s.type, s.count, s.path, s.query]));
```

Captured in December 2026: "black series" sorted by price, highest
first, returned 721 items over 11 facets, 99 to a page, led by the Men
in Black Noisy Cricket Limited Edition 1:1 Scale Prop Replica at
$494.99, "Estimated to Arrive in January 2027". The Funko company
listing (`/s/funko/c`) filtered to Theme "Monsters, Inc." and Product
Type "Vinyl Figures" held 12 items, both values echoed in
`applied_filters`, led by the Monsters, Inc. 20th Anniversary Mike with
Mitts Funko Pop! Vinyl Figure #1155 at $14.99, arriving March 2027.
The Godzilla ULTIMATES! Wave 09 King Ghidorah (Minus Zero) Action Figure
(SUP82734Z, Super7) read $195, "Estimated to Arrive in February 2027",
UPC 840418827345, studio Toho International, age 14 +, country of
origin China, a 3.43 lb package, free USA shipping and 20 related items.
The themes under G listed 50 entries led by G.I. Joe with 188 items.
The Not Mint listing, lowest price first, held 339 items, led by the
Space Jam: A New Legacy White Mamba Funko Pop! Vinyl Figure #1089, Not
Mint at $4.80 with a was price of $11.99. The Drop Zone listed 21
launches: one marked "Just Dropped" with its product, then 20 dated
from "Monday, December 7" to "Thursday, December 31" with times such as
"9:00 am PT". "godz" suggested the Godzilla shop, the godzilla theme
(count 8), a collection, a character and 5 items. Every call raises the
request timeout to `ENTERTAINMENTEARTH_TIMEOUT` (180s; most calls answer
in 3 to 15 seconds) and never lowers a longer client timeout; failed
calls and refused inputs are not charged, a not-found is charged.

### [Journeys](https://scavio.dev/journeys-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Journeys and Journeys Kidz (journeys.com, the US store), prices in USD
(`country` takes `us` only). Keyword search, category pages (by `path`
such as `/products/athletic-shoes-and-sneakers` or by link) and brand
pages (by the brand page's slug such as `vans`, or by link) share the
same controls: the site's five sorts (`relevance`, the default,
`newest`, `best_sellers`, `price_desc`, `price_asc`), `page` (48 items a
page, the site's fixed page size, so `page_size` takes only 48) and up
to 8 `filters` as an object of facet names to one value or an array of
values (several values of one facet match any of them), with the names
and values from an answer's `facets` (`facets[].attribute`, e.g.
`brand`, `womens-sizes`, `price` or `product-type`, and
`options[].value`, each with the site's own count). Values are plain
text as the facets show them, e.g. `"$50 - $75"` or `"casual shoes"`,
and are sent unchanged; a value may not contain a comma, so send several
values as an array. `applied_filters` is the site's own echo of what it
applied. `kidz: true` searches the Journeys Kidz section (category paths
under `/kidz/` and Kidz brand links carry it themselves). Each item
carries the price and the list price as shown, the site's own `on_sale`
flag, and `quantity` (the style's stock quantity) and `times_bought`
(its popularity figure): both are Journeys' own figures exactly as the
grid gives them, never derived or totalled by Scavio. `product` by
`handle` (`items[].handle`, the slug with the style id) or link gives
the price, list price, rating, attributes, bullets, images, related
colors and every size with its SKU, size id, UPC, price and the site's
own `in_stock_units`, `warehouse_units` and `on_order_units` figures,
backorder date and availability. `storeStock` takes a product, a `size`
(as the size picker shows it, its short value or its `sku_id`) and a US
`zip`, and returns the nearby stores the site's own pickup check shows,
nearest first, each with its exact units for that size, pickup and
ship-to-store flags, published phone and hours; the site leaves out
stores in Puerto Rico, Hawaii and Alaska from this check. The check can
take 15 to 45 seconds, and the site sometimes refuses its own store
check: that call fails and is not charged. `stores` lists every store
the site's directory shows for a state (Journeys, Journeys Kidz, SHI
and Underground stores) and `store` one store's page with its weekly
hours. `suggestions` returns the search box's own terms and products.
`reviews` returns the review rollup (average, counts, star histogram,
recommended ratio and the site's fit, comfort and quality figures where
shown) and the 5 newest reviews only: later pages are not offered, and
reviewer names and locations are never returned. Prices are as shown by
Journeys; Scavio computes no saving. 9 endpoints on `client.journeys`
(new in 0.123.0): `search`, `category`, `brand`, `product`,
`storeStock`, `stores`, `store`, `suggestions`, `reviews`. See the
[docs](https://scavio.dev/docs/journeys-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const jr = client.journeys;
const found = ((await jr.search({ query: "vans", sort: "price_asc", page: 2, filters: { price: "$50 - $75" } })) as any).data;
console.log(found.total, found.total_pages, found.applied_filters, found.facets.map((f: any) => f.attribute));
for (const i of found.items.slice(0, 3)) console.log(i.style_id, i.name, i.price, i.list_price, i.on_sale, i.quantity, i.times_bought);
const sneakers = ((await jr.category({
  path: "/products/athletic-shoes-and-sneakers",
  filters: { price: "$50 - $75", "product-type": ["casual shoes", "sneakers"] },
})) as any).data;
console.log(sneakers.total, sneakers.applied_filters, sneakers.items.slice(0, 3).map((i: any) => [i.name, i.price, i.list_price]));
const oldSkool = ((await jr.brand({ brand: "vans", filters: { "brand-style": "vans old skool" } })) as any).data;
console.log(oldSkool.total, oldSkool.items.slice(0, 3).map((i: any) => [i.name, i.price, i.handle]));
const shoe = ((await jr.product({ handle: "vans-old-skool-skate-shoe-black-498066" })) as any).data;
console.log(shoe.name, shoe.price, shoe.list_price, shoe.rating, shoe.review_count);
for (const s of shoe.sizes.slice(0, 3)) console.log(s.size, s.sku_id, s.upc, s.in_stock_units, s.warehouse_units, s.on_order_units);
const nearby = ((await jr.storeStock({ handle: "vans-old-skool-skate-shoe-black-498066", size: "8", zip: "30301" })) as any).data;
console.log(nearby.size, nearby.stores_with_units);
console.log(nearby.stores.slice(0, 5).map((s: any) => [s.name, s.city, s.distance_miles, s.units, s.pickup_available]));
const tennessee = ((await jr.stores({ state: "tn" })) as any).data;
console.log(tennessee.count, tennessee.stores.slice(0, 3).map((s: any) => [s.name, s.banner, s.slug]));
const shop = ((await jr.store({ slug: "journeys-tanger-outlets-nashville" })) as any).data;
console.log(shop.title, shop.address, shop.city, shop.hours);
const typed = ((await jr.suggestions({ query: "nik" })) as any).data;
console.log(typed.terms, typed.products.map((p: any) => [p.name, p.price, p.handle]));
const said = ((await jr.reviews({ handle: "vans-old-skool-skate-shoe-black-498066" })) as any).data;
console.log(said.rollup.average_rating, said.rollup.properties, said.reviews.map((r: any) => [r.rating, r.headline]));
```

Captured in December 2026: "vans" filtered to the price band "$50 -
$75" and sorted by price, lowest first, held 68 items over 2 pages;
page 2 held the last 20, led by the Vans Super Lowpro Skate Shoe - Big
Kid - Black at $64.99 with a quantity of 347 and times_bought 344 as
Journeys gives them. Page 2 of the athletic shoes and sneakers category
in the same price band (178 items, 4 pages) was led by the Converse
Chuck Taylor All Star High-Top Dark Swan Sneaker - Black / Pink at
$59.98 with a list price of $74.99, marked on sale and Exclusive. The
Vans brand page filtered to brand style "vans old skool" held 68 items,
led by the Vans Old Skool Skate Shoe - Black at $74.99. That product
(style 498066) read $74.99, a rating of 5 from 234 reviews and 21 sizes;
Mens 8/Womens 9.5 showed UPC 700053803855 with in_stock_units 34,
warehouse_units 769 and on_order_units 1. Store stock for size "8" near
ZIP 30301 resolved to Mens 8/Womens 9.5 and listed 20 stores with
units, nearest first: Locust Grove, GA at 10.51 miles with 2 units,
Morrow, GA with 1, and Lithonia, GA with 30 (pickup flag off,
ship-to-store flag on). The Tennessee directory listed 24 stores across
Journeys, Journeys Kidz, SHI by Journeys and Underground by Journeys;
the Tanger Outlets Nashville store page gave its address in Antioch, TN
and its weekly hours. "nik" suggested 4 terms (nike, nike vomero 5, nike
air force 1, nike socks) and 3 products. The reviews rollup read an
average of 4.77 from 2,617 ratings with a recommended ratio of 0.96 and
a fit histogram led by "Just Right", followed by the 5 newest reviews.
`search`, `category`, `brand`, `storeStock`, `suggestions` and
`reviews` raise the request timeout to `JOURNEYS_TIMEOUT` (180s) and
never lower a longer client timeout; `product`, `stores` and `store`
keep the client's own timeout. Failed calls and refused inputs are not
charged, a not-found is charged.

### [PacSun](https://scavio.dev/pacsun-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

PacSun (pacsun.com, the US store), prices in USD (`country` takes `us`
only; other countries and currencies are not offered). Keyword search,
listing pages (`category`, by `path` such as `/mens/graphic-tees/` or by
link), brand pages (`brand`, by the brand page's slug such as `adidas`,
with an optional `department` of `mens`, `womens` or `kids`) and the
sale page (`sale`, all or one `department`) share the same controls: the
site's five sorts (`featured`, `newest`, `best_sellers`, `price_asc`,
`price_desc`; omitted = the site's default order), `page` and
`page_size` (1 to 48 items a page, 48 by default) and up to 6 `filters`
as an object of refinement ids to one value or an array of values
(several values of one refinement match any of them, up to 10 each),
with the ids and values from an answer's `facets` (`facets[].attribute`,
e.g. `brand`, `size`, `color` or `mens-shop-by-style`, and
`options[].value`). Values are plain text as the facets show them, e.g.
`"Graphics & Tees"` or `"Fear of God ESSENTIALS"`, and are sent
unchanged; a value may not contain `|`, so send several values as an
array. `applied_filters` is what the site reports as applied. Search
returns the site's own matches, which are loose: an unusual query can
still return items. Each item carries the price and the struck-through
list price as shown by PacSun, the site's own price texts, `on_sale`
(the site shows the price as reduced), the site's own promotion lines
and badges returned verbatim, and `likes`, the site's own like count.
`product` by `pid` (a product id or a variant id) or link gives the same
price fields, breadcrumbs, features, images, colors and every size with
its variant id (`sku`), the size picker's `in_stock` and `selectable`
flags and `availability`; each color is its own product id.
`storeStock` takes a US `zip` and either `sku` alone or `pid` / `url`
with `size`, and returns the nearby stores the site's own pickup check
lists, nearest first, each with the site's status for that size as
shown (e.g. Available, Out of Stock): a status, never a unit count.
`stores` lists the stores the site's store finder shows near a `zip` or
a `latitude` / `longitude` point within a `radius` of 15, 30, 50, 100 or
300 miles, and `store` one store's page with its in-store pickup flag
and hours. `suggestions` returns the search box's own terms and
products. Reviews are not offered. Scavio computes no saving. 9
endpoints on `client.pacsun` (new in 0.123.0): `search`, `category`,
`brand`, `sale`, `product`, `storeStock`, `stores`, `store`,
`suggestions`. See the
[docs](https://scavio.dev/docs/pacsun-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was charged.

```typescript
const ps = client.pacsun;
const found = ((await ps.search({ query: "hoodie", filters: { brand: "Fear of God ESSENTIALS" } })) as any).data;
console.log(found.total, found.total_pages, found.applied_filters, found.facets.map((f: any) => f.attribute));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price_text, i.list_price_text, i.on_sale, i.likes);
const tees = ((await ps.category({ path: "/mens/graphic-tees/", sort: "best_sellers", filters: { size: ["M", "L"] } })) as any).data;
console.log(tees.total, tees.items.slice(0, 3).map((i: any) => [i.name, i.price, i.list_price, i.badges]));
const adidas = ((await ps.brand({ brand: "adidas", department: "mens", filters: { "mens-shop-by-style": "Graphics & Tees" } })) as any).data;
console.log(adidas.total, adidas.applied_filters, adidas.items.slice(0, 3).map((i: any) => [i.name, i.price]));
const womensSale = ((await ps.sale({ department: "womens" })) as any).data;
console.log(womensSale.total, womensSale.items.slice(0, 3).map((i: any) => [i.name, i.price, i.list_price, i.promotions]));
const hoodie = ((await ps.product({ pid: "0193519271044" })) as any).data;
console.log(hoodie.name, hoodie.price_text, hoodie.list_price_text, hoodie.promotions, hoodie.badges);
for (const s of hoodie.sizes) console.log(s.size, s.sku, s.in_stock, s.availability);
const nearby = ((await ps.storeStock({ pid: "0193519271044", size: "MED", zip: "60601" })) as any).data;
console.log(nearby.sku, nearby.stores_available, nearby.stores.map((s: any) => [s.name, s.city, s.distance_miles, s.status]));
const nearMe = ((await ps.stores({ zip: "92627", radius: 50 })) as any).data;
console.log(nearMe.count, nearMe.stores.slice(0, 3).map((s: any) => [s.name, s.slug, s.distance_miles]));
const shop = ((await ps.store({ slug: "fashion-island-newport-beach-ca-1237" })) as any).data;
console.log(shop.title, shop.address, shop.phone, shop.in_store_pickup, shop.hours);
const typed = ((await ps.suggestions({ query: "jean" })) as any).data;
console.log(typed.terms.map((t: any) => t.term), typed.products.map((p: any) => [p.name, p.price, p.pid]));
```

Captured in December 2026 (the grids were captured at `page_size` 12 to
keep the samples small; the default is 48): "hoodie" filtered to the
brand "Fear of God ESSENTIALS" held 23 items over 2 pages, led by the
Women's Yellow Modern Hoodie at $126.00 with a list price of $180.00 as
shown by PacSun and 51 likes. The men's graphic tees listing sorted by
best sellers held 3,062 items, led by the West Coast Choppers Raid
T-Shirt at $32.00 with a list price of $40.00 as shown, the badge "PS
Exclusive" and 8,658 likes. The adidas men's page sorted by price,
highest first, held 111 items, and the women's sale page filtered by one
of the site's Special Offer values held 215. Product 0193519271044, the
Pacsun Parallel Applique Striped Fleece Hoodie, read $67.96 with a list
price of $84.95 as shown, three promotion lines and the badge "New
Arrival" as shown by PacSun, 95 likes and five sizes, SML to XXLRG, with
XXLRG out of stock. Store stock for size MED (variant 10043635) near ZIP
60601 listed 8 stores, nearest first from Skokie, IL at 13.7 miles: the
Woodfield store in Schaumburg, IL read Available and the other 7 read
Out of Stock. The store finder near ZIP 92627 within 50 miles listed 19
stores, nearest Fashion Island in Newport Beach, CA at 3.36 miles; that
store's page showed in-store pickup and its weekly hours. "jean"
suggested 5 terms (jeans, jeans men, jean skirt, jeans for women, jean
shorts) and 4 products. `category`, `brand`, `product` and `storeStock`
raise the request timeout to `PACSUN_TIMEOUT` (180s) and never lower a
longer client timeout; `search`, `sale`, `stores`, `store` and
`suggestions` keep the client's own timeout. Failed calls and refused
inputs are not charged, a not-found is charged.

### [Rack Room Shoes](https://scavio.dev/rackroomshoes-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Rack Room Shoes (rackroomshoes.com, one US store shared with Off
Broadway Shoe Warehouse), prices in USD (`country` takes `us` only).
Keyword search, category pages (`category`, by `code` such as `womens`
or `womens-boots`, or by link), the site's On Sale page (`sale`) and
brand pages (`brand`, by the brand page's code such as `nike`, `crocs`
or `dr.martens`) share the same controls: the site's seven sorts
(`relevance`, `new_arrivals`, `top_rated`, `brand_asc`, `brand_desc`,
`price_asc`, `price_desc`), `page` and `page_size` (30 or 90 items a
page, 30 by default) and `filters` as an object of facet names to one
value or an array of values, with the names and values from an
answer's `facets` (`facets[].name`, e.g. `category`, `style`,
`sizeWomens` or `priceRange`, and `options[].value`). Values are plain
text as the facets show them, e.g. `"Bootie & Ankle Boots"` or
`"$20 - $29.99"`, and are sent unchanged; several values of a
`multi_select` facet match any of them, several values of a facet with
`multi_select` false must all match (the site's own rule).
`applied_filters` is what the site applied; the site's own search can
add a filter of its own for a keyword, and that shows there with a
note. The site serves up to 1,000 items of one grid (34 pages of 30,
12 of 90) even when `total` is higher; `total_exhaustive` is the site's
own flag for an exact count. Each item carries `price` and
`compare_price` as shown by Rack Room Shoes; when the site shows "See
Price in Cart" instead, both are null and `price_visible` is false.
`product` by `code` (6 digits) or link gives the same price fields,
`price_type`, `min_price` / `max_price`, the site's own pickup, ship
and expedited flags, categories, features, the style's other colors and
every size with its 12-digit `variant_code`, width, size conversion,
UPC and price. `stores` lists the store finder's stores near a `zip` or
a `latitude` / `longitude` point (`radius_miles` up to 100), nearest
first, each with its banner (Rack Room Shoes or Off Broadway Shoe
Warehouse), published phone, status, pickup and curbside flags, weekly
hours and dated special hours. `storeStock` takes a `variant` and
either one `store` (its `store_number`) or a US `zip` with `max_stores`
(1 to 20, 4 by default), and returns the site's own `stock_level` and
`status` (`inStock`, `lowStock` or `outOfStock` as the site writes it)
per store, nearest first, with the site's `value_rounded` flag; an
unknown store is a charged 404, never a 0. `reviews` returns the rollup
and the first page of 10 newest reviews only, with no reviewer names.
Scavio computes no saving and never totals the stock figures. 8
endpoints on `client.rackroomshoes` (new in 0.123.0): `search`,
`category`, `sale`, `brand`, `product`, `stores`, `storeStock`,
`reviews`. See the
[docs](https://scavio.dev/docs/rackroomshoes-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call, except `storeStock` by `zip`: ceil((N + 1) / 5)
  for N stores checked (4 stores = 1 credit, 5 = 2, 20 = 5; held for
  `max_stores`, charged for the stores actually checked).
  `credits_used` in the response is what was charged.

```typescript
const rr = client.rackroomshoes;
const found = ((await rr.search({ query: "boots", filters: { style: "Bootie & Ankle Boots" } })) as any).data;
console.log(found.total, found.total_exhaustive, found.total_pages, found.applied_filters, found.facets.map((f: any) => f.name));
for (const i of found.items.slice(0, 3)) console.log(i.code, i.brand, i.name, i.price, i.compare_price, i.price_visible, i.on_sale);
const womens = ((await rr.category({ code: "womens", page: 2, filters: { style: "Bootie & Ankle Boots" } })) as any).data;
console.log(womens.total, womens.items.slice(0, 3).map((i: any) => [i.name, i.price, i.price_note]));
const onSale = ((await rr.sale({ sort: "price_asc", filters: { priceRange: "$20 - $29.99" } })) as any).data;
console.log(onSale.total, onSale.items.slice(0, 3).map((i: any) => [i.name, i.price, i.compare_price]));
const crocs = ((await rr.brand({ brand: "crocs", filters: { sizeWomens: ["8", "8.5"] } })) as any).data;
console.log(crocs.total, crocs.applied_filters, crocs.items.slice(0, 3).map((i: any) => [i.name, i.price]));
const shoe = ((await rr.product({ code: "402698" })) as any).data;
console.log(shoe.brand, shoe.name, shoe.price, shoe.compare_price, shoe.price_type, shoe.colors.length);
for (const s of shoe.sizes.slice(0, 3)) console.log(s.variant_code, s.size, s.width, s.upc, s.pickup_available);
const nearMe = ((await rr.stores({ zip: "27601" })) as any).data;
console.log(nearMe.total, nearMe.stores.slice(0, 3).map((s: any) => [s.store_number, s.name, s.banner, s.distance_miles]));
const oneStore = ((await rr.storeStock({ variant: "060724026984", store: "442" })) as any).data;
console.log(oneStore.stores.map((s: any) => [s.name, s.stock_level, s.status, s.value_rounded]));
const byZip = ((await rr.storeStock({ variant: "070724026983", zip: "27601", max_stores: 4 })) as any).data;
console.log(byZip.count, byZip.stores_in_stock, byZip.stores.map((s: any) => [s.name, s.city, s.stock_level, s.status]));
const said = ((await rr.reviews({ code: "402698" })) as any).data;
console.log(said.total, said.rollup.average_rating, said.rollup.recommended_ratio, said.rollup.rating_histogram);
for (const r of said.reviews.slice(0, 3)) console.log(r.rating, r.headline, r.created_at, r.verified_buyer);
```

Captured in December 2026: "boots" filtered to the style "Bootie &
Ankle Boots" held about 747 items (not an exact count, as the site
flags it) over 25 pages of 30, led by the Bjorndal Womens Judy Boot at
$29.99 with a compare price of $84.99 as shown by Rack Room Shoes. Page
2 of the womens category with the same style (689 items) opened with a
Sorel boot showing "See Price in Cart" (price null). The On Sale page
sorted by price, lowest first, and filtered to "$20 - $29.99" held 450
items, and the crocs brand page held 479. Product 402698, the Nike
Womens Court Vision Low Sneaker, read $59.97 with a compare price of
$84.99 as shown (price type FROM), 10 sizes, each with its 12-digit
variant code and UPC, and 30 other colors. The store finder near ZIP
27601 listed 18 stores, nearest Crabtree Valley Mall in Raleigh, NC at
5.3 miles. Store stock for variant 070724026983 at the 4 stores nearest
ZIP 27601 (1 credit) read a stock level of 1 (inStock) at 2 of them and
0 (outOfStock) at the other 2. The reviews of product 402698 showed a
4.77 average from 200 ratings with a recommended ratio of 0.98, followed
by the 10 newest reviews. `search`, `category`, `sale`, `brand`,
`storeStock` and `reviews` raise the request timeout to
`RACKROOMSHOES_TIMEOUT` (180s) and never lower a longer client timeout;
`product` and `stores` keep the client's own timeout. Failed calls and
refused inputs are not charged, a not-found is charged.

### [Scheels](https://scavio.dev/scheels-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Scheels (scheels.com, one US store), prices in USD (`country` takes
`us` only). Keyword search, category pages (`category`, by `slug` such
as `running-shoes` or `fishing-reels`, optionally one `brand` within
it, or by link) and brand pages (`brand`, by the brand name as the site
shows it, optionally within a `category` slug) return the FIRST 24
items of the grid only, in the site's own order: the site loads further
items as the shopper scrolls, and that is not offered, so there is no
`page` option. Use the site's four sorts (`most_popular`, `newest`,
`price_asc`, `price_desc`) or `on_sale: true` (the site's own On Sale
refinement) to reach other items; `total` is the site's own count and
`has_more` says more items exist. No other filters of the site's filter
panel are offered. Each item carries `min_price` / `max_price` and
`min_regular_price` / `max_regular_price` as shown by Scheels, the
site's own `on_sale` and `promotional_sale` flags, rating, review count,
badge and its variants' SKUs. A category the site has moved answers a
charged 404 naming its new address. `product` by `product_id`, `sku` or
link gives the product's details as its page shows them (category,
specifications, features, restricted states, the ships-from-vendor
flag, the site's own social proof and callout labels) and every variant
with its SKU, UPC, color, size, price, list price and the site's EXACT
`online_units`. `storeStock` (same product reference) gives the site's
EXACT units of each variant at each Scheels store, with `in_stock` and
`low_stock` flags; filter by `sku` (one or an array), `store` (one or
an array of store numbers), `state` or the stores nearest a `zip`
(`max_stores`, 1 to 50, 5 by default; the distance is computed by
Scavio). `other_channels` (a banquet table, Scheels Hardware, Canada
availability) are never stores and never counted as stores. `stores`
lists every Scheels store, or those in a `state`, or nearest first from
a `zip`, with the published phone, weekly hours and the site's pickup
flags. `reviews` returns the rollup (rating, 1-5 star breakdown, the
averages of the rating dimensions) and the reviews the page shows in
one visit, up to 63, with buyer comments; there is no paging, and no
reviewer or commenter names. `suggestions` returns the search box's own
terms and products for a few letters. Scavio computes no saving and
never totals the stock figures. 8 endpoints on `client.scheels` (new in
0.123.0): `search`, `category`, `brand`, `product`, `storeStock`,
`stores`, `reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/scheels-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. `credits_used` in the response is what was
  charged.

```typescript
const sc = client.scheels;
const found = ((await sc.search({ query: "yeti cooler", sort: "price_asc" })) as any).data;
console.log(found.total, found.has_more, found.count, found.sorts.map((s: any) => s.sort));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.sku, i.name, i.min_price, i.max_price, i.min_regular_price, i.on_sale);
const reels = ((await sc.category({ slug: "fishing-reels", sort: "price_asc", on_sale: true })) as any).data;
console.log(reels.url, reels.total, reels.items.slice(0, 3).map((i: any) => [i.name, i.min_price, i.min_regular_price]));
const yeti = ((await sc.brand({ brand: "YETI", category: "drinkware" })) as any).data;
console.log(yeti.total, yeti.items.slice(0, 3).map((i: any) => [i.name, i.min_price, i.max_price, i.badge]));
const jacket = ((await sc.product({ sku: "19277618041" })) as any).data;
console.log(jacket.product_id, jacket.name, jacket.min_price, jacket.max_price, jacket.restricted_states, jacket.ships_from_vendor);
for (const v of jacket.variants.slice(0, 3)) console.log(v.sku, v.upc, v.color, v.size, v.price, v.list_price, v.in_stock, v.online_units);
const stock = ((await sc.storeStock({ product_id: "35481-104050", zip: "58103", max_stores: 3 })) as any).data;
for (const v of stock.variants.slice(0, 3)) console.log(v.sku, v.size, v.online_units, v.stores.map((s: any) => [s.name, s.units, s.low_stock, s.distance_miles]), v.other_channels);
const nd = ((await sc.stores({ state: "ND" })) as any).data;
console.log(nd.count, nd.stores.map((s: any) => [s.store_number, s.name, s.phone, s.pickup_available]));
const said = ((await sc.reviews({ product_id: "35481-104050" })) as any).data;
console.log(said.rating, said.review_count, said.rating_breakdown, said.dimensions.map((d: any) => [d.name, d.average]));
for (const r of said.reviews.slice(0, 3)) console.log(r.rating, r.title, r.text, r.created_at, r.recommended);
const typed = ((await sc.suggestions({ query: "yet" })) as any).data;
console.log(typed.suggestions, typed.products.map((p: any) => [p.name, p.min_price]));
```

Captured in December 2026: "yeti cooler" sorted by price, low to high,
held 159 items (the first 24 offered), led by the YETI Replacement
MagSlider at $3. The fishing-reels category On Sale, sorted the same
way, held 27 items, led by the Abu Garcia Vengeance Tactical Spinning
Reel at $19.99 with a regular price of $39.99 as shown by Scheels. YETI
within drinkware held 232 items, led by the YETI Rambler with Magslider
Lid 20 oz. Tumbler at $24.50 to $40 (regular $35 to $40) with the
site's "Best Seller" badge. SKU 19277618041 opened the Men's Carhartt
Washed Duck Insulated Active Jacket (product 35481-104050) at $129.99
to $139.99 with 24 variants in 5 colors; that variant (Carhartt Brown,
2XLarge) read $129.99 with 3,934 units online. Store stock of the same
product at the 3 stores nearest ZIP 58103 (Fargo 2.1 miles, Moorhead
2.7, Grand Forks 73.5) read 12 units of that variant at Fargo and 3 at
Grand Forks. North Dakota has 4 Scheels stores. The reviews showed a 4.6
average from 1,530 reviews with Sizing, Value and Quality averages,
followed by 63 reviews and 9 buyer comments. "yet" suggested 5 searches
(yeti, yeti cooler, yeti rambler, yeti tumbler, yeti camino) and 4
products. `search`, `category`, `brand`, `reviews` and `suggestions`
can take 20 to 60 s (some calls fail at the source and are answered as
an unbilled 502); they raise the request timeout to `SCHEELS_TIMEOUT`
(180s) and never lower a longer client timeout; `product`,
`storeStock` and `stores` keep the client's own timeout. Failed calls
and refused inputs are not charged, a not-found is charged.

### [Blain's Farm & Fleet](https://scavio.dev/farmandfleet-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Blain's Farm & Fleet (farmandfleet.com, one US store), prices in USD
(`country` takes `us` only); its stores are in Wisconsin, Illinois,
Iowa and Michigan. Keyword search, category pages (`category`, by
`slug` such as `dog-food` or `chainsaws`, or by link) and the site's
Today's Deals page (`deals`, by its own Current Offers: `clearance`,
`on_sale`, `rewards_offer`, `special_offer`, `free_shipping`, one or an
array; all five by default) return 60 items a page (`page` 1 to 200)
in the site's six sorts (`best_match`, the page's own order, by
default; `best_sellers`, `highest_rated`, `name_asc`, `price_asc`,
`price_desc`), with the site's own filters and their counts in
`facets`. Send `filters` as an object of `facets[].param` to one
`facets[].options[].value` or an array of values, plain text exactly
as returned (for example `{ brand: ["Royal Canin"] }`); several values
of one facet match any of them. A keyword the site sends to a category
page answers that page's items with the requested sort, page and
filters, and `redirected_to` names the page. Each item carries its
Blain number, maker's item number, UPC, the price as shown by Blain's
Farm & Fleet with the site's own `price_label` (such as "Today's Price"
or "Clearance"), promotion text and dates as shown, the site's own
flags and Blain's EXACT `online_units`. When the site hides a price on
the page ("See Price In Cart"), `price_hidden` is true,
`current_price` is null and `map_safe_price` is the price the page
does show. `product` by `blain_number` or link gives the item as its
page shows it: GTIN, specifications, key attributes, promotions,
Blain's EXACT `online_units` and `online_status`, `incoming_stock` as
the site lists it, every size or color as its own Blain number in
`variants`, the rating and review count, up to the 10 newest reviews
the page carries (no paging, no reviewer names) and `popularity`,
Blain's own figures exactly as the page shows them ("5+ in carts now",
"10+ purchased this week"; never sales figures). `storeStock` takes a
`store` number with a `blain_number` or link (one item) or a `query`
(a search's items, with `sort`, `page` and `filters`) and gives
Blain's EXACT units on hand at that store, the units offered for
pickup, the aisle, the site's not-carried flag, the nearest store with
stock and incoming stock, plus the store record with its published
phones and hours. `stores` lists every store, those in a `state`, or
the nearest to a `zip` (`max_stores`, 1 to 50, 10 by default; the
straight-line distance is computed by Scavio). Scavio computes no
saving and never totals the stock figures. 6 endpoints on
`client.farmandfleet` (new in 0.123.0): `search`, `category`, `deals`,
`product`, `storeStock`, `stores`. See the
[docs](https://scavio.dev/docs/farmandfleet-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call, on every endpoint. `credits_used` in the response
  is what was charged.

```typescript
const ff = client.farmandfleet;
const found = ((await ff.search({ query: "muck boots" })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => [f.param, f.name]));
for (const i of found.items.slice(0, 3)) console.log(i.blain_number, i.name, i.brand, i.current_price, i.online_units, i.rating, i.review_count);
const brand = ((await ff.search({ query: "muck boots", filters: { brand: "The Original Muck Boot Company" }, sort: "price_asc" })) as any).data;
console.log(brand.filters, brand.count, brand.items.slice(0, 3).map((i: any) => [i.name, i.current_price]));
const dog = ((await ff.category({ slug: "dog-food", sort: "price_asc", page: 2 })) as any).data;
console.log(dog.total, dog.total_pages, dog.has_more);
for (const i of dog.items.slice(0, 3)) console.log(i.name, i.current_price, i.price_hidden, i.price_hidden_text, i.map_safe_price);
const clearance = ((await ff.deals({ offer: "clearance", sort: "price_asc" })) as any).data;
console.log(clearance.offers, clearance.total, clearance.items.slice(0, 3).map((i: any) => [i.name, i.current_price, i.price_label]));
const boots = ((await ff.product({ blain_number: "725537" })) as any).data;
console.log(boots.name, boots.mfg_item_number, boots.gtin13, boots.current_price, boots.price_label, boots.online_units, boots.online_status);
console.log(boots.rating, boots.review_count, boots.reviews.length, boots.popularity.shown, boots.variants.slice(0, 3).map((v: any) => [v.blain_number, v.options]));
const stock = ((await ff.storeStock({ store: "22", blain_number: "725537" })) as any).data;
console.log(stock.store.name, stock.store.hours, stock.product.store_units, stock.product.store_pickup_units, stock.product.aisle, stock.product.incoming_stock);
const wi = ((await ff.stores({ state: "WI" })) as any).data;
console.log(wi.count, wi.stores.slice(0, 3).map((s: any) => [s.store_number, s.name, s.city, s.phone]));
```

Captured in December 2026: "muck boots" held 16 items with 11 filters,
led by The Original Muck Boot Company Men's Hi Chore Waterproof
Insulated Rubber Boots (Blain number 725527) at $129.99 with 72 units
online and a 4.3 rating from 492 reviews. The dog-food category sorted
by price, low to high, held 757 items over 13 pages; page 2 opened with
IAMS ProActive Health Adult Canned Dinner Wet Dog Food at $2.59 with
309 units online, and a Royal Canin puppy food on it read "See Price In
Cart" with $2.79 as the price the page shows. Today's Deals on
Clearance held 42 items, led by a 6 oz Palo Popcorn at $1.88 labeled
"Clearance". Blain number 725537 opened the Men's Mid Chore Waterproof
Insulated Rubber Boots (maker's item CHM-000A-6) at $124.99, labeled
"Today's Price", with 56 units online (In Stock), a 4.3 rating from 245
reviews with the 10 newest attached, "5+ in carts now" as the page
shows it, and 9 sizes, each its own Blain number. At store 22
(Madison, WI) the same boots read 2 units on hand, 2 offered for
pickup, in aisle B10. Wisconsin has 16 Blain's Farm & Fleet stores.
Every method keeps the client's own timeout. Failed calls and refused
inputs are not charged, a not-found is charged.

### [TackleDirect](https://scavio.dev/tackledirect-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

TackleDirect (tackledirect.com, one US store), prices in USD (`country`
takes `us` only). It is an online store: there are no store or store
stock endpoints. Keyword search returns 50 items a page (`page` 1 to
200; page 1 shows 49 items, its 50th slot being the site's own banner)
in the site's seven sorts (`relevance` by default, `most_popular`,
`highest_rated`, `best_selling`, `newest`, `price_asc`, `price_desc`),
with the site's own filters and their counts in `facets`. Send
`filters` as an object of `facets[].param` to one
`facets[].options[].value` or an array of values, plain text exactly
as returned (for example `{ manufacturer: ["St. Croix"] }`); several
values of one facet match any of them. The range facets (`ss_price`,
`pd_rating`, `item_on_sale_percent`) take one `"low-high"` value with
`*` for an open end (`"10-24.99"`, `"1499-*"`) or `{ low, high }`.
`query` is optional when `filters` are sent, which browses the whole
store by filters. There is no category endpoint. The items on sale are
a search filter, `{ nt_item_availability: "On Sale" }` (closeouts:
`"Closeout"`). Each item carries its SKU, brand, image, the price as
shown by TackleDirect (or `price_from` / `price_to` for a page of
several models), the MSRP as shown, the site's own `on_sale`,
`sale_percent_off`, `free_shipping` and `new` flags, and the site's
own stock code and words (`stock_code` / `stock_text`: 1 In-Stock, 2
Available, 3 Pre-Order). `product` by `url` or `sku` gives the item as
its page shows it: SKU, UPC, MPN, GTIN, the price with the site's own
label ("Now"), the Was price, the site's own "% Off" text, the MSRP,
`in_stock`, `purchasable`, availability, rating and count, the Prop 65
text and the breadcrumbs. The site publishes no unit counts, and
`product` has no image field (use `items[].image` of search). A page
for several models answers `item_type` "group" with every price null:
send its link to `productGroup`, which lists each model's SKU, name,
link, price, availability and image. `reviews` gives the rating,
review count, 1-5 breakdown, the share who recommend the item as the
site shows it, and the FIRST 10 reviews only (no paging): rating,
title, text, date, the Verified Buyer badge, pros and cons; reviews
are shared by a product family (`review_family`) and reviewer names
and locations are never returned. `suggestions` gives the site's own
search-box terms. Anonymous view only: members-only items are not
offered and member prices are never returned. Scavio computes no
saving. 5 endpoints on `client.tackledirect` (new in 0.123.0):
`search`, `product`, `productGroup`, `reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/tackledirect-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call, on every endpoint. `credits_used` in the response
  is what was charged.

```typescript
const td = client.tackledirect;
const found = ((await td.search({ query: "gamakatsu octopus hook" })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => [f.param, f.label, f.type]));
for (const i of found.items.slice(0, 3)) console.log(i.sku, i.name, i.price, i.price_from, i.price_to, i.rating, i.stock_text);
const cheap = ((await td.search({ query: "gamakatsu octopus hook", filters: { ss_price: "*-10" }, sort: "price_asc" })) as any).data;
console.log(cheap.applied_filters, cheap.count, cheap.items.slice(0, 3).map((i: any) => [i.name, i.price, i.price_from]));
const onSale = ((await td.search({ filters: { nt_item_availability: "On Sale", manufacturer: "Gamakatsu" } })) as any).data;
console.log(onSale.total, onSale.items.slice(0, 3).map((i: any) => [i.sku, i.price, i.msrp, i.sale_percent_off]));
const hooks = ((await td.product({ sku: "OTI-5106-10" })) as any).data;
console.log(hooks.name, hooks.upc, hooks.price, hooks.price_label, hooks.was_price, hooks.percent_off_text, hooks.in_stock);
const group = ((await td.productGroup({ url: "https://www.tackledirect.com/penn-ally-ii-boat-conventional-rods.html" })) as any).data;
console.log(group.name, group.count, group.children.slice(0, 3).map((m: any) => [m.sku, m.price, m.availability]));
const said = ((await td.reviews({ url: "https://www.tackledirect.com/seaguar-invisx-fluorocarbon-line.html" })) as any).data;
console.log(said.rating, said.review_count, said.rating_breakdown, said.recommend_percent_text);
for (const r of said.reviews.slice(0, 3)) console.log(r.rating, r.title, r.date, r.verified_buyer, r.pros, r.cons);
console.log(((await td.suggestions({ query: "penn re" })) as any).data.suggestions);
```

Captured in December 2026: "gamakatsu octopus hook" held 9 items with
14 filters, led by Gamakatsu Octopus Hooks at $1.99 to $64.99 over 70
models, rated 5, with the site's "Best Sellers" tag and Free Shipping.
SKU OTI-5106-10 opened the OTI Raptor Lure Hooks 10/0 - 3 Pack (UPC
810679012385) at $4.49, labeled "Now", with a Was price of $8.99 and
"50% Off" as shown by TackleDirect, in stock, rated 5 from 15 ratings.
The Penn Ally II Offshore Boat Conventional Rods page listed 11 models
from $179.95 (PEN-2227) to $489.95, two of them in stock. Seaguar
InvizX Fluorocarbon Fishing Line read 4.8 from 29 reviews, 25 of them
5 stars, with 97% recommending it, followed by the first 10 reviews.
"penn re" suggested 6 searches, led by "penn reel". `productGroup` can
take 20 to 60 s (some calls fail at the source and are answered as an
unbilled 502); it raises the request timeout to `TACKLEDIRECT_TIMEOUT`
(180s) and never lowers a longer client timeout; `search`, `product`,
`reviews` and `suggestions` keep the client's own timeout. Failed
calls and refused inputs are not charged, a not-found is charged.

### [adidas](https://scavio.dev/adidas-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

adidas (adidas.com, the US store), prices in USD (`country` takes `us`
only). Keyword search, category pages (`category`, by `path` such as
`women-running-shoes` or `samba`, or by link) and the site's own Sale
page (`deals`) return 48 items a page (`page` 1 to 100) in the site's
sorts (`relevance`, the site's own order, by default; `price_asc`,
`price_desc`, `newest`, `top_sellers`), with the site's own filters
and their counts in `facets`. Send `filters` as an object of
`facets[].options[].param` to one `facets[].options[].value` or an
array of values, exactly as returned (for example
`{ searchcolor: "white" }` or `{ division: "shoes" }`); several values
of one facet match any of them. `search` also returns `search_term`
and `search_pass`, the keyword the site searched and its own match
pass, as the site reports them. Each item carries its article number
(`product_id`), model number (`model_id`), the price as shown by
adidas (`price` the standard price, `sale_price` the price today,
`sale_percentage` the site's own text), the site's badge, rating and
rating count, its colors and the sizes on offer. `product` by
`article` (such as `B75806`) or link gives the article as the site
shows it: model number, name, color, category, sport, materials, the
current and standard price as shown, `on_sale` and `outlet`, badges
and promo callouts as shown, `orderable`, the maximum order quantity,
the site's own launch flags (flash sale, waiting room, special
launch), every size with its SKU and GTIN in `variants`, the other
colors, images and highlights. `availability` by `article` or link
gives each size's status and adidas' own online units: EXACT below 15;
at the site's cap `online_units` is null, `online_units_text` is "15+"
and `online_units_capped` is true (at least 15, never a plain 15).
`reviews` by `model` (the model number) gives the newest or most
helpful reviews, 1 to 10 a call (`limit`) with `offset` paging and the
site's own `total`: rating, title, text, date, recommended, the
verified purchaser and incentivized flags and the helpful votes;
reviewer names and the site's review summary are never returned.
`stores` by `zip` or `latitude` / `longitude` gives up to 20 nearest
adidas stores with address, published phone, the site's own distance
in km, weekly hours and features. `storeStock` by `store_id` and one
size's `sku` gives adidas' own status and EXACT units of that size at
that store. Member, app-only and early-access prices are never
returned as a price; such flags appear as the site shows them. Scavio
computes no saving. 8 endpoints on `client.adidas` (new in 0.123.0):
`search`, `category`, `deals`, `product`, `availability`, `reviews`,
`stores`, `storeStock`. See the
[docs](https://scavio.dev/docs/adidas-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call, on every endpoint. `credits_used` in the response
  is what was charged.

```typescript
const ad = client.adidas;
const found = ((await ad.search({ query: "running shorts" })) as any).data;
console.log(found.search_term, found.search_pass, found.total, found.total_pages, found.facets.map((f: any) => f.param));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.model_id, i.name, i.price, i.sale_price, i.sale_percentage, i.rating, i.rating_count);
const white = ((await ad.search({ query: "samba", filters: { searchcolor: "white" }, sort: "price_asc" })) as any).data;
console.log(white.applied_filters, white.count, white.items.slice(0, 3).map((i: any) => [i.name, i.price, i.sale_price]));
const running = ((await ad.category({ path: "women-running-shoes" })) as any).data;
console.log(running.title, running.total, running.total_pages, running.has_more);
const sale = ((await ad.deals({ sort: "price_asc" })) as any).data;
console.log(sale.total, sale.items.slice(0, 3).map((i: any) => [i.name, i.price, i.sale_price, i.sale_percentage]));
const samba = ((await ad.product({ article: "B75806" })) as any).data;
console.log(samba.name, samba.model_number, samba.color, samba.current_price, samba.standard_price, samba.on_sale, samba.badges, samba.max_order_quantity);
console.log(samba.variants.slice(0, 3).map((v: any) => [v.sku, v.size, v.gtin]), samba.colors.length);
const stock = ((await ad.availability({ article: "B75806" })) as any).data;
for (const s of stock.sizes.slice(0, 5)) console.log(s.sku, s.size, s.status, s.online_units, s.online_units_text, s.online_units_capped);
const said = ((await ad.reviews({ model: "SAMBAU2312", sort: "newest", limit: 10 })) as any).data;
console.log(said.total, said.has_more, said.reviews.slice(0, 3).map((r: any) => [r.rating, r.title, r.date, r.verified_purchaser, r.incentivized]));
const near = ((await ad.stores({ zip: "90012" })) as any).data;
console.log(near.count, near.stores.slice(0, 3).map((s: any) => [s.store_id, s.name, s.city, s.phone, s.distance_km]));
const units = ((await ad.storeStock({ store_id: "9990004026", sku: "B75806_590" })) as any).data;
console.log(units.status, units.units);
```

Captured in December 2026: "running shorts" was searched as "running
shorts" with an EXACT match pass and held 52 items over 2 pages with
12 filters, led by the ADI365 Running Iconic Shorts (article KQ8640,
model VT717) at a $35 standard price and an $18 sale price with
"45%" as shown by adidas, rated 4.7 from 357 ratings, in 12 colors.
The women-running-shoes category held 213 items over 5 pages. The
Sale page sorted by price, low to high, held 5,453 items, led by Sock
Holders for Soccer Shin Guards at $5, standard price $7, "25%" as
shown. Article B75806 opened the Samba OG Shoes (model SAMBAU2312) in
Cloud White / Core Black / gum at $100, not on sale, with the badge
"Best selling gift", a maximum order of 12, 28 sizes each with its SKU
and GTIN, and 26 other colors. Its availability read 14 sizes at "15+"
online (capped), one size (M 11.5 / W 12.5) with exactly 4 units
online and 13 sizes not available. The model's reviews read a total of
4,233, the 10 newest attached. ZIP 90012 found 13 adidas stores,
nearest the adidas Store Glendale at 9.073 km, and at the adidas
Outlet Store Commerce, Citadel Outlets (store 9990004026) size M 7 /
W 8 of the Samba OG (SKU B75806_590) read "LOW_ON_STOCK" with exactly
2 units. Every method keeps the client's own timeout. Failed calls and
refused inputs are not charged, a not-found is charged.

### [Coach and Kate Spade Outlet](https://scavio.dev/coach-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Coach (`brand` `coach`, the default: coach.com) and Kate Spade Outlet
(`brand` `katespadeoutlet`: katespadeoutlet.com, the outlet store), on
one namespace. Every method takes `brand`. Coach answers the US store
in USD on every endpoint, and Canada (`country` `ca`, CAD, `language`
`en` or `fr`) and Australia (`country` `au`, AUD) on `search`,
`product` and `inventory` only; `category`, `categories`,
`storeStock`, `stores`, `reviews` and `suggestions` are US only. Kate
Spade Outlet is US only. Keyword search returns the site's own page
size (16 items a page; `page` 1 to 100) in its sorts (`relevance`, the
site's own order, by default; `price_desc`, `price_asc`,
`top_rated`), with the site's own filters and their counts in
`facets`; on search the site's facet counts count colors while `total`
counts styles, so a filtered total can be below an option's count.
`category` by `path` (such as `women/handbags/shoulder-bags-hobos` or
`sale/view-all`; Kate Spade Outlet `deals/clearance` or
`deals/todays-deal`) or by link returns up to 48 items a page
(`page_size`) in the page's own sorts (Kate Spade Outlet also
`best_sellers`, `top_rated`, `almost_gone`, `newest`). Send `filters`
as an object of `facets[].id` to one `facets[].options[].value` or an
array of values, exactly as returned (for example
`{ fabrication: "Smooth Leather" }` or `{ colorVal: "Black" }`);
several values of one facet match any of them, and a value sent as its
label is matched to the site's own. There is no price filter
(`price_range` is information only). `categories` gives the store's
navigation tree, every category once, with the `path` (and any
`filters`) to send to `category`. Each item carries its ids
(`product_id`, `style`, `vg_id`), the price as shown by Coach or by
Kate Spade Outlet (`price` the price today, `list_price` the
comparable price the site shows and `discount_percent` its own
percentage), the site's own online units, rating and review count, its
promotions as the site's own text, its flags (best seller, new
arrival, final sale, clearance) and its colors. When the site hides a
comparable price, `list_price` and `discount_percent` are null and
`comparable_price_hidden` is true. A member-only, early-access or
employee price is never returned as a price: every price field is null
and `member_flags` carries the site's own flags. A coupon shows only
inside the site's own promotion text, never as a price; Scavio
computes no saving. `product` by `id` (a color such as `CCX04-B4BAT`,
a style or a size's variant id) or link gives the product as its page
shows it: prices, promotions, the final sale, clearance and member
flags, rating and counts, the details list, every color with its
price, and every variant with its UPC. `inventory` by `vg_id` gives
the site's EXACT online units for that color, for every color of the
style and for every size of the color (null means no stock record).
`storeStock` by one variant's `product_id` and a US `zip` gives the
site's EXACT units at each store near it, 5 stores a page (`start`,
then `next_start`, or `page`), with the store's own status
(`IN_STOCK`, `LIMITED_INVENTORY`, `NOT_AVAILABLE`), address and
published phone. `stores` gives the store finder's stores within
`radius` miles (10, 20, 50, 100 or 250; default 100) of a US `zip`.
`reviews` by `upc` gives a style's reviews, up to 100 a call (`limit`)
with `offset` paging, newest, highest or lowest rating first, with the
rating histogram and the site's own review property histograms (such
as "Best Uses" and "Product Standouts"): headline, text, rating, date,
recommended, bottom line, the incentivized flag, properties, helpful
votes and the photo count; reviewer names, locations, ages and sizes
and the site's review summary are never returned. `suggestions` gives
the search box's products (with the price the box shows) and
categories. 9 endpoints on `client.coach` (new in 0.123.0): `search`,
`category`, `categories`, `product`, `inventory`, `storeStock`,
`stores`, `reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/coach-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call with `brand` `coach` (the default), 2 per call
  with `brand` `katespadeoutlet`, on every endpoint. `credits_used` in
  the response is what was charged.

```typescript
const co = client.coach;
const found = ((await co.search({ query: "tabby" })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.vg_id, i.product_id, i.name, i.price, i.list_price, i.discount_percent, i.online_units, i.rating, i.review_count);
const leather = ((await co.category({ path: "women/handbags/shoulder-bags-hobos", filters: { fabrication: "Smooth Leather" }, page_size: 24 })) as any).data;
console.log(leather.title, leather.total, leather.total_pages, leather.applied_filters, leather.items.slice(0, 3).map((i: any) => [i.name, i.price, i.online_units]));
const nav = ((await co.categories()) as any).data;
console.log(nav.count, nav.categories.slice(0, 5).map((c: any) => [c.id, c.path, c.filters]));
const bag = ((await co.product({ id: "CCX04-B4BAT" })) as any).data;
console.log(bag.name, bag.color_name, bag.price, bag.online_units, bag.upc, bag.rating, bag.review_count);
console.log(bag.variants.slice(0, 3).map((v: any) => [v.variant_id, v.upc, v.price, v.availability]), bag.colors.length);
const units = ((await co.inventory({ vg_id: "CGT55-BRB" })) as any).data;
console.log(units.online_units, units.size_count, units.sizes.slice(0, 3).map((s: any) => [s.variant_id, s.size, s.online_units]));
const near = ((await co.storeStock({ product_id: "CCX04 B4BAT", zip: "10001" })) as any).data;
console.log(near.has_more, near.next_start, near.stores.map((s: any) => [s.name, s.city, s.distance_miles, s.status, s.units]));
const finder = ((await co.stores({ zip: "10001", radius: 20 })) as any).data;
console.log(finder.count, finder.stores.slice(0, 3).map((s: any) => [s.store_id, s.name, s.phone]));
const said = ((await co.reviews({ upc: "198685389098", sort: "newest", limit: 20 })) as any).data;
console.log(said.total, said.rating_histogram, said.histograms.map((h: any) => h.key));
for (const r of said.reviews.slice(0, 3)) console.log(r.rating, r.headline, r.date, r.recommended, r.incentivized, r.properties);
const typed = ((await co.suggestions({ query: "wallet" })) as any).data;
console.log(typed.products.map((p: any) => [p.product_id, p.name, p.price]));
// Kate Spade Outlet: the same methods with brand: "katespadeoutlet" (2 credits per call).
const kso = ((await co.search({ query: "crossbody", brand: "katespadeoutlet", sort: "price_asc" })) as any).data;
console.log(kso.store, kso.total, kso.items.slice(0, 3).map((i: any) => [i.vg_id, i.name, i.price, i.list_price, i.discount_percent, i.promotions]));
const mini = ((await co.product({ id: "KP075-001", brand: "katespadeoutlet" })) as any).data;
console.log(mini.name, mini.price, mini.online_units, mini.promotions);
```

Captured in December 2026: "tabby" held 54 styles over 4 pages with 8
filters, led by the Tabby Shoulder Bag 26 in Brass/Ballet Pink
(CCX04-B4BAT) at $475 as shown by Coach, no comparable price shown,
rated 4.8 from 158 reviews, with 3,240 units online. The
women/handbags/shoulder-bags-hobos category filtered to Smooth
Leather, 24 a page, held 53 items over 3 pages, led by the Chelsea
Shoulder Bag 30 at $325. The
store's navigation listed 297 categories. CCX04-B4BAT opened at $475
with 3,239 units online, UPC 198685389098, rated 4.8 from 218 reviews,
8 colors and 8 variants. The inventory of CGT55-BRB read 1,073 units
online over 12 sizes, size 7 D with 44. Near ZIP 10001, CCX04 B4BAT
read IN_STOCK at the five nearest stores, from 6 units at Hudson Yards
(0.37 miles) to 12 at Soho, with more stores after `next_start` 5; the
store finder listed 17 stores within 20 miles. The style's reviews
read a total of 218, 198 of them five stars, with "Would you recommend
it to a friend?" at 180 yes and 14 no. "wallet" suggested 3 products,
led by the Restored L-Zip Card Case at $95. On Kate Spade Outlet,
"crossbody" by price, low to high, held 275 styles over 18 pages, led
by the Juliette Mini Crossbody Bag (KP075-001) at $59 with a $279
comparable price and `discount_percent` 79, as shown by Kate Spade
Outlet, with the promotion text "$25 OFF $150+". Every method keeps
the client's own timeout. Failed calls and refused inputs are not
charged, a not-found is charged.

### [Crocs](https://scavio.dev/crocs-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Crocs (crocs.com and its country storefronts). `country` picks the
store: `us` (the default: crocs.com, USD), `ca` (crocs.ca, CAD;
`language` `en` or `fr`), `gb` (GBP), `de`, `fr`, `nl`, `fi` and `eu`
(crocs.eu, the pan-European store in English) in EUR, `jp` (JPY), `kr`
(KRW), `au` (AUD) and `sg` (SGD). `search` and `product` answer on
every store, each in its own currency and language (facet and badge
text in the local language; many product and color names on the
European stores stay in English, as the site shows them); `category`
is US only. Keyword search returns 24 items a page (`page` 1 to 42:
the site stops at 42 pages) in the site's sorts (`recommended`, the
site's own order, by default; `price_asc`, `price_desc`, `newest`,
`best_sellers`, `top_rated`), with the site's own filters and their
counts in `facets` and `price_min` / `price_max` in the store's
currency. Send `filters` as an object of `facets[].id` (`lifestyle`,
`size`, `color`, `jibbitable`, `jibbitz`) to one
`facets[].options[].value` or an array of values, exactly as returned
(for example `{ color: ["black", "white"] }` or `{ size: "W8" }`);
several values of one facet match any of them. The site marks its
facet counts as approximate (`facet_counts_exact` false), and a sorted,
filtered page can hold fewer items than its own total, as on the site.
`category` by `path` (such as `women/footwear`, `footwear/clogs`,
`sale` or `jibbitz-deal`) or by link adds the title and breadcrumbs.
Each item carries its `product_id`, name, the price fields as shown by
Crocs (`sale_price_low` / `sale_price_high`, `regular_price` and the
site's own `discount_percent`), the listing's rating summary, badges
and its colors. `product` by `id` (a product such as `10001`, a color
such as `10001-001` or one size such as `10001-001-M4W6`) or link, with
an optional `color`, gives every color and size: each variant's UPC,
`price`, `list_price`, Crocs' own EXACT `online_units`, the orderable
flag, the back-in-stock alert flag and any coming-soon date, plus the
colors with their hex, the sizes, the rating and rating count (the site
has no review text) and badges. A Jibbitz charm (a simple product)
carries no unit count, only orderable. The site's own unit figures are
the same across the `gb`, `de`, `fr`, `nl`, `fi` and `eu` stores.
Scavio computes no saving. No store locator, store stock, review text,
suggestions or gender filter are offered. 3 endpoints on `client.crocs`
(new in 0.123.0): `search`, `category`, `product`. See the
[docs](https://scavio.dev/docs/crocs-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and store. `credits_used` in the
  response is what was charged.

```typescript
const cr = client.crocs;
const found = ((await cr.search({ query: "clog" })) as any).data;
console.log(found.total, found.total_pages, found.facet_counts_exact, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.name, i.sale_price_low, i.regular_price, i.discount_percent, i.rating_percent, i.rating_count);
const flips = ((await cr.category({ path: "women/footwear", filters: { lifestyle: "Flip Flops" } })) as any).data;
console.log(flips.title, flips.total, flips.breadcrumbs.map((b: any) => b.name), flips.items.slice(0, 3).map((i: any) => [i.name, i.sale_price_low, i.regular_price]));
const clog = ((await cr.product({ id: "10001" })) as any).data;
console.log(clog.name, clog.price, clog.list_price, clog.rating, clog.rating_count, clog.color_count, clog.size_count, clog.variant_count);
const black = ((await cr.product({ id: "10001", color: "001" })) as any).data;
console.log(black.variants.slice(0, 3).map((v: any) => [v.variant_id, v.upc, v.price, v.online_units, v.orderable]));
// Germany: the same methods with country: "de" (EUR, German).
const de = ((await cr.search({ query: "hausschuhe", country: "de" })) as any).data;
console.log(de.currency, de.total, de.items.slice(0, 3).map((i: any) => [i.product_id, i.name, i.sale_price_low]));
const slipper = ((await cr.product({ id: "209386", country: "de" })) as any).data;
console.log(slipper.name, slipper.price, slipper.list_price, slipper.badges);
```

Captured in December 2026: "clog" on crocs.com held 393 styles over 17
pages with 5 filters (facet counts marked approximate), led by the
Classic Clog (10001) at $30 with a $49.99 regular price as shown by
Crocs, rated 90% from 28,392 ratings. The women/footwear category
filtered to Flip Flops held 7 items, led by the Miami Square Flatform
Flip at $29.99 with a $39.99 regular price. The Classic Clog opened at
$30 with a $49.99 list price, rated 4.5 from 28,392 ratings, in 24
colors and 16 sizes over 315 variants; in Black (001), size M4W6
(variant 10001-001-M4W6) read 9,335 units online at $49.99. On
crocs.de, "hausschuhe" held 25 styles over 2 pages, led by the Classic
Cozzzy Slipper (209386) at 44.99 EUR, which opened at 44.99 EUR with a
49.99 EUR list price and the badge "Neue Farben". Every method keeps
the client's own timeout. Failed calls and refused inputs are not
charged, a not-found is charged.

### [On](https://scavio.dev/onrunning-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

On (on.com, the On running brand's own store). `product` answers on
seven stores, each in its own currency and language: `us` (the
default, USD), `de` (EUR, German), `jp` (JPY, Japanese), `gb` (GBP),
`ca` (CAD, Canada in French), `kr` (KRW, Korean) and `au` (AUD); color
and style names stay in English in every market, as the site shows
them. `search`, `category` and `stores` are US only (`country` `us`).
On has no search results page: `search` returns what the search box
in the site's navigation shows for the words typed, its top 6
products, the site's total count of matching styles and up to 8
suggested searches, with no paging, sort or filters; for a full
listing use `category`. `category` by `path` (such as `shoes`,
`apparel`, `trail-running` or `shoes/cloudmonster`), by link, or with
neither for the whole shop, in the site's four sorts (`featured`, the
site's own order, by default; `price_asc`, `price_desc`, `newest`),
55 items a page (`page` 1 to 18; the site loads further pages below
the first, so a deeper page takes longer). Its own filter boxes come
back in `facets` with a value and a label each and no counts (the page
shows none); send `filters` as an object of `facets[].id` to ONE
`facets[].options[].value`, exactly as returned (for example
`{ terrain: "all_terrain" }` or `{ colorCodes: "black" }`). Each item
carries its `product_id`, `style_id`, name, color, gender, the price
fields as shown by On (`price`, `was_price` where the site shows a
discount and its own `discount_percent`), the `members_only` flag and
its colors with their `product_path`. `product` by `path` (an item's
`product_path`) or link gives one color: `price`, `was_price` and
`discount_percent` as shown, the site's flags (`members_only`,
`early_access`, `app_only`, `retail_only`, `coming_soon`,
`last_season`, `subscription`), facts, scales, materials,
technologies, every color with its price and availability, and every
size with its EAN and On's own EXACT `online_units`. A members-only
item keeps only the price the site shows for members; an early-access
or app-only item returns no price. `stores` lists On's own stores (not
other retailers that sell On) with region, city, name, store page,
address, opening hours and map link, narrowed by `region`, `city` or
`query`; no phone numbers are listed. Reviews and store stock are not
offered. Scavio computes no saving. 4 endpoints on `client.onrunning`
(new in 0.123.0): `search`, `category`, `product`, `stores`. See the
[docs](https://scavio.dev/docs/onrunning-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- `search` and `category` usually take 15 to 80 seconds: they raise the
  request timeout to `ONRUNNING_TIMEOUT` (180 s) and never lower a
  longer client timeout. `product` and `stores` keep the client's own
  timeout.

```typescript
const on = client.onrunning;
const found = ((await on.search({ query: "cloudsurfer" })) as any).data;
console.log(found.total, found.count, found.suggestions.slice(0, 3));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.name, i.color, i.price, i.was_price, i.discount_percent);
const trail = ((await on.category({ path: "shoes", sort: "price_desc", filters: { terrain: "all_terrain" } })) as any).data;
console.log(trail.total, trail.page_size, trail.facets.map((f: any) => f.id).slice(0, 5));
console.log(trail.items.slice(0, 3).map((i: any) => [i.name, i.color, i.price]));
const shoe = ((await on.product({ path: "/products/cloudmonster-3-hyper-ls-u-3ug1001/unisex/white-cherrywood-shoes-3UG10016459" })) as any).data;
console.log(shoe.name, shoe.color, shoe.price, shoe.label, shoe.color_count, shoe.size_count);
console.log(shoe.variants.slice(0, 3).map((v: any) => [v.size, v.ean, v.price, v.online_units]));
console.log(shoe.scales.map((s: any) => [s.title, s.value, s.max]));
// Germany: the same method with country: "de" (EUR, German).
const de = ((await on.product({ path: "/products/cloud-6-m-3mf1007/mens/navy-black-shoes-3MF10070516", country: "de" })) as any).data;
console.log(de.currency, de.name, de.color, de.price, de.variants.slice(0, 3).map((v: any) => [v.size, v.online_units]));
const stores = ((await on.stores({ region: "North America" })) as any).data;
console.log(stores.total, stores.count, stores.stores.slice(0, 2).map((s: any) => [s.city, s.name, s.hours]));
```

Captured in December 2026: "cloudsurfer" in the search box of on.com
showed the site's count of 21 matching styles and its top 6 products,
led by the women's Cloudsurfer Next (3WE30051200) in White | White at
$95 with a $150 was price and the site's own 35% discount, plus 8
suggested searches such as "cloudsurfer next" and "cloudsurfer trail".
The shoes listing filtered to all-terrain and sorted by price, high to
low, held 22 styles on one page of 55 with 20 filter boxes, led by the
women's Cloudultra Pro at $260. The LightSpray Cloudmonster 3 Hyper
(3UG10016459) in White | Cherrywood opened at $280 with the label
limited_edition, in 6 colors and 21 sizes; size W5.5 / M4 (EAN
7619503167061) read 5 units online, and its scales read Cushioning 5
of 5. On on.com/de-de, the men's Cloud 6 in Navy | Black read 160 EUR
in 15 sizes, size 40 with 31 units online. The stores page listed 60
On stores, 21 of them in North America, starting with Austin South
Congress. Failed calls and refused inputs are not charged, a not-found
is charged.

### [Under Armour](https://scavio.dev/underarmour-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Under Armour (underarmour.com, the brand's own store). `search` and
`product` answer on two stores, each in its own currency and language:
`us` (the default, USD) and `de` (Germany: underarmour.de, EUR, in
German); `reviews`, `stores` and `store` are US only (`country` `us`).
`search` returns the site's search results for the words typed, 24
items a page (`page` 1 to 100), with the site's total and its own
refinement boxes with their counts in `facets`. On the US store it
takes the site's two sorts (`now_trending`, the site's own order, by
default; `price_low_high`) and `filters` as an object of `facets[].id`
to ONE `facets[].values[].value`, exactly as returned, up to 3 filters
(for example `{ icons: "Keeps You Warm" }` or `{ gender: "Womens" }`);
price and rating boxes are listed in `reference_facets` for reference
only. The German store has no sorts or filters: it returns its own
default order, and its refinement boxes are listed for reference.
Category pages are not available: the site's refinements (`gender`,
`subsilhouette`, ...) stand in for them. Each item carries its
`style_id`, name, `sub_header`, `product_path`, the price range as
shown by Under Armour (`price_min` / `price_max` and the list price
range), the site's promotion callouts with their end dates as written,
the `members_only` flag and its colors with their own prices.
`product` by `path` (an item's `product_path`) or link gives one style
with every color and every SKU: price and list price per SKU as shown,
promotions, UPC, sizes, lengths, colors, features, specs, care, icons,
the rating, and Under Armour's own EXACT `online_units` per SKU
(`purchase_limit` is the site's per-order limit, not a unit count);
`color` narrows the variants to one color code. Items or colors sold
to signed-in members only, and SKUs the site marks exclusive, carry no
price. `reviews` gives a product's rating average, total, distribution,
recommendation counts, secondary rating averages, question and answer
counts and its FIRST 10 reviews (title, text, rating, date,
recommended, badges, secondary ratings, helpful votes, `photo_count`,
brand responses); later pages are not available, and reviewer names
and locations are never returned. `stores` gives the store directory
(countries and their regions) or, with `region` (such as `US/TX`),
that region's stores with their `store_id`; `store` gives one store by
`store_id` or link: address, the store's published phone, weekly and
special hours as written, coordinates, store type and the in-store
pickup flag. Store stock is not available. Scavio computes no saving.
5 endpoints on `client.underarmour` (new in 0.123.0): `search`,
`product`, `reviews`, `stores`, `store`. See the
[docs](https://scavio.dev/docs/underarmour-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- `search` usually takes 12 to 75 seconds, up to about 135, and
  sometimes fails at the source: such a call is an unbilled 502, and
  trying again later usually works. It raises the request timeout to
  `UNDERARMOUR_TIMEOUT` (180 s) and never lowers a longer client
  timeout. `product`, `reviews`, `stores` and `store` keep the client's
  own timeout.

```typescript
const ua = client.underarmour;
const found = ((await ua.search({ query: "hoodie", filters: { icons: "Keeps You Warm" } })) as any).data;
console.log(found.total, found.total_pages, found.facets.map((f: any) => f.id).slice(0, 5));
for (const i of found.items.slice(0, 3)) console.log(i.style_id, i.name, i.sub_header, i.price_min, i.list_price_min);
const style = ((await ua.product({ path: "/p/ua_rival_fleece_mens_hoodie/1379861.html" })) as any).data;
console.log(style.name, style.sub_header, style.rating, style.color_count, style.sku_count);
console.log(style.variants.slice(0, 3).map((v: any) => [v.sku, v.upc, v.price, v.list_price, v.online_units]));
// Germany: the same method with country: "de" (EUR, German).
const de = ((await ua.product({ path: "/p/ua-icon-fleece/6013544.html", country: "de" })) as any).data;
console.log(de.currency, de.name, de.sub_header, de.variants.slice(0, 3).map((v: any) => [v.size, v.price, v.online_units]));
const reviews = ((await ua.reviews({ path: "/p/ua_rival_fleece_mens_hoodie/1379861.html" })) as any).data;
console.log(reviews.average, reviews.total, reviews.distribution, reviews.question_count);
console.log(reviews.reviews.slice(0, 3).map((r: any) => [r.rating, r.title, r.submitted_at]));
const texas = ((await ua.stores({ region: "US/TX" })) as any).data;
console.log(texas.title, texas.count, texas.stores.slice(0, 2).map((s: any) => [s.store_id, s.name]));
const store = ((await ua.store({ store_id: "UABH-10300LPPS2" })) as any).data;
console.log(store.name, store.store_type, store.address.city, store.in_store_pickup, store.hours.slice(0, 2));
```

Captured in December 2026: "hoodie" on underarmour.com, filtered to
the site's "Keeps You Warm" refinement, held 267 styles on 12 pages of
24 with 13 refinement boxes, led by the UA Rival Fleece Men's Hoodie
(1379861) at $22.78 with a $60 list price and the site's "UA Holiday
Countdown Sale" callout ending 12/14. Its product page listed 9 colors
and 59 SKUs with a 4.8 rating from 1,730 reviews; SKU 1379861-390-SM
(UPC 196884206482) read 399 units online at $22.78. Its reviews read
an average of 4.83 from 1,730, 1,527 of them five stars, with 19
questions and 22 answers. On underarmour.de, the UA Icon Fleece
("Hoodie für Damen", 6013544) came in 5 colors and 30 SKUs, size XS in
color 009 at 65 EUR with 33 units online. The Texas region listed 14
stores, and the Under Armour Brand House - Columbia (UABH-10300LPPS2,
Columbia, MD) showed in-store pickup with its weekly and special
hours. Failed calls and refused inputs are not charged, a not-found is
charged.

### [YETI](https://scavio.dev/yeti-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

YETI (yeti.com and yeti.ca, the brand's own store). `search`,
`category`, `product`, `variant` and `suggestions` answer on two
stores, each in its own currency and language: `country` `us` (the
default: yeti.com, USD) with `language` `en` (the default) or `es`, and
`ca` (yeti.ca, CAD) with `language` `en` or `fr`. `reviews` and
`stores` are US only. YETI's other country storefronts are not offered.
`search` returns the site's search results for the words typed and
`category` one category page by `path` (such as `/bags/backpacks`, as
breadcrumbs link it; a `/es` or `/fr` prefix sets the language) or
link: 32 items a page (`page` 1 to 60), the site's total, its own
filters with their counts in `facets` and its 5 sorts (`best_matches`,
`price_asc`, `price_desc`, `best_selling`, `newest`; omit `sort` for
the site's own order). `filters` is an object of `facets[].id` to one
`facets[].options[].value` or an array of them, exactly as returned, up
to 6 (for example `{ productType: "Gift Sets" }`); a price band goes in
`min_price` / `max_price`. A filter value the site does not have
answers an empty list. Each item carries its `pid`, name, `subline`,
the price and list price as shown by YETI, a price the site writes as
text (such as "Starting at") as written, the site's badges and
promotion callouts and its color swatches. `product` by `pid` or link
gives the variant shown with its price, list price and UPC (null on
yeti.ca), the site's badges and promotions, breadcrumbs, features and
every color and size it comes in with the site's selectable flag and
note. `variant` gives one color and size, by `variant_id` or by
`master_id` with `color` and / or `size` as `product` options list
them: price, list price, UPC, the site's own stock status and message
(such as "In Stock", "Out of Stock" or "Custom Only"), notify-me and
the order quantity limits. YETI shows no unit counts. An item sold to
signed-in members only carries no price. `suggestions` gives the
search box's related searches, the result count it shows and its top
products (no prices). `reviews` (by `pid` or link) gives the site's
own totals (total ratings, listed reviews, average, distribution,
recommendation counts) and the NEWEST 8 reviews only; older reviews
are not available, each review names the item it was written for, and
reviewer names and locations are never returned. `stores` lists YETI's
own stores or, with `store_id`, gives one store's address, published
phone, weekly hours as written, parking note and coordinates; dealer
stock is not available. Scavio computes no saving. 7 endpoints on
`client.yeti` (new in 0.123.0): `search`, `category`, `product`,
`variant`, `suggestions`, `reviews`, `stores`. See the
[docs](https://scavio.dev/docs/yeti-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- `search` and `category` usually take 2 to 25 seconds, up to about 95;
  `reviews` usually takes 20 to 75 seconds, up to about 180. A call
  that fails at the source is an unbilled 502. These three raise the
  request timeout to `YETI_TIMEOUT` (180 s) and never lower a longer
  client timeout. `product`, `variant`, `suggestions` and `stores` keep
  the client's own timeout.

```typescript
const yeti = client.yeti;
const found = ((await yeti.search({ query: "tumbler", sort: "price_asc", filters: { productType: "Gift Sets" } })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id).slice(0, 5));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.subline, i.price, i.list_price);
const packs = ((await yeti.category({ path: "/bags/backpacks" })) as any).data;
console.log(packs.total, packs.items.slice(0, 3).map((i: any) => [i.name, i.price, i.list_price]));
const tumbler = ((await yeti.product({ pid: "21071503813" })) as any).data;
console.log(tumbler.name, tumbler.upc, tumbler.price, tumbler.list_price, tumbler.badges);
console.log(tumbler.options.map((o: any) => [o.attribute, o.values.length]), tumbler.combination_count);
const black = ((await yeti.variant({ master_id: "rambler", color: "black", size: "30-oz" })) as any).data;
console.log(black.variant_id, black.upc, black.price, black.availability_messages, black.notify_me);
// Canada in French: the same method with country: "ca", language: "fr" (CAD).
const bottle = ((await yeti.product({ pid: "70000005735", country: "ca", language: "fr" })) as any).data;
console.log(bottle.currency, bottle.name, bottle.price, bottle.upc);
const hints = ((await yeti.suggestions({ query: "rambler" })) as any).data;
console.log(hints.terms, hints.result_count, hints.products.map((p: any) => p.name));
const reviews = ((await yeti.reviews({ pid: "21071503813" })) as any).data;
console.log(reviews.total_reviews, reviews.listed_reviews, reviews.average_rating, reviews.rating_distribution);
console.log(reviews.reviews.slice(0, 3).map((r: any) => [r.rating, r.submitted_at, r.product_reviewed]));
const stores = ((await yeti.stores()) as any).data;
console.log(stores.count, stores.stores.slice(0, 2).map((s: any) => [s.store_id, s.name, s.group]));
const houston = ((await yeti.stores({ store_id: "houston-store" })) as any).data;
console.log(houston.name, houston.address.city, houston.phone, houston.hours.slice(0, 2));
```

Captured in December 2026: "tumbler" on yeti.com, filtered to the
site's "Gift Sets" product type and sorted by price, held 2 items with
9 filter boxes: the Rambler 2-Pack 16 oz Stackable Cups at $65 and the
20 oz pair at $75. The /bags/backpacks category listed 23 items, led by
the Crossroads 27L Carry On Backpack at $184 with a $230 list price.
The Rambler 30 oz Tumbler (21071503813, UPC 888830371053) read $30
with a $40 list price and the site's "25% Off" badge, in 14 colors
and 3 sizes (29 combinations). Its black 30 oz variant (21071503808,
UPC 888830371008) read "Out of Stock" with notify-me on and an order
limit of 99. On yeti.ca in French, the Rambler Bouteille D'Eau 769 ML
(70000005735) read 50 CAD with no UPC. The search box suggested 2
related searches and 4 products for "rambler", out of 920 results.
The tumbler's reviews read 15,781 total ratings, 8,597 listed reviews
and an average of 4.73, 13,729 of them five stars. YETI listed 28
stores (27 in the US and Calgary), and YETI Houston gave its
Westheimer Road address, phone and weekly hours. Failed calls and
refused inputs are not charged, a not-found is charged.

### [SharkNinja](https://scavio.dev/sharkninja-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

SharkNinja (sharkninja.com and its country stores; Shark and Ninja are
sold on one site, and `brand` `shark` or `ninja` is the site's own
brand filter). `search`, `category`, `product`, `variant` and
`suggestions` answer on seven stores, each in its own currency and
language: `country` `us` (the default, USD), `ca` (CAD, `language`
`en` or `fr`), `gb` (GBP), `de` (EUR, German), `fr` (EUR, French), `pl`
(PLN, Polish) and `mx` (MXN, Spanish). `reviews` is US only. Other
SharkNinja storefronts are not offered. `search` returns the site's
search results for the words typed and `category` one category page by
`path` (such as `/kitchen/small-kitchen-appliances`, as breadcrumbs
link it; a `/fr` path is the Canadian store in French) or link: 16
items a page (`page` 1 to 60), the site's total, its own filters in
`facets` (no per-option counts) and its sorts (`best_match`,
`price_asc`, `price_desc` on every store; `top_sellers` on `ca`, `pl`
and `mx`, `highest_rated` on `ca` and `pl`, `most_popular` on `mx`;
omit `sort` for the site's own order). `filters` is an object of
`facets[].id` to one `facets[].options[].value` or an array of them,
exactly as returned, up to 6 with `brand` (for example
`{ classificationSubSubCategory: "Air Fryers" }`); a price band goes in
`min_price` / `max_price`. A filter value the site did not apply is a
charged 404; when the site shows no results the list is empty. Each
item carries its `pid`, name, model, the price and struck price as
shown by SharkNinja, the site's badges and promotion texts and its
color swatches with each color's `variant_id`. `product` by `pid` or
link gives the variant shown with its price and struck price, every
color it comes in with its own price, breadcrumbs, what is in the box,
the review widget's rating and count and the 8 reviews the page lists
(on the stores outside the US those can be in English, as the site
shows them). `product` returns no stock: call `variant` for
availability. `variant` (by `variant_id`, a model number such as
`AF181SD`) gives one color: price, struck price, the site's own stock
flag and message (such as "Out of Stock"), the back-in-stock date
exactly as shown, the low-stock, discontinued and coming-soon flags,
the order quantity limits, promotion texts, warranty and the product
details. SharkNinja shows no unit counts, UPCs or store stock. An item
sold to signed-in members only carries no price. `suggestions` gives
the search box's top products with the price text it shows, categories
and popular searches. `reviews` (by `pid` or link) gives the site's own
totals (total ratings, listed reviews, average, distribution,
recommendation counts, sub-rating averages, question and answer
counts), the first 8 reviews in the site's order and the reviews with
photos it loads (up to 50), each with the site's incentivized-review
and verified-buyer badges and SharkNinja's own reply; later pages are
not available and reviewer names and locations are never returned.
Scavio computes no saving. 6 endpoints on `client.sharkninja` (new in
0.123.0): `search`, `category`, `product`, `variant`, `suggestions`,
`reviews`. See the
[docs](https://scavio.dev/docs/sharkninja-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- `reviews` usually takes 20 to 60 seconds, up to about 180. A call
  that fails at the source is an unbilled 502. It raises the request
  timeout to `SHARKNINJA_TIMEOUT` (180 s) and never lowers a longer
  client timeout. `search`, `category`, `product`, `variant` and
  `suggestions` keep the client's own timeout.

```typescript
const sn = client.sharkninja;
const found = ((await sn.search({ query: "air fryer", filters: { classificationSubSubCategory: "Air Fryers" } })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id).slice(0, 5));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.price_max, i.list_price);
const kitchen = ((await sn.category({ path: "/kitchen/small-kitchen-appliances", sort: "price_desc" })) as any).data;
console.log(kitchen.total, kitchen.items.slice(0, 3).map((i: any) => [i.name, i.price, i.list_price]));
const fryer = ((await sn.product({ pid: "AF181" })) as any).data;
console.log(fryer.name, fryer.price, fryer.list_price, fryer.badges, fryer.rating);
console.log(fryer.variants.map((v: any) => [v.sku, v.color, v.price]));
const gold = ((await sn.variant({ variant_id: "AF181SD" })) as any).data;
console.log(gold.price, gold.available, gold.availability_messages, gold.in_stock_date);
// Germany: the same method with country: "de" (EUR, German).
const dual = ((await sn.product({ pid: "DZ300EU", country: "de" })) as any).data;
console.log(dual.currency, dual.name, dual.price, dual.list_price, dual.rating);
const hints = ((await sn.suggestions({ query: "blend" })) as any).data;
console.log(hints.terms, hints.products.map((p: any) => p.pid), hints.categories.map((c: any) => c.name));
const reviews = ((await sn.reviews({ pid: "BC151WH" })) as any).data;
console.log(reviews.total_reviews, reviews.listed_reviews, reviews.average_rating, reviews.rating_distribution);
console.log(reviews.reviews.slice(0, 3).map((r: any) => [r.rating, r.submitted_at, r.incentivized]), reviews.photo_review_total);
```

Captured in December 2026: "air fryer" on sharkninja.com, filtered to
the site's "Air Fryers" category, held 153 items with 9 filter boxes,
led by the Ninja 6.5-QT Air Fryer Pro (AF181) from $119.99 to $179.99
across its colors. The /kitchen/small-kitchen-appliances category,
sorted by price from high to low, listed 332 items, led by a Ninja
Crispi countertop microwave and air fryer at $449.99. The Air Fryer Pro
(AF181) read $119.99 with a $179.99 struck price and the site's "Sale"
badge, in 2 colors (Black at $119.99, Stone Gold at $179.99), rated 4.7
from 604 ratings. Its Stone Gold variant (AF181SD) read $179.99, "Out
of Stock" with a back-in-stock date of "Mon Dec 07 2026" and an order
limit of 3. On sharkninja.de, the Ninja Dual Zone Heißluftfritteuse
7,6 L (DZ300EU), in German, read 129.99 EUR with a 199.99 EUR struck
price, rated 4.8 from 9,381 ratings. The search box suggested 3
products, 3 categories and 3 popular searches for "blend". The Ninja
Blast portable blender (BC151WH) read 2,221 total ratings, 2,205 listed
reviews and an average of 4.3, 1,603 of them five stars, with 201 photo
reviews. Failed calls and refused inputs are not charged, a not-found
is charged.

### [Titleist](https://scavio.dev/titleist-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Titleist (titleist.com and the brand's own stores). `search`,
`category`, `product`, `variant` and `suggestions` answer on six
stores, each with its own catalog, prices and product ids: `country`
`us` (the default, USD), `ca` (CAD), `gb` (GBP), `de` (EUR, German),
`jp` (JPY, Japanese) and `kr` (KRW, Korean). `fitters` answers in `us`,
`ca` and `gb` only: the other stores have no fitter locator. Other
Titleist stores, such as Australia, which shows no prices online, are
not offered. `search` returns the site's search results for the words
typed, 12 items a page, and `category` one category page by `path`
(such as `/golf-balls/` or `/golf-clubs/golf-drivers/`, as breadcrumbs
link it) or link, 24 items a page (`page` 1 to 50 on both): the site's
product count, its own filters in `facets` with counts and its sorts
(`featured`, `best_sellers`, `newest`, `price_desc`, `price_asc`; the
`jp` store has no `newest`, and on `search` only `ca`, `gb` and `de`
offer sorts; omit `sort` for the site's own order). `filters` is an object
of `facets[].id` to one `facets[].options[].value` or an array of them,
exactly as returned, up to 6 (for example `{ golfBallFeel: "Very
Soft" }`); a price band goes in `min_price` and `max_price`, sent
together. A filter value the site did not apply is a charged 404. A
search the site sends to one of its own pages without products answers
an empty list with that page in `redirect_url`. Each item carries its
`pid`, the price as shown by Titleist with `price_text` and
`price_unit` (such as `/dozen`), the site's badges and its color
swatches with each color's `variant_id`. `product` by `pid` or link
gives the variant shown with its price, the site's stock status and
words and the shipping estimate as written, every color, size, hand
and play number with the site's own availability flags, promotion
callouts as written and, for clubs, the build choices (hand, loft,
shaft) with the upcharge the site shows for each, such as `375` and
`(+$375)`, never added into a price. A club id carries its build (such
as `862C:CA-RH:CBW-4410`); send it whole. `variant` (by `variant_id`,
or `master_id` with `options` as `product` lists them) gives that
selection's own price, which can be higher than the standard one (a
play number can cost more), and its availability. `list_price` is null
unless the site shows a struck price, and Scavio computes no saving.
Items sold to signed-in Team Titleist members only carry no price
figure, only the price text the site shows. Titleist shows no unit
counts; no reviews, store stock or images are returned. `suggestions`
gives the search box's top products with the price text it shows (no
price figure) and its term lists. `fitters` (by `location`, a ZIP or
postal code or a city, or `zip`) gives the fitting centers, fitting
partners, fitting events and, when asked in `types`, retail partners
near it: business name, address, distance (miles in `us` and `gb`, km
in `ca`, `radius` 5 to 100), coordinates, the location's fitting
features and flags, the business's website where the locator lists
one, and the event count and dates. Contacts are never returned: no
contact name, phone or e-mail. 6 endpoints on `client.titleist` (new
in 0.123.0): `search`, `category`, `product`, `variant`,
`suggestions`, `fitters`. See the
[docs](https://scavio.dev/docs/titleist-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Every method keeps the client's own timeout.

```typescript
const tt = client.titleist;
const found = ((await tt.search({ query: "pro v1" })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.price_text, i.members_only);
const balls = ((await tt.category({ path: "/golf-balls/", sort: "price_asc", filters: { golfBallFeel: "Very Soft" } })) as any).data;
console.log(balls.total, balls.items.map((i: any) => [i.name, i.price]));
const proV1 = ((await tt.product({ pid: "005PV1T" })) as any).data;
console.log(proV1.name, proV1.price, proV1.price_unit, proV1.availability, proV1.badges);
console.log(proV1.play_numbers.filter((n: any) => !n.available).slice(0, 3).map((n: any) => [n.value, n.note]));
const pick = ((await tt.variant({ master_id: "005PV1T", options: { color: "WHT", playNumber: "12" } })) as any).data;
console.log(pick.pid, pick.price, pick.availability, pick.availability_text);
const driver = ((await tt.product({ pid: "678C" })) as any).data;
const shafts = driver.custom_options.find((o: any) => o.id === "shaft-id");
console.log(driver.name, driver.price, shafts.values.slice(0, 2).map((v: any) => [v.name, v.upcharge_text]));
// Japan: the same method with country: "jp" (JPY, Japanese).
const jp = ((await tt.product({ pid: "005PV1T-J", country: "jp" })) as any).data;
console.log(jp.currency, jp.price, jp.price_text, jp.price_unit);
const hints = ((await tt.suggestions({ query: "pro v" })) as any).data;
console.log(hints.products.map((p: any) => [p.pid, p.price_text]));
const near = ((await tt.fitters({ location: "60601", radius: 50 })) as any).data;
console.log(near.total, near.distance_unit, near.type_counts);
for (const f of near.fitters.slice(0, 3)) console.log(f.name, f.address.city, f.distance, f.features, f.event_count);
```

Captured in December 2026: "pro v1" on titleist.com held 20 products
with 5 filter boxes, led by Pro V1x at $58; the Pro V1x Team Titleist,
sold to signed-in members only, carried no price figure and the price
text "$63". The /golf-balls/ category, filtered to a "Very Soft" feel
and sorted by price from low to high, listed 4 balls from TruFeel at
$25 to AVX at $50. Pro V1 (005PV1T) read $58 "/dozen", in stock, with
the site's "$5 Off - #1 Gift in Golf" badge and 100 play numbers, 31
of them "Out of Stock Online". Its white play number 12 (T2029S-H12)
read $59 "/dozen" and "Out of Stock Online". The GTS2 Driver (678C)
read $699, with 89 of its shafts showing an upcharge such as "(+$375)".
On titleist.co.jp, Pro V1 (005PV1T-J) read ¥7,370 "/ダース". The search
box suggested 4 products for "pro v". Within 50 miles of 60601, the
fitter locator listed 34 fitting locations, led by a Titleist Fitting
Center in Chicago 3.1 miles away with 12 fitting event dates. Failed
calls and refused inputs are not charged; a not-found is charged.

### [TaylorMade](https://scavio.dev/taylormade-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

TaylorMade's own online store (taylormadegolf.com and its UK store,
taylormadegolf.co.uk). Scavio fetches the public page on request.
`search`, `category` and `product` answer on both stores: `country`
`us` (the default, USD) and `gb` (GBP). `reviews` and `suggestions`
answer on the US store only. Other TaylorMade stores are not offered.
`search` returns the site's search results for the words typed and
`category` one category page by `path` (such as `/drivers/` or
`/irons/`, as breadcrumbs link it) or link, both 24 items a page
(`page` 1 to 60): the site's total, its own filters in `facets` (no
per-option counts) and its price sorts (`price_asc`, `price_desc`; omit
`sort` for the site's own order). `filters` is an object of
`facets[].id` to one `facets[].options[].value` or an array of them,
exactly as returned, up to 6 (for example `{ tm_player_type: "Game
Improvement" }`); a price band goes in `min_price` and `max_price`. A
filter value the site did not apply is a charged 404. Some words (such
as `tp5` or `headcover`) lead to one of TaylorMade's own pages: a plain
search returns its items with that page in `landing_url`; with a sort,
filter, price band or later page it is a charged 404 that names the
page to send to `category`. An item without a price can be a page that
groups several products. `product` by `pid` or link gives the price and
the struck price as shown by TaylorMade, the site's stock text, its
choices (hand, shaft, flex, loft, color, size), the custom-build
choices with the upcharge shown next to each, such as `420` and
`+$420.00`, never added into a price (the list can be empty), badges,
loyalty points and, on the US store, the rating line. Scavio computes
no saving. An item whose price the store does not show on the page has
null prices with `price_hidden` and the text it shows in
`price_message`; prices for signed-in members are never returned. Unit
counts, stock per variant and store stock are not offered. `reviews`
gives the first 8 reviews in the site's order with its totals (average,
distribution, recommendation counts); later pages are not available and
reviewer names are never returned. `suggestions` gives up to 3 products
and the searches the search box proposes for 3 or more characters (a
shorter query is an uncharged 400), without prices. 5 endpoints on
`client.taylormade` (new in 0.124.0): `search`, `category`, `product`,
`reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/taylormade-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 5 to 70 s, up to about 180 s: every method raises
  the request timeout to at least 180 s (`TAYLORMADE_TIMEOUT`) and never
  lowers a longer one.

```typescript
const tm = client.taylormade;
const found = ((await tm.search({ query: "spider", sort: "price_asc", filters: { tm_comfil_size: '34"' } })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.list_price, i.price_hidden);
const irons = ((await tm.category({ path: "/irons/", sort: "price_desc", filters: { tm_player_type: "Game Improvement" } })) as any).data;
console.log(irons.total, irons.items.map((i: any) => [i.name, i.price, i.list_price, i.badges]));
const driver = ((await tm.product({ pid: "DW-TC438" })) as any).data;
console.log(driver.name, driver.price, driver.availability, driver.rating, driver.loyalty_points);
for (const o of driver.custom_options) {
  const extra = o.values.filter((v: any) => v.upcharge_text).map((v: any) => [v.name, v.upcharge_text]);
  if (extra.length) console.log(o.name, extra.slice(0, 2));
}
// UK store: the same method with country: "gb" (GBP).
const uk = ((await tm.product({ pid: "DW-TC893", country: "gb" })) as any).data;
console.log(uk.currency, uk.price, uk.price_text);
const reviews = ((await tm.reviews({ pid: "DW-TC441" })) as any).data;
console.log(reviews.total_reviews, reviews.average_rating, reviews.rating_distribution);
const hints = ((await tm.suggestions({ query: "putter" })) as any).data;
console.log(hints.products.map((p: any) => p.name), hints.terms);
```

Captured in December 2026: "spider" on taylormadegolf.com, filtered to
the 34" size and sorted by price from low to high, held 25 products,
led by Spider Ghost White at $249.99. The /irons/ category, filtered to
"Game Improvement" and sorted by price from high to low, listed 6 sets,
led by Qi Max Irons at $1,099.99; Qi Irons read $899.99 next to a
struck $999.99, with the site's "SALE" badge. The Qi4D LS Driver
(DW-TC438) read $649.99, "In Stock", rated 4.8 from 120 ratings, with
73 of its 98 shaft models showing an upcharge such as "+$420.00". The
Qi4D Driver (DW-TC441) had 604 reviews with an average of 4.89, 566 of
them five stars. On the UK store, the Kalea Gold Spider S Putter
(DW-TC893) read £249.00. The search box suggested 3 products and 2
searches for "putter". Failed calls and refused inputs are not charged;
a not-found is charged.

### [Harley-Davidson](https://scavio.dev/harleydavidson-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Harley-Davidson's online store: riding gear, clothing, parts and
accessories. Scavio fetches the public page on request. All three
endpoints answer on three storefronts: `country` `us` (the default,
USD), `ca` (CAD, `language` `en` by default or `fr`) and `de` (EUR, in
German). Other Harley-Davidson storefronts are not offered. `search`
takes the words typed into the search box or a part number, and
`category` a category code (such as `mens-motorcycle-gloves` or
`passenger-seats`, from `categories[].code` of a search or product
breadcrumbs, the same in every language) or a category link. Both
return 48 items a page (`page` 1 to 200) with the site's total, its
sorts (`relevance`, `price_asc`, `price_desc` and `top_rated`, which
goes by average rating alone), its filters with counts in `facets` and
up to 60 category codes. `filters` is an object of `facets[].id` to one
`facets[].options[].value` or an array of them, exactly as listed, up
to 6 (for example `{ priceRange: "$50 - $100" }`); ids and values
differ by storefront, and one the storefront does not use gives an
empty list, which is charged. `corrected_query` is set when the site
corrects a misspelling. Motorcycles are not in the lists; factory
service parts are, with `url` null, and `product` reads them by id.
`product` by `product_id` or link gives every size, fit and color with
its own price (larger sizes can cost more), the site's available
quantity online in `online_units`, its backorder and preorder flags,
the shipping and dealer pickup estimates as written, the rating
summary, materials and specs. `online_units` is null for a size offered
for dealer pickup only, and a size can show units while `add_to_cart`
is false. Prices are as shown by Harley-Davidson, with the higher price
it shows next to a sale price; Scavio computes no saving. Dealers,
dealer stock, motorcycle inventory, which motorcycles a part fits,
review text and images are not offered. 3 endpoints on
`client.harleydavidson` (new in 0.124.0): `search`, `category`,
`product`. See the
[docs](https://scavio.dev/docs/harleydavidson-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 1 to 6 s, up to about 120 s: every method raises
  the request timeout to at least 120 s (`HARLEYDAVIDSON_TIMEOUT`) and
  never lowers a longer one.

```typescript
const harley = client.harleydavidson;
const found = ((await harley.search({ query: "leather jacket" })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.name, i.price, i.list_price, i.rating);
const gloves = ((await harley.category({ category: "mens-motorcycle-gloves", sort: "price_asc", filters: { priceRange: "$50 - $100" } })) as any).data;
console.log(gloves.total, gloves.items.map((i: any) => [i.name, i.price, i.list_price]));
const jacket = ((await harley.product({ product_id: "98045-19VM" })) as any).data;
console.log(jacket.name, jacket.price, jacket.rating, jacket.dealer_pickup_estimate);
// online_units is null for a size offered for dealer pickup only
for (const v of jacket.variants) console.log(v.size, v.fit, v.price, v.online_units, v.delivery_methods);
// Germany: the same method with country: "de" (EUR, German text).
const de = ((await harley.product({ product_id: "97766-26VM", country: "de" })) as any).data;
console.log(de.currency, de.price_text, de.variants.length);
```

Captured in December 2026: "leather jacket" on the US storefront held
19 products, led by the Men's H-D Passing Link III Leather Jacket at
$600.00, rated 5 from 7 reviews. Men's motorcycle gloves in the "$50 -
$100" price range, sorted by price from low to high, listed 17
products; the Men's H-D Operative Mesh Riding Gloves read $56.00 next
to $80.00, with the site's "Sale" badge. The Men's Swingarm 3-in-1
Leather Jacket (98045-19VM) had 13 size and fit variants: regular S to
XL at $625.00, the larger and the tall sizes at $680.00. Six of them
showed an online quantity, such as 13 for the tall 2XL; the other seven
were offered for dealer pickup only, with no quantity. In Germany, the
American Classic Chore gloves (97766-26VM) read 75,00 € in two colors
and 12 variants. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Stone Island](https://scavio.dev/stoneisland-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Stone Island's online store. Scavio fetches the public page on request.
`search`, `category`, `categories` and `product` answer on nine
storefronts: `country` `us` (the default, USD), `gb` (GBP), `de` (EUR,
in German), `jp` (JPY, in Japanese), `kr` (KRW, in Korean), `au` (AUD),
`ch` (CHF), `se` (SEK) and `pl` (PLN); the last four are in English.
Other Stone Island storefronts are not offered. `search` takes the
words typed into the search box or an article number, and `category` a
category id (such as `main-coats-jackets` or `main-knitwear`, from
product breadcrumbs, the same in every language) or a link from
`categories`, which lists the shop menu. Both lists return 25 items a
page (`page` 1 to 100) with the site's total and its sorts
(`relevance`, `price_asc`, `price_desc`). Each color is its own item
with its own `product_id`, and sold-out items stay in the lists.
`filters` is an object of `color`, `category`, `style`, `size`,
`collection`, `material` or `fit` to one `facets[].options[].value` or
an array of them, as listed (for example `{ style: "Coach Jackets",
size: ["L", "XL"] }`); values are in the storefront's language, color
values come without counts, and a value the storefront does not use
gives an empty list, which is charged. `product` by `product_id` or
link gives each size with its own price and the site's own quantity
online in `online_units` (often 1 or 2; `UN` is one size), composition,
care, country of manufacture and fit. A model id without a color
returns the colors only. Kids' items, on the European storefronts, have
a `price` and a `price_max`. `storeAvailability` takes a `product_id`
and a `size` (`3XL` is read as `3X`), or a size's `sku` as
`product_id`, and lists the stores of one country (`us`, `gb`, `de`,
`jp` or `kr`) that hold the size, with the site's own `units` per
store. Stores that take no reservations on the site, such as outlets,
are not covered, and the units can differ from the shelf: call the
store before a trip. `distance` is set when `latitude` and `longitude`
are sent. `stores` is the brand's store locator worldwide by `country`
or `city`, in English ("Munich"), with hours and phone as published.
Prices are as shown by Stone Island; the site shows no earlier price.
Reviews, search suggestions, images, price history, reservations and
checkout are not offered. 6 endpoints on `client.stoneisland` (new in
0.124.0): `search`, `category`, `categories`, `product`,
`storeAvailability`, `stores`. See the
[docs](https://scavio.dev/docs/stoneisland-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 1 to 6 s, up to about 120 s: every method raises
  the request timeout to at least 120 s (`STONEISLAND_TIMEOUT`) and
  never lowers a longer one.

```typescript
const stone = client.stoneisland;

const found = ((await stone.search({ query: "jacket" })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.name, i.color, i.price_text, i.sizes);

const coach = ((await stone.category({ category: "main-coats-jackets", sort: "price_desc", filters: { style: "Coach Jackets" } })) as any).data;
console.log(coach.total, coach.items.map((i: any) => [i.name, i.color, i.price]));

const menu = ((await stone.categories()) as any).data;
console.log(menu.categories.map((c: any) => [c.name, c.url]));

const sweater = ((await stone.product({ product_id: "L2S155100031S0N20V0M94" })) as any).data;
console.log(sweater.name, sweater.color, sweater.price_text, sweater.composition);
for (const s of sweater.sizes) console.log(s.size, s.price, s.online_units, s.sku);

// The US stores that hold size M; a point adds each store's distance.
const held = ((await stone.storeAvailability({ product_id: "L2S155100031S0N20V0M94", size: "M", latitude: 40.7484, longitude: -73.9857 })) as any).data;
console.log(held.stores.map((s: any) => [s.name, s.units, s.distance, s.phone]));

const stores = ((await stone.stores({ country: "us" })) as any).data;
console.log(stores.total, stores.stores.map((s: any) => [s.name, s.type, s.hours]));

// Japan: the same method with country: "jp" (JPY, Japanese text).
const jp = ((await stone.product({ product_id: "L2S15Q100028S0F33V0029", country: "jp" })) as any).data;
console.log(jp.currency, jp.price_text, jp.sizes.map((s: any) => [s.size, s.online_units]));
```

Captured on December 7, 2026: "jacket" on the US storefront held 152
items, led by a padded short parka (4100018) in black at $1,900.00,
with 1 or 2 units online in each size from S to XXL. Coats and jackets
in the "Coach Jackets" style, sorted by price from high to low, listed
17 items from $1,300 down to $900. The speckled wool nylon crewneck
sweater (5100031) in Biscuit Melange read $720.00 with 1, 1, 2 and 1
units online in S, M, L and XL, and four US stores showed size M: New
York 1, Miami 3, Costa Mesa 2 and Los Angeles 1. The store locator held
95 stores in 17 countries and regions, 6 of them in the US. In Japan,
the David Light-TC coach jacket (Q100028) in black read ¥ 192,500, with
size L at 0 units. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Louis Vuitton](https://scavio.dev/louisvuitton-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Louis Vuitton's online store. Scavio fetches the public page on
request. Keyword search is not available: the path is `categories`,
then `category`, then `product`. These three answer on three
storefronts: `us` (USD), `fr` (EUR, in French) and `jp` (JPY, in
Japanese). `categories` takes `country` (default `us`); `category` and
`product` take a link, whose storefront picks the country. Other Louis
Vuitton storefronts are not offered. `categories` lists the site's
menu, each category with its `url`. `category` takes that `url` as
listed and returns 24 items a page (`page` 1 to 100) with the site's
total, and `buy_online`, the site's flag for buying the item online
now. Sorts and filters are not available. Some categories, such as
watches, are shown by the site in sections: those answer the first
items of each section, up to 4 sections a page, with `total` null and
`total_pages` given. `product` takes a product link ending in the SKU
(`items[].url` of `category`; a SKU alone does not work) and gives the
price, color, material, size, dimensions, details and `variants`: the
other colors and sizes with their prices, and the same design in other
materials or models with a link and a null price. `sold_online` is the
site's flag that it sells the item online; it is not stock and can stay
true while the item is out of stock. There are no unit counts. Prices
are as shown by Louis Vuitton; `price_on_request` marks an item whose
price the site does not show, and all its prices are null. Use current
links: an outdated one can answer an uncharged 502. `stores` is the US
store locator, by `state` or `city`, with address, phone, hours and a
pickup flag; a closed store can stay listed with "(CLOSED)" in its
name. Search suggestions, reviews, deals, store stock, images, price
history and checkout are not offered. 4 endpoints on
`client.louisvuitton` (new in 0.124.0): `categories`, `category`,
`product`, `stores`. See the
[docs](https://scavio.dev/docs/louisvuitton-categories?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 3 to 15 s, up to about 120 s: every method raises
  the request timeout to at least 120 s (`LOUISVUITTON_TIMEOUT`) and
  never lowers a longer one.

```typescript
const lv = client.louisvuitton;

const menu = ((await lv.categories()) as any).data;
console.log(menu.count, menu.categories.slice(0, 10).map((c: any) => [c.parents, c.name]));

const bags = menu.categories.find((c: any) => c.parents.join(" > ") === "Women > Handbags");
const page = ((await lv.category({ url: bags.url })) as any).data;
console.log(page.category_name, page.total, page.total_pages, page.has_more);
for (const i of page.items.slice(0, 3)) console.log(i.sku, i.name, i.material, i.price_text, i.buy_online);

const bag = ((await lv.product({ url: page.items[0].url })) as any).data;
console.log(bag.name, bag.price_text, bag.color, bag.dimensions, bag.sold_online);
// price is null for the same design in another material or model
for (const v of bag.variants) console.log(v.differs_by, v.color, v.size, v.price);

const stores = ((await lv.stores({ state: "NY" })) as any).data;
console.log(stores.total, stores.stores.map((s: any) => [s.name, s.phone, s.pickup]));

// France: start from its own menu (EUR, French text).
const fr = ((await lv.categories({ country: "fr" })) as any).data;
console.log(fr.currency, fr.count, fr.categories[0].name);
```

Captured on December 7, 2026: the US menu held 231 categories. All
Handbags held 355 items on 15 pages; the first page ran from $1,710 to
$3,800, with the High Rise in Monogram at $2,020.00, and 22 of its 24
items could be bought online. The Silhouette Ankle Boot (1ALCJU) in
black, size 38, read $1,800.00, with one other color and 11 other sizes
at the same price. The store locator held 105 US stores, 13 of them in
New York State. In France, the Mocassin Major (1AL23Y) in "Noir" read
1 000,00€. Failed calls and refused inputs are not charged; a not-found
is charged.

### [Supreme](https://scavio.dev/supreme-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Supreme's online stores and its own shops. Scavio fetches the public
page on request. The site has no search: `catalog` lists what one store
shows at that moment, whole or by `category`, and `product` reads one
item. Four stores, by `market`: `us` (the default, USD), `eu` (EUR,
prices and availability as shown in Germany), `uk` (GBP) and `jp` (JPY;
the store is set to Japanese, product names and most text are in
English). `catalog` is a snapshot: each color is its own item with its
price, the store's new and sold-out flags and its sizes with their
availability. `keyword` is a filter over that one list, not a site
search: each word must start a word of the name, color, style code or
category. `limit` caps the items returned (1 to 500); there are no
pages. A category can be empty (`sale`, `shorts` and `t-shirts` at
times): that is a charged empty list. `product` takes a `handle` from
`catalog` (with the same `market`) or a product `url`, not both, and
gives the description, images and every size with its availability,
price, SKU and barcode. Handles differ per market; the colors of one
design share `style`. Prices are as shown by Supreme; `was_price` is
null when the store gives none. There are no unit counts. `stores`
lists the brand's shops worldwide with address, phone and hours, by
`city`. When the online store is closed, in a queue or behind a waiting
page, the API answers an uncharged 503: try again later. The client
throws it at once as `ScavioAPIError` (`statusCode` 503) and, unlike on
other namespaces, does not retry it. Shop stock, reviews, price
history, cart and checkout are not offered. 3 endpoints on
`client.supreme` (new in 0.124.0): `catalog`, `product`, `stores`. See
the
[docs](https://scavio.dev/docs/supreme-catalog?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 1 to 6 s, sometimes about 25 s: every method raises
  the request timeout to at least 120 s (`SUPREME_TIMEOUT`) and never
  lowers a longer one.

```typescript
const supreme = client.supreme;

// Throws ScavioAPIError with statusCode 503 when the online store is closed or behind a waiting page: try again later.
const hats = ((await supreme.catalog({ category: "hats" })) as any).data;
console.log(hats.catalog_total, hats.total, hats.categories);
for (const i of hats.items.slice(0, 3)) {
  const sizes = i.sizes.filter((s: any) => s.available).map((s: any) => s.size);
  console.log(i.name, i.color, i.price, i.sold_out, sizes);
}

// keyword filters the list of this one answer
const logo = ((await supreme.catalog({ keyword: "box logo", limit: 20 })) as any).data;
console.log(logo.total, logo.items.map((i: any) => [i.style, i.name, i.color]));

if (hats.items.length) {
  const hat = ((await supreme.product({ handle: hats.items[0].handle })) as any).data;
  console.log(hat.name, hat.price, hat.description);
  for (const s of hat.sizes) console.log(s.size, s.available, s.sku, s.barcode);
}

// Japan: its own items, handles and prices (JPY).
const jp = ((await supreme.catalog({ market: "jp", category: "jackets" })) as any).data;
console.log(jp.currency, jp.catalog_total, jp.total);

const shops = ((await supreme.stores({ city: "Seoul" })) as any).data;
console.log(shops.count, shops.stores.map((s: any) => [s.name, s.phone, s.hours]));
```

Captured on December 7, 2026: the US store listed 189 items, among them
34 accessories, 32 pants, 30 bags and 29 hats. It listed 19
sweatshirts; the first 10 were $168 each and sold out. The Japanese
store listed 246 items; the Facemask Cordura Down Puffer Jacket (J64)
in purple read 73,700 yen, with all five sizes available. The shop list
held 19 shops, two of them in Seoul. Failed calls and refused inputs
are not charged; a not-found is charged.

### [Hershey's Store](https://scavio.dev/hersheys-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

The Hershey's Store (shop.hersheys.com): candy, gifts and clothing, US
only, prices in USD. Scavio fetches the public page on request.
`search` returns what the store finds for the words typed and
`category` one category by `path` (such as `/our-brands/kisses` or
`/sales-offers/sale-items`, from `categories` or `breadcrumbs` of an
answer) or `url`, not both. Both give 36 items a page (`page` 1 to 60)
with the store's total, its filters in `facets` (no counts) and its
sorts: `customer_favorites` (the default), `best_selling`, `newest`,
`price_asc`, `price_desc`. `filters` is an object of `facets[].id` to
one `facets[].options[].value` or an array of them, up to 6; a price
band goes in `min_price` and `max_price`. A value the store does not
know is a charged empty list; a filter it ignores is a charged 404.
Past the last page the list is empty and `total` is null. Some words
(such as `sale`) open a category page: its items come back with that
page in `opened_url`. Some category paths are seasonal. `product` by
`pid` or link gives the price and the struck price as shown by The
Hershey's Store, the stock line, the expected date when it is in the
future, the largest order quantity, each size of clothing, features and
offers as text; an offer such as 5 for $25 is not part of `price`, and
Scavio computes no saving. `pid` is the 12-digit UPC, or a 13-digit
store number for clothing: send it as text, because a UPC can start
with 0. `reviews` gives the totals, the first 8 reviews and the first
10 questions with their answers. `total_reviews` counts ratings without
text too, so a product can have a rating and no listed review. Names
are never returned; e-mail addresses and phone numbers in the texts are
replaced. `suggestions` gives what the search box shows, without
prices; `popular_searches` does not depend on the letters. Unit counts,
nutrition facts, ingredients, images, later reviews, stores, store
stock, price history and checkout are not offered. 5 endpoints on
`client.hersheys` (new in 0.124.0): `search`, `category`, `product`,
`reviews`, `suggestions`. See the
[docs](https://scavio.dev/docs/hersheys-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint. `credits_used` in the response
  is what was charged.
- Calls usually take 1 to 10 s, `reviews` 15 to 30 s: the request
  timeout is raised to at least 120 s (`HERSHEYS_TIMEOUT`), and to 180 s
  on `reviews` (`HERSHEYS_REVIEWS_TIMEOUT`); a longer one is never
  lowered.

```typescript
const hersheys = client.hersheys;
const found = ((await hersheys.search({ query: "kisses", sort: "price_asc", filters: { "by-chocolate-type": "Milk Chocolate" } })) as any).data;
console.log(found.total, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.pid, i.name, i.price, i.list_price, i.promotions);
const sale = ((await hersheys.category({ path: "/sales-offers/sale-items" })) as any).data;
console.log(sale.total, sale.items.map((i: any) => [i.name, i.price, i.list_price]));
// pid is text: a UPC can start with 0.
const box = ((await hersheys.product({ pid: "034000021031" })) as any).data;
console.log(box.name, box.price, box.availability, box.max_order_quantity);
const reviews = ((await hersheys.reviews({ pid: "034000021031" })) as any).data;
console.log(reviews.total_reviews, reviews.average_rating, reviews.rating_distribution);
for (const q of reviews.questions ?? []) console.log(q.question, q.answer_count);
const hints = ((await hersheys.suggestions({ query: "kis" })) as any).data;
console.log(hints.did_you_mean, hints.products.map((p: any) => p.name));
```

Captured on December 7, 2026: "kisses", filtered to "Milk Chocolate"
and sorted by price from low to high, held 25 products, led by a
1.45 oz HERSHEY'S KISSES Grinch gift box at $2.99. The sale items
category listed 8 products; JOLLY RANCHER Heat Wave Gummies (6 oz) read
$2.35 next to a struck $4.69. The GOLDEN ALMOND box of five bars
(034000021031) read $19.99, "In Stock", with 185 ratings averaging
4.84, 172 of them five stars, 52 reviews with text and 8 questions. For
"kis" the search box showed 3 products and the word "kisses". Failed
calls and refused inputs are not charged; a not-found is charged.

### [ASICS](https://scavio.dev/asics-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

ASICS' online stores in the UK and five EU countries. The US storefront
is not available: `country` `us` or a US link is an uncharged 400.
Scavio fetches the public page on request. `country` on every endpoint:
`gb` (the default, GBP, English), `de` (German), `fr` (French), `it`
(Italian), `es` (Spanish) and `nl` (Dutch), the last five in EUR; each
is that storefront's own products, prices and text. `search` takes
keywords in the storefront's language and `category` a category `url`
from `categories`, whose storefront picks the country. Both give 24
items a page (`page` 1 to 100) with the site's total and its sorts:
`most_popular` (the default), `newest`, `price_asc`, `price_desc`. Each
color is its own item. `facets` shows the site's filter values with
counts; filtering by them is not available. For some keywords ASICS
shows a category instead of search results: its items come back with
that category in `category_url`. `categories` is the site's menu; a few
entries have no products. `product` by `product_id` (style and color)
with `country`, or by `url`, not both, gives the price as shown by
ASICS, every size with its EAN and the site's in-stock flag, the other
colors, specs, features and images. `online_units` is the site's online
stock of that color over all its sizes, null when the page gives no
clear figure; there is no unit count per size. Sizes are UK sizes on
`gb` and EU sizes elsewhere, and the EU storefronts share one stock.
`list_price` is the higher price the site shows next to a lower one,
null when it shows none. Products sold to members or in the app only
are flagged and have no price. Ratings and reviews are not available.
Filters, suggestions, the outlet, stores, store stock, other countries,
price history and checkout are not offered. 4 endpoints on `client.asics` (new in
0.124.0): `search`, `category`, `categories`, `product`. See the
[docs](https://scavio.dev/docs/asics-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call on every endpoint and market. `credits_used` in
  the response is what was charged.
- Calls usually take 2 to 20 s: the request timeout is raised to at
  least 120 s (`ASICS_TIMEOUT`); a longer one is never lowered.

```typescript
const asics = client.asics;
const found = ((await asics.search({ query: "gel-kayano", sort: "price_asc" })) as any).data;
console.log(found.total, found.total_pages, found.category_url);
for (const i of found.items.slice(0, 3)) console.log(i.product_id, i.name, i.color, i.price_text, i.in_stock);
const menu = ((await asics.categories({ country: "gb" })) as any).data.categories;
const running = menu.find((c: any) => c.parents.join() === "Men,Shoes" && c.name === "Running");
console.log(((await asics.category({ url: running.url, sort: "newest" })) as any).data.total);
for (const country of ["gb", "de"] as const) {
  const shoe = ((await asics.product({ product_id: "1011C167-001", country })) as any).data;
  console.log(shoe.name, shoe.price_text, shoe.online_units);
  console.log(shoe.size_label, shoe.sizes.filter((s: any) => s.in_stock).map((s: any) => s.size));
}
```

Captured on December 7, 2026: "gel-kayano" on the UK storefront, sorted
by price from low to high, held 80 items, led by a cap at 34 GBP. The
menu listed 150 categories, and men's running shoes held 137 items. The
men's GEL-KAYANO 33 in Black/Black (1011C167-001) read 170 GBP in the
UK, with 3,107 units online over all sizes and 17 of its 18 sizes in
stock, and 190 EUR in Germany, with 5,411 units. Failed calls and
refused inputs are not charged; a not-found is charged.

### [ILVA](https://scavio.dev/ilva-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

ILVA, the Danish furniture and interior retailer: ilva.dk (Denmark, DKK)
and ilva.se (Sweden, SEK). Scavio fetches the public page on request.
`product` takes an ILVA product `url` (optionally with `?variant=` for
one variant; its store picks the country) or an `article_number`
(ILVA's Varenummer / Artikelnummer: the full number such as
`1080583-5642948877` for that variant, or the base number `1080583` for
the product's first variant), one of them, with `country` `dk` (the
default) or `se`. It gives the price, `previous_price` (ILVA's own
struck-through price, else null), online availability, every variant
with its article number, images, the description, the assembled
`dimensions` and the `packaging`: `number_of_packages` and one entry per
delivery box with its label (A, B, C ...), `box_number`,
`boxes_per_unit`, width, height and length in cm (length is ILVA's
Dybde / Djup, the box's long side), weight in kg and quantity, for van,
trailer and transport planning, freight quotes and assembly planning.
Variants can ship in other boxes, so ask for a variant's article number
or link for its boxes. `packaging` is null when the page shows no
package section. Data comes in the store's language. Search, store
stock, delivery dates and ILVA Iceland are not offered. 1 endpoint on
`client.ilva` (new in 0.125.0): `product`. See the
[docs](https://scavio.dev/docs/ilva-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call. Failed calls and refused inputs are not charged;
  a not-found is charged. `credits_used` in the response is what was
  charged.
- Calls usually take 2 to 10 s, an article-number lookup up to about
  18 s: the request timeout is raised to at least 180 s
  (`ILVA_TIMEOUT`); a longer one is never lowered.

```typescript
const item = ((await client.ilva.product({ article_number: "1080583-5642948877" })) as any).data;
console.log(item.name, item.price, item.currency, item.variant_title);
console.log(item.packaging.number_of_packages, "boxes");
for (const box of item.packaging.packages) {
  const d = box.dimensions;
  console.log(box.label, d.width.value, d.height.value, d.length.value, box.weight.value);
}
const se = ((await client.ilva.product({ url: "https://ilva.se/products/eiklund-vitrinskap-1" })) as any).data;
console.log(se.name, se.price, se.currency, se.packaging.number_of_packages);
```

Captured on December 12, 2026: the Eiklund Vitrineskab on ilva.dk
(article number 1080583-5642948877, oak veneer, 2 variants) read 7,799
DKK and ships in 3 boxes: A 47 x 8 x 179 cm at 17.4 kg, B 54 x 8.8 x
178 cm at 24.5 kg and C 46.5 x 17 x 94.5 cm at 23.9 kg. On ilva.se the
Eiklund Vitrinskap read 9,999 SEK and ships in 2 boxes, 29.7 kg and 23.1
kg, as shown by ILVA.

### [Pokémon Center](https://scavio.dev/pokemoncenter-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Pokémon Center's online stores: trading cards, plush, figures, pins,
apparel and home goods. Scavio fetches the public page on request.
`country` on every endpoint: `us` (the default, USD), `ca` (CAD), `gb`
(GBP), `au` (AUD), `nz` (NZD) and `de` (EUR, in German, or in English
with `language` `en`); each is that store's own products, prices and
text. The Japanese store is a separate site and is not offered.
`search` takes the words typed into the store's search box and
`category` a `slug` from `categories` (such as `trading-card-game`,
`plush`, `new-releases` or `back-in-stock`) or a category `url`, not
both. Both give 32 items a page (`page` 1 to 100) in the store's own
order with its total and how many it shows as in stock
(`in_stock_total`), its sorts (`relevance`, `price_asc`, `price_desc`,
`newest`, `best_selling`), its `facets` with counts and its
`did_you_mean` as it gives it. `filters` takes one value each:
`category`, `character`, `type`, `region`, `gender` and `size` take a
facet value, and `in_stock`, `legendary`, `mythical`, `starter` and
`fossil` take `true`; a price band goes in `min_price` / `max_price`.
`categories` is the store's main menu, each category with the slug,
filters and sort to send to `category`. `product` by `id` (such as
72-10815-101) or `url` gives the current price and list price as shown
by Pokémon Center, its availability word as the store gives it
(`AVAILABLE`, `OUT_OF_STOCK`, `NOT_AVAILABLE`), the quantity limit as
shown, release date and pre-order status, the store's own new, back in
stock, limited edition and final sale flags, made on demand, and each
size or color with its own price and availability.
`requires_invitation` and `requires_recaptcha` are the site's own
flags: the site marks this item as invitation-only / protected
checkout; Scavio only reports them. Savings are never computed. The
store gives no unit counts, and reviews, suggestions and stores are not
offered (it sells online only). Pokémon and Pokémon Center are
trademarks of Nintendo, Creatures, GAME FREAK and The Pokémon Company;
Scavio is not affiliated with them. 4 endpoints on
`client.pokemoncenter` (new in 0.126.0): `search`, `category`,
`categories`, `product`. See the
[docs](https://scavio.dev/docs/pokemoncenter-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call; `category` on the `us` store 2. `credits_used`
  in the response is what was charged.
- Calls usually take 5 to 20 s: the request timeout is raised to at
  least 120 s (`POKEMONCENTER_TIMEOUT`); a longer one is never lowered.
- When the store holds visitors in a queue, the answer is an uncharged
  503: try again later. The client throws it at once and does not
  repeat the call.

```typescript
const pkc = client.pokemoncenter;
const found = ((await pkc.search({ query: "pikachu", filters: { character: "Mr. Mime" }, sort: "price_asc" })) as any).data;
console.log(found.total, found.in_stock_total);
for (const i of found.items) console.log(i.id, i.name, i.price, i.available);
const menu = ((await pkc.categories()) as any).data.categories;
console.log(menu.map((s: any) => s.name));
const tcg = ((await pkc.category({ slug: "trading-card-game", sort: "newest" })) as any).data;
console.log(tcg.total, tcg.in_stock_total, tcg.items[0].name);
for (const country of ["us", "de"] as const) {
  const item = ((await pkc.product({ id: "72-10815-101", country })) as any).data;
  console.log(item.name, item.price, item.currency, item.availability);
  console.log(item.quantity_limit, item.release_date, item.preorder);
}
```

Captured on December 12, 2026: "pikachu" with the Mr. Mime filter,
sorted by price from low to high, held 4 items, 2 of them shown as in
stock, led by a four-pack of pins at 24.99 USD. The menu had 10
sections, from New Releases to LEGO Pokémon. The trading card game
category, newest first, held 1,013 items, 163 of them shown as in
stock. The Pikachu 30th Celebration Plush Key Chain (72-10815-101) read
16.99 USD, AVAILABLE, with a purchase limit of 3, and 19.99 EUR on the
German store. On the UK store, "eevee" with the in-stock filter held
242 items in GBP. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Subito](https://scavio.dev/subito-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Subito.it, Italy's largest classifieds site: goods, cars, real estate and
jobs. Scavio fetches the public page on request. Italy only: prices in
EUR, and values (titles, categories, conditions, attributes, places) in
Italian as Subito gives them. `search` takes the words typed into
Subito's search box (or none, to list a category or place), a
`category` slug from `categories` (or a group such as `motori`), an
`ad_type` (`for_sale`, the default, `wanted`, `free`, `rent`,
`holiday_rent`) and a place: `region` (`italia`, the default, or one of
the 20 regions as Subito writes them, such as `lombardia`), `province`
and `town`. It gives 30 ads a page (`page` 1 to 500) in Subito's own
order with its total and page count, Subito's sorts (`newest`,
`relevance`, `price_asc`, `price_desc`; `year_*`, `mileage_*`, `power_*`
and `length_*` on the `auto` category only) and its `shippable_only`,
`urgent_only`, `title_only` and `min_price` / `max_price` filters
(urgent and price inside a category only). A category, ad type or place
Subito does not have is a charged 404; a filter Subito does not apply
is never passed off as applied (an uncharged 502). `ad` by `id` or
`url` gives the title, description, price as shown (on job ads the pay
the ad states), category, ad type, condition, place to town level,
date, photos, every attribute Subito lists, the shipping the ad offers
with Subito's own delivery options and costs as shown, and whether the
page offers payment on Subito; an ad that was removed, sold or expired
is a charged 404. `categories` is Subito's own menu, each category with
the slug to send to `search`. `shop` by `shop_id` (from an ad's
advertiser) or `url` gives a business's storefront: its name, opening
hours, ad count and ads, 30 a page, `newest` or `price_asc`, with its
own `category_id` filter; words are not offered inside a shop. Prices
are the asking prices as shown by Subito; savings are never computed.
Not offered: radius search, category-specific filters (car make and
model, rooms), seller ratings, user profiles, promoted showcase ads and
other countries. 4 endpoints on `client.subito` (new in 0.126.0):
`search`, `ad`, `categories`, `shop`. See the
[docs](https://scavio.dev/docs/subito-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call.
- Privacy: a private seller comes back as a Subito user id with
  `is_business` false only, never a name, phone, email or profile; a
  business keeps its business name and shop id only; phone numbers and
  email addresses typed into ad text are replaced with
  `[phone removed]` / `[email removed]`.
- Calls usually take 2 to 8 s: the request timeout is raised to at
  least 60 s (`SUBITO_TIMEOUT`); a longer one is never lowered.

```typescript
const sub = client.subito;
const found = ((await sub.search({ query: "golf", category: "auto", region: "lombardia", province: "milano", sort: "price_asc" })) as any).data;
console.log(found.total, found.total_pages);
for (const i of found.items) console.log(i.id, i.title, i.price, i.location.town, i.advertiser.is_business);
const menu = ((await sub.categories()) as any).data.categories;
console.log(menu.map((g: any) => g.slug));
const ad = ((await sub.ad({ id: "665447464" })) as any).data;
console.log(ad.title, ad.price, ad.ad_type.name, ad.category.name);
console.log(ad.attributes.map((a: any) => [a.name, a.value]));
const shop = ((await sub.shop({ shop_id: ad.advertiser.shop_id })) as any).data;
console.log(shop.name, shop.total, shop.categories.map((c: any) => c.name));
```

Captured on December 12, 2026: "golf" in the auto category around Milan
(region lombardia, province milano), cheapest first, held 470 ads over
16 pages, led by a Volkswagen Golf at 900 EUR from a dealer; 27 of the
30 ads on the first page came from private sellers, returned as a user
id only. The menu had 6 groups and 37 categories (43 entries), from
motori to sports e hobby. Ad 665447464, a three-room flat in Milan,
read 1,950 EUR, "In affitto" (for rent) in Appartamenti, with 30
photos and 12 attributes such as Locali 3 and Superficie 140 mq, from
the estate agency Radovix Immobiliare (shop 7429), whose shop listed 46
ads in 3 categories. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Wallapop](https://scavio.dev/wallapop-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Wallapop, the second-hand marketplace of Spain, Italy and Portugal.
Scavio fetches the public page on request. `country` picks the site:
`es` (the default, Spanish), `it` (Italian) or `pt` (Portuguese), all in
EUR; text comes in the language of each site as Wallapop gives it.
`search` takes the words typed into Wallapop's search box and / or a
`category_id` (and `subcategory_id`) from `categories`, and a place: a
main `city` of the market (such as Madrid, Sevilla, Milano, Lisboa) or
`latitude` / `longitude`, with `distance_km` (1 to 500). With no place
the search is centred on the market's main city (Madrid, Roma or
Lisboa), and without `distance_km` Wallapop mixes in listings from its
other markets (`location.country_code` is the listing's own country;
the answer says so). It gives 40 listings a page in Wallapop's own
order or by `newest`, `closest`, `price_asc` or `price_desc`, with
`min_price` / `max_price`, `condition` (one or more of `new`,
`as_good_as_new`, `good`, `fair`, `has_given_it_all`),
`shippable_only` and `posted_within` (`today`, `last_7_days`,
`last_30_days`: Wallapop's own filter, by a listing's last update).
Wallapop gives no total count: send `next_page` from the answer, with
`country` only, for the next 40; it lasts about a day. `item` by
`slug`, `id` or `url` gives the title, description, price as shown
(with the instalment price on cars where Wallapop shows one), condition,
brand, model, every attribute Wallapop lists (cars too), categories,
photos, the reserved, sold and expired flags, views and favourites as
shown, Wallapop's delivery options with their cost and delivery days,
and the city and postal code; a listing that was removed is a charged
404. `categories` is Wallapop's own tree in the market's language.
`sellerItems` gives a seller's listings by `user_id`, 40 a page with
`next_page`; `sellerReviews` gives a seller's reviews, newest first, 40
a page (`page` 1 to 100): rating, Wallapop's 0 to 100 score, comment,
date, buy or sell and whether it was shipped, never the reviewer.
Prices are the asking prices as shown by Wallapop; savings are never
computed. Not offered: seller profiles, saved searches, chat, places
beyond the built-in main cities (send `latitude` / `longitude`) and the
filters list. 5 endpoints on `client.wallapop` (new in 0.126.0):
`search`, `item`, `categories`, `sellerItems`, `sellerReviews`. See the
[docs](https://scavio.dev/docs/wallapop-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call.
- Privacy: a seller comes back as a Wallapop user id with the site's
  own top-profile and professional flags only; a professional seller
  keeps the shop name Wallapop shows; a private seller's name, picture,
  profile link, join date and location are never returned, nor the map
  point of a listing or seller; phone numbers and email addresses
  written into listings and reviews are replaced with
  `[phone removed]` / `[email removed]`.
- Calls usually take 1 to 8 s: the request timeout is raised to at
  least 60 s (`WALLAPOP_TIMEOUT`); a longer one is never lowered.

```typescript
const wal = client.wallapop;
const found = ((await wal.search({ query: "iphone 13", city: "Sevilla", distance_km: 30, sort: "newest" })) as any).data;
console.log(found.count, found.has_more);
for (const i of found.items) console.log(i.slug, i.title, i.price, i.location.city);
const more = ((await wal.search({ next_page: found.next_page })) as any).data;
const menu = ((await wal.categories()) as any).data.categories;
console.log(menu.map((c: any) => [c.name, c.category_id]));
const item = ((await wal.item({ slug: "iphone-13-verde-como-nuevo---funda-de-regalo-1333868098" })) as any).data;
console.log(item.title, item.price, item.condition.name, item.shipping.options);
console.log(item.seller.user_id, item.seller.is_professional);
const reviews = ((await wal.sellerReviews({ user_id: item.seller.user_id })) as any).data.reviews;
console.log(reviews.map((r: any) => [r.rating, r.type, r.shipped]));
const listings = ((await wal.sellerItems({ user_id: "xzo88yg4ll69" })) as any).data;
console.log(listings.count, listings.has_more, listings.items[0].title);
```

Captured on December 12, 2026 on the Spanish site: "iphone 13" within
30 km of Sevilla, newest first, gave 17 listings on the first page,
from 4.99 to 650 EUR, with a next page to follow. The listing "iPhone
13 Verde como nuevo + funda de regalo" read 350 EUR, "Como nuevo" (like
new), 128 GB, in Smartphones, with two delivery options (2.59 EUR to a
post office, 3.75 EUR to the door, 3 to 7 days) and a private seller
returned as a user id only, whose 4 reviews rated 5, 5, 4 and 2. The
category tree had 17 top categories (333 entries), from Coches to
Otros. A car seller's first page held 40 listings, led by an Audi A1 at
10,900 EUR. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Victoria's Secret and PINK](https://scavio.dev/victoriassecret-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Victoria's Secret and PINK, on one namespace: PINK is the same site
(victoriassecret.com), chosen with `brand` `vs` (Victoria's Secret, the
default) or `pink` on `search`, `category` and `categories`. Scavio
fetches the public page on request. `country` picks the market on
`search`, `product` and `category`: `us` (the default, USD), `ca`
(CAD) or `de` (EUR); the UK store is run separately and is not
offered. `search` takes the words typed into the site's search box and
gives up to 100 items a page with the site's total, each item's rating
and review count, the site's filters with their counts in `facets`
(category, size, style, price, sub-brand, collection, lining, color,
rating) and its five sorts (`relevance`, the default, `price_desc`,
`price_asc`, `rating`, `newest`); in `ca` and `de` a price sort follows
the site's US prices, and the answer says so. Send `filters` as an
object of `facets[].id` to one `facets[].options[].value` or an array
of them, exactly as returned (for example `{ sizes: "34D" }`); several
values of one facet match any of them, and a value the site did not
apply comes back in `unmatched_filters`. For the next page send
`next_page_token` back as `page_token` with the same query, brand,
country, sort and filters. `product` by `id` (the number in a product
link) or `url` gives every style, color and size with the price asked
now and the original price shown next to a sale price, the site's
status and availability per size, the size's online stock figure as
the site's data carries it (`online_units`), the site's own callouts
as its text, the band and cup size labels, description, fabric and
images; rating and review count come with `search` and `category`, not
with the product. `category` by `id` (from `categories`) or a listing
`url` gives the listing's sections with their totals and up to 100
items each, the site's filters and its seven sorts (`recommended`, the
default, `top_rated`, `best_sellers`, `price_desc`, `price_asc`,
`newest`, `sale`); more of one section with `section_id` and `offset`
(that section's `next_offset`). `categories` gives the main menu of
the US store with the listing ids, which work in `ca` and `de` too
where the site carries the listing. `stores` gives the 15 nearest
stores to a US ZIP code, a place such as "Chicago, IL" or `latitude` /
`longitude`, with banner, address, weekly hours, what the store
carries, its services, the published store phone and the distance in
miles. Prices are as shown by Victoria's Secret in the market's
currency; savings are never computed. Not offered: review text, the UK
store, store stock, delivery dates and the menus of `ca` and `de`. 5
endpoints on `client.victoriassecret` (new in 0.126.0): `search`,
`product`, `category`, `categories`, `stores`. See the
[docs](https://scavio.dev/docs/victoriassecret-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call.
- Privacy: the names and measurements of the models shown with a
  product are never returned.
- Calls usually take 2 to 10 s: the request timeout is raised to at
  least 60 s (`VICTORIASSECRET_TIMEOUT`); a longer one is never lowered.

```typescript
const vs = client.victoriassecret;
const found = ((await vs.search({ query: "hoodie", brand: "pink", sort: "price_asc" })) as any).data;
console.log(found.total, found.count, found.facets.map((f: any) => f.id));
for (const i of found.items.slice(0, 3)) console.log(i.id, i.name, i.price, i.original_price, i.rating, i.review_count, i.badges);
const more = ((await vs.search({ query: "hoodie", brand: "pink", sort: "price_asc", page_token: found.next_page_token })) as any).data;
const bra = ((await vs.product({ id: "5000000002" })) as any).data;
console.log(bra.name, bra.collection, bra.price_range, bra.callouts, bra.size_labels);
const sizes = bra.styles[0].colors[0].sizes.slice(0, 3);
console.log(sizes.map((s: any) => [s.size, s.price, s.status, s.online_units]));
const menu = ((await vs.categories({ brand: "pink" })) as any).data;
console.log(menu.count, menu.categories.map((c: any) => [c.name, c.id]));
const pushUp = ((await vs.category({ id: "c7a41272-69c9-4233-88f1-b76770be9149", filters: { subbrand: "Body by Victoria" } })) as any).data;
console.log(pushUp.total, pushUp.sections.map((s: any) => [s.id, s.name, s.total, s.next_offset]));
const near = ((await vs.stores({ query: "10001" })) as any).data;
console.log(near.count, near.stores.slice(0, 3).map((s: any) => [s.name, s.banner, s.distance_miles, s.services]));
```

Captured on December 12, 2026 on the US store: PINK "hoodie" by price,
low to high, held 168 items, 100 on the first page with a next page to
follow and 8 filters, from the PINK Hoodie Keychain Charm at $11.97
(original price $19.95) to the Relay Full-Zip Hoodie at $39.99. Product
5000000002, the High-Shine Lightly Lined Full-Coverage Bra (Body by
Victoria), listed 9 styles, 43 colors and 1,094 sizes from $24.99 to
$43.99, with the site's callout "4k+ bought in the last day"; size 32B
of one color read $32.97 (original price $54.95), available, with an
online stock figure of 114. The PINK menu held 11 sections and 203
entries, from "40% OFF EVERYTHING" to "SALE". The push-up bras listing
filtered to Body by Victoria held 34 items in 3 sections, led by the
Perfect Shape High-Shine Push-Up Bra at $32.97, rated 4.71 from 2,296
reviews. Near ZIP 10001 the store finder listed 15 stores, the nearest
"34th St & 7th Ave" (Victoria's Secret & PINK) at 0.5 miles, offering
bra fitting. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Microsoft Store](https://scavio.dev/microsoftstore-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

The Microsoft Store's hardware on microsoft.com: Surface, Xbox consoles,
controllers and accessories, Certified Refurbished devices and
replacement parts. Scavio fetches the public page on request. `country`
picks the storefront on every endpoint: `us` (the default, USD), `ca`
(CAD; `language` `en`, the default, or `fr`), `gb` (GBP), `au` (AUD),
`nz` (NZD), `ie`, `de`, `fr`, `it`, `es`, `nl` (EUR) or `jp` (JPY),
each in its own language. `search` takes the words typed into the
store's search box (a keyword is required) and gives about 90 items a
page with the site's total, the price as shown, the struck-through
original price, the "From" flag (`starting_from`), the site's savings
badge, in-stock and pre-order flags, the site's filters with their
counts in `facets` (category, price, manufacturer, hard drive size,
processor, features, accessory type, color) and its four sorts
(`relevance`, the default, `newest`, `price_asc`, `price_desc`). Send
`filters` as an object of `facets[].id` to one
`facets[].options[].value`, exactly as returned (for example
`{ category: "Microsoft Surface" }` or `{ price: "100To" }`); a value
the site did not apply comes back in `unmatched_filters`. Send `page`
2, 3 ... (up to 30) for the next pages: the site's pages can repeat a
few items of the page before, so keep the first of each id. `product`
by `id` (the store's 12-character product id, the last part of a
product link) or `url` gives every version the site sells with its
price, original price, savings badge and the site's availability; for
Surface and Xbox consoles also each version's choices (processor,
color, memory, storage), stock flag, pre-order flag with release date
and the site's stock code (`inventory_sku`). Hardware only: an app,
game or subscription id is a not-found. `suggestions` gives what the
store's search box suggests for the words typed so far: up to 5
products with their id, link and product type (`Devices` is hardware)
and up to 5 search terms. Prices and tax wording (e.g. "incl. VAT") are
as shown by the Microsoft Store in the storefront's currency; savings
are never computed. Not offered: sale, category and refurbished listing
pages (refurbished items come through `search`), trade-in values,
delivery dates, reviews (the store shows none) and the other Microsoft
storefronts. 3 endpoints on `client.microsoftstore` (new in 0.126.0):
`search`, `product`, `suggestions`. Microsoft, Surface and Xbox are
trademarks of Microsoft Corporation; Scavio is not affiliated with
Microsoft. See the
[docs](https://scavio.dev/docs/microsoftstore-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call.
- Calls usually take 2 to 10 s: the request timeout is raised to at
  least 60 s (`MICROSOFTSTORE_TIMEOUT`); a longer one is never lowered.

```typescript
const ms = client.microsoftstore;
const found = ((await ms.search({ query: "xbox controller", sort: "price_asc" })) as any).data;
console.log(found.total, found.count, found.has_more, found.facets.map((f: any) => f.id));
const seen = new Set<string>();
for (const i of found.items) {
  if (seen.has(i.id)) continue;
  seen.add(i.id);
  console.log(i.id, i.name, i.price_text, i.original_price_text, i.in_stock, i.badge);
}
const surface = ((await ms.search({ query: "surface", country: "ca", language: "fr", filters: { category: "Microsoft Surface" } })) as any).data;
const consoleProduct = ((await ms.product({ id: "8wj714n3rbtl" })) as any).data;
console.log(consoleProduct.name, consoleProduct.page, consoleProduct.price_range, consoleProduct.options.map((o: any) => o.id));
for (const s of consoleProduct.skus) console.log(s.name, s.price_text, s.in_stock, s.availability_text, s.inventory_sku);
const typed = ((await ms.suggestions({ query: "surface key" })) as any).data;
console.log(typed.products.map((p: any) => [p.id, p.name, p.product_type]), typed.terms);
```

Captured on December 12, 2026 on the US storefront: "xbox controller"
by price, low to high, had a site total of 37 and 36 items on one page,
from Microsoft Complete for XBOX Wireless Controller - 3 years at $9.99
to the XBOX Series X25 Limited Edition at $899.99, with 3 filters
(category, price, color). Product 8wj714n3rbtl, the XBOX Series X, came
from its configurator page with 2 choices (storage, color) and 3
versions from $749.99 to $799.99, each marked "Out of stock" by the
site that day, with its stock code (e.g. EP2-00692). "surface key" in
the search box suggested 5 products, led by the Surface Pro 12-inch
Keyboard with Slim Pen (Devices), and 5 terms such as "surface
keyboard". Failed calls and refused inputs are not charged; a not-found
is charged.

### [PlayStation Direct](https://scavio.dev/playstationdirect-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

PlayStation Direct (direct.playstation.com), Sony's own US store: PS5
consoles, controllers, headsets, accessories, games, Certified
Refurbished hardware and merchandise. Scavio fetches the public page on
request. The US store only (`country` `us`, the default, USD).
`search` takes the words typed into the store's search box, or no words
at all to list the whole store, and gives up to 100 items a page
(`page_size`, default 24; `page` up to 50) with the store's total and
page count: the price it asks now, during a promotion the regular price
beside it (`list_price`) with the promotion's start and end dates, the
store's stock status (`inStock`, `outOfStock`, `comingSoon`) with its
low-stock flag, pre-order, release date, sign-in-to-buy and PlayStation
Plus flags and the store's badge (`DEAL`, `EXCLUSIVE`, `COMING_SOON`).
It takes the store's five sorts (`newest`, the default, `name_asc`,
`name_desc`, `price_asc`, `price_desc`) and its own `filters`, one
value or a list per facet: `playable_device`, `featured_games`,
`genre` and `age_rating` take a `facets[].options[].value` of an
answer, `category` a category code (`category_path[].code` of a
product, e.g. `SIECategory112` for PS5 Accessories) and `badge` the
store's badge; `badge` `DEAL` lists the items the store marks as deals,
but the store can show `DEAL` on an item without a promotional price. A
value the store did not apply comes back in `unmatched_filters`.
`product` takes one product code (`id`, `items[].id` of `search`), up
to 100 codes in one call (`ids`, still 1 credit) or one product page
link (`url`): price and promotional price with the promotion's dates,
stock status and low-stock flag, `purchasable`, pre-order, release
date, the per-order limit (`max_order_quantity`, null when the store
sets no number), sign-in-to-buy and PlayStation Plus flags, the badge,
the category path and the compatibility notices. Codes the store does
not know come back in `not_found`; when none is known the answer is a
charged 404. Prices are in USD as shown by PlayStation Direct; savings
are never computed, and the store shows no unit counts. Not offered:
reviews, search suggestions, stores (the store is online only), other
countries and colour variants. 2 endpoints on `client.playstationdirect`
(new in 0.126.0): `search`, `product`. PlayStation, PS5 and DualSense
are trademarks of Sony Interactive Entertainment; Scavio is not
affiliated with Sony. See the
[docs](https://scavio.dev/docs/playstationdirect-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call (up to 100 codes in one `product` call).
- Calls usually take 2 to 15 s: the request timeout is raised to at
  least 60 s (`PLAYSTATIONDIRECT_TIMEOUT`); a longer one is never
  lowered.
- On busy release days the store can hold visitors in its waiting
  room: the answer is then an uncharged 503 (with `Retry-After` 300
  seconds), which means try again later. The client throws it at once
  and does not repeat the call.

```typescript
import { ScavioAPIError } from "scavio";

const psd = client.playstationdirect;
const found = ((await psd.search({ query: "controller", sort: "price_asc", filters: { badge: "DEAL" } })) as any).data;
console.log(found.total, found.pages, found.count, found.unmatched_filters);
for (const i of found.items) console.log(i.id, i.name, i.price_text, i.list_price_text, i.promotion_end, i.stock_status);
console.log(found.facets.map((f: any) => [f.id, f.options.map((o: any) => o.value)]));
const wholeStore = ((await psd.search({ page_size: 100 })) as any).data;
try {
  const got = ((await psd.product({ ids: ["1000039935", "1000035016"] })) as any).data;
  for (const p of got.products) {
    console.log(p.id, p.name, p.price, p.list_price, p.stock_status, p.max_order_quantity);
    console.log(p.category_path.map((c: any) => c.code), p.compatibility_notices.map((n: any) => n.text));
  }
  console.log(got.not_found);
} catch (err) {
  if (!(err instanceof ScavioAPIError && err.statusCode === 503)) throw err;
  // the store's waiting room is on: try again later
}
```

Captured on December 12, 2026: "controller" with the `DEAL` badge
filter, by price from low to high, had a store total of 38 over 2
pages, 24 items on the first, every one shown with a regular price
beside its price, from the PlayStation VR2 Sense Controller Charging
Station at $19.99 (regular $49.99, promotion from November 16, 2026 to
January 5, 2027) upward; 21 were in stock and 3 out of stock, with 4
facets (playable device, featured games, genre, age rating). Two codes
in one `product` call: the DualSense Wireless Controller (1000039935,
category path PS5 Accessories, Accessories) was marked out of stock by
the store that day with no per-order limit set, and the DualSense Edge
wireless controller (1000035016) read $169.00 against a regular $199
until December 14, in stock, with a per-order limit of 5. Failed calls
and refused inputs are not charged; a not-found is charged.

### [B&H Photo](https://scavio.dev/bhphoto-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

B&H Photo (bhphotovideo.com), the US store for cameras, lenses, audio,
lighting, computers and pro video gear. Scavio fetches the public page
on request. The US store only (`country` `us`, the default, USD).
`search` takes the words typed into the site's search box (`query`,
required) and gives 28 items a page (`page` up to 100) with the site's
total and page count: the price it shows now, the higher price it shows
struck through beside it (`regular_price`), its own savings labels with
the amounts it prints, the stock status code (`stock_status`) and
message (`stock_message`) and the text the results page prints beside
the item (`stock_text`), all three returned apart and never combined,
rating and review count, the lowest used, open-box and refurbished
offer, mail-in rebates, badges and key features. It takes the site's
nine sorts (`relevance`, the default, `best_sellers`, `price_asc`,
`price_desc`, `top_rated`, `most_rated`, `brand_asc`, `brand_desc`,
`newest`) and ONE filter per search in total, as `{facet id: value}`
(`facets[].id` and `facets[].options[].value` of an answer, e.g.
`{ fct_a_filter_by: "03_INSTOCK" }` for in-stock items or
`{ fct_brand_name: "sandisk" }`); a second pair is refused, and there
is no price-range filter (`price_range` is for information). A value
the site did not apply comes back in `unmatched_filters`. `product`
takes B&H Photo's product number (`id`, `items[].id` of `search`) or
one product page link (`url`): price, regular price and savings labels,
stock status and message, every configuration and kit option with its
own price and stock, the site's delivery estimate with the place it
assumed (`delivery.estimated_for`; the place can differ between
requests), pickup status at its New York City SuperStore with that
store's published address, the lowest used, open-box and refurbished
offer, what is in the box, full specifications with UPC, mail-in
rebates, protection plans with their prices, the per-order limit
(`max_per_order`) and where the item cannot ship. A number the site
does not know is a charged 404. Prices are in USD as shown by B&H
Photo; savings are never computed, and an item whose price the site
does not show comes back with `price` null. The site shows no unit
counts. When the site refuses a request the answer is an uncharged 502:
try again later. Not offered: review text (rating and count only),
category pages, used and open-box item pages, a price-range filter,
several filters at once and other countries. 2 endpoints on
`client.bhphoto` (new in 0.126.0): `search`, `product`. B&H Photo is a
trademark of its owner; Scavio is not affiliated with B&H Photo. See
the
[docs](https://scavio.dev/docs/bhphoto-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call on both endpoints.
- Calls usually take 4 to 12 s: the request timeout is raised to at
  least 90 s (`BHPHOTO_TIMEOUT`); a longer one is never lowered.

```typescript
const bh = client.bhphoto;
const found = ((await bh.search({ query: "sony a7 iv", sort: "price_asc" })) as any).data;
console.log(found.total, found.pages, found.count, found.used_count);
for (const i of found.items) {
  console.log(i.id, i.name, i.price, i.regular_price, i.stock_status, i.stock_text);
  console.log(i.savings.map((s: any) => [s.label, s.amount]), i.used);
}
console.log(found.facets.map((f: any) => [f.id, f.options.map((o: any) => o.value)]));
const inStock = ((await bh.search({ query: "sony a7 iv", filters: { fct_a_filter_by: "03_INSTOCK" } })) as any).data;
const p = ((await bh.product({ id: "1667800" })) as any).data.product;
console.log(p.name, p.price, p.regular_price, p.stock_status, p.max_per_order);
console.log(p.delivery, p.store_pickup.status, p.store_pickup.store);
for (const g of p.configurations) console.log(g.name, g.options.map((o: any) => [o.name, o.id, o.price]));
console.log(p.warranty.protection_plans.map((plan: any) => [plan.name, plan.price]));
```

Captured on December 12, 2026: "sony a7 iv" by price from low to high
had a site total of 21 on one page, from the Sony a7 IV Mirrorless
Camera (1667800) at $1,998 against a struck-through $2,498 with the
site's Holiday Savings label of $500 upward; 17 had the status
`IN_STOCK`, 3 `NO_LONGER_AVAILABLE` and 1 `DYNAMIC` (printed as
Discontinued), all four of those with no price shown, 4 items carried a
lowest used offer (the a7 IV body from $1,637.95, grade 8+), and the
site counted 8 used items for the words, with 5 facets (Savings & Stock,
still image resolution, bodies / kits, display type, LCD size). The
`product` call for 1667800 returned 2 configuration groups (5 lens
options and 3 kit options, each with its own number, price and stock),
a delivery estimate of December 15, 2026, pickup at the New York City
SuperStore (420 9th Ave.), 9 items in the box, a per-order limit of 50
and 6 protection plans from $95.99 (2-Year Drops & Spills) to $211.99
(4-Year Protect Plus). Failed calls and refused inputs are not charged;
a not-found is charged.

### [Adorama](https://scavio.dev/adorama-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Adorama (adorama.com), the New York photo, video, audio and electronics
store. Scavio fetches the public page on request. The US store only
(`country` `us`, the default, USD). `search` takes the words typed into
Adorama's search box (`query`, required) and gives 24 items a page
(`page` up to 100) with Adorama's total and its new / used split
(`new_count`, `used_count`): the price it shows now and the higher list
price beside it, the new item's price beside a used one, used items as
a group with their grade range (`used_grades`) and unit count
(`variant_count`), stock status in Adorama's own words with its
ships-in note, pre-order and refurbished flags, rating and review
count, the mail-in rebate total and the badge. It narrows by
`condition` (`all`, the default, `new` or `used`), by `category` (a
`categories[].path` of an answer or an Adorama /l/ link), by a price
range in whole dollars (`price_min`, `price_max`) and by Adorama's own
`filters`, one value or a list per facet, as `{ facet: value }`
(`facets[].id` and `facets[].options[].value` of an answer, e.g.
`{ Brand: "Sony", "Lens Mount": "Sony E" }` or
`{ Brand: ["Sony", "Sigma"] }`; brand, price range, rating, discount,
NYC store pickup and the category's own specs such as lens mount);
values are matched without regard to case, and a value Adorama did not
apply comes back in `unmatched_filters`. It takes six sorts
(`relevance`, the default, `price_asc`, `price_desc`, `savings`,
`newest`, `rating`). Words that are exactly an Adorama SKU open that
product: the answer then holds that one item. `category` takes a
category path (`path`, e.g. `Audio/Microphones`) or an Adorama category
link (`url`) with the same fields, filters, sorts and price range, new
items by default or used items (`condition: "used"`), and the
category's subcategories and parent for browsing; a path Adorama does
not know is a charged 404. `product` takes an Adorama SKU (`sku`,
`items[].sku` of `search`) or a product page link (`url`): price, list
price, sale end date, mail-in rebate total, stock status and expected
date, UPC and maker part number, gray-market, refurbished, discontinued
and no-returns flags, what is in the box, highlights, the category
path, every variant (colors and kits each with its own price and stock,
or every used unit with its grade, price and what is included), NYC
store pickup flags, Adorama's review summary with its star breakdown,
its Q&A counts and up to the 30 newest review texts (title, text and
date; never a reviewer's name); a SKU Adorama does not know is a
charged 404. Prices are in USD as shown by Adorama; savings are never
computed. Adorama shows no unit counts. When Adorama refuses a request
the answer is an uncharged 502: try again in a little while. Not
offered: search suggestions, full specification tables, a refurbished
condition filter (items carry a `refurbished` flag) and other
countries. 3 endpoints on `client.adorama` (new in 0.126.0): `search`,
`category`, `product`. Adorama is a trademark of its owner; Scavio is
not affiliated with Adorama. See the
[docs](https://scavio.dev/docs/adorama-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- `search` usually takes 3 to 20 s, at times about a minute: its
  request timeout is raised to at least 180 s
  (`ADORAMA_SEARCH_TIMEOUT`). `category` and `product` usually take 2
  to 10 s, at times about 25 s: their request timeout is raised to at
  least 120 s (`ADORAMA_TIMEOUT`). A longer one is never lowered.

```typescript
const ado = client.adorama;
const found = ((await ado.search({ query: "sony a7 iv", sort: "price_asc", filters: { "Lens Mount": "Sony E" } })) as any).data;
console.log(found.total, found.new_count, found.used_count, found.pages, found.unmatched_filters);
for (const i of found.items) {
  console.log(i.sku, i.name, i.condition, i.price, i.list_price, i.badge);
  console.log(i.used_grades, i.variant_count, i.stock_status, i.rating, i.rating_count);
}
console.log(found.facets.map((f: any) => [f.id, f.options.map((o: any) => o.value)]));
const mics = ((await ado.category({ path: "Audio/Microphones", sort: "rating" })) as any).data;
console.log(mics.total, mics.used_count, mics.categories.map((c: any) => c.path), mics.parent_category);
const p = ((await ado.product({ sku: "ISOA7M4" })) as any).data;
console.log(p.name, p.price, p.list_price, p.sale_ends, p.rebate_savings, p.stock_status);
console.log(p.store_pickup, p.in_store, p.used_options_text, p.rating, p.review_count);
console.log(p.star_breakdown.map((s: any) => [s.stars, s.count]), p.questions, p.answers);
for (const r of p.reviews) console.log(r.date, r.title, r.text);
```

Captured on December 12, 2026: "sony a7 iv" with the Lens Mount filter
Sony E, by price from low to high, had an Adorama total of 94 (73 new,
21 used) over 4 pages, from a used Sony Alpha a7II body (IMCSOA7M2) at
$158 against an earlier $193 with the badge "$35 PRICE DROP", 13 used
units graded Excellent to For Parts, upward; the first page held 11
used groups and 13 new items, among them the new a7 III (ISOA7M3) at
$1,398 against a list price of $1,998 and a used a7 IV group (IMCSOA7M4)
from $1,638 beside the new item's $1,998, with 24 facets. The
`category` call for Audio/Microphones by rating had 2,139 new items (186
used) over 90 pages and 13 subcategories, from the Hollyland LARK M2
DUO at $79.20 against $99; one DJI wireless mic read Backordered with
Adorama's note "Generally ships in 2 months". The `product` call for
ISOA7M4 (Sony Alpha a7 IV) read $1,998 against a list price of $2,498
with the badge "20% Off", a sale ending December 28, 2026, $850 in
mail-in rebates, In Stock with NYC store pickup, 28 used options from
$1,638, a 4.8 rating from 296 reviews (272 five-star), 9 questions with
20 answers and the 30 newest review texts. Failed calls and refused
inputs are not charged; a not-found is charged.

### [Dyson](https://scavio.dev/dyson-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Dyson's own shops (dyson.com and its country shops): vacuums, hair
care, air purifiers, fans, heaters, lighting, refurbished machines,
accessories and spare parts. Scavio fetches the public page on request.
`country` picks the shop on both endpoints: `us` (the default, USD),
`gb` (GBP), `ca` (CAD; `language` `en`, the default, or `fr`), `ie`,
`de`, `fr`, `it`, `es`, `nl`, `be` (`language` `fr`, the default, or
`nl`), `at`, `fi`, `pt` (EUR), `ch` (CHF; `language` `de`, the
default, `fr` or `it`), `dk` (DKK), `se` (SEK) or `no` (NOK), 17
countries, each in its own language and currency. `search` takes the
words typed into Dyson's search box (`query`, or a product code) and
gives 20 rows a page by default (`page_size` 1 to 48, `page` up to
100) with the site's total and page count: Dyson's product name, the
price as shown, the struck-through price (`was_price`) and Dyson's own
savings text, `in_stock` with the site's stock status and its stock
band code (`stock_band`, returned as shown), the site's new,
discontinued and notify-me flags, category, highlights, warranty text,
the site's offer text (`promotion`) and the star rating with its count
and 1 to 5 star split. Send `filters` as `{ facet id: value or [values]
}` from `facets[].id` and `facets[].options[].value`, exactly as
returned (for example `{ type: "machines", category: "Cordless vacuums"
}`; several values of one facet match any of them); the facets are
`type` (`machines`, `accessories`, `spare_parts`, `content`),
`category`, `color` and `compatibility`, and a value the site did not
apply comes back in `unmatched_filters`. With `filters` and no `query`
it lists a whole category. Eight sorts: `relevance` (the default),
`discount` (biggest discount first), `name_asc`, `name_desc`,
`machines_first`, `accessories_first`, `spare_parts_first`,
`content_first`. Rows of type `content` are the site's support entries
and older models, often without a price or link. `product` by `id`
(Dyson's product code, `items[].id` of `search`, e.g. `626417-01`;
machines, accessories and spare parts alike) or by a product link
(`url`; its country and language are read from it) gives the same
fields for one product, plus the main claim, what is in the box
(`included_text`, `included_items`), the other versions Dyson links to
it and the accessories and spare parts it lists for it (`id` and
`name` only: send any of those ids to `product` for its own price and
stock); a product the shop does not have is a charged 404. Prices are
as shown by Dyson in the shop's currency; where Dyson hides its was /
now pricing for an item, `price` is the price it asks and `was_price`
and `savings_text` are null; savings are never computed. Not offered:
search suggestions, review text, store stock, the prices or stock of
linked items (send their ids to `product`) and other countries. 2
endpoints on `client.dyson` (new in 0.126.0): `search`, `product`.
Dyson is a trademark of its owner; Scavio is not affiliated with
Dyson. See the
[docs](https://scavio.dev/docs/dyson-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on both endpoints.
- Calls usually take 2 to 8 s: the request timeout is raised to at
  least 60 s (`DYSON_TIMEOUT`); a longer one is never lowered.

```typescript
const dy = client.dyson;
const found = ((await dy.search({ query: "cordless vacuum", sort: "discount", filters: { type: "machines" } })) as any).data;
console.log(found.total, found.total_pages, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items) {
  console.log(i.id, i.name, i.price_text, i.was_price_text, i.savings_text);
  console.log(i.in_stock, i.stock_status, i.stock_band, i.rating, i.warranty);
}
const listing = await dy.search({ filters: { type: "machines", category: "Cordless vacuums" }, page_size: 48 });
const uk = await dy.search({ query: "airwrap", country: "gb" });
const v15 = ((await dy.product({ id: "626417-01" })) as any).data.product;
console.log(v15.name, v15.price, v15.was_price, v15.savings_text, v15.stock_status);
console.log(v15.main_claim, v15.included_text, v15.included_items.map((i: any) => i.name));
console.log(v15.rating.average, v15.rating.count, v15.rating.distribution);
console.log(v15.compatible_accessories.map((a: any) => a.id), v15.compatible_spare_parts.map((s: any) => s.id));
```

Captured on December 12, 2026 on the US shop: "cordless vacuum" with
the type filter `machines`, biggest discount first, had a site total of
160 over 8 pages, 20 rows on the first page (13 of them in stock), led
by the Refurbished Dyson V15s Detect Submarine (473814-02) at $349.99
against a struck-through $749.99 with Dyson's savings text "$400.00",
out of stock (stock band H), then the Dyson Spot+Scrub Ai at $799.99
against $1,199.99 (3.9 stars from 2,149 ratings); the type facet
counted 377 spare parts, 160 machines, 90 content entries and 68
accessories for those words. Product 626417-01, the Dyson V15 Detect,
read $599.99 against $849.99 (savings text "$250.00"), in stock (band
A), "Best for: All floor types, Pets, Medium-Large homes", "5
attachments included" with 6 items in the box (docking station to
charger), 4.5 stars from 29,688 ratings (21,542 five-star) and the
warranty "Dyson 2 Year Limited Warranty". Failed calls and refused
inputs are not charged; a not-found is charged.

### [Lenovo](https://scavio.dev/lenovo-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Lenovo's own shops (lenovo.com and its country shops): laptops,
desktops, workstations, tablets, displays, accessories and software.
Scavio fetches the public page on request. `country` picks the shop on
every endpoint: `us` (the default, USD), `ca` (CAD; `language` `en`,
the default, or `fr`), `gb`, `ie`, `de`, `at`, `ch` (CHF; `language`
`de`, the default, `fr` or `en`), `fr`, `be` (`language` `fr`, the
default, or `nl`), `nl`, `it`, `es`, `pt`, `fi`, `dk`, `se`, `no`,
`au`, `nz`, `in`, `sg`, `my`, `ph`, `th` (`language` `th`, the
default, or `en`), `hk` (`language` `zh`, the default, or `en`), `tw`,
`jp`, `kr`, `br`, `mx`, `ar`, `cl`, `co` or `pe`: 34 countries and 40
shops, each in its own language and currency. China is a separate site
and is not offered. `shop: "outlet"` (on `search` and `product`, with
`country` `us`) is Lenovo's US outlet, one row per unit with its
condition. `search` takes the words typed into Lenovo's search box
(`query`, or a product code) and gives 20 rows a page by default
(`page_size` 1 to 60, `page` up to 100) with the site's total and page
count: the product name, its type (`model`, `build_your_own` for a
configurable model at its starting configuration, `accessory` and
more), the price as shown, the list price, Lenovo's own savings and
savings percent, the eCoupon it names (`coupon_code`, `coupon_savings`,
`price_without_coupon`), the order limit text, the status Lenovo shows
with `available` and the site's own stock code (`inventory_status`),
its delivery text (`ships_text`, as shown without a ZIP code), the key
specs on the card, flags, special offers and the star rating with its
review count. Send `filters` as `{ facet id: value or [values] }` from
`facets[].id` and `facets[].options[].value`, exactly as returned (for
example `{ lengs_US_Memory_facet_704: "32 GB" }`; several values of one
facet match any of them, up to 8 facets); facet ids differ by shop,
and a value the site did not apply comes back in `unmatched_filters`.
Five sorts: `recommended` (the default), `price_asc`, `price_desc`,
`best_selling`, `newest`. `product` by `id` (Lenovo's product code,
`items[].id` of `search`, e.g. `83KT001TUS`; models, configurable
models, accessories, outlet items and series codes) or by a product
link (`url`; its shop is read from it) gives every field of a search
row plus the spec tables of the product page (`tech_specs`), its
breadcrumbs, the series name and the offer the page declares
(`page_offer`); an outlet item also gives its serial number. Some
configurable models are not listed by Lenovo's search: send their link
(the answer then comes from the product page alone, without savings,
eCoupon, stock code or delivery text); by id they are a charged 404,
as is a product the shop does not have. `suggestions` gives what
Lenovo's search box suggests for the words typed so far (2 characters
or more): the search words it completes and the products it suggests
with their code, link, price text (`starting_at` when Lenovo shows a
starting price) and rating; suggestions come from the main shop of each
country, not the outlet. Prices are as shown by Lenovo in the shop's
currency; savings are never computed, and member and sign-in prices are
never returned. Not offered: model and configuration lists,
configurator prices, review text, delivery by ZIP code, the outlet
outside the US and other countries. 3 endpoints on `client.lenovo`
(new in 0.126.0): `search`, `product`, `suggestions`. Lenovo is a
trademark of its owner; Scavio is not affiliated with Lenovo. See the
[docs](https://scavio.dev/docs/lenovo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 6 s (`product` 5 to 12 s): the request
  timeout is raised to at least 60 s (`LENOVO_TIMEOUT`); a longer one is
  never lowered.

```typescript
const ln = client.lenovo;
const found = ((await ln.search({ query: "thinkpad", sort: "price_asc", filters: { lengs_US_Memory_facet_704: "32 GB" } })) as any).data;
console.log(found.total, found.total_pages, found.has_more, found.facets.map((f: any) => f.id));
for (const i of found.items) {
  console.log(i.id, i.type, i.name, i.price, i.list_price, i.savings);
  console.log(i.status, i.available, i.ships_text, i.coupon_code, i.rating);
}
const outlet = await ln.search({ query: "thinkpad", shop: "outlet", sort: "newest" });
const swiss = await ln.search({ query: "yoga", country: "ch", language: "fr" });
const pc = ((await ln.product({ id: "83KT001TUS" })) as any).data.product;
console.log(pc.name, pc.price, pc.list_price, pc.status, pc.ships_text, pc.series_name);
console.log(pc.breadcrumbs, pc.tech_specs.map((g: any) => g.group), pc.page_offer);
const hints = ((await ln.suggestions({ query: "thinkpad x1" })) as any).data;
console.log(hints.completions, hints.products.map((p: any) => [p.id, p.price_text, p.starting_at]));
```

Captured on December 12, 2026 on the US shop: "thinkpad" with the
memory filter 32 GB, lowest price first, had a site total of 102 over
6 pages and 19 rows on the first page (17 ready-made models and 2
configurable models, 9 of them shown as Available), led by the ThinkPad
X1 Carbon Gen 13 Intel (14ʺ) Aura Edition - Eclipse Black (21NS0012US)
at $1,248.99 against a list price of $3,099 with Lenovo's savings of
$1,850.01 (59%), shown as Temporarily Unavailable with "Ships FREE in
1-3 business days" and 4.5 stars from 862 reviews, then the ThinkPad
E14 Gen 7 (14" Intel) build-your-own model from $1,319 ("Ships FREE in
6-9 Business Days"); the answer carried 17 filters, the product type
filter counting 86 pre-built models and 15 build-your-own. Product
83KT001TUS, the IdeaPad 5 2-in-1 (14" AMD) - Luna Grey, read $1,299.99
at its list price, Available, "Ships FREE in 1-3 business days", 4.4
stars from 157 reviews and 22 specs in 5 tables (Performance to Other
Information). Suggestions for "thinkpad x1" gave 8 completions and 3
products, the first the ThinkPad X1 Carbon Gen 13 Aura Edition (14ʺ
Intel) Laptop at a starting price of "$ 2,470.08". Failed calls and
refused inputs are not charged; a not-found is charged.

### [MSI Store](https://scavio.dev/msi-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

The MSI store (us-store.msi.com, MSI's own US store): laptops,
desktops, monitors, graphics cards, motherboards, components and
gaming gear. Scavio fetches the public page on request. The US store
only, prices in USD; there is no `country` option (MSI's other
regional stores are not offered). `search` takes the words typed into
the store's search box (`query`; a model name works best, e.g.
`MAG 271QPX`) and gives 12 rows a page by default (`page_size` 1 to
100, `page` up to 200) with the store's total and page count: the
product id, name, link, image, the price as shown (`price`,
`price_text`), the price the store shows struck through next to it
(`was_price`), its offer text (`offer_label`, e.g. "Limited Time
Offer"), the store's own discount figure (`discount`, 0 when it gives
none), `available` (true when the store shows its buy button for the
item, false when it shows its notify-me button in its place), the
category path and the key points it lists. The store's search matches
words in product names, so accessories often come first: `category`
lists a product line. Nine sorts: `relevance` (the default),
`name_asc`, `name_desc`, `price_asc`, `price_desc`, `rating_desc`,
`rating_asc`, `model_asc`, `model_desc`. `category` by `path`
(`categories[].path` of `categories`, e.g.
`Laptops/Gaming-Series/Stealth-GS-Series`) or by a listing link
(`url`) gives the same rows (`page_size` 1 to 60) plus the store's
filters for the listing (`facets`: processor, graphics, memory,
storage, screen size and more, each option with its id and whether it
is applied); send option ids in `filters` (e.g. `["158"]`, up to 20;
several ids narrow the listing as the store does), and an id the store
did not apply comes back in `unmatched_filters`. Deals, last chance
clearance and certified refurbished are listings too
(`Sale/promotions/Flash-Deals`,
`Sale/LAST-CHANCE-CLEARANCE/Laptop-Deals`,
`Sale/Refurbished/Certified-NB`). A path the store does not have, or a
menu landing page that is not a listing, is a charged 404. `product`
by `id` (`items[].id` of `search` or `category`, or
`suggestions[].id`; the `SKU_` form is read too) or by a product link
(`url`) gives the price, struck-through price, offer text and discount
figure as shown, `available` and the store's stock line
(`availability`), the category path, model number and condition (new
or certified refurbished), the warranty badge text, key points, the
options the store offers with it (required bundles with the add-on
price of each choice as shown, and included offers), its full
specification table (`specs`) and images; an unknown product is a
charged 404. `reviews` by product `id` gives the store's own review
panel, 3 a page, newest first: the overall star average and review
count, the count per star, the average per aspect (Performance,
Feature, Value, Reliability) and each review's stars, title, text,
date, the store's use questions with the answers given, and the aspect
stars; reviewer names are never returned. The store answers an id it
does not have with the same empty panel as a product without reviews,
so check the id with `product` when it matters. `suggestions` gives
the products the store's search box suggests (up to 5) with their id,
name and link (`id` is `null` for a suggestion that links to a
listing). `categories` gives the store's menu: groups, product lines
and series, each with the path to send to `category`. Prices are as
shown by the MSI store; savings are never computed. Not offered: other
countries, option price totals, product comparison, reviews by star,
the PC builder and mail-in offers. 6 endpoints on `client.msi` (new in
0.126.0): `search`, `category`, `product`, `reviews`, `suggestions`,
`categories`. MSI is a trademark of its owner; Scavio is not
affiliated with MSI. See the
[docs](https://scavio.dev/docs/msi-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 1 to 5 s (up to about 15 s for 100 rows a page):
  the request timeout is raised to at least 60 s (`MSI_TIMEOUT`); a
  longer one is never lowered.

```typescript
const ms = client.msi;
const found = ((await ms.search({ query: "rtx 5070", sort: "price_desc" })) as any).data;
console.log(found.total, found.total_pages, found.has_more);
for (const i of found.items) {
  console.log(i.id, i.name, i.price, i.was_price, i.offer_label);
  console.log(i.discount, i.available, i.categories);
}
const menu = ((await ms.categories()) as any).data.categories;
console.log(menu.map((g: any) => [g.name, g.children.map((l: any) => l.path)]));
const line = ((await ms.category({ path: "Laptops/Gaming-Series/Stealth-GS-Series", sort: "price_asc" })) as any).data;
console.log(line.total, line.facets.map((f: any) => [f.name, f.options.map((o: any) => [o.id, o.name])]));
const gpu = ((await ms.category({ path: "Laptops/Gaming-Series/Stealth-GS-Series", filters: ["158"] })) as any).data;
console.log(gpu.filters, gpu.unmatched_filters, gpu.count);
const mon = ((await ms.product({ id: "2134" })) as any).data.product;
console.log(mon.name, mon.price, mon.availability, mon.condition, mon.warranty);
console.log(mon.options.map((o: any) => [o.name, o.values.map((v: any) => [v.name, v.price_add])]));
const revs = ((await ms.reviews({ id: "2134" })) as any).data;
console.log(revs.rating, revs.total_pages, revs.reviews.map((r: any) => [r.rating, r.title, r.date]));
const hints = ((await ms.suggestions({ query: "stealth" })) as any).data.suggestions;
```

Captured on December 12, 2026: "rtx 5070", highest price first, had a
store total of 41 over 4 pages and 12 rows on the first page (9 with
the buy button shown), led by the Infinite ZS 9NVR-1482US Gaming
Desktop at $3,699.00 (notify-me shown), then the PRO DP400 AI
2NVR-024US Workstation Desktop at $2,999.00 against a struck-through
$3,499.00, "Limited Time Offer" and a discount figure of $500. The
Stealth GS Series listing (`Laptops/Gaming-Series/Stealth-GS-Series`)
held 13 laptops over 2 pages with 10 filter groups (processor, video
graphics, memory, screen size and more), among them the Stealth 18 AI
Studio A1VHG-008US at $2,699.00 against a struck-through $3,199.99.
Product 2134, the MAG 271QPX QD-OLED 27" QHD 360Hz Flat Gaming
Monitor, read $579.99, "In Stock", condition New, the warranty badge
"3-YEARS Limited Warranty", 38 spec rows and one required option
("Bundle & Save on Monitor Arms") with 9 choices from +$0.00 to
+$129.99. Its reviews averaged 5 stars from 18 reviews (all five
stars) over 6 pages, with aspect averages of 4.9 for Performance,
Feature and Value and 5 for Reliability; the newest was titled "INSANE
MONITOR" (2026-02-23). Suggestions for "stealth" gave 5 products, the
first three certified refurbished laptops. The menu had 9 groups, from
LAPTOPS to SALES. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Overclockers UK](https://scavio.dev/overclockers-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Overclockers UK (www.overclockers.co.uk): graphics cards, processors,
motherboards, memory, storage, gaming PCs, laptops, monitors,
peripherals, cooling and networking. Scavio fetches the public page on
request. The UK store only, prices in GBP including VAT as shown (it
also sells to Ireland, in GBP); there is no `country` option. `search`
takes the words typed into the store's search box (`query`) and gives
40 rows a page (`page` up to 100) with the store's total and page
count: the product code (`id`), name, link, image, brand, category
path, key specification line (`summary`), the price as shown (`price`,
`price_text`), the price the store shows struck through next to it
(`was_price`, `null` when it shows one price), the store's stock line
(`availability`: In Stock, Pre Order, Built To Order, Out of Stock;
`availability_status` its status id; no unit counts), the star average
and review count, the store's badges (e.g. "Save 2%", "Offer", "B
Grade") and its popularity label (`views_label`). Eight sorts:
`relevance` (the default), `best_rated`, `name_asc`, `name_desc`,
`price_asc`, `price_desc`, `newest`, `best_selling`. The answer carries
the store's refinements (`facets`: availability, brand, rating, product
labels, promotions and specifications, each value with whether it is
applied), the price range and the store's category links with their
counts (`subcategories`). Send refinements in `filters` as an object of
facet id to one value or a list (e.g. `{ brand: ["ASUS", "Western
Digital"], availabilityStatus: "in-stock" }`, up to 6 facets and 10
values each; several values of one facet widen it, several facets
narrow it, as on the store); a value the store did not apply comes back
in `unmatched_filters`. `price_min` / `price_max` narrow by price in
GBP and `promotion` takes a value of the promotion facet. `category` by
`path` (`categories[].path` of `categories` or `subcategories[].path`
of an answer, e.g. `pc-components/graphics-cards`) or by a listing link
(`url`) gives the same rows, refinements and sorts, with optional words
in `query`; deals (`deals/flash-deals`, `deals/bundle-deals`, deals per
category), clearance and refurbished sections are listings too. A path
the store does not have, or a menu entry that is a landing page rather
than a product listing, is a charged 404. `product` by `id` (the
store's product code, e.g. `GRA-MSI-04633`) or by a product link
(`url`) gives the price, struck-through price, badges and stock line as
shown, the store's line on where it sells the item (`sold_to`), the
delivery date it shows (`delivery_estimate`), the standard delivery
price and transit days (`standard_delivery`), EAN (`gtin`),
manufacturer part number (`mpn`), the breadcrumb with each listing's
path, the star average and review count, the full specification table
(`specs`: group, name, value) and images; for a configurable bundle,
the part the store selects by default in each section
(`configuration`). An unknown product is a charged 404. `suggestions`
gives what the store's search box suggests: searches, products with
their codes and links, categories with their paths, and the store's
popular searches. `categories` gives the store's menu: departments,
categories and sub-categories, each with the path to send to
`category`. Prices are as shown by Overclockers UK; savings are never
computed. Not offered: review texts, the other choices and prices of a
configurable bundle, other countries. 5 endpoints on
`client.overclockers` (new in 0.126.0): `search`, `category`,
`product`, `suggestions`, `categories`. Overclockers UK is a trademark
of its owner; Scavio is not affiliated with Overclockers UK. See the
[docs](https://scavio.dev/docs/overclockers-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 8 s: the request timeout is raised to at
  least 60 s (`OVERCLOCKERS_TIMEOUT`); a longer one is never lowered.

```typescript
const oc = client.overclockers;
const found = ((await oc.search({ query: "rtx 5070", sort: "price_asc" })) as any).data;
console.log(found.total, found.total_pages, found.has_more, found.price_range);
for (const i of found.items) {
  console.log(i.id, i.name, i.price, i.was_price, i.availability);
}
console.log(found.facets.map((f: any) => [f.id, f.name, f.values.map((v: any) => v.value)]));
const menu = ((await oc.categories()) as any).data.categories;
console.log(menu.map((g: any) => [g.name, g.children.map((c: any) => c.path)]));
const gpus = ((await oc.category({
  path: "pc-components/graphics-cards",
  filters: { brand: ["ASUS"], availabilityStatus: "in-stock" },
  sort: "best_selling",
})) as any).data;
console.log(gpus.total, gpus.filters, gpus.unmatched_filters);
console.log(gpus.subcategories.map((s: any) => [s.name, s.path, s.count]));
const card = ((await oc.product({ id: "GRA-MSI-04633" })) as any).data.product;
console.log(card.name, card.price, card.availability, card.sold_to, card.delivery_estimate);
console.log(card.standard_delivery, card.gtin, card.mpn, card.rating, card.review_count);
console.log(card.specs.map((s: any) => [s.group, s.name, s.value]));
const hints = ((await oc.suggestions({ query: "rtx" })) as any).data;
console.log(hints.searches, hints.products.map((p: any) => p.id), hints.popular_searches);
```

Captured on December 12, 2026: "rtx 5070", lowest price first, had a
store total of 147 over 4 pages and 40 rows on the first page (15 "In
Stock"), led by the Corsair Hydro X Series XG3 RGB 5080/5070 Ti/5070
Hybrid Graphics Card Water Block at £99.95 ("Pre Order"); the first
card was the Inno3D GeForce RTX 5070 Twin X2 OC 12GB GDDR7 at £749.99
("Out of Stock", 5 stars from 1 review). The answer listed 36
refinements and a price range of £99 to £7,001. The graphics cards
listing (`pc-components/graphics-cards`) held 506 items over 13 pages
with 38 refinements and 17 category links; 16 of the first 40 rows
showed a struck-through price, among them the Zotac GeForce RTX 5090
Solid OC 32GB GDDR7 at £6,799.99 against £6,989.99 with the badges
"Save 2%" and "Top Seller", 3.7 stars from 3 reviews and "20+ Viewed in
24H". Product GRA-MSI-04633, the MSI GeForce RTX 5070 Ventus 2X OC
12GB GDDR7 PCI-Express Graphics Card, read £859.99, "In Stock", the
badge "Offer", "Only available to United Kingdom and Ireland", a
delivery date of "Tuesday, 15th of December", standard delivery at
£3.99 in 5 to 8 days, EAN 4711377308229, 5 stars from 5 reviews and 34
spec rows. Suggestions for "rtx" gave 2 searches, 3 products, 3
categories and 3 popular searches. The menu had 15 departments, from PC
Systems to Clearance, and 1,134 entries in all. Failed calls and
refused inputs are not charged; a not-found is charged.

### YouTube

Credit cost varies by endpoint: `transcript` costs 5; `streams` costs 3;
`search` and `shorts` cost 2; every other YouTube endpoint costs 1.

```typescript
// Search videos
await client.youtube.search({
  query: "typescript tutorial",
  upload_date: "this_week",       // optional
  sort_by: "relevance",           // optional
  features: ["hd", "4k"],         // optional
  cursor: "...",                  // optional (pagination)
});

// Search Shorts
await client.youtube.shorts({ query: "cooking" });

// Search-as-you-type suggestions
await client.youtube.suggestions({ query: "how to" });

// Get video details (accepts an id or a full watch URL)
await client.youtube.video({ video_id: "dQw4w9WgXcQ" });
// youtube.metadata() is a deprecated alias of youtube.video()

// Video comments and threaded replies
await client.youtube.comments({ video_id: "dQw4w9WgXcQ" });
await client.youtube.commentReplies({
  video_id: "dQw4w9WgXcQ",
  reply_cursor: "...",            // from a comment's reply_cursor
});

// Transcript / subtitles (format: 'text' or 'srt')
await client.youtube.transcript({ video_id: "dQw4w9WgXcQ", format: "srt" });

// Related videos
await client.youtube.related({ video_id: "dQw4w9WgXcQ" });

// Playable / downloadable stream URLs
await client.youtube.streams({ video_id: "dQw4w9WgXcQ" });

// Channels
await client.youtube.channelSearch({ query: "mkbhd" });
await client.youtube.channel({ channel_id: "@mkbhd" }); // id, @handle, or URL
await client.youtube.channelVideos({ channel_id: "UC..." });
await client.youtube.channelShorts({ channel_id: "UC..." });
await client.youtube.channelCommunity({ channel_id: "UC..." });
await client.youtube.channelResolve({ channel: "@mkbhd" }); // handle/URL -> id

// One community post (text, author, likes, images, comments_cursor) and its comments
await client.youtube.communityPost({ post_id: "Ugkx_PqHZYEoCCP7e8WIOrh-1HCvtKoFMzVp" });
await client.youtube.communityPostComments({ post_id: "Ugkx_PqHZYEoCCP7e8WIOrh-1HCvtKoFMzVp" });
```

### Reddit

Every Reddit endpoint costs 1 credit.

`search()` takes only `query` and `cursor` — there is no result-type or sort
filter, so anything else is dropped server-side. `searchComments()` does sort
(`RELEVANCE`, `HOT`, `TOP` or `NEW`). It returns
`data.results` with `next_cursor` and `has_more`. `post()` returns a flat post
object under `data` and carries no comments; use `postComments()` for those.
The subreddit and user feeds return `data.posts`.

```typescript
// Search posts
await client.reddit.search({ query: "typescript", cursor: "..." });

// Search-as-you-type suggestions
await client.reddit.searchSuggestions({ query: "python" });

// Post detail (by post_id or url)
await client.reddit.post({ post_id: "t3_1v6ngaf" });
await client.reddit.post({ url: "https://reddit.com/r/typescript/comments/abc123" });

// Post comments and threaded replies
await client.reddit.postComments({ post_id: "t3_1v6ngaf", sort: "TOP" });
await client.reddit.commentReplies({
  post_id: "t3_1v6ngaf",
  cursor: "...",            // reply_cursor from a comment
});

// Subreddit info and feed
await client.reddit.subreddit({ subreddit: "AskReddit" });
await client.reddit.subredditPosts({ subreddit: "AskReddit", sort: "HOT" });

// Redditor profile, posts, and comments
await client.reddit.user({ username: "spez" });
await client.reddit.userPosts({ username: "spez", sort: "NEW" });
await client.reddit.userComments({ username: "spez" });

// Site-wide popular feed and trending searches
await client.reddit.popular();
await client.reddit.trending();

// Comment search (each result carries its post and subreddit) and subreddit search
await client.reddit.searchComments({ query: "web scraping api", sort: "NEW" });
await client.reddit.searchSubreddits({ query: "web scraping" });
```

### X

```typescript
// Search tweets and people
await client.x.search({ search: "artificial intelligence", search_type: "Latest" });

// Tweet detail, comments, and retweeters
await client.x.tweet({ tweet_id: "1808168603721650364" });
await client.x.tweetComments({ tweet_id: "1808168603721650364", rank: "top" });
await client.x.tweetRetweeters({ tweet_id: "1808168603721650364" });

// User profile and feeds
await client.x.user({ screen_name: "elonmusk" });
await client.x.userTweets({ screen_name: "elonmusk" });
await client.x.userReplies({ screen_name: "elonmusk" });
await client.x.userMedia({ screen_name: "elonmusk" });
await client.x.userFollowers({ screen_name: "elonmusk" });
await client.x.userFollowings({ screen_name: "elonmusk" });

// Trending topics
await client.x.trending({ country: "UnitedStates" });

// Communities: search, details (rules, member count), and posts
await client.x.searchCommunities({ keyword: "crypto" });
await client.x.community({ community_id: "1508567430188126209" });
await client.x.communityTweets({ community_id: "1508567430188126209", ranking: "Recency" });
```

Every X endpoint costs 1 credit.

### LinkedIn

```typescript
// Person profile, about, and posts. A handle or a full LinkedIn URL works
// anywhere a reference is taken.
await client.linkedin.person({ username: "williamhgates" });
await client.linkedin.personAbout({ url: "https://www.linkedin.com/in/williamhgates/" });
await client.linkedin.personPosts({ username: "williamhgates" });

// Company profile and posts
await client.linkedin.company({ company: "microsoft" });
await client.linkedin.companyPosts({ company: "microsoft" });

// Jobs: search, then pull detail for one listing
await client.linkedin.searchJobs({ search: "software engineer", location: "United States" });
await client.linkedin.job({ job_id: "4415427228" });

// A post and its comments (10 per page)
await client.linkedin.post({ post_id: "7488618410256523265" });
await client.linkedin.postComments({ post_id: "7488618410256523265", page: 1 });
```

Credit cost varies by endpoint: `job` costs 30; `personPosts`, `companyPosts`,
`searchJobs` and `postComments` cost 10 per page; `person`, `personAbout`,
`company` and `post` cost 1.

> **Retired endpoints.** The LinkedIn data behind `personContact`,
> `companyPeople`, `companyJobs`, `searchPeople` and `searchPosts` is no longer
> available. They remain callable but always return HTTP 410 and are never
> billed. `company()` returns `featured_employees` (a small sample of staff), and
> `searchJobs()` with a company name substitutes for `companyJobs()`.

`personPosts`, `companyPosts` and `searchJobs` paginate: pass the previous
response's `next_cursor` as `cursor` to fetch the next page. `personPosts` also
takes `type` (`"posts"`, `"comments"` or `"reactions"`) to pick the feed.
`postComments` pages with a 1-based `page` instead.

### TikTok

```typescript
// User profile
await client.tiktok.profile({ username: "testuser" });

// User posts
await client.tiktok.userPosts({ sec_user_id: "abc123", count: 30 });

// Video details
await client.tiktok.video({ video_id: "vid123" });

// Video transcript: timestamped segments and full text (video_id or url;
// optional 2-letter language). Caption-less videos return available: false.
await client.tiktok.videoTranscript({ video_id: "7609177768793787679" });

// Video comments
await client.tiktok.videoComments({ video_id: "vid123", count: 20 });

// Comment replies
await client.tiktok.commentReplies({ video_id: "vid123", comment_id: "c456" });

// Search videos (sort_type: '0' = relevance, '1' = most likes)
await client.tiktok.searchVideos({ keyword: "dance", sort_type: "1" });

// Search users
await client.tiktok.searchUsers({ keyword: "cooking" });

// Hashtag info
await client.tiktok.hashtag({ hashtag_name: "fyp" });

// Hashtag videos
await client.tiktok.hashtagVideos({ hashtag_id: "h789", count: 30 });

// User followers
await client.tiktok.userFollowers({ sec_user_id: "abc123" });

// User followings
await client.tiktok.userFollowings({ sec_user_id: "abc123" });

// Trending searches and a sample of trending videos (about 6 per call)
await client.tiktok.trendingSearches();
await client.tiktok.trendingVideos();

// Search autocomplete
await client.tiktok.searchSuggestions({ keyword: "cooking" });

// Sounds: detail, videos using a sound, search, Top 50 / Viral 50 chart
await client.tiktok.music({ music_id: "7364498342501435408" });
await client.tiktok.musicVideos({ music_id: "7364498342501435408" });
await client.tiktok.searchMusic({ keyword: "espresso" });
await client.tiktok.musicChart({ chart: "viral" });

// Similar creators, playlists and the videos in one
await client.tiktok.userSimilar({ sec_user_id: "abc123" });
await client.tiktok.userPlaylists({ sec_user_id: "abc123" });
await client.tiktok.playlistVideos({ playlist_id: "7596415294902389534" });

// Live status and account region (region also returns sec_user_id)
await client.tiktok.userLive({ username: "mrbeast" });
await client.tiktok.userRegion({ username: "mrbeast" });
```

Every TikTok endpoint costs 1 credit. The trending, sound, similar, playlist,
live and region endpoints return TikTok's raw payload: large numeric ids can
lose precision when parsed as JSON numbers, so use the string forms (`id_str`,
`sec_uid`, `sec_user_id`). `trendingVideos()` returns about 6 videos per call
whatever `count` is set to, and `musicVideos()` ignores `count` (about 14 per
page). Search suggestions can be empty for long-tail keywords and still bill.
An unknown username is a billed 404 on `userLive()` and an unbilled 404 on
`userRegion()`.

### TikTok Shop

Every TikTok Shop endpoint costs 1 credit. Two limits to design around:

- `product()` resolves only about 44% of the product ids returned by `search()`.
  TikTok Shop has no detail data for the rest, so an HTTP 404 is a normal outcome, not an
  error — skip the item instead of retrying. Search to product is not a reliable
  pipeline. `product()` **throws** `NotFoundError` on that 404 (there is no `data`
  field in the body to test), so a loop over search ids must catch it:

  ```typescript
  import { NotFoundError } from "scavio";

  for (const productId of productIds) {
    try {
      const detail = await client.tiktokShop.product({ product_id: productId });
    } catch (e) {
      if (e instanceof NotFoundError) continue; // no detail data; skip
      throw e;
    }
  }
  ```

  `productReviews()` often works for ids `product()` cannot resolve: of 8 such ids
  tested, 8 returned HTTP 200 and 7 carried at least one review, so it is a useful
  fallback source of product detail.
- `product()` does not return a price; TikTok masks it on the product page. Exact
  prices come from `search()`, `shopProducts()`, and `categoryProducts()`.

```typescript
// Search products (US catalog, exact prices, cursor pagination)
await client.tiktokShop.search({ search: "phone case" });

// Keyword suggestions (8 regions)
await client.tiktokShop.searchSuggestions({ search: "wireless", region: "US" });

// Product detail (no price; a 404 is normal, see above)
await client.tiktokShop.product({ product_id: "1732293553906094315" });

// Product reviews (up to 200 per call)
await client.tiktokShop.productReviews({
  product_id: "1732293553906094315",
  page_size: 200,
  sort: "relevant",
});

// Category tree (28 top-level, 240 nodes)
await client.tiktokShop.categories();

// Products in a category (US and GB only)
await client.tiktokShop.categoryProducts({ category_id: "601450" });

// A shop's catalog, 30 per page
await client.tiktokShop.shopProducts({ shop_id: "7495514739648989419" });

// Resolve any TikTok Shop URL or share link to a product_id / shop_id
await client.tiktokShop.resolve({ url: "https://vt.tiktok.com/ZT2AHoGsE/" });
```

### Instagram

20 endpoints. Typical credit cost per call:

| Credits | Methods |
|---|---|
| 1 | `profile`, `musicPosts` (per page), `userReels`, `userTagged` (2 the first time a username is looked up) |
| 2 | `userPosts`, `userStories`, `post`, `postComments`, `commentReplies`, `searchUsers`, `searchHashtags`, `userFollowers`, `userFollowings`, `userHighlights`, `highlightStories`, `searchReels`, `searchMusic`, `searchLocations`, `userSimilar`, `postLikers` |
| 8 | `searchUsers` / `searchHashtags` when a `cursor` is sent |

A request can cost up to 10 when it needs extra work; `credits_used` in the
response is the exact charge.

```typescript
// User profile
await client.instagram.profile({ username: "instagram" });

// User posts / reels / tagged
await client.instagram.userPosts({ username: "instagram", count: 12 });
await client.instagram.userReels({ username: "instagram" });
await client.instagram.userTagged({ username: "instagram" });

// User stories, highlights and the stories saved in one highlight
await client.instagram.userStories({ username: "instagram" });
await client.instagram.userHighlights({ username: "natgeo" });
await client.instagram.highlightStories({ highlight_id: "highlight:18149897764550869" });

// Post detail (by url, media_id, or shortcode) and who liked it
await client.instagram.post({ shortcode: "DUajw4YkorV" });
await client.instagram.postLikers({ shortcode: "DUajw4YkorV" });

// Post comments and replies
await client.instagram.postComments({ shortcode: "DUajw4YkorV", sort_order: "newest" });
await client.instagram.commentReplies({ media_id: "123", comment_id: "456" });

// Search users, hashtags, Reels and places
await client.instagram.searchUsers({ keyword: "justin" });
await client.instagram.searchHashtags({ keyword: "fashion" });
await client.instagram.searchReels({ keyword: "latte art" });
await client.instagram.searchLocations({ keyword: "central park" });

// Audio: find a track, then the Reels that use it
await client.instagram.searchMusic({ keyword: "espresso" });
await client.instagram.musicPosts({ music_id: "1747512212697470" });

// Followers / followings / similar accounts
await client.instagram.userFollowers({ username: "instagram", count: 50 });
await client.instagram.userFollowings({ username: "instagram" });
await client.instagram.userSimilar({ username: "mrbeast" });
```

### Threads

Six endpoints, and the credit cost is a function of the body: **2 credits when
you address a user by `user_id`, 4 when you address them by `username`.** A
handle needs an extra lookup, so it costs a second call. Only `profile`,
`userPosts` and `userReplies` are username-keyed; `post`, `postComments` and
`searchUsers` always cost 2.

```typescript
// Resolve the handle once, then stay on the cheap path
const found = await client.threads.searchUsers({ query: "zuck" });

await client.threads.profile({ user_id: "63625256886" });
await client.threads.userPosts({ user_id: "63625256886", cursor });
await client.threads.userReplies({ user_id: "63625256886" });
await client.threads.post({ url: "https://www.threads.net/@zuck/post/..." });
await client.threads.postComments({ post_id: "3141..." });
```

There is no Threads content search — `searchUsers` is people search and it is
the only search Threads exposes. Missing or conflicting identifiers return 422,
not 400; no match returns 404.

### Kuaishou

Fourteen endpoints, priced **per endpoint** rather than flat: `videosBatch`
costs 40, `profile` and the four `search*` methods cost 10, `video` costs 2, and
everything else costs 1.

```typescript
await client.kuaishou.userResolve({ share_link: "https://v.kuaishou.com/..." }); // 1
await client.kuaishou.userPosts({ user_id: "3xabc..." });                // 1
await client.kuaishou.tagFeed({ tag: "美食" });                           // 1
await client.kuaishou.video({ photo_id: "3xdef..." });                   // 2
await client.kuaishou.searchVideos({ keyword: "coffee" });               // 10
await client.kuaishou.videosBatch({ photo_ids: ["3xdef...", "3xghi..."] }); // 40
```

`videosBatch` costs 40 whether you send 1 id or 20, so fill the batch. If all
you have is a share link, `userResolve()` turns it into a user id for 1 credit
rather than paying 10 for `profile()`. Missing identifiers return 422.

### eBay

```typescript
await client.ebay.search({ query: "airpods pro", sold: true, per_page: 120 });
await client.ebay.search({ seller: "musicmagpie" });  // no keyword needed
await client.ebay.product({ item_id: "126543210987" });
await client.ebay.seller({ seller: "musicmagpie" });
```

1 credit per call. `sold: true` searches completed listings that actually sold —
the price-research view; eBay publishes no headline count there, so
`total_results` comes back null. `per_page` accepts only 60, 120 or 240. `seller`
is a profile endpoint and cannot enumerate a catalogue — page a seller's
inventory through `search({ seller })` instead.

### Target

```typescript
await client.target.search({ keyword: "office chair", store_id: "1234" });
await client.target.category({ category_id: "5xtg6" });
await client.target.product({ tcin: "82291396" });
await client.target.reviews({ tcin: "82291396" });
// In-store stock at every Target near a ZIP (new in 0.27.0)
await client.target.availability({ tcin: "85978609", zip: "79407" });
```

`store_id` on search, category, product and reviews sets the store for prices.
`availability` is the in-store stock call: per store it returns units,
in-store, pickup, curbside and ship-to-store status, distance, address and hours
(up to 20 stores; pass `store_id` to keep one). About 3s.

1 credit per call, but these are the slowest endpoints in the SDK: product about
4s, search about 9s, category about 37s, reviews about 40s. Raise `timeout`
accordingly. `reviews` returns at most 8 review bodies whatever `review_count`
says, and `limit` only trims — there is no paging. `seller_*` is null on
first-party stock, which means "sold by Target"; only Target Plus marketplace
listings name a vendor.

### Home Depot

```typescript
await client.homeDepot.search({ query: "cordless drill", page: 2 });
await client.homeDepot.product({ item_id: "313159056" });
await client.homeDepot.reviews({ item_id: "313159056", page: 2 });
await client.homeDepot.stores({ query: "98101", limit: 5 });
await client.homeDepot.availability({ item_id: "313159056", store_id: "4702", zip: "98101" });
await client.homeDepot.shipping({ item_id: "313159056", zip: "98101", quantity: 2 });
```

US (homedepot.com, the default): 2 credits per call, `shipping` 4. Search page size is fixed
at 12, so paging is the only way to read further; reviews are 30 per page and a
page past `total_pages` is a 404. `product` carries only a 10-review preview —
`reviews` is the paginated surface.

#### Home Depot Canada

Home Depot Canada (homedepot.ca, The Home Depot's Canadian store: 182 stores in
10 provinces): pass `country: "ca"` to `search`, `product`, `reviews`, `stores`
and `availability`; `category`, `categories`, `stock`, `store` and
`suggestions` are Home Depot Canada only and need no country. `shipping` is US
only (`country: "ca"` is a 400, not charged). 1 credit per call on every Canada call. Prices
in CAD as Home Depot Canada gives them; `language: "fr"` returns French names
and links with the same ids and prices. Home Depot Canada has no public API.
See the [Home Depot API page](https://scavio.dev/homedepot-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

```typescript
// Priced at one store: every product carries store_units and aisle / bay.
await client.homeDepot.search({ query: "cordless drill", country: "ca", store_id: "7080" });
// price = that store's price (price_source "store"), online_price beside it.
await client.homeDepot.product({ item_id: "1000112108", country: "ca", store_id: "7128" });
// One item at one store: the store's price, exact units, aisle and bay.
await client.homeDepot.availability({ item_id: "1001769719", store_id: "7076", country: "ca" });
await client.homeDepot.stores({ query: "M5V 2T6", country: "ca" });
// Exact units at every store near a postal code or city, no prices.
await client.homeDepot.stock({ item_id: "1001769719", location: "H3B 1A1" });
await client.homeDepot.categories({ depth: 2 });
await client.homeDepot.category({ category_id: "661103", store_id: "7128", sort_by: "price_low" });
await client.homeDepot.store({ store_id: "7076" });
await client.homeDepot.suggestions({ query: "christ" });
```

Captured 2026-11-25: the 2-inch x 4-inch x 8-ft SPF Premium Stud (1000112108)
at store 7128 (ST-HENRI, QC) at 4.14 CAD with 2858 units in aisle 19, bay 001,
next to an `online_price` of 6.58. Prices can differ by store (lumber does; the
tools, Christmas tree and fridge sampled had one price everywhere), and the
online price can differ from a store's price. Search takes `store_id` (default
store 7274; `data.store` says which), `page_size` 1-40, the sorts
`best_match`, `price_low`, `price_high` and `top_rated` (`top_sellers` is a 400
for Canada), facet `filters` from `include_facets`, and `deals`
(`special_buy`, `new_lower_price`, `savings`); with `category_id` or `deals`
the query is optional. `reviews` returns the first 8 reviews per language and
the first page of questions (page 2 is a 400; no reviewer names). When Home
Depot Canada has no store record for an item that exists, `product` returns the
online price with `store_price_returned: false`, and `availability` and `stock`
answer an unbilled 502. Not available for Canada: UPC or barcodes (Home Depot Canada shows none),
structured sale end dates (the price badge and Home Depot's promotion text
only), delivery quotes, the flyer, cart or checkout, price history (poll and
store the answers). For the same item at other Canadian retailers use
`client.canadianTire`, `client.walmart` (`domain: "ca"`) and `client.amazon`
(`country: "ca"`); match on brand and model.

### Zillow

```typescript
await client.zillow.search({
  location: "Austin, TX",
  listing_status: "for_rent",
  min_price: 1500,        // MONTHLY RENT on for_rent
  max_price: 3000,
});
await client.zillow.property({ zpid: "29433327" });
await client.zillow.agentReviews({ screen_name: "jane-doe" });
```

1 credit per call. A bare ZIP works on its own but cannot be combined with a
filter or a sort — Zillow then geolocates the request and answers about another
city, so pass the city name whenever you filter. On `listing_status: "for_rent"`,
`min_price`/`max_price` mean monthly rent. `agentReviews` addresses an agent
profile, not a property, and returns the five reviews Zillow server-renders
(`total_review_count` is the real total). An unresolvable region is a 404.

### Redfin

```typescript
await client.redfin.search({ location: "https://www.redfin.com/city/30749/TX/Austin" });
await client.redfin.search({ region_id: 30749, region_type: 6 });  // 6 = city
await client.redfin.property({ property_id: "185301234" });
await client.redfin.market({ region_id: 30749, region_type: 6 });
```

1 credit per call. **City names are not accepted** on `location` — pass a
redfin.com region URL (`/city/`, `/neighborhood/`, `/county/`, `/zipcode/`) or
`region_id` plus `region_type`, which must be sent together. `region_id` is not
a ZIP code. `sold_within_days` is only valid with `listing_status: "sold"`.
`days_on_market` is always null in the response — do not build on it.

### [Michael Kors](https://scavio.dev/michaelkors-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Michael Kors' own shops (michaelkors.com and its country shops):
handbags, wallets, watches, jewelry, shoes, clothing and the outlet
section. Scavio fetches the public page on request. `country` and
`language` pick the shop: `us` (the default, USD; `language` `en`, the
default, or `es`), `ca` (CAD; `language` `en`, the default, or `fr`),
`gb` (GBP, English), `de` (EUR, German) or `fr` (EUR, French), each in
its own language and currency. `search` takes the words typed into the
site's search box (`query`) and gives 12 rows a page by default
(`page_size` 1 to 48, `page` up to 100) with the site's total and page
count: the style and color id (`id`), the style id, name, the line
Michael Kors names on the item (`brand_line`: Michael Kors Collection,
MICHAEL Michael Kors, Michael Kors Outlet, Michael Kors), link, image,
the price as shown (`price`, the lowest when the site shows a range
across colors or sizes, `price_max` the highest, `price_text` the
site's own text), the price it shows struck through (`was_price`,
`was_price_text`), its own discount text (`discount_text`), its offer
callouts (`promotions`, returned as shown; an extra reduction they name
is not applied to `price`) and the other colors of the style. The
answer carries the site's filters with counts (`facets`: color,
category, size, gender, bag group and more) and the sorts the shop
offers (`sorts`). Send `filters` as `{ facet id: value or [values] }`
from `facets[].id` and `facets[].options[].value`, exactly as returned
(e.g. `{ color_family_label: "Black" }`; up to 6 facets and 10 values
each; several values of one facet match any of them); a value the site
did not apply comes back in `unmatched_filters`. `price_min` /
`price_max` bound the price in the shop's currency. The sorts differ by
shop: `relevance` (the default, the site's own order) everywhere,
`featured`, `new_arrivals`, `price_asc`, `price_desc` and `top_rated`
on `us` and `ca`, `best_matches`, `featured`, `new_arrivals`,
`price_asc` and `price_desc` on `de` and `fr`, `best_matches`,
`featured`, `price_asc` and `price_desc` on `gb`. `category` is served
on the `us` and `ca` shops only (for `gb`, `de` and `fr` use
`search`): by a category link on www.michaelkors.com (`url`, read on
the `us` shop in English, e.g. https://www.michaelkors.com/sale/) or by
a category id (`id`, `category_id` of an earlier answer, e.g.
`womens-crossbody-bags`; the same ids serve both shops in every
language, so send `id` with `country` and `language` for `us` in
Spanish and for `ca`), it gives the same rows, filters and sorts with
the category's id and title; a category the shop does not have is a
charged 404. `product` by `id` (`items[].id` of `search` or
`category`, e.g. `35S5SV6T7B_1596`, a style id or a variant id) or by a
product link (`url`; its country, language and selected color are read
from it) gives the name, line, the price as shown, the struck-through
price and the site's discount figure (`discount_percent`), the site's
availability flags and messages, every color and size with the site's
`selectable` and `in_stock` flags, the UPC once a variant is chosen
(send `color` and `size`, ids from `colors[].id` and `sizes[].id`; a
shoe size such as 7.5 is accepted too; a choice the site did not select
comes back in `unmatched`), the offer callouts, the item's details
(materials, measurements), images and the review rating with its
count; a product the shop does not have is a charged 404.
`store_pickup_offered` is the site's own flag that it offers store
pickup for the item; no store stock is returned. Prices are as shown by
Michael Kors in the shop's currency; savings are never computed. Not
offered: store stock, store locations, review text, search
suggestions, the category tree, categories on `gb`, `de` and `fr`, and
other countries. 3 endpoints on `client.michaelkors` (new in 0.126.0;
not `client.michaels`, the Michaels craft stores): `search`,
`category`, `product`. Michael Kors is a trademark of its owner; Scavio
is not affiliated with Michael Kors. See the
[docs](https://scavio.dev/docs/michaelkors-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 10 s (the `gb`, `de` and `fr` shops up to
  20 s): the request timeout is raised to at least 60 s
  (`MICHAELKORS_TIMEOUT`); a longer one is never lowered.

```typescript
const mk = client.michaelkors;
const found = ((await mk.search({ query: "crossbody", sort: "price_asc" })) as any).data;
console.log(found.total, found.total_pages, found.has_more, found.sorts);
for (const i of found.items) {
  console.log(i.id, i.name, i.brand_line, i.price, i.price_max, i.was_price, i.discount_text, i.promotions);
}
console.log(found.facets.map((f: any) => [f.id, f.name, f.options.map((o: any) => o.value)]));
const bags = ((await mk.category({
  url: "https://www.michaelkors.com/women/handbags/crossbody-bags/",
  filters: { color_family_label: "Black" },
})) as any).data;
console.log(bags.category_id, bags.title, bags.total, bags.unmatched_filters);
const caFr = ((await mk.category({ id: "womens-crossbody-bags", country: "ca", language: "fr" })) as any).data;
const uk = ((await mk.search({ query: "tote", country: "gb" })) as any).data;
const tote = ((await mk.product({ id: "35S5SV6T7B_1596" })) as any).data.product;
console.log(tote.name, tote.brand_line, tote.upc, tote.price, tote.was_price, tote.discount_percent);
console.log(tote.available, tote.store_pickup_offered, tote.rating, tote.promotions, tote.details);
console.log(tote.colors.map((c: any) => [c.id, c.name, c.selectable, c.in_stock]));
```

Captured on December 12, 2026 on the US shop: "crossbody", lowest
price first, had a site total of 255 over 22 pages and 12 rows on the
first page, led by the Jet Set Small Signature Logo Camera Crossbody
Bag (MICHAEL Michael Kors) at $47.40 against a struck-through $159.50,
the site's discount text "70% OFF" and the callout "EXTRA 40% OFF
PRICE AS MARKED"; the answer listed 4 filters (color with 13 options,
category, size, gender) and 6 sorts. The women's crossbody bags link
with the color filter Black answered category id
`womens-crossbody-bags`, the title "Women's Black Crossbody Bags" and
35 items over 3 pages, the first the Nolita Large Suede Bucket Bag at
$101.40 to $359.50 ("Up to 71% OFF"). Product 35S5SV6T7B_1596, the
Voyager Large Color-Block Signature Logo Tote Bag (Michael Kors
Outlet), read $95.20 against $398.00 with the site's discount figure
76, available, store pickup offered, UPC 197853432161 for the selected
color, 4 colors all selectable and in stock, 2 offer callouts, 10
detail lines and 4.8 stars from 937 reviews. Failed calls and refused
inputs are not charged; a not-found is charged.

### [Jellycat](https://scavio.dev/jellycat-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Jellycat's own stores: soft toys and plush (Bashful bunnies, bears,
dragons), Amuseables, baby toys, bags, books and gifts. Scavio fetches
the public page on request. `country` picks the store: `us` (the
default, us.jellycat.com, USD; it also serves Canada), `gb`
(jellycat.com, GBP), `eu` (eu.jellycat.com, EUR, English), `de` (EUR,
German), `fr` (EUR, French) or `kr` (KRW, Korean). Each store has its
own catalog and its own product ids: an id from one store is not valid
in another, so send it with the same `country`. A link's store is read
from it (a `country` that disagrees is refused). `search` takes the
words typed into the store's search box (`query`; in the store's
language works best, e.g. `hase` on `de`) and gives 16 cards a page
(`page` up to 100) with the store's result count (`total`,
`total_pages`): the store's product id (`id`), name, link, image, the
price as shown (`price`, the lowest when the card shows a range across
sizes, `price_max` the highest, `price_text` the store's own text), the
store's struck-through and recommended prices when it shows them
(`was_price`, `rrp_price`), and the card's button as `state`
(`available`, `unavailable` or `retired`, the button the store itself
labels Retired) with its label as shown (`state_text`). `sort` is
`default` (the store's own order; `relevance` and `featured` are read
as `default`), `price_asc`, `price_desc`, `name_asc` or `name_desc`.
`category` by a `path` (`categories[].path` or `children[].path` of
`categories`, e.g. `animals/bears`, `amuseables`,
`collections/best-sellers`) or a listing link (`url`) gives the same
cards, 24 a page, with the listing's title and `has_more` (the store
shows no total on its listings); a path the store does not have is a
charged 404. `categories` gives the store's own menu in its language:
groups and their listings, each with the path to send to `category`.
`product` by `id` or `url` gives the name, the price, SKU and GTIN of
the size the page shows first (`selected_size`), its `in_stock` and
`purchasable` flags, the page's button (`state`, `state_text`,
`retired`) and offer status (`availability`: InStock, OutOfStock or
Discontinued), every size with its code, its `options`, the store's own
status for it (e.g. Live or Retired), dimensions, sitting height and
release date, the product facts the store lists (`details`: materials,
filling, age, care, safety, book facts), categories, breadcrumbs,
images, the rating with its count and the page's first 5 reviews; a
product the store does not have is a charged 404. `variant` takes the
product `id` and one size's `options` (`sizes[].options` of the product
answer, e.g. `{ "140": "324" }`, up to 5 pairs) and gives that size's
price, SKU, GTIN, `in_stock` and `purchasable` flags and the store's
message; it never adds anything to a bag, and a size choice the store
does not offer is a charged 404. `reviews` by `id` or `url` gives the
reviews the product page shows, 5 a page (`page` up to 500), newest
first, with the store's average and review count and each review's
stars, title, text and date; reviewer names are not returned. Prices
are as shown by Jellycat in the store's currency (US prices before
sales tax, the other stores with VAT included as they show them);
savings are never computed. Not offered: search suggestions, store
stock and store locations, personalisation choices, other sorts, and
Canada as its own store. 6 endpoints on `client.jellycat` (new in
0.126.0; not `client.jcpenney`): `search`, `category`, `categories`,
`product`, `variant`, `reviews`. Jellycat is a trademark of its owner;
Scavio is not affiliated with Jellycat. See the
[docs](https://scavio.dev/docs/jellycat-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 8 s: the request timeout is raised to at
  least 60 s (`JELLYCAT_TIMEOUT`); a longer one is never lowered.

```typescript
const jc = client.jellycat;
const found = ((await jc.search({ query: "bunny" })) as any).data;
console.log(found.total, found.total_pages, found.has_more, found.sorts);
for (const i of found.items) console.log(i.id, i.name, i.price, i.price_max, i.state, i.state_text);
const bears = ((await jc.category({ path: "animals/bears", sort: "price_asc" })) as any).data;
console.log(bears.title, bears.count, bears.has_more);
const menu = ((await jc.categories()) as any).data;
console.log(menu.categories.map((c: any) => [c.name, c.children.map((k: any) => k.path)]));
const bunny = ((await jc.product({ id: "303" })) as any).data.product;
console.log(bunny.name, bunny.sku, bunny.gtin, bunny.price, bunny.selected_size, bunny.in_stock, bunny.rating);
console.log(bunny.sizes.map((s: any) => [s.name, s.sku, s.options, s.status, s.sitting_height]));
const large = ((await jc.variant({ id: "303", options: { "140": "324" } })) as any).data.variant;
console.log(large.sku, large.gtin, large.price, large.in_stock, large.message);
const page = ((await jc.reviews({ id: "1288", page: 2 })) as any).data;
console.log(page.name, page.rating, page.total_pages, page.reviews.map((r: any) => [r.rating, r.title, r.date]));
const uk = ((await jc.search({ query: "bear", country: "gb" })) as any).data;
```

Captured on December 12, 2026 on the US store: "bunny" had a store
total of 498 over 32 pages and 16 cards on the first page, led by the
Bashful Lemon Bunny at $18.00 to $28.00 USD with the button the store
labels Retired; the answer listed 5 sorts. The bears listing, lowest
price first, gave 24 cards with more to come, the first the Perry Polar
Bear at $13.00 to $48.50 USD and the second the Bartholomew Bear at
$23.00 to $150.00 USD (Add to Bag). The menu had 10 groups, from New to
Collections. Product 303, the Bashful Silver Bunny, showed the Medium
size first at $33.00 (SKU BAS3BS, GTIN 670983073997), in stock, with 6
sizes (Medium and Really Big Live, the other 4 Retired as the store
lists them), 5 stars from 80 reviews and the page's first 5 reviews.
Its Large size (options `{ "140": "324" }`) read $43.00, SKU BAL2BS,
GTIN 670983073980, not in stock, with the store's message "The selected
product combination is currently unavailable." Page 2 of the reviews
of product 1288, the Smudge Elephant, gave 5 reviews of 58 pages, 5
stars from 286 reviews. Failed calls and refused inputs are not
charged; a not-found is charged.

### [American Eagle & Aerie](https://scavio.dev/americaneagle-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

American Eagle and Aerie on their own site (ae.com, one store for both
brands): jeans, clothing, intimates, activewear and accessories. Scavio
fetches the public page on request. `country` and `language` pick the
market: `us` (the default, USD, English), `ca` (CAD; `language` `en`,
the default, or `fr`) or `mx` (MXN; `language` `es`, the default, or
`en`). Mexico has its own catalog: an id from another market can be a
charged 404 there. A link's market is read from it (a `country` or
`language` that disagrees is refused). Keyword search and search
suggestions are not offered: browse with `categories` and `category`
and narrow a listing with the site's filters and sorts. `product` by
`id` (one color of a style: `items[].id` of `category`, `colors[].id`
of `product` or the last part of a product link, e.g. `0117_6981_483`)
or by a product link (`url`) gives the name, brand, gender, color, the
price asked now (`price`) and the higher list price the site shows next
to a sale price (`list_price`), the lowest and highest current price
over the sizes (`price_range`), the site's clearance, sold-out,
coming-soon and online-only flags, its labels (`flags`, e.g. High
Stretch) and offer texts (`promotions`, returned as shown; they never
change a price here), description, details, materials, fit notes,
category, breadcrumbs, images, the style's other colors with their ids
(`colors`) and every size of the color (`sizes`) with its SKU, its own
price and list price, an online-only flag and the site's own online
stock level for the size as shown (`stock_status` `available`,
`few_left` for "Only a Few Left Online" or `sold_out`, with the site's
`stock_level` 0, 1 or 2); no unit counts are given. `size_count` and
`available_sizes` count the sizes and those not sold out. A product the
store does not have is a charged 404. `category` by a listing `id`
(`categories[].id` or `subcategories[].id`, e.g. `cat870009`) or a
listing link (`url`; its filter and sort are read from it) gives the
listing's name and brand, the site's total for the whole listing and
its first 30 items in the site's order (id, name, brand, link, price,
list price, flags, offer texts, image and the other colors); later
items are not offered and there is no page parameter, so narrow the
listing to reach them. `sort` is `featured` (the default, the site's
own order), `price_asc`, `price_desc`, `newest` or `online_exclusives`
(online-only items first). Send `filters` as a dict of `facets[].id` to
one value or a list of `facets[].options[].value`, exactly as returned
(e.g. `{"Color": "black"}`; up to 10 facets and 20 values each; several
values of one facet match any of them); a value the site did not apply
comes back in `unmatched_filters`. The answer carries the site's
filters with counts (`facets`: category, size, color, price, brand, fit
and more), the sorts, the sub-listings and the breadcrumbs; a listing
the store does not have is a charged 404. `categories` gives the main
menu of one brand (`brand` `ae`, American Eagle, the default, or
`aerie`): its sections and, under each, the links of its columns; an
entry with `listing` true has the id to send to `category`. Prices are
as shown by American Eagle in the market's currency; savings are never
computed. Not offered: keyword search, search suggestions, store pickup
and store stock, reviews, the international store, and items past the
first 30 of a listing. 3 endpoints on `client.americaneagle` (new in
0.126.0): `product`, `category`, `categories`. American Eagle and Aerie
are trademarks of their owner; Scavio is not affiliated with American
Eagle or Aerie. See the
[docs](https://scavio.dev/docs/americaneagle-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 12 s: the request timeout is raised to at
  least 60 s (`AMERICANEAGLE_TIMEOUT`); a longer one is never lowered.

```typescript
const ae = client.americaneagle;
const jean = ((await ae.product({ id: "0117_6981_483" })) as any).data;
console.log(jean.name, jean.brand, jean.color, jean.price, jean.list_price, jean.flags, jean.promotions);
console.log(jean.size_count, jean.available_sizes, jean.colors.map((c: any) => [c.id, c.name]));
for (const s of jean.sizes) console.log(s.size, s.sku, s.price, s.stock_status, s.online_only);
const clothing = ((await ae.category({ id: "cat870009", sort: "price_asc" })) as any).data;
console.log(clothing.name, clothing.total, clothing.count, clothing.sorts);
for (const i of clothing.items) console.log(i.id, i.name, i.brand, i.price, i.list_price);
console.log(clothing.facets.map((f: any) => [f.id, f.name, f.options.map((o: any) => o.value)]));
const black = ((await ae.category({ id: "cat870009", filters: { Color: "black" } })) as any).data;
console.log(black.total, black.unmatched_filters);
const menu = ((await ae.categories({ brand: "aerie" })) as any).data;
console.log(menu.count, menu.categories.map((c: any) => [c.name, c.children.map((k: any) => k.id)]));
const canada = ((await ae.product({ id: "0117_6981_483", country: "ca", language: "fr" })) as any).data;
```

Captured on December 12, 2026 on the US store: product 0117_6981_483,
the AE Slim Jean in Midnight Blue (brand AE, men's jeans), read $35.97
against a list price of $59.95 USD with the label High Stretch and the
offer text "Extra 10% off with Real Rewards credit card"; it had 40
sizes, 39 not sold out (size 26 X 30 shown as Only a Few Left Online
and online only, 30 X 34 Sold Out, the rest available, every size at
$35.97) and 6 colors of the style. The Aerie listing cat870009,
"Women's Clothing: Tops, Bottoms & Dresses", lowest price first, had a
site total of 1,233 and gave its first 30 items, led by the OFFLINE By
Aerie OG Cotton Legging at $11.98 against $29.95; the answer carried 5
filters (brand, category, size, price, color), 5 sorts and 7
sub-listings from Tops to Go-To Collection. The Aerie menu had 8
sections, from Gifts to Clearance, with 121 listings to send to
`category`. Failed calls and refused inputs are not charged; a
not-found is charged.

### [Scan](https://scavio.dev/scan-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Scan (www.scan.co.uk), the UK PC components and computer shop:
graphics cards, processors, motherboards, memory, storage, custom
gaming PCs, laptops, monitors, peripherals and pro audio. Scavio
fetches the public page on request. The UK store only, prices in GBP
including VAT as shown; there is no `country` option. `search`
takes the words typed into the store's search box (a keyword, an LN
code or a model number). Scan lists every match on one page, so one
request covers them all (`total_results`): `sort` (the store's own sort
menu: `featured`, the default and the store's own order, `price_asc`,
`price_desc`, `name_asc`, `name_desc`, `brand`), `brand` (one name or a
list of up to 10, as `brands[].name` shows them), `in_stock` and
`price_min` / `price_max` in GBP narrow that full list, and `page` (up
to 100) and `page_size` (up to 100, default 50) page through it; all of
this is applied by Scavio over the store's results, and `total` counts
what is left. Each row gives Scan's LN code (`id`), the short name and
full product line (`description`), link, image, brand, the price as
shown (`price`, `price_text`), the price Scan shows struck through next
to it with its own label (`was_price`, `was_price_label` Was or RRP;
`null` when it shows one price), Scan's stock line (`availability`: In
stock, Low stock, Pre order, Due 20th Dec, ETA 1-2 days) and its longer
wording (`availability_detail`), the store's in-stock flag
(`in_stock`), `built_to_order` for systems Scan builds to order, the
delivery day it shows (`delivery_estimate`) and its delivery line, the
star average and review count, key specifications and the store's own
tags (e.g. Christmas, Hot Seller, Refurbished). Every price field is
`null` when Scan shows no price for an item; Scan shows no unit
counts. The answer also carries the brands with their counts and, on
`search`, the store's matching category links with their paths.
`category` by `path` (the part of a listing link after /shop/, e.g.
`gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards`, a section
page ending in `/all`, or `todayonly`, the store's offers page) or by a
listing link (`url`) gives the same rows, sorts, narrowing and paging,
each row with the block of the page it sits in (`section`, counted in
`sections`). A path the store does not have, or a department page that
lists no products itself (e.g. `gaming`), is a charged 404. `product`
by `id` (an LN code, e.g. `LN156892`) or by a product link (`url`)
gives the price, struck-through price, stock line and in-stock flag as
shown, condition (new or refurbished), the delivery day, the order
cut-off line (`delivery_message`) and the delivery and in-store pickup
choices with their prices (`delivery_options`), manufacturer part
number (`mpn`) and barcode number (`gtin`), the breadcrumb with each
listing's path, star average and review count, tags, the model
variants with their prices, the full specification table (`specs`:
group, name, value), warranty terms, images and the items Scan shows as
frequently bought together with their prices. An unknown product is a
charged 404. `suggestions` gives what the store's search box shows as
words are typed: categories with their paths and the section above
each, and products with their LN codes, prices, struck-through prices,
in-stock flags and tags. Prices are as shown by Scan; savings are never
computed. Not offered: review texts, questions and answers, ex-VAT
prices, sorting by popularity, stock or discount, and brand shop
pages. 4 endpoints on `client.scan` (new in 0.126.0): `search`,
`category`, `product`, `suggestions`. Scan is a trademark of its
owner; Scavio is not affiliated with Scan. See the
[docs](https://scavio.dev/docs/scan-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 8 s: the request timeout is raised to at
  least 60 s (`SCAN_TIMEOUT`); a longer one is never lowered.

```typescript
const scan = client.scan;
const found = ((await scan.search({ query: "rtx 5070", sort: "price_asc", page_size: 20 })) as any).data;
console.log(found.total_results, found.total, found.total_pages, found.has_more);
for (const i of found.items) console.log(i.id, i.name, i.price, i.was_price, i.availability);
console.log(found.brands.map((b: any) => [b.name, b.count]), found.categories.map((c: any) => [c.name, c.path]));
const cards = ((await scan.category({
  path: "gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards",
  brand: ["ASUS", "MSI"],
  in_stock: true,
})) as any).data;
console.log(cards.page_title, cards.total, cards.sections.map((s: any) => [s.name, s.count]));
const deals = ((await scan.category({ path: "todayonly", sort: "price_desc" })) as any).data;
const card = ((await scan.product({ id: "LN156892" })) as any).data.product;
console.log(card.name, card.price, card.availability, card.delivery_estimate, card.mpn, card.gtin);
console.log(card.rating, card.review_count, card.warranty, card.delivery_options.map((o: any) => [o.name, o.price]));
console.log(card.specs.map((s: any) => [s.group, s.name, s.value]));
const hints = ((await scan.suggestions({ query: "rtx 5070" })) as any).data;
console.log(hints.categories.map((c: any) => c.path), hints.products.map((p: any) => p.id));
```

Captured on December 12, 2026: "rtx 5070", lowest price first, 20 a
page, had 110 results over 6 pages from 10 brands (ASUS 27, Scan 3XS
Systems 23, MSI 15) and 40 category links, led by the CORSAIR Hydro X
Series XG3 RGB Hybrid Graphics Card Water Block at £99.98 ("Due 4th
Jan"); the first card was the ASUS DUAL NVIDIA GeForce RTX 5050 8GB OC
at £389.99 against a Was price of £409.99, in stock. The listing
`gaming/gpu-nvidia-gaming/geforce-rtx-5070-graphics-cards`, the
store's own order, held 28 items over 2 pages of 20 from 7 brands, led
by the ASUS DUAL NVIDIA GeForce RTX 5070 OC 12GB at £819.98 (In stock,
delivery Tomorrow, 13 Dec, free delivery, 5 stars from 8 reviews,
tags Hot Seller and Christmas); 11 of the first 20 showed no price and
came back with no price and no stock line. Product LN156892, the ASUS
PRIME NVIDIA GeForce RTX 5070 OC Edition 12GB, read £879.98, In stock,
part number PRIME-RTX5070-O12G, barcode 4711387837825, 4.7 stars from
27 reviews, delivery Tomorrow, 13 Dec, two free choices (DPD delivery
and collection in store), 11 model variants, 33 spec rows, a 36-month
return-to-base warranty and one item bought together (the AMD Ryzen 7
9800X3D at £349.99). Suggestions for "rtx 5070" gave 24 categories and
26 products. Failed calls and refused inputs are not charged; a
not-found is charged.

### [LG](https://scavio.dev/lg-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

LG's own US shop (www.lg.com/us): TVs, monitors, laptops, home
appliances (washers, dryers, refrigerators, cooking, dishwashers) and
audio. Scavio fetches the public page on request. The US shop only,
prices in USD as shown; there is no `country` option. There is no
keyword search: browse with `categories` and `category`. `product`
takes a product's `path`, the part of its link after /us/ in two parts
(`items[].path` of `category` or `options[].path` of `product`, e.g.
`tvs/lg-oled48c6pua-oled-4k-tv`), or a product link (`url`); a bare SKU
is not a path. It gives the name and short name, SKU, UPC, brand,
category and breadcrumbs, the price LG asks now (`price`,
`price_text`), its MSRP figure (`msrp`) and the discount it shows
(`discount`), whether LG shows a price at all (`price_shown`; `price`
is `null` for a model LG points to retailers for, `retailers_only`),
whether it can be bought online (`buy_online`), LG's own stock code
(`stock_status`, e.g. `in_stock`, `out_of_stock`) with its stock
message, inventory type and backorder and in-transit flags, shown
without a ZIP code (LG says availability can differ by ZIP code),
whether LG sells it itself or another seller on its site does
(`sold_by` `LG` or `marketplace_seller`; no seller name is shown), the
model's other sizes or colors (`options`, each with its own price and
in-stock flag), the add-on services LG offers with it (`services` by
`type`: extended protection, installation, haul-away, TV setup and
more, each option with its price as shown and its term in months),
LG's outlet price when the page shows one (`open_box`), the products
inside a package or set (`package_items`), LG's member and rewards
texts, offer labels, the rating and review count, key features, the
spec table (`specs`: groups of name and value) and images. A page LG
does not have is a charged 404. `category` takes a listing's `path`
(one part, as `categories` gives it, e.g. `monitors`, `laptops`,
`refrigerators`, `washers`, `oled-tvs`) or a listing link (`url`) and
gives the listing's first 48 items in LG's own order (position, SKU,
name, brand, link, path, price as shown, availability, condition and
image) with its sub-listings and breadcrumbs. LG's listings take no
page, sort or filter here and give no total; a listing carries no MSRP
or discount, and its availability is the listing's own summary, which
can differ from the product page: use `product` for those. A path that
is not a product listing is a charged 404. `categories` gives LG's main
product menu: sections (Appliances, TV & Audio, Monitors & Laptops,
Smart Home), their groups and every listing under them with the path to
send to `category`. Prices are as shown by LG; savings are never
computed and member-only prices are never returned as a price. Not
offered: keyword search, items past the first 48 of a listing, listing
paging, sorts or filters, offer and collection pages, review texts (the
rating summary only), store or ZIP code stock, and other countries.
3 endpoints on `client.lg` (new in 0.126.0): `product`, `category`,
`categories`. LG is a trademark of its owner; Scavio is not affiliated
with LG. See the
[docs](https://scavio.dev/docs/lg-product?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 11 s: the request timeout is raised to at
  least 60 s (`LG_TIMEOUT`); a longer one is never lowered.

```typescript
const lg = client.lg;
const tv = ((await lg.product({ path: "tvs/lg-oled48c6pua-oled-4k-tv" })) as any).data;
console.log(tv.sku, tv.name, tv.upc, tv.price, tv.msrp, tv.discount);
console.log(tv.sold_by, tv.buy_online, tv.retailers_only, tv.stock_status, tv.store_pickup);
console.log(tv.rating, tv.review_count, tv.promotions);
for (const o of tv.options) console.log(o.label, o.sku, o.price, o.in_stock, o.selected);
for (const s of tv.services) console.log(s.type, s.options.map((o: any) => [o.name, o.price_text, o.term_months]));
console.log(tv.specs.map((g: any) => [g.group, g.items.length]));
const monitors = ((await lg.category({ path: "monitors" })) as any).data;
console.log(monitors.name, monitors.count, monitors.subcategories.map((s: any) => s.path));
for (const i of monitors.items) console.log(i.position, i.sku, i.name, i.price, i.availability);
const fridges = ((await lg.category({ url: "https://www.lg.com/us/refrigerators" })) as any).data;
const menu = ((await lg.categories()) as any).data;
for (const s of menu.categories)
  console.log(s.name, s.groups.map((g: any) => [g.name, g.children.map((c: any) => c.path)]));
```

Captured on December 12, 2026: product
`tvs/lg-oled48c6pua-oled-4k-tv`, the 48 Inch Class LG OLED evo AI C6 4K
Smart TV 2026 (SKU OLED48C6PUA, UPC 195174144428), read $1,199.99 with
no MSRP or discount shown and the offer label "Black Friday Price",
sold by LG, in stock (warehouse inventory, store pickup offered), 4.64
stars from 765 reviews; it listed 6 sizes from 42" at $1,099.99 to 83"
at $3,499.99 (the 83" not in stock), three extended protection plans
at $99.99, $129.99 and $149.99 for 1, 2 and 3 years, wall mounting
shown FREE against $99.99, 8 key features, 11 spec groups with 91 rows
and 12 images. The `monitors` listing gave its first 48 items in LG's
order, all in stock, from $94 to $2,499.98, led by the 39 Inch
UltraGear evo GX9 OLED gaming monitor at $1,599.99, with 7
sub-listings. The menu had 4 sections with 17 groups and 62 listings
under them. Failed calls and refused inputs are not charged; a
not-found is charged.

### [lululemon](https://scavio.dev/lululemon-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

lululemon's own shop (shop.lululemon.com, and www.lululemon.com.au for
Australia): yoga and running clothing, leggings, shoes and bags. Scavio
fetches the public page on request. `country` and `language` pick the
market: `us` (the default, USD, English), `ca` (CAD; `language` `en`,
the default, or `fr`) or `au` (AUD, English); the other lululemon
country sites are not offered. A link's market is read from it (a
`country` or `language` that disagrees is refused). `search` takes the
words a shopper types and gives 20 products a page (`page` 1 to 50) in
the site's order or one of its sorts, with the site's total and the
words it searched for when it corrected the spelling
(`corrected_query`); both are on page 1 only, later pages give the
items and `has_next_page`. No matching products is an answer with
`total` 0. There are no search filters: narrow by browsing a listing
with `category`. `category` by a listing `id` (the name and the id of a
listing link, as `categories`, `facets` or `breadcrumbs` give it, e.g.
`women-leggings/n1udsq`) or a listing link (`url`; its market, sort and
page are read from it) gives 40 items a page (`page` 1 to 50) with the
site's total for the whole listing, the site's refinements with counts
(`facets`: size, inseam, rise, fit, colour, collection, activity,
fabric and more), where each option's `id` is a listing of its own (the
listing narrowed by that option) to send back to `category`, the
applied options and the breadcrumbs. `sort` on both is `featured` (the
default: the site's own order, relevance for search), `new_arrivals`,
`top_rated`, `price_desc` or `price_asc`. An item is one product with
all its colors: `price_min` / `price_max` are the lowest and highest
price asked now over its colors, `list_price_min` / `list_price_max`
the same for the regular price, `on_sale` whether any color shows a
sale price, and `colors` lists each color with its own price, list
price and whether the site shows it available; `highlights` are the
site's own labels (e.g. Bestseller). A listing the store does not have
is a charged 404. `product` by `id` (`items[].id` of `search` or
`category`, the last part of a product link, e.g. `i4goprzy85`) or by a
product link (`url`; older links ending in `/_/prod<number>` are
refused: open the product on the site and send its link) gives the
name, category, breadcrumbs, gender, length, the price range asked now
and the list price range, the site's labels, every size x color (x
length) the site lists (`skus`) with its own price, list price, sale
and final-sale flags and the site's own online availability
(`available`, and `low_stock` with the site's own `low_stock_message`
when it shows only a few left); no unit counts are given.
`early_access_markdown` only flags a SKU with a members' early-access
price; that price is never returned. The answer also carries the colors
with their images, materials and care, the styles with their fabric,
features and fit text, the same product in other lengths
(`other_lengths`, each with its own id), the rating summary over all
reviews (`rating`: average, count, star distribution and the fit
rating) and the first reviews the product page shows (`reviews`:
rating, title, text, date, verified buyer, size bought, usual size and
fit; never reviewer names; `response` is lululemon's own reply). A
product the store does not have is a charged 404. `categories` gives
the main menu: its sections (New & Featured, Women, Men, Accessories,
Activity, We Made Too Much, Gifts) and their links; an entry with
`listing` true has the id to send to `category`. Prices are as shown by
lululemon in the market's currency: the price it asks now and the
higher list price it shows next to a sale price, such as a We Made Too
Much markdown; savings are never computed. Not offered: search filters,
reviews past the first ones a product page shows, store list and store
stock, back-in-stock notices, Like New, ordering and other countries.
4 endpoints on `client.lululemon` (new in 0.126.0): `search`,
`category`, `product`, `categories`. lululemon is a trademark of its
owner; Scavio is not affiliated with lululemon. See the
[docs](https://scavio.dev/docs/lululemon-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- Calls usually take 2 to 12 s: the request timeout is raised to at
  least 60 s (`LULULEMON_TIMEOUT`); a longer one is never lowered.

```typescript
const lulu = client.lululemon;
const bags = ((await lulu.search({ query: "belt bag" })) as any).data;
console.log(bags.total, bags.corrected_query, bags.has_next_page, bags.sorts);
for (const i of bags.items) console.log(i.id, i.name, i.price_min, i.price_max, i.on_sale);
const leggings = ((await lulu.category({ id: "women-leggings/n1udsq", sort: "price_asc" })) as any).data;
console.log(leggings.name, leggings.total, leggings.count, leggings.has_next_page);
for (const f of leggings.facets) console.log(f.name, f.options.map((o: any) => [o.label, o.id, o.count]));
const page2 = ((await lulu.category({ id: "women-leggings/n1udsq", sort: "price_asc", page: 2 })) as any).data;
const pant = ((await lulu.product({ id: "i4goprzy85" })) as any).data;
console.log(pant.name, pant.price_min, pant.price_max, pant.list_price_min, pant.on_sale);
console.log(pant.rating.average, pant.rating.count, pant.rating.fit);
for (const s of pant.skus)
  if (s.available) console.log(s.color, s.size, s.price, s.final_sale, s.low_stock_message);
console.log(pant.other_lengths.map((o: any) => [o.length, o.id]));
for (const r of pant.reviews.items) console.log(r.rating, r.title, r.fit, r.response);
const menu = ((await lulu.categories()) as any).data;
console.log(menu.count, menu.categories.map((c: any) => [c.name, c.children.map((k: any) => k.id)]));
const canada = ((await lulu.product({ id: "i4goprzy85", country: "ca", language: "fr" })) as any).data;
```

Captured on December 12, 2026 on the US store: the search "belt bag"
found 14 products on one page, led by the Everywhere Belt Bag 1.3L
*Evolve at $44 in 7 colors; the Fast and Free Running Belt read $24 to
$44 against a list price of $44 and the Mini Everywhere Belt Bag
Keychain $9 to $18 against $18. The listing women-leggings/n1udsq,
"Women's Leggings", lowest price first, had a site total of 98 and gave
its first 40 items, led by the lululemon Glow Up Super-High-Rise Tight
25" at $39 to $89 against a list price of $118, with 11 refinements
from Size to Climate. Product i4goprzy85, the lululemon Align High-Rise
Pant 25" (Leggings), read $49 to $98 against a list price of $98 to
$118 USD; it listed 460 size x color SKUs over 47 colors and 11 sizes,
87 of them available (9 shown as "Only a few left") and 387 marked
final sale, two other lengths (28" and 31"), a rating of 3.99 from
22,852 reviews with a fit rating of True to size, and the first 6
reviews, 4 of them with lululemon's reply. The menu had 7 sections,
from New & Featured to Gifts, with 203 links. Failed calls and refused
inputs are not charged; a not-found is charged.

### [Woot](https://scavio.dev/woot-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Woot (woot.com, the US daily deals shop): offers grouped into sales
(events) across Home & Kitchen, Electronics, Computers, Tools & Garden,
Sports & Outdoors and Grocery & Household, plus a Clearance page.
Scavio fetches the public page on request. US only, prices in USD as
shown; there is no `country` parameter. Keyword search does not exist
on Woot: browse with `category`, `events` and `event`. `offer` takes an
offer's `slug` (the last part of an offer link: `items[].slug` of
`category`, `event` or `clearance`, e.g.
`thrustmaster-sol-r1-flight-joystick-10`) or an offer link (`url`, on
any Woot site, shirt.woot.com included) and gives the title, the
category and the sale it belongs to (`event`), the price asked now
(`price`, and `price_max` when the items differ), the price Woot
labels "Reference Price" (`reference_price`) with the site's own
discount text (`discount`, e.g. "26% off"), every item of the offer
(color, size or model) with its ASIN, SKU, attributes, price,
reference price, discount text, quantity figure, availability,
warranty and the Amazon rating summary Woot shows for that ASIN, the
per-customer limit (`purchase_limit`), the condition and other
attributes, the sold-out state, the time left as Woot words it, the
shipping methods with the estimated delivery, shipping offers, the
Fulfilled by Amazon label, features, specs and images.
`available_quantity` and `items[].quantity` are the site's own quantity
figures: they never went above the purchase limit when checked, so
they are capped figures, not stock counts. An offer Woot does not have
is a charged 404. `event` takes a sale's `slug` (`events[].slug` of
`events`, or `event.slug` of an offer) or an event link (`url`) and
gives its title, teaser and end text (`ends`) and every offer tile in
the site's order with its price or price range, reference price,
discount text and sold-out flag; a tile that is a sale of its own has
`event_slug` instead of `slug` and no price: send it to `event`. An
event Woot does not have is a charged 404. `clearance` takes no
parameters and gives the first 24 clearance offers the page shows with
the site's total (later items are not offered: Clearance takes no
page), each with its price, Amazon rating summary, condition text and
the Fulfilled by Amazon label, plus the featured deal of the day
(`today`). `category` takes one of `home`, `electronics`, `computers`,
`tools`, `sport` or `grocery`, an optional `subcategory` (a slug as
`category` or `events` lists it in `subcategories`; `all`, the
default, is the whole category), a `sort` (`bestselling`, the default,
`discount`, `newest`, `price_asc` or `price_desc`) and a `page` (1 to
500) and gives 12 offers a page with the site's total and page count:
each offer's price and price range, reference price, conditions,
variant count, sold-out flag, end time (UTC) and the sale it belongs
to. A subcategory the category does not list is a charged 404 naming
the ones it does. `events` takes a `category` and gives the sales
running there now with their end times, the category's featured deal
of the day (`today`, with its rating for a single offer) and its
subcategories. Prices are as shown by Woot: the price asked now and the
price Woot labels "Reference Price", which Woot says may not be the
prevailing market price; savings are never computed. Not offered:
keyword search, clearance paging, the Shirt shop's listings, sales
stats, the forum and Q&A, and ordering. 5 endpoints on `client.woot` (new in 0.126.0): `offer`, `event`,
`clearance`, `category`, `events`. Woot is a trademark of its owner;
Scavio is not affiliated with Woot or Amazon. See the
[docs](https://scavio.dev/docs/woot-offer?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- `offer`, `event` and `clearance` usually take 2 to 18 s: the request
  timeout is raised to at least 60 s (`WOOT_TIMEOUT`).
- `category` and `events` usually take 8 to 40 s: the request timeout
  is raised to at least 150 s (`WOOT_LISTING_TIMEOUT`).
- A longer client timeout is never lowered.

```typescript
const woot = client.woot;
const deal = ((await woot.offer({ slug: "6pk-dove-men-care-invisible-dry-spray-150ml-3" })) as any).data;
console.log(deal.title, deal.price, deal.reference_price, deal.discount, deal.sold_out);
console.log(deal.purchase_limit, deal.available_quantity, deal.attributes, deal.time_left);
console.log(deal.event.slug, deal.shipping.map((s: any) => [s.method, s.estimated_delivery]));
for (const i of deal.items) console.log(i.asin, i.sku, i.price, i.quantity, i.available, i.rating);
const sale = ((await woot.event({ slug: "best-of-woot-22" })) as any).data;
console.log(sale.title, sale.ends, sale.count, sale.sold_out_count);
for (const t of sale.offers) console.log(t.slug ?? t.event_slug, t.title, t.price, t.reference_price);
const clearance = ((await woot.clearance()) as any).data;
console.log(clearance.total, clearance.count, clearance.today?.title, clearance.today?.time_left);
for (const i of clearance.items) console.log(i.slug, i.price, i.rating, i.fulfilled_by_amazon, i.notes);
const headphones = ((await woot.category({ category: "electronics", subcategory: "headphones", sort: "discount" })) as any).data;
console.log(headphones.total, headphones.pages, headphones.subcategories.map((s: any) => s.slug));
for (const i of headphones.items) console.log(i.slug, i.price, i.reference_price, i.conditions, i.ends_at);
const page2 = ((await woot.category({ category: "electronics", subcategory: "headphones", sort: "discount", page: 2 })) as any).data;
const sales = ((await woot.events({ category: "electronics" })) as any).data;
console.log(sales.count, sales.events.map((e: any) => [e.slug, e.ends_at]));
console.log(sales.today?.offers.map((o: any) => [o.title, o.price, o.rating]));
```

Captured on December 12, 2026: offer
`6pk-dove-men-care-invisible-dry-spray-150ml-3`, 6 cans of Dove
Men+Care Invisible Dry spray in the "Best of Woot!" sale, read $19.99
against a Reference Price of $26.99 with Woot's own "26% off", one item
(new, ASIN B013Z9SB5I), a limit of 1 per customer with a quantity
figure of 1, "5 days left - OR - until sold out", and Standard shipping
estimated for Dec 29 - Dec 31. The sale `best-of-woot-22` ("Ends on
December 18 at 12AM CT") held 34 offers from $4.19 to $1,275.99, none
sold out. Clearance gave its first 24 offers from $3.99 to $167.70
against a site total of 3,526, 19 of them with a rating summary and 18
labelled Fulfilled by Amazon, with SmartWool Socks & Apparel at $7.99
to $74.99 as the deal of the day. The Electronics > Headphones listing
by discount had a site total of 95 over 8 pages, its first 12 offers
from $3.99 to $149.99, led by a Bluetooth headset at $5.99 against a
Reference Price of $37.99. Electronics had 25 sales running and 14
subcategories, and its deal of the day read $69.99 against $79.99 with
3.9 stars from 1,360 ratings. Failed calls and refused inputs are not
charged; a not-found is charged.

### [UGG](https://scavio.dev/ugg-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

UGG's own US shop (www.ugg.com): boots, slippers, sandals and clothing
for women, men and kids. Scavio fetches the public page on request. One
market: `country` is `us` (the default) and any other value is refused;
prices are in USD. `search` takes the keywords a shopper types
(`query`) and `category` a listing `id` (the first part of a listing
link, e.g. `women-slippers` for https://www.ugg.com/women-slippers/) or
a listing link (`url`); both give 36 tiles a page (`page` 1 to 50), one
tile per color of a style, in the site's order (`recommended`, the
default) or sorted `price_asc`, `price_desc` or `top_rated`, with the
site's total and page count; `category` adds the listing's id and name.
A keyword that leads straight to one product comes back in `redirect`
with no rows (ask `product` for it); a keyword that leads to a listing
returns that listing's rows with `redirect` naming it. Each tile has
the product id, name, group (Women's, Men's, Kids'), the price shown
now (the lowest and highest in `price` and `price_max` when the tile
shows a range), the higher price it shows struck through during a sale
(`list_price`) with the site's own percent-off label (`discount_text`),
the site's badge (e.g. bestseller, new markdown, sale exclusive),
`member_exclusive` (flagged as a UGG Rewards member exclusive; the
price shown is the one every visitor sees), the color code of the tile
(`color`, to send to `product`), the other colors and the image. A
listing the shop does not have is a charged 404. `product` takes a
product `id` (`items[].id` of `search` or `category`, or the number
before .html in a product link, e.g. `1101110`) or a product link
(`url`; its color selection is kept), plus an optional `color` code,
and answers one color: name, group, gender, department, price and
struck-through price with the discount label, availability, badge, the
colors with their availability, every size of that color with its
status as shown (`in_stock`, `selling_fast`, `backorder` with the
site's estimated shipping text in `message`, `out_of_stock`; no unit
counts), the count of sizes that can be ordered, widths, description,
features, details, fit note, item number and images. An old id the
site answers with its replacement product says so in `notes`. A
product the shop does not have is a charged 404. Prices are as shown by
UGG; savings are never computed. Not offered: ratings and reviews,
store locator, store stock, filters, other countries and ordering. 3
endpoints on `client.ugg` (new in 0.126.0): `search`, `category`,
`product`. UGG is a trademark of its owner; Scavio is not affiliated
with UGG. See the
[docs](https://scavio.dev/docs/ugg-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call on every endpoint.
- Calls usually take 5 to 15 s: the request timeout is raised to at
  least 60 s (`UGG_TIMEOUT`).
- A longer client timeout is never lowered.

```typescript
const ugg = client.ugg;
const found = ((await ugg.search({ query: "slippers" })) as any).data;
console.log(found.total, found.pages, found.count, found.redirect);
for (const i of found.items) console.log(i.id, i.name, i.group, i.color, i.price, i.list_price, i.discount_text, i.badge);
const byPrice = ((await ugg.search({ query: "slippers", sort: "price_asc", page: 2 })) as any).data;
const listing = ((await ugg.category({ id: "women-slippers" })) as any).data;
console.log(listing.name, listing.total, listing.pages);
for (const i of listing.items) console.log(i.id, i.color, i.price, i.member_exclusive, i.colors.map((c: any) => c.code));
const ascot = ((await ugg.product({ id: "1101110" })) as any).data;
console.log(ascot.full_name, ascot.price, ascot.list_price, ascot.badge, ascot.color);
console.log(ascot.colors.map((c: any) => [c.code, c.available]), ascot.widths, ascot.fit);
for (const s of ascot.sizes) console.log(s.size, s.status, s.message);
const black = ((await ugg.product({ id: "1101110", color: "BLK" })) as any).data;
```

Captured on December 12, 2026: the search "slippers" had a site total
of 134 over 4 pages; its first 36 tiles ran from $48 to $300, 12 of
them with a struck-through price, led by the women's Elea Slip-On at
$89.99 against $130 with the site's "31% off". The Women's Slippers
listing (`women-slippers`) had 49 tiles over 2 pages; its first three
were the Cozy in three colors at $130 each, and 2 of its first 36 tiles
were flagged as a UGG Rewards member exclusive. Product `1101110`, the
men's Ascot slipper, read $120 with the site's Bestseller badge in
Chestnut (`CHE`), one of 3 colors, all available; of its 20 sizes in
standard and wide widths, 9 were in stock, 3 on backorder with
"Estimated Shipping: Dec 29 – Jan 13" and 8 out of stock. Failed calls
and refused inputs are not charged; a not-found is charged.

### [Revolve](https://scavio.dev/revolve-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Revolve's own US online shop (www.revolve.com): women's and men's
clothing, dresses, shoes, bags, designer brands and sale. Scavio
fetches the public page on request. One market: `country` is `us` (the
default) and any other value is refused; prices are in USD. `search`
takes keywords as typed in the site's search box (`query`) and
`category` a listing link (`url`) or its path (`path`, ending in `/br/`
and a six-character id, e.g. `dresses/br/a8e981`); `category` works on
designer pages, sale pages and top-level listings such as clothing,
dresses and sale. Both give 50 rows a page (`page` 1 to 200) with the
site's total and page count, in the site's order (`featured`, the
default) or sorted `newest`, `popular`, `price_asc`, `price_desc` or
`designer`; sale listings add `newest_markdowns`. Each listing offers
its own set of sorts (`sorts` in the answer); a sort it does not offer
returns rows in the site's order with a note, and a page past the last
one comes back with no rows. `category` adds the listing's `path`,
`url` and `title`. Each row has the style number (`id`, to send to
`product`), name, brand, department, the price shown now (`price`,
with the site's own text in `price_text`), the earlier price it shows
struck through during a sale (`was_price`, `was_price_text`), the other
colors by style number and the image; `color`, `category`,
`preorder_only` and `sizes_in_stock` come for the first 25 rows of the
first page, when the page shows them, and are null elsewhere. Some
subcategory listings cannot be read: those answer an unbilled 502 (use
`search`, a designer page or a sale page); a listing Revolve does not
have is a charged 404. `product` takes a style number (`id`, e.g.
`LFUO-WD76`) or a product link (`url`) and answers the name, brand,
category, price and was price, in-stock, pre-order-only and final-sale
flags, the delivery window the site shows (`estimated_delivery`), the
color and the style's other colors, every size with its own price and
was price and the site's sold-out, last-one, pre-order and final-sale
flags, the details list, the size the model wears (`model_size`),
product measurements and images. A style number Revolve does not have
is a charged 404. Prices are as shown by Revolve; savings are never
computed. Not offered: ratings and reviews, store stock (Revolve shows
none), search suggestions, filters, other countries and ordering. 3
endpoints on `client.revolve` (new in 0.126.0): `search`, `category`,
`product`. Revolve is a trademark of its owner; Scavio is not
affiliated with Revolve or Revolve Group. See the
[docs](https://scavio.dev/docs/revolve-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 per call on every endpoint.
- Calls usually take 5 to 25 s: the request timeout is raised to at
  least 60 s (`REVOLVE_TIMEOUT`).
- A longer client timeout is never lowered.

```typescript
const revolve = client.revolve;
const found = ((await revolve.search({ query: "maxi dress" })) as any).data;
console.log(found.total, found.total_pages, found.count, found.has_more);
for (const i of found.items) console.log(i.id, i.brand, i.name, i.price, i.was_price, i.sizes_in_stock);
const byPrice = ((await revolve.search({ query: "maxi dress", sort: "price_asc", page: 2 })) as any).data;
const sale = ((await revolve.category({ url: "https://www.revolve.com/sale/all-sale-items/br/54cc7b/", sort: "price_asc" })) as any).data;
console.log(sale.title, sale.total, sale.total_pages, sale.sorts);
for (const i of sale.items) console.log(i.id, i.price_text, i.was_price_text, i.colors.map((c: any) => c.id));
const dresses = ((await revolve.category({ path: "dresses/br/a8e981", sort: "newest" })) as any).data;
const dress = ((await revolve.product({ id: "LFUO-WD76" })) as any).data.product;
console.log(dress.brand, dress.name, dress.price, dress.was_price, dress.in_stock, dress.final_sale);
console.log(dress.estimated_delivery, dress.model_size, dress.product_measurements);
for (const s of dress.sizes) console.log(s.size, s.sold_out, s.last_one, s.price);
```

Captured on December 12, 2026: the search "maxi dress" had a site
total of 886 over 18 pages; its first 50 rows ran from $46 to $995, 26
of them with a struck-through earlier price, and 24 of the first 25
listed their sizes in stock. The sale listing "Sale - All Sale Items",
sorted `price_asc`, had a site total of 50,212 over 1,005 pages; its
first row was a LIONESS bikini bottom at "$5 (FINAL SALE)" against
$49, and 46 of its first 50 rows carried the site's "(FINAL SALE)"
text. Product `LFUO-WD76`, a LA FUORI printed bodycon dress, read $504
against $592 with an estimated delivery of "Dec 14 - Dec 16"; of its 5
sizes, XS to L were sold out and XL was marked as the last one, and the
model wears size S. Failed calls and refused inputs are not charged; a
not-found is charged.

### [ASUS](https://scavio.dev/asus-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

ASUS's own online store (the ASUS eShop): laptops, displays and
desktops, handhelds, motherboards and components, networking and
accessories. Scavio fetches the public page on request. Five markets,
each its own store with its own prices and text: `country` `us` (the
default, USD), `ca` (CAD, English), `gb` (GBP; `uk` is accepted), `au`
(AUD) and `de` (EUR, German). Keyword search is not offered: browse
with `category`. `category` takes a store category slug as
`categories[].slug` lists it (`laptops`, `displays-desktops`,
`mobile-handhelds`, `motherboards-components`,
`networking-iot-servers` or `accessories` in the US store) and an
optional `subcategory` slug as `subcategories[].slug` lists it (e.g.
`for-gaming` under `laptops`; `all`, the default, is the whole
category). It gives 12 items a page (`page` 1 to 5, each a further page
of the store's own list) with the store's total and page count, in the
store's own default order or by price: `sort` `newest` is the default
in `us`, `ca` and `au` and `in_stock` (the store's In Stock order) in
`gb` and `de`; `price_asc` and `price_desc` are offered everywhere
except `gb`, where only the store's default is offered (`sorts` in the
answer lists the market's set). The store orders by its own price key,
which can differ from the price shown. Each item has its id, part
number, name, the model's page on asus.com (`url`), the store link
(`buy_url`, null for an item you configure first on the model's shop
page), the price, the higher regular price and the site's own discount
text when ASUS shows them, a starting-at flag, the availability as the
store's button shows it (`in_stock`, `out_of_stock`, `pre_order` or
`choose_options`) with the button text, the card's New and Deal flags,
size, colors, the card's spec bullets and the image; some items appear
twice in a listing, once per configuration (`part_number` differs).
The answer adds the category's subcategories with counts and the
store's category list. A category or subcategory the store does not
list is a charged 404. `product` takes a store product link (`url`,
`items[].buy_url` of `category`; the market is read from the link) or
a `slug` (the page name without `.html`) with `country`, and answers
the SKU, name, brand, price, regular price, the starting-at flag, the
availability, whether the product is configurable, its options (such
as processor, memory, storage and color) and every configuration with
its SKU, options, price, regular price and whether the store offers it
now (`available`), and the images. A link that names one configuration
(`?config=`) echoes its SKU as `requested_sku` and its row as
`selected_variant`. A page the store does not have is a charged 404.
Prices are as shown by ASUS; savings are never computed. Not offered:
keyword search, most-popular or rating sorts, filters, ratings and
reviews, pages past 5, other countries and ordering. 2 endpoints on
`client.asus` (new in 0.126.0): `category`, `product`. ASUS is a
trademark of its owner; Scavio is not affiliated with ASUS. See the
[docs](https://scavio.dev/docs/asus-category?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 per call on every endpoint.
- `category` usually takes 12 to 40 s: the request timeout is raised
  to at least 180 s (`ASUS_LISTING_TIMEOUT`).
- `product` usually takes 3 to 12 s: the request timeout is raised to
  at least 60 s (`ASUS_TIMEOUT`).
- A longer client timeout is never lowered.

```typescript
const asus = client.asus;
const gaming = ((await asus.category({ category: "laptops", subcategory: "for-gaming" })) as any).data;
console.log(gaming.category_name, gaming.subcategory_name, gaming.total, gaming.pages, gaming.sorts);
console.log(gaming.subcategories.map((s: any) => [s.slug, s.count]));
for (const i of gaming.items) console.log(i.id, i.part_number, i.name, i.price, i.regular_price, i.availability, i.new, i.deal);
const byPrice = ((await asus.category({ category: "laptops", subcategory: "for-gaming", sort: "price_asc", page: 2 })) as any).data;
const uk = ((await asus.category({ category: "laptops", country: "gb" })) as any).data; // in_stock order only
const laptop = ((await asus.product({ url: "https://eshop.asus.com/us/90nr0k11-m000y0-asus-tuf-gaming-f16-2026.html" })) as any).data;
console.log(laptop.sku, laptop.name, laptop.price, laptop.regular_price, laptop.availability, laptop.configurable);
for (const v of laptop.variants) console.log(v.sku, v.options, v.price, v.available);
```

Captured on December 12, 2026 in the US store: the Laptops > For
Gaming listing in the store's default order (`newest`) had a store
total of 29 over 3 pages, with `newest`, `price_desc` and `price_asc`
as its sorts; its first 12 items ran from $1,549.99 to $5,499.99, 9 of
them in stock and 3 shown as "Notify me" (`out_of_stock`), one model
three times and two others twice, once per configuration. The first,
the ASUS TUF Gaming F16 (2026), read $2,399.99 with the card's New
flag, and the ASUS TUF Gaming A16 (2025) read $1,549.99 as a starting
price. The listing named 5 subcategories (For Home 43, For Work 36,
For Creators 5, For Students 34, For Gaming 29) and the store's 6
categories. Its product page, SKU 90NR0K11-M000Y0, read $2,399.99
with no regular price shown, in stock, not configurable, with 10
images. Failed calls and refused inputs are not charged; a not-found
is charged.

### [Realtor.com](https://scavio.dev/docs/realtor-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Six endpoints, new in 0.20.0, 1 credit each. Docs: [search](https://scavio.dev/docs/realtor-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [property](https://scavio.dev/docs/realtor-property?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [locations](https://scavio.dev/docs/realtor-locations?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [market](https://scavio.dev/docs/realtor-market?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [agents](https://scavio.dev/docs/realtor-agents?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [agent](https://scavio.dev/docs/realtor-agent?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme); overview at the [Realtor.com API](https://scavio.dev/realtor-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) page.

```typescript
// Sold land comps: up to 200 listings per call.
const comps = await client.realtor.search({
  location: "Maricopa County, AZ",
  listing_status: "sold",
  property_types: ["land"],
  sold_within_days: 365,
  lot_sqft_min: 43560,    // 1 acre
  page_size: 200,
});

// Listing-text keyword watch (a listing must contain ALL the keywords, so each
// extra keyword narrows the results), a radius search, or one agent's listings.
await client.realtor.search({ location: "Austin, TX", keywords: ["workshop"] });
await client.realtor.search({ latitude: 30.27, longitude: -97.74, radius_miles: 5 });
await client.realtor.search({ agent_id: "1918615" });

await client.realtor.property({ property_id: "9564057635" });
await client.realtor.locations({ query: "Austin" });     // slug_id for market()
await client.realtor.market({ location: "Austin_TX" });
await client.realtor.agents({ postal_code: "78744" });
await client.realtor.agent({ agent_id: "1918615" });
```

`listing_status` is `for_sale` (default; includes pending and contingent, as
on the site), `pending`, `for_rent` or `sold`. Each row carries price, sold
price and date, lot size, address with coordinates, MLS id and listing agent.
Realtor.com serves the first 10,000 results of a search (`page` x `page_size`
may not exceed 10,000), so slice big areas by price band, property type or
radius. Sold prices are null in US sold-price non-disclosure states (Texas,
Utah, Wyoming and others); sold dates still come back. `property` returns price
and tax history, three valuations with history and forecast, schools,
flood/wildfire/noise risk and the listing agent; valuations, schools and risk
can be null for land or new construction. An unknown property, market or agent
is a billed 404.

### [Rightmove](https://scavio.dev/docs/rightmove-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Seven endpoints, new in 0.20.0, 1 credit each. The `sold-property` endpoint is
`soldProperty()`. Docs: [search](https://scavio.dev/docs/rightmove-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [property](https://scavio.dev/docs/rightmove-property?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [sold](https://scavio.dev/docs/rightmove-sold?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [sold property](https://scavio.dev/docs/rightmove-sold-property?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [locations](https://scavio.dev/docs/rightmove-locations?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [agents](https://scavio.dev/docs/rightmove-agents?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [agent](https://scavio.dev/docs/rightmove-agent?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme); overview at the [Rightmove API](https://scavio.dev/rightmove-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) page.

```typescript
// Resolve a place, then search for sale (24-25 per page, up to 42 pages).
const places = await client.rightmove.locations({ query: "Bristol" });
await client.rightmove.search({
  location_id: "REGION^219",
  property_types: ["terraced", "semi_detached"],
  max_price: 350000,      // GBP; monthly rent on for_rent
  must_have: ["garden"],
});
await client.rightmove.search({ location: "Bristol", listing_status: "for_rent", furnishing: ["furnished"] });
await client.rightmove.property({ property_id: "93577917" });

// Sold prices since 1995 for an outcode (England and Wales only), then one
// address's full history.
await client.rightmove.sold({ location: "BS3", sold_within_years: 5, sort: "price_high" });
await client.rightmove.soldProperty({ sold_id: "921d33f4-d206-4991-be4d-75cbe71981ce" });

// Agent branches in an area, then one branch.
await client.rightmove.agents({ location: "Bristol" });
await client.rightmove.agent({ branch_id: "201404" });
```

`search` takes exactly one of `location_id`, `location` (a place name) or
`branch_id`. There is **no keyword filter** — a request with `keywords` is a
400 and is not billed; match on `summary` and `key_features` in the results.
Rightmove serves 42 search pages, 40 sold pages (25 addresses each, England and
Wales only, not Scotland or Northern Ireland) and 50 agent pages per query. Live listings carry no price history; use
`soldProperty` for an address's past sales. An unknown or removed listing, sold
id or branch is a billed 404.

### [Rent.com](https://scavio.dev/docs/rentcom-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Rent.com (rent.com) and Apartment Guide (apartmentguide.com), the US rental
listing sites run by Redfin: rental search by city and state, ZIP or
neighborhood with the rent range per bed count, deals, price drops and the
site's average rents; one rental with floor plans, fees, pet policies, office
hours, schools and walk scores; one building's unit listings; a city's rent
trends by bed count with year-on-year change and the rent spread; search-box
suggestions; and a state's cities. `site` is rent (default) or apartmentguide
(the same rentals). Rents are monthly, in USD. No agent or landlord personal
data is returned. 6 endpoints on `client.rentcom` (new in 0.98.0): `search`,
`listing`, `building`, `rentTrends`, `suggestions`, `cities`. See the
[Rent.com API
page](https://scavio.dev/rentcom-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rentcom.search({ city: "Austin", state: "TX", beds: 2, price_max: 3000 })) as any;
for (const it of res.data.listings.slice(0, 5)) console.log(it.id, it.name, it.price_text, it.bed_text, it.deals_text);
const trends = (await client.rentcom.rentTrends({ city: "Austin", state: "TX" })) as any;
console.log(trends.data.current.one_bedroom.average_rent, trends.data.listing_count);
```

Every call raises the request timeout to `RENTCOM_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Trulia](https://scavio.dev/docs/trulia-neighborhood?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Trulia (trulia.com, Zillow Group's home and neighborhood site): a neighborhood
page with Trulia's local survey (what locals say, safety statements with the
share of residents who agree), resident review counts by topic, amenities,
schools and a market snapshot; homes for sale, for rent or recently sold by
ZIP, city or neighborhood (40 a page, 7 sorts); one home by zpid or one rental
building; one school; and place suggestions. US only, prices in USD;
`language` es on rental searches, buildings and neighborhoods. Brokerage
company names only: no agent names or reviewer names. 5 endpoints on
`client.trulia` (new in 0.98.0): `neighborhood`, `search`, `property`,
`school`, `suggestions`. See the [Trulia API
page](https://scavio.dev/trulia-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const hood = (await client.trulia.neighborhood({ location_id: "85381" })) as any;
for (const s of hood.data.what_locals_say.statements.slice(0, 5)) console.log(s.statement, s.percent);
console.log(hood.data.market.snapshot.avg_sale_price.display, hood.data.reviews.total);
const homes = (await client.trulia.search({ location: "Austin, TX", beds_min: 3, price_max: 600000 })) as any;
for (const h of homes.data.listings.slice(0, 5)) console.log(h.zpid, h.address, h.price, h.beds, h.baths);
```

Every call raises the request timeout to `TRULIA_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [StreetEasy](https://scavio.dev/docs/streeteasy-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

StreetEasy (streeteasy.com, Zillow Group's New York City real estate site):
sales, rentals and past sales in an NYC or North NJ area with the price, net
effective rent and months free, beds, baths and the building type; one listing
in full with its price history, monthly charges and open houses (by link, or
by id with `listing_type`); one building and an area's building directory; and
StreetEasy's published monthly market data for NYC (price and rental indexes,
median asking rent, inventory, share of price cuts). Brokerage names only: no
agent personal data. 5 endpoints on `client.streeteasy` (new in 0.98.0):
`search`, `listing`, `building`, `buildings`, `market`. See the [StreetEasy
API
page](https://scavio.dev/streeteasy-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.streeteasy.search({ area: "Brooklyn", mode: "rent", price_max: 4000 })) as any;
for (const it of res.data.listings.slice(0, 5)) console.log(it.id, it.address, it.unit, it.price, it.beds, it.net_effective_rent);
const idx = (await client.streeteasy.market({ type: "rentals", metric: "rental_index" })) as any;
for (const a of idx.data.areas) console.log(a.area, a.latest.month, a.latest.value);
```

Every call raises the request timeout to `STREETEASY_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [RentCafe](https://scavio.dev/docs/rentcafe-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

RentCafe (rentcafe.com, Yardi's US and Canada rental listing site): rental
search by location, city or ZIP with the rent range, rating, review count and
rent specials (25 a page; one of beds, rent specials, short-term, furnished,
utilities included or an amenity per search, plus price and pet-friendly); one
listing in full; every unit of a floor plan; resident reviews with RentCafe's
own summary (no names); suggestions; and a US city's rent trends. `market` us
or ca (USD or CAD), `language` en or fr. 6 endpoints on `client.rentcafe` (new
in 0.98.0): `search`, `property`, `floorplanUnits`, `reviews`, `suggestions`,
`rentTrends`. See the [RentCafe API
page](https://scavio.dev/rentcafe-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.rentcafe.search({ location: "austin-tx", price_max: 2000 })) as any;
for (const it of res.data.listings.slice(0, 5)) console.log(it.id, it.name, it.rent_min, it.rent_max, it.rating, it.rent_specials);
const trends = (await client.rentcafe.rentTrends({ city: "Austin", state: "TX" })) as any;
console.log(trends.data.average_rent, trends.data.yoy_change_pct, trends.data.last_updated);
```

Every call raises the request timeout to `RENTCAFE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Movoto](https://scavio.dev/docs/movoto-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Movoto (movoto.com, the US home search site owned by Lower): homes for sale,
sold or for rent by city and state, ZIP, county, neighborhood or school zone
(50 a page, with Movoto's market summary, snapshot and top ZIP codes and
neighborhoods); one home in full with its features, price history and schools;
a city's or ZIP code's market trends (median list price, price per square
foot, days on market, inventory, by home type); search-box suggestions; and
one school page. US only, prices in USD. No listing-agent names or contact
details are returned; brokerage company names are. 5 endpoints on
`client.movoto` (new in 0.99.0): `search`, `property`, `marketTrends`,
`suggestions`, `school`. See the [Movoto API
page](https://scavio.dev/movoto-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.movoto.search({ city: "Austin", state: "TX" })) as any;
console.log(res.data.total, res.data.pages);
for (const h of res.data.listings.slice(0, 5)) console.log(h.address.full, h.price, h.beds, h.baths, h.sqft);
const trends = (await client.movoto.marketTrends({ city: "Los Angeles", state: "CA" })) as any;
console.log(trends.data.summary);
for (const c of trends.data.stat_cards) console.log(c.title, c.value, c.change);
```

Every call raises the request timeout to `MOVOTO_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [HotPads](https://scavio.dev/docs/hotpads-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

HotPads (hotpads.com, Zillow Group's rental search site): rentals in an area
(apartments, houses, rooms, by-owner and more) grouped by building with the
rent range, beds, baths, square feet and special offers, filtered and sorted;
one listing or building in full with floor plans, office hours, amenities and
pet policies; a listing's rent history; its move-in and monthly costs and
fees; and area suggestions. US only, rents in USD. No landlord names or phone
numbers are returned. 5 endpoints on `client.hotpads` (new in 0.99.0):
`search`, `listing`, `priceHistory`, `fees`, `suggestions`. See the [HotPads
API
page](https://scavio.dev/hotpads-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.hotpads.search({ area: "brooklyn-new-york-ny", beds: 1, sort: "price_low" })) as any;
console.log(res.data.title, res.data.total_units, res.data.min_price);
for (const b of res.data.buildings.slice(0, 5))
  for (const it of b.listings) console.log(it.title, it.price_min, it.price_max, it.address.street);
const fees = (await client.hotpads.fees({ listing_alias: "24ga0pwypzg8y" })) as any;
console.log(fees.data.base_rent.min, fees.data.monthly_total.min, fees.data.move_in_total.min);
```

Every call raises the request timeout to `HOTPADS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Apartment List](https://scavio.dev/docs/apartmentlist-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Apartment List (apartmentlist.com, the US rental search site): rentals in a
city, neighborhood or ZIP code with the rent range and rent per bed count,
units available, the soonest move-in date and rent specials (20 a page,
filtered and sorted); one listing with every floor plan and unit price;
Apartment List's published rent report for a city (median rents, month and
year growth, the metro table); a place's market summary; review summaries for
a city's listings; and place suggestions. US only, rents in USD. 6 endpoints
on `client.apartmentlist` (new in 0.99.0): `suggestions`, `search`, `listing`,
`rentReport`, `marketSummary`, `reviewSummaries`. See the [Apartment List API
page](https://scavio.dev/apartmentlist-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.apartmentlist.search({ city: "Austin", state: "TX" })) as any;
console.log(res.data.total_listings, res.data.total_units, res.data.pages);
for (const it of res.data.listings.slice(0, 5)) console.log(it.name, it.price_min, it.price_max, it.units_available);
const report = (await client.apartmentlist.rentReport({ city: "Chicago", state: "IL" })) as any;
const g = report.data.at_a_glance;
console.log(g.median_rent_1br, g.median_rent_2br, g.rent_growth_year);
```

Every call raises the request timeout to `APARTMENTLIST_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Compass](https://scavio.dev/docs/compass-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Compass (compass.com, the US real estate brokerage): homes for sale, for rent
or sold in an area with the price, beds, baths, square feet, status and open
houses, filtered and sorted; one listing in full with pricing (monthly
charges, financing terms), dates, price history, key details, schools and the
building; and place suggestions. US, prices in USD; 2 credits per call.
Brokerage names only, never agent names. 3 endpoints on `client.compass` (new
in 0.99.0): `search`, `listing`, `suggestions`. See the [Compass API
page](https://scavio.dev/compass-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 2 credits each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.compass.search({ area: "manhattan-ny", mode: "for_sale", beds_min: 2, price_max: 2000000 })) as any;
console.log(res.data.total, res.data.reachable, res.data.pages);
for (const it of res.data.listings.slice(0, 5)) console.log(it.address, it.price_text, it.beds, it.baths, it.status);
const home = (await client.compass.listing({ url: res.data.listings[0].url })) as any;
console.log(home.data.pricing.price, home.data.pricing.monthly_charges, home.data.days_on_market);
```

Every call raises the request timeout to `COMPASS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [AffordableHousing.com](https://scavio.dev/docs/affordablehousing-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

AffordableHousing.com (affordablehousing.com, the US affordable and Section 8
rental site): rentals in a state, city, county or ZIP code with the rent
range, beds, baths, Section 8 acceptance and income restrictions, filtered by
price, pets, utilities, age and accessibility; one listing in full; place
suggestions; open and opening-soon Section 8 and public housing waiting lists;
one housing authority (public housing agency) with its waitlist status; and a
state's housing authorities. US only, rents in USD. The agency's public phone
number is returned, never a landlord's contact details. 6 endpoints on
`client.affordablehousing` (new in 0.99.0): `search`, `listing`,
`suggestions`, `waitingLists`, `housingAuthority`, `housingAuthorities`. See
the [AffordableHousing.com API
page](https://scavio.dev/affordablehousing-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: `search` and `suggestions` 2 credits, the other endpoints 1.
`credits_used` in the response is what was charged.

```typescript
const res = (await client.affordablehousing.search({ state: "TX", city: "Houston", sort: "price_asc" })) as any;
console.log(res.data.total, res.data.pages);
for (const it of res.data.listings.slice(0, 5)) console.log(it.title, it.rent_min, it.rent_max, it.section8_accepted);
const pha = (await client.affordablehousing.housingAuthorities({ state: "CA" })) as any;
for (const a of pha.data.agencies.slice(0, 5)) console.log(a.name, a.waitlist_status, a.jurisdiction);
```

Every call raises the request timeout to `AFFORDABLEHOUSING_TIMEOUT` (240s)
and never lowers a longer client timeout; failed calls and refused inputs are
not charged, a not-found is charged.

### [Lennar](https://scavio.dev/docs/lennar-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Lennar (lennar.com, the US homebuilder): new homes, homesites, plans and
communities in a market, state, city, point or map box with the price, was
price, beds, baths and square feet, filtered by home type, availability,
features and schools; one community with its plans, homesites, HOA fee and tax
rate; one plan; one homesite; a master-planned community; every market and one
market's cities and filter codes; suggestions; a link resolved to its record;
a market's current promotions; and a monthly payment estimate for a homesite.
US only, prices in USD. For new-home price tracking, incentive monitoring and
market comparisons. 11 endpoints on `client.lennar` (new in 0.99.0): `search`,
`community`, `plan`, `home`, `masterPlanned`, `markets`, `market`,
`suggestions`, `resolve`, `promotions`, `payment`. See the [Lennar API
page](https://scavio.dev/lennar-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.lennar.search({ market: "DAL", sort: "price_asc" })) as any;
console.log(res.data.total, res.data.count);
for (const h of res.data.homes.slice(0, 5)) console.log(h.address, h.price, h.was_price, h.beds, h.sqft);
const com = (await client.lennar.community({ comnum: "22704" })) as any;
console.log(com.data.name, com.data.base_price, com.data.hoa_fee, com.data.tax_rate_percent);
for (const p of com.data.plans.slice(0, 3)) console.log(p.name, p.starting_price, p.available_homesites);
```

Every call raises the request timeout to `LENNAR_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Extra Space Storage](https://scavio.dev/docs/extraspace-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Extra Space Storage (extraspace.com, the US self-storage REIT): self-storage
facilities near a ZIP code, city, place or point (up to 120, nearest first)
with the starting price by unit size, promotions, rating and features,
filtered by climate control, drive-up, indoor, vehicle storage, 24-hour access
and unit size; one facility with every unit and its price; a facility's
reviews (no reviewer names); a city's published storage prices by unit size;
and Extra Space's locations by state. US only, prices in USD. 5 endpoints on
`client.extraspace` (new in 0.99.0): `search`, `facility`, `reviews`,
`cityPrices`, `locations`. See the [Extra Space Storage API
page](https://scavio.dev/extraspace-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.extraspace.search({ term: "90012" })) as any;
console.log(res.data.total, res.data.count);
for (const f of res.data.facilities.slice(0, 5)) console.log(f.name, f.distance_mi, f.starting_at.small, f.starting_at.large);
const city = (await client.extraspace.cityPrices({ city: "Dallas", state: "TX" })) as any;
for (const r of city.data.price_stats.slice(1, 5)) console.log(r.category, r.store_count, r.lowest, r.average, r.highest);
```

Every call raises the request timeout to `EXTRASPACE_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Public Storage](https://scavio.dev/docs/publicstorage-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Public Storage (publicstorage.com, the US self-storage operator, also in
Canada): self-storage facilities near a place with the starting price,
distance, hours and features, filtered by climate control, drive-up, 24/7
access, business, vehicle, RV and boat storage and unit size; one facility
with every unit's online price, in-store rent, promotion and move-in cost; and
a US facility's reviews (no reviewer names). `market` us or ca (USD or CAD),
`language` en or fr in Canada. 3 endpoints on `client.publicstorage` (new in
0.99.0): `search`, `facility`, `reviews`. See the [Public Storage API
page](https://scavio.dev/publicstorage-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.publicstorage.search({ location: "75201", sort: "price_low" })) as any;
for (const f of res.data.facilities.slice(0, 5)) console.log(f.name, f.distance, f.starting_from, f.currency);
const fac = (await client.publicstorage.facility({ store_id: "2044" })) as any;
for (const u of fac.data.units.slice(0, 5)) console.log(u.name, u.online_price, u.in_store_rent, u.move_in_cost);
```

Every call raises the request timeout to `PUBLICSTORAGE_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [U-Haul](https://scavio.dev/docs/uhaul-truck-quote?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

U-Haul (uhaul.com, the US and Canada truck rental and self-storage company):
U-Haul's own truck rental rates for a one-way or in-town move on a date, from
U-Haul's public quote form (nothing is reserved, and the quote names no pickup
location); U-Haul locations near a place by service; one location;
self-storage facilities near a place with the starting rate, rating and
features, and one facility; customer reviews of a location or facility; place
suggestions; and moving supplies prices in USD or CAD. US and Canada, on
U-Haul's English, Spanish or French site. 8 endpoints on `client.uhaul` (new
in 0.101.0): `truckQuote`, `locations`, `location`, `storageSearch`,
`storageFacility`, `reviews`, `suggestions`, `supplies`. See the [U-Haul API
page](https://scavio.dev/uhaul-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const quote = (await client.uhaul.truckQuote({ pickup: "Dallas, TX", dropoff: "Austin, TX", date: "2026-12-11" })) as any;
console.log(quote.data.move_type, quote.data.allowed_miles, quote.data.available_count);
for (const t of quote.data.trucks) console.log(t.name, t.available, t.rate, t.rate_kind);
const storage = (await client.uhaul.storageSearch({ near: "Phoenix, AZ 85004", sort: "price" })) as any;
for (const f of storage.data.facilities.slice(0, 5)) console.log(f.name, f.distance_text, f.starting_rate, f.rating);
```

Every call raises the request timeout to `UHAUL_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### Booking

```typescript
await client.booking.search({
  destination: "Lisbon",
  checkin: "2026-09-10",
  checkout: "2026-09-13",   // send both or neither
  adults: 2,
  currency: "USD",
  market: "fr",             // visitor country, default "us"
});
await client.booking.hotel({ hotel: "the-independente" });
await client.booking.reviews({ hotel: "the-independente" });
```

1 credit per call. `checkin` and `checkout` must be sent together — Booking
ignores a lone check-in and prices its own date range. `hotel` and `reviews`
take dates for the same reason: Booking prices a stay, and the response echoes
whichever dates were used. `currency` defaults to USD; without it Booking picks
a currency itself and two identical requests can disagree. `market` (all three
endpoints) is the visitor country Booking prices for, a two-letter code, default
`us`: Booking can show different rates, and shows taxes differently, by visitor
country. 44 countries are supported; others are a 400. A search with neither
`destination` nor `dest_id` returns Booking's homepage and still costs a credit.

### Airbnb

```typescript
await client.airbnb.search({
  location: "Barcelona",
  check_in: "2026-09-10",
  check_out: "2026-09-15",  // send both or neither
  currency: "USD",
});
await client.airbnb.listing({ listing_id: "1234567890" });
await client.airbnb.reviews({ listing_id: "1234567890", limit: 50, offset: 50 });
```

1 credit per call. **Prices are search-only** — the listing page carries no
nightly rate under any parameters. A dateless search defaults to +30d for 5
nights and Airbnb A/Bs both the window and the prices, so the response flags it
as `dates_are_defaulted`; send real dates for anything you intend to compare.
The rating breakdown and review tags live on `listing`, while `reviews` returns
the review bodies with `limit`/`offset` paging.

### [Vrbo](https://scavio.dev/docs/vrbo-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Vrbo (vrbo.com, Expedia Group's vacation rental site): vacation rentals for a
place or region id and dates with the nightly price, the stay total, deals,
rating and review count as Vrbo shows them, sorted and filtered by property
type, amenity, house rule, location type, Premier Host and bedrooms (the first
50 results; `partial` flags a 3-result answer); one property in full with
amenities, house rules and the site's default stay price (fetched without
dates); and destination suggestions. 20 market-languages (`market`). No host
names, reviews or calendar. 3 endpoints on `client.vrbo` (new in 0.98.0):
`search`, `property`, `suggestions`. See the [Vrbo API
page](https://scavio.dev/vrbo-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: billed on actual cost: `search` 2 credits per attempt, 2 to 8
(typically 2 to 6); `property` and `suggestions` 2. `credits_used` in the
response is what was charged.

```typescript
const res = (await client.vrbo.search({ destination: "Destin, Florida", check_in: "2027-01-15", check_out: "2027-01-18", adults: 2 })) as any;
console.log(res.data.matched_total, res.data.count, res.data.partial);
for (const p of res.data.properties.slice(0, 5)) console.log(p.property_id, p.price.nightly, p.price.total, p.rating.score);
const home = (await client.vrbo.property({ id: "1046285" })) as any;
console.log(home.data.property_type, home.data.space.bedrooms, home.data.default_price.price_display);
```

Every call raises the request timeout to `VRBO_TIMEOUT` (250s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Expedia](https://scavio.dev/docs/expedia-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Expedia (expedia.com, Expedia Group's travel booking site): hotels and stays
for a place or region id and dates with the nightly price, the stay total, the
was price, rating and review count, sorted and filtered by star rating,
amenity and guest rating (the top results of Expedia's first page; `partial`
flags a 3-result answer); one property in full with amenities, fees, policies
and Expedia's own summary lines (fetched without dates); a property's price
calendar for every day Expedia shows; and destination suggestions. 51
market-languages (`market`), each in its own language and currency. No
reviews, dated room rates or flights. 4 endpoints on `client.expedia` (new in
0.99.0): `search`, `property`, `priceCalendar`, `suggestions`. See the
[Expedia API
page](https://scavio.dev/expedia-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: billed on actual cost: 2 credits per call (1 on some New Zealand,
Korea and Indonesia pages). `credits_used` in the response is what was
charged.

```typescript
const res = (await client.expedia.search({ destination: "Las Vegas, NV", check_in: "2027-01-25", check_out: "2027-01-28", adults: 2 })) as any;
console.log(res.data.destination_name, res.data.matched_total, res.data.count, res.data.partial);
for (const p of res.data.properties) console.log(p.property_id, p.name, p.price.nightly, p.price.total, p.rating.score);
const hotel = (await client.expedia.property({ id: "17117062" })) as any;
console.log(hotel.data.name, hotel.data.stars, hotel.data.rating.score, hotel.data.fees.slice(0, 2));
```

Every call raises the request timeout to `EXPEDIA_TIMEOUT` (250s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### Tripadvisor

**Start with `locations()`.** Every other endpoint is keyed by ids that exist
only inside TripAdvisor's own URLs.

```typescript
const places = await client.tripadvisor.locations({ query: "Le Bernardin" });
await client.tripadvisor.search({ geo_id: "60763", category: "restaurants" });
await client.tripadvisor.location({ location_id: "426986", geo_id: "60763" });
await client.tripadvisor.reviews({ location_id: "426986", geo_id: "60763", page: 2 });
```

2 credits per call. A geo row from `locations()` gives the `geo_id` that
`search()` takes; a business row gives the `geo_id` + `location_id` pair that
`location()` and `reviews()` take. Page 1 of the reviews already ships inside
`location()`, so use `reviews()` to page past it. Review page size differs by
family (15 restaurants, 10 hotels and attractions), consecutive pages can repeat
one review at the boundary (de-duplicate on `review_id`), and a page past the
last is a 404.

### Yelp

```typescript
await client.yelp.search({ term: "ramen", location: "Seattle, WA" });
await client.yelp.business({ business_id: "..." });
await client.yelp.reviews({ business_id: "...", page: 2 });  // page 2, not 1
```

2 credits per call. `location` is effectively required — without it Yelp
picks a location itself and the same request can answer about a different
metro run to run. **Reviews page 1 is redundant**: it re-fetches the document
`business()` already returned and costs another 2 credits, so start at page 2.
Page size is fixed at 10 and a page past the last is a 404.

### Indeed

```typescript
await client.indeed.search({
  query: "data engineer",
  location: "Remote",
  radius: 25,          // 0, 5, 10, 15, 25, 35, 50 or 100 only
  max_age_days: 7,     // 1, 3, 7 or 14 only
});
await client.indeed.job({ job_id: "a1b2c3d4e5f6" });
await client.indeed.company({ company: "Stripe" });
await client.indeed.companyReviews({ company: "Stripe", page: 2 });
```

2 credits per call. `radius` and `max_age_days` are closed sets — Indeed ignores
anything else and silently returns the unfiltered set, so an unsupported radius
bills you for a search covering fifty miles. `min_salary` filters on Indeed's own
estimate for the role, not on a posted figure, so postings that publish no salary
still match. A location-only search (no `query`) is valid. Search is 10 postings
per page, company reviews 20.

### Glassdoor

**Start with `companies()`.** The other three are keyed by an `employer_id` that
only exists inside Glassdoor's `/Overview/` URLs.

```typescript
const hits = await client.glassdoor.companies({ query: "Stripe" });
const company = await client.glassdoor.company({ employer_id: "671932" });

// Pass the URLs the company response returns - saves a lookup
await client.glassdoor.reviews({ url: company.reviews_url as string });
await client.glassdoor.salaries({ url: company.salaries_url as string });
```

2 credits per call. Glassdoor's login wall caps `reviews` at **three reviews per
response** — there is deliberately no `page` param; move the window with
`category` and `employment_status` and read `filtered_review_count` to see how
many match. Addressing `reviews` or `salaries` by `employer_id` needs an
extra lookup because the slugs are case-sensitive and must be read off the
profile, so prefer the `reviews_url` / `salaries_url` the company response hands
back. These endpoints are slow and flaky by nature (company about 3-47s, reviews
about 75s, salaries about 41s) — raise `timeout` and keep retries on.

### App Store

```typescript
await client.appStore.search({ term: "meditation", limit: 100, country: "us" });
await client.appStore.app({ app_id: "com.apple.Pages" });  // or the numeric id
await client.appStore.reviews({ app_id: "361309726", page: 2, sort: "most_helpful" });
```

1 credit per call. **Search has no pagination** — `limit` (1-200) is the only
lever; every offset spelling is silently ignored. `app` accepts both a numeric
App Store id and a bundle id; `reviews` is numeric-only. Reviews hard-stop at
page 10 (50 per page), which is Apple's anonymous ceiling — reach further by
asking a different `country`. Reviews cannot 404: an unknown id and an app with
zero reviews return the same empty feed.

### Google Play

```typescript
await client.googlePlay.search({ query: "meditation", hl: "en", gl: "us" });
await client.googlePlay.app({ app_id: "com.spotify.music" });
await client.googlePlay.reviews({ app_id: "com.spotify.music", sort: "newest", count: 200 });
```

2 credits per call. **Search does not paginate** — one shelf of about 30 apps.
`hl` changes the storefront, not just the strings: title, description, install
formatting and content rating all move with it. The reviews `cursor` is opaque,
single-use, and encodes the sort as well as the position, so send it back with
the same `sort` it came from; a cursor past the last review is a 404. `app`
already returns the 20 reviews Play server-renders, plus the real install count
Play publishes but never displays.

### G2

```typescript
await client.g2.search({ query: "crm", rating: 4 });
await client.g2.product({ product_id: "notion" });
await client.g2.reviews({ product_id: "notion", page: 2, company_size: "enterprise" });
```

**5 credits per call — the most expensive platform in the SDK.** Retries are
deliberately conservative for that reason, and a blocked page arrives as a
billed 200 rather than an error. G2
loads review text in a separate frame, so `product` carries no reviews — call
`reviews`, which is also the only place with exact per-star counts, pros/cons by
theme, and company-size / role / industry / region facets.

### Capterra

```typescript
const hits = await client.capterra.search({ query: "project management" });
await client.capterra.product({ product_id: "186596", slug: "Notion" });
await client.capterra.reviews({ product_id: "186596", slug: "Notion", page: 2 });
```

2 credits per call. **Search does not paginate** — Capterra fixes the result set
at 20, so there is no `page` param. `slug` is cosmetic on `product` but
load-bearing and case-sensitive on `reviews`: a wrong one silently serves page 1
under a billed 200, so pass back the `slug` or `reviews_url` that `search` or
`product` returned. Reviews are 25 per page, capped at page 100, and page 1
already ships inside `product`. `vendor` is null on the product profile —
Capterra does not publish it there.

### Trustpilot

Six endpoints, new in 0.19.0, 2 credits each.

```typescript
// Businesses matching a keyword, up to 100 per page.
const found = await client.trustpilot.search({ query: "vpn", country: "US", page_size: 10 });

// Full profile: TrustScore, rating distribution, reply rate and days to reply on
// negative reviews, AI summary and topics, similar businesses, 20 newest reviews.
const profile = await client.trustpilot.business({ domain: "nordvpn.com" });

// Filtered reviews, 20 per page.
const bad = await client.trustpilot.reviews({
  domain: "nordvpn.com",
  stars: [1, 2],
  language: "en",
  date_range: "last30days",
});

// The category tree, then ranked businesses in one category.
const tree = await client.trustpilot.categories();
const ranked = await client.trustpilot.category({
  category_id: "vpn_service",
  sort: "reviews_count",
  min_trust_score: 4,
  claimed_only: true,
});

// One review by id, with the business it is about.
const one = await client.trustpilot.review({ review_id: "6aca2504b52cc4b518bf4b75" });
```

`business` and `reviews` take exactly one of `domain` or `url` (any
trustpilot.com/review/ page). Reviews are capped at 10 pages of 20 (200) per
filter combination; `max_page` says how far one goes, and slicing by `stars`,
`language`, `date_range`, `topics` or `search` reaches more. `total_filtered`
counts every match, so a date range doubles as review velocity. Topic ids for
the `topics` filter come from `business`'s `topics`. Search and category rows
carry `email` and `phone` only when the business published them; the AI summary
and topics appear only when Trustpilot has them for the requested `language`.
`min_trust_score` is a minimum star rating (3, 4 or 4.5): Trustpilot rounds
TrustScore to stars, so 4 includes TrustScore 3.8 and up. An unknown business,
review or category returns a 404 (`NotFoundError`) and is billed. No TrustScore
history is returned.

### [Reclame Aqui](https://scavio.dev/docs/reclameaqui-company-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Reclame Aqui (reclameaqui.com.br, Brazil's consumer complaint and company
reputation site): company search; one company's reputation by period
(complaints, answered and solved percent, would-do-business-again percent,
score and status), its main problems and segment position; the company's
complaints filtered by status, category, product, problem or words; one
complaint with its replies; complaint search across every company; the site's
11 ranking lists; and the segments with their best and worst companies. Text
in Portuguese as published; consumer names, emails and phones are never
returned. 8 endpoints on `client.reclameaqui` (new in 0.103.0):
`companySearch`, `company`, `complaints`, `complaint`, `complaintSearch`,
`rankings`, `segments`, `segmentRanking`. See the [Reclame Aqui API
page](https://scavio.dev/reclameaqui-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each; `complaints` 2 by `shortname` (the company id is
looked up first; 3 when the company page is read too). `credits_used` in the
response is what was charged.

```typescript
const co = (await client.reclameaqui.company({ shortname: "nubank" })) as any;
console.log(co.data.name, co.data.id, co.data.verified);
for (const r of co.data.reputation) console.log(r.period, r.status_label, r.final_score, r.solved_percent, r.complaints);
const res = (await client.reclameaqui.complaints({ company_id: co.data.id, status: "resolved" })) as any;
console.log(res.data.total, res.data.total_pages);
for (const c of res.data.complaints.slice(0, 5)) console.log(c.id, c.title, c.status, c.solved, c.score);
```

Every call raises the request timeout to `RECLAMEAQUI_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Goodreads](https://scavio.dev/docs/goodreads-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Goodreads (goodreads.com, Amazon's book community): book, author, quote and
list search; one book with its rating, rating distribution, genres, series,
editions and awards; reader reviews with Goodreads' own sort and star,
language and edition filters (no reviewer names); suggestions; an author and
their books; a series; a work's editions; a Listopia list, a book's lists and
list search; quotes; a genre page; and new releases by genre or month. One
global English site. 14 endpoints on `client.goodreads` (new in 0.99.0):
`search`, `book`, `reviews`, `suggestions`, `author`, `authorBooks`, `series`,
`editions`, `list`, `bookLists`, `listSearch`, `quotes`, `genre`,
`newReleases`. Goodreads retired its official API (no new developer keys since
2020). See the [Goodreads API
page](https://scavio.dev/goodreads-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.goodreads.search({ query: "dune" })) as any;
for (const b of res.data.results.slice(0, 5)) console.log(b.book_id, b.title, b.rating, b.ratings_count, b.published);
const book = (await client.goodreads.book({ book_id: "44767458" })) as any;
console.log(book.data.title, book.data.rating, book.data.ratings_count, book.data.reviews_count);
console.log(book.data.genres.slice(0, 3).map((g: any) => g.name));
```

Every call raises the request timeout to `GOODREADS_TIMEOUT` (240s) and never
lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [Barnes & Noble](https://scavio.dev/docs/barnesandnoble-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Barnes & Noble (barnesandnoble.com, the US bookseller): keyword search and
collection listings (24 results, as the site shows them) with the format,
price, original price, sale flag, sales rank and rating, sorted and filtered
by the site's own filters; one title by EAN or ISBN with every format the page
links and a short overview excerpt; store pickup flags for a title at the
stores near a ZIP, a city or a store (eligible and available, no unit counts);
stores near a place or a point and one store with hours; search suggestions;
the bestseller lists; the category menu; and the deal pages. Member offers are
given as the page's offer text, never a member price. US only, prices in USD.
10 endpoints on `client.barnesandnoble` (new in 0.101.0): `search`, `product`,
`storeAvailability`, `stores`, `store`, `suggestions`, `bestsellers`,
`category`, `categories`, `deals`. See the [Barnes & Noble API
page](https://scavio.dev/barnesandnoble-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const res = (await client.barnesandnoble.search({ query: "project hail mary" })) as any;
console.log(res.data.total, res.data.count);
for (const it of res.data.items.slice(0, 5)) console.log(it.title, it.format, it.price, it.original_price, it.on_sale);
const pickup = (await client.barnesandnoble.storeAvailability({ near: "60611", ean: "9780439023528" })) as any;
console.log(pickup.data.count, pickup.data.available_count);
for (const st of pickup.data.stores.slice(0, 5)) console.log(st.name, st.distance_miles, st.eligible, st.available);
```

Every call raises the request timeout to `BARNESANDNOBLE_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### [ThriftBooks](https://scavio.dev/docs/thriftbooks-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

ThriftBooks (thriftbooks.com, the US online used-book seller): keyword search
or a catalog browse with the bestseller, deals and new release lists, filtered
by format, condition, language, genre and price; an ISBN lookup with the price
of every format and condition; a work's format x condition table with the
price, list price and quantity of each condition (a New quantity of 500 means
500 or more); one edition with a short overview excerpt; every copy for sale
of an edition; all editions of a work; customer reviews; and search
suggestions. US storefront, prices in USD as a visitor who is not signed in
sees them. 8 endpoints on `client.thriftbooks` (new in 0.101.0): `search`,
`isbn`, `work`, `edition`, `copies`, `editions`, `reviews`, `suggestions`. See
the [ThriftBooks API
page](https://scavio.dev/thriftbooks-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).

- Credits: 1 credit each. `credits_used` in the response is what was charged.

```typescript
const book = (await client.thriftbooks.isbn({ isbn: "9780593135204" })) as any;
console.log(book.data.work_id, book.data.low_price, book.data.high_price);
const table = (await client.thriftbooks.work({ work_id: book.data.work_id })) as any;
for (const fmt of table.data.formats) console.log(fmt.format, fmt.conditions.map((c: any) => [c.condition, c.price, c.quantity]));
```

Every call raises the request timeout to `THRIFTBOOKS_TIMEOUT` (240s) and
never lowers a longer client timeout; failed calls and refused inputs are not
charged, a not-found is charged.

### SEC EDGAR

**Start with `lookup()`.** Callers hold a ticker; EDGAR is keyed by CIK.

```typescript
const match = await client.sec.lookup({ query: "AAPL" });
await client.sec.company({ ticker: "AAPL" });
await client.sec.filings({ ticker: "AAPL", form: "10-K", include_history: true });
await client.sec.facts({ ticker: "AAPL", query: "revenue" });
await client.sec.concept({ ticker: "AAPL", concept: "NetIncomeLoss" });
await client.sec.search({ query: "climate risk", form: "10-K" });
```

1 credit per call, including `include_history: true`, which is the one call that
can take up to 10 lookups. Both `cik` and `ticker` accept either
spelling. XBRL concept tags are **case-sensitive** — `netincomeloss` is a 404,
so use `facts()` to see what a filer actually reports. EDGAR's
"recent" block is not a fixed window: a decade for a quiet filer, about a year
for a prolific one.

### Companies House

```typescript
const hits = await client.companiesHouse.search({ query: "Monzo" });
await client.companiesHouse.company({ company_number: "09446231" });
await client.companiesHouse.officers({ company_number: "09446231", page: 2 });
await client.companiesHouse.filingHistory({ company_number: "SC090312" });
```

1 credit per call. `company_number` is deliberately loose — the register 404s on
numbers that lost their leading zeros or arrived lower-cased, so the transport
pads and upper-cases before asking. SC, NI, OC, SO, NC, FC, BR and CE prefixes
are all supported. Search is 20 per page and capped at page 50: the register
serves a 1000-result window per term whatever hit count it advertises, and page
51 is an HTTP 416. Officers and filing history have no upper page bound — past
the last page you get an ordinary empty list.

### [Company Enrich](https://scavio.dev/docs/company-enrich?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme)

Find a company's contact details and its owner from its website or a Google
Maps `place_id`: published emails, phone numbers (E.164), social
profiles and contact page, plus the owner's name and title with the page that
names them. One endpoint, `client.company.enrich()` (new in 0.53.0). Pass
`url` (a bare domain works; social profile URLs are a 400) or `place_id`;
when both are sent, `url` is the site that gets read.

- 10 credits from a url, 20 from a place_id (1 when the Maps listing has no
  readable website). A site that cannot be reached is a free 502; 400s are free.
- `data.owner` is null when no page names one. `owner.email` is set only when
  an address on the site matches the owner's name (`email_status:
  "published"`); otherwise it is null with `"not_found"`.
- Each call reads the home page, up to 3 contact, about or team pages, and the
  privacy and terms pages.

```ts
const maps = (await client.google.mapsSearch({ query: "plumber austin tx" })) as any;
const placeId = maps.local_results[0].place_id;

const res = await client.company.enrich({ place_id: placeId });
const { company, owner } = res.data;
console.log(company.name, company.website, company.emails, company.phones, company.address);
console.log(company.socials.facebook, company.contact_page);
if (owner) console.log(owner.name, owner.title, owner.source_url, owner.email_status);
console.log(res.credits_used);
```

Calls usually take 10-45s, but a slow site can take about 2 minutes, so every call
raises the request timeout to `COMPANY_ENRICH_TIMEOUT` (180s) and never lowers
a longer client timeout.

### Google Ads Transparency

```typescript
const advertisers = await client.googleAds.advertisers({ query: "nike" });
const page1 = await client.googleAds.search({ advertiser_id: "AR123...", region: "DE" });
const page2 = await client.googleAds.search({
  advertiser_id: "AR123...",
  region: "DE",
  cursor: page1.next_cursor as string,   // re-send the SAME filters
});
await client.googleAds.creative({ advertiser_id: "AR123...", creative_id: "CR456..." });
```

1 credit per call. `search` paginates by `cursor` / `next_cursor` at 100 per
page — re-send the same filters alongside the cursor. `limit` is capped at 100 by
Google itself, which answers a larger request with zero rows rather than an
error. `advertisers` and `creative` do not paginate. **Impressions and reach are
EEA-only**: US creatives return null for `impressions_min`, `impressions_max` and
`first_shown` because Google only publishes reach where the DSA compels it. The
text, image and video format sets are disjoint — an advertiser's creatives never
overlap between them.

### Meta Ad Library

```typescript
const page1 = await client.metaAds.search({ query: "protein powder", country: "US" });
const page2 = await client.metaAds.search({
  query: "protein powder",
  cursor: page1.next_cursor as string,
});
await client.metaAds.advertiser({ page_id: "10150125871..." });
await client.metaAds.ad({ ad_archive_id: "1234567890123456" });
```

1 credit per call. `search` and `advertiser` paginate all the way through: page 1
returns 30 ads, then 10 per page via `next_cursor` — walk `has_next_page` to pull
a whole query or advertiser. The cursor is a self-contained opaque blob, so
paging is stateless and **the other filters are ignored when a cursor is
present**, so re-sending `query` alongside it is harmless and satisfies the
schema — the cursor already carries the filters. `total_results` caps at 50000 with
`total_is_capped: true`, because Meta only reports "more than 50,000". Spend,
reach, impressions and the paid-for-by disclosure exist on political and issue
ads only — set `ad_type: "political_and_issue_ads"` to expose them; commercial
ads leave those fields null.

### Usage

```typescript
const usage = await client.getUsage();
```

## Error Handling

```typescript
import { Scavio, InvalidAPIKeyError, RateLimitError } from "scavio";

try {
  const results = await client.search({ query: "test" });
} catch (error) {
  if (error instanceof InvalidAPIKeyError) {
    // 401 — bad API key
  } else if (error instanceof RateLimitError) {
    // 429 — too many requests
  }
}
```

All error classes:

| Class | HTTP Status | Description |
|-------|------------|-------------|
| `MissingAPIKeyError` | — | No API key provided |
| `ScavioConnectionError` | — | Request never reached the API (DNS, reset, TLS) |
| `ScavioTimeoutError` | — | Request exceeded the configured `timeout` |
| `BadRequestError` | 400, 422 | Invalid request parameters |
| `InvalidAPIKeyError` | 401 | Invalid API key |
| `InsufficientCreditsError` | 402 | No credits remaining |
| `NotFoundError` | 404 | No data for that id (see TikTok Shop above) |
| `RateLimitError` | 429 | Rate limit exceeded |
| `ScavioAPIError` | other | Catch-all (has `.statusCode`; a 409 from cancelling a finished job lands here) |
| `ScavioJobTimeoutError` | — | `crawl()`/`batch()` with `wait: true` outlived `waitTimeout`; carries `jobId` |

Threads and Kuaishou answer a missing or conflicting identifier with **422**, not
400 — those routes have no 400 at all. Both map to `BadRequestError`, so one
`catch (e) { if (e instanceof BadRequestError) }` covers validation failures on
every platform. `e.statusCode` still reports whichever status the API sent.

Every class extends `ScavioError`, so `catch (e) { if (e instanceof ScavioError) }`
matches all of them. All except `MissingAPIKeyError`, `ScavioConnectionError` and
`ScavioTimeoutError` carry `.statusCode` and `.responseBody`.

## Runtime Support

- Node.js 18+
- Deno
- Bun

Zero dependencies — uses native `fetch`.

## License

MIT


## About Scavio

[Scavio](https://scavio.dev?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) is a unified web data and
[search API for AI agents](https://scavio.dev/search-api-for-ai-agents?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) — one API
key, structured JSON. It is a real-time
[Tavily alternative](https://scavio.dev/alternatives/tavily?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) and
[SerpAPI alternative](https://scavio.dev/alternatives/serpapi?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), and with
`extract()` it also covers the read-any-URL job people reach for Firecrawl to do.

What teams build on it:

- **SERP and answer engines** — [Google Search API](https://scavio.dev/google-search-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) for organic results, news, images, maps and the knowledge graph
- **Price and catalog monitoring** — [Amazon Product API](https://scavio.dev/amazon-product-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [Walmart Product API](https://scavio.dev/walmart-product-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), eBay, Target and Home Depot product, review and seller data, Mercado Libre listings, reviews and best sellers in Mexico, Brazil, Argentina and Colombia
- **Real estate and travel pipelines** — Zillow, Redfin and Realtor.com listings and market stats, Rightmove UK listings and England and Wales sold prices since 1995, Booking, Airbnb and Tripadvisor rates and reviews
- **Review mining and competitive research** — Trustpilot, Yelp, G2, Capterra, Glassdoor, App Store and Google Play reviews on one shape
- **Recruiting and company intelligence** — Indeed jobs, Glassdoor salaries, SEC EDGAR filings and XBRL facts, UK Companies House officers and filing history
- **Ad and creative intelligence** — Google Ads Transparency Center and Meta Ad Library creatives
- **Social listening** — [YouTube API](https://scavio.dev/youtube-transcript-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [TikTok API](https://scavio.dev/tiktok-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [Instagram API](https://scavio.dev/instagram-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [Reddit API](https://scavio.dev/reddit-api?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [X API](https://scavio.dev/docs/x-search?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), [LinkedIn API](https://scavio.dev/docs/linkedin-person?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme), Threads and Kuaishou
- **RAG ingestion** — `extract()` reads any URL and hands back readability Markdown ready to chunk and embed

Teams choosing between providers can [compare Scavio vs alternatives](https://scavio.dev/compare?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) side by side.

Get a free [API key](https://dashboard.scavio.dev/sign-up?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme) and explore the [documentation](https://scavio.dev/docs/introduction?utm_source=npm-scavio-js&utm_medium=package&utm_campaign=readme).
