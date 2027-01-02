import { MissingAPIKeyError, ScavioConnectionError, ScavioError, ScavioTimeoutError } from "./errors.js";
import { BASE_URL, DEFAULT_MAX_RETRIES, DEFAULT_TIMEOUT, buildHeaders, buildQuery, handleError, request } from "./http.js";
import { RateLimiter } from "./rate-limiter.js";
import { ToolsNamespace } from "./tools.js";
import { AmazonNamespace } from "./namespaces/amazon.js";
import type { GoogleSearchOptions } from "./namespaces/google.js";
import { GoogleNamespace } from "./namespaces/google.js";
import { RedditNamespace } from "./namespaces/reddit.js";
import { TikTokNamespace } from "./namespaces/tiktok.js";
import { TikTokShopNamespace } from "./namespaces/tiktok-shop.js";
import { InstagramNamespace } from "./namespaces/instagram.js";
import { WalmartNamespace } from "./namespaces/walmart.js";
import { YouTubeNamespace } from "./namespaces/youtube.js";
import { XNamespace } from "./namespaces/x.js";
import { LinkedInNamespace } from "./namespaces/linkedin.js";
import { ThreadsNamespace } from "./namespaces/threads.js";
import { KuaishouNamespace } from "./namespaces/kuaishou.js";
import { EbayNamespace } from "./namespaces/ebay.js";
import { TargetNamespace } from "./namespaces/target.js";
import { HomeDepotNamespace } from "./namespaces/home-depot.js";
import { ZillowNamespace } from "./namespaces/zillow.js";
import { RedfinNamespace } from "./namespaces/redfin.js";
import { BookingNamespace } from "./namespaces/booking.js";
import { AirbnbNamespace } from "./namespaces/airbnb.js";
import { TripadvisorNamespace } from "./namespaces/tripadvisor.js";
import { YelpNamespace } from "./namespaces/yelp.js";
import { IndeedNamespace } from "./namespaces/indeed.js";
import { GlassdoorNamespace } from "./namespaces/glassdoor.js";
import { AppStoreNamespace } from "./namespaces/app-store.js";
import { GooglePlayNamespace } from "./namespaces/google-play.js";
import { G2Namespace } from "./namespaces/g2.js";
import { CapterraNamespace } from "./namespaces/capterra.js";
import { SECNamespace } from "./namespaces/sec.js";
import { CompaniesHouseNamespace } from "./namespaces/companies-house.js";
import { GoogleAdsNamespace } from "./namespaces/google-ads.js";
import { MetaAdsNamespace } from "./namespaces/meta-ads.js";
import { CostcoNamespace } from "./namespaces/costco.js";
import { HebNamespace } from "./namespaces/heb.js";
import { KrogerNamespace } from "./namespaces/kroger.js";
import { PublixNamespace } from "./namespaces/publix.js";
import { IkeaNamespace } from "./namespaces/ikea.js";
import { WayfairNamespace } from "./namespaces/wayfair.js";
import { AshleyNamespace } from "./namespaces/ashley.js";
import { MaisonsDuMondeNamespace } from "./namespaces/maisonsdumonde.js";
import { DecathlonNamespace } from "./namespaces/decathlon.js";
import { SpecsNamespace } from "./namespaces/specs.js";
import { LowesNamespace } from "./namespaces/lowes.js";
import { AcehardwareNamespace } from "./namespaces/acehardware.js";
import { TractorsupplyNamespace } from "./namespaces/tractorsupply.js";
import { MichaelsNamespace } from "./namespaces/michaels.js";
import { NikeNamespace } from "./namespaces/nike.js";
import { StaplesNamespace } from "./namespaces/staples.js";
import { SamsClubNamespace } from "./namespaces/sams-club.js";
import { CanadianTireNamespace } from "./namespaces/canadian-tire.js";
import { SportchekNamespace } from "./namespaces/sportchek.js";
import { MarksNamespace } from "./namespaces/marks.js";
import { RonaNamespace } from "./namespaces/rona.js";
import { DollarGeneralNamespace } from "./namespaces/dollar-general.js";
import { DollarTreeNamespace } from "./namespaces/dollartree.js";
import { DiscountTireNamespace } from "./namespaces/discounttire.js";
import { VevorNamespace } from "./namespaces/vevor.js";
import { NellisNamespace } from "./namespaces/nellis.js";
import { SephoraNamespace } from "./namespaces/sephora.js";
import { UltaNamespace } from "./namespaces/ulta.js";
import { DermstoreNamespace } from "./namespaces/dermstore.js";
import { AldiNamespace } from "./namespaces/aldi.js";
import { InstacartNamespace } from "./namespaces/instacart.js";
import { PcexpressNamespace } from "./namespaces/pcexpress.js";
import { SpacenkNamespace } from "./namespaces/spacenk.js";
import { LookfantasticNamespace } from "./namespaces/lookfantastic.js";
import { CultbeautyNamespace } from "./namespaces/cultbeauty.js";
import { YesstyleNamespace } from "./namespaces/yesstyle.js";
import { NotinoNamespace } from "./namespaces/notino.js";
import { DouglasNamespace } from "./namespaces/douglas.js";
import { BootsNamespace } from "./namespaces/boots.js";
import { RockautoNamespace } from "./namespaces/rockauto.js";
import { CarscomNamespace } from "./namespaces/carscom.js";
import { AutotraderNamespace } from "./namespaces/autotrader.js";
import { CargurusNamespace } from "./namespaces/cargurus.js";
import { CarmaxNamespace } from "./namespaces/carmax.js";
import { CarvanaNamespace } from "./namespaces/carvana.js";
import { BringatrailerNamespace } from "./namespaces/bringatrailer.js";
import { RentcomNamespace } from "./namespaces/rentcom.js";
import { TruliaNamespace } from "./namespaces/trulia.js";
import { StreeteasyNamespace } from "./namespaces/streeteasy.js";
import { RentcafeNamespace } from "./namespaces/rentcafe.js";
import { VrboNamespace } from "./namespaces/vrbo.js";
import { TruecarNamespace } from "./namespaces/truecar.js";
import { EdmundsNamespace } from "./namespaces/edmunds.js";
import { KbbNamespace } from "./namespaces/kbb.js";
import { MovotoNamespace } from "./namespaces/movoto.js";
import { HotpadsNamespace } from "./namespaces/hotpads.js";
import { ApartmentlistNamespace } from "./namespaces/apartmentlist.js";
import { CompassNamespace } from "./namespaces/compass.js";
import { AffordablehousingNamespace } from "./namespaces/affordablehousing.js";
import { LennarNamespace } from "./namespaces/lennar.js";
import { ExtraspaceNamespace } from "./namespaces/extraspace.js";
import { PublicstorageNamespace } from "./namespaces/publicstorage.js";
import { EstatesalesNamespace } from "./namespaces/estatesales.js";
import { GoodreadsNamespace } from "./namespaces/goodreads.js";
import { ExpediaNamespace } from "./namespaces/expedia.js";
import { AcademyNamespace } from "./namespaces/academy.js";
import { BathandbodyworksNamespace } from "./namespaces/bathandbodyworks.js";
import { GapNamespace } from "./namespaces/gap.js";
import { RakutenNamespace } from "./namespaces/rakuten.js";
import { BjsNamespace } from "./namespaces/bjs.js";
import { ZapposNamespace } from "./namespaces/zappos.js";
import { NeweggNamespace } from "./namespaces/newegg.js";
import { ReiNamespace } from "./namespaces/rei.js";
import { QvcNamespace } from "./namespaces/qvc.js";
import { BarnesandnobleNamespace } from "./namespaces/barnesandnoble.js";
import { ThriftbooksNamespace } from "./namespaces/thriftbooks.js";
import { UhaulNamespace } from "./namespaces/uhaul.js";
import { WilliamssonomaNamespace } from "./namespaces/williamssonoma.js";
import { BelkNamespace } from "./namespaces/belk.js";
import { AbercrombieNamespace } from "./namespaces/abercrombie.js";
import { LlbeanNamespace } from "./namespaces/llbean.js";
import { SweetwaterNamespace } from "./namespaces/sweetwater.js";
import { BedbathbeyondNamespace } from "./namespaces/bedbathbeyond.js";
import { KabumNamespace } from "./namespaces/kabum.js";
import { MagaluNamespace } from "./namespaces/magalu.js";
import { CasasbahiaNamespace } from "./namespaces/casasbahia.js";
import { BuscapeNamespace } from "./namespaces/buscape.js";
import { RdsaudeNamespace } from "./namespaces/rdsaude.js";
import { ReclameaquiNamespace } from "./namespaces/reclameaqui.js";
import { LeroymerlinNamespace } from "./namespaces/leroymerlin.js";
import { NaturaNamespace } from "./namespaces/natura.js";
import { BoticarioNamespace } from "./namespaces/boticario.js";
import { CentauroNamespace } from "./namespaces/centauro.js";
import { EnjoeiNamespace } from "./namespaces/enjoei.js";
import { AtacadaoNamespace } from "./namespaces/atacadao.js";
import { CarrefourbrNamespace } from "./namespaces/carrefourbr.js";
import { TerabyteNamespace } from "./namespaces/terabyte.js";
import { CobasiNamespace } from "./namespaces/cobasi.js";
import { NetshoesNamespace } from "./namespaces/netshoes.js";
import { EstantevirtualNamespace } from "./namespaces/estantevirtual.js";
import { CeaNamespace } from "./namespaces/cea.js";
import { RennerNamespace } from "./namespaces/renner.js";
import { PichauNamespace } from "./namespaces/pichau.js";
import { DafitiNamespace } from "./namespaces/dafiti.js";
import { RiachueloNamespace } from "./namespaces/riachuelo.js";
import { PetzNamespace } from "./namespaces/petz.js";
import { GlobalindustrialNamespace } from "./namespaces/globalindustrial.js";
import { MscNamespace } from "./namespaces/msc.js";
import { ZoroNamespace } from "./namespaces/zoro.js";
import { BstockNamespace } from "./namespaces/bstock.js";
import { McmasterNamespace } from "./namespaces/mcmaster.js";
import { SallybeautyNamespace } from "./namespaces/sallybeauty.js";
import { LiquidationNamespace } from "./namespaces/liquidation.js";
import { FergusonNamespace } from "./namespaces/ferguson.js";
import { SupplyhouseNamespace } from "./namespaces/supplyhouse.js";
import { DigikeyNamespace } from "./namespaces/digikey.js";
import { MouserNamespace } from "./namespaces/mouser.js";
import { RscomponentsNamespace } from "./namespaces/rscomponents.js";
import { MeijerNamespace } from "./namespaces/meijer.js";
import { AliexpressNamespace } from "./namespaces/aliexpress.js";
import { MetroNamespace } from "./namespaces/metro.js";
import { AnkorstoreNamespace } from "./namespaces/ankorstore.js";
import { VeepeeNamespace } from "./namespaces/veepee.js";
import { AlibabaNamespace } from "./namespaces/alibaba.js";
import { Alibaba1688Namespace } from "./namespaces/alibaba1688.js";
import { MercatoNamespace } from "./namespaces/mercato.js";
import { ColesNamespace } from "./namespaces/coles.js";
import { WoolworthsNamespace } from "./namespaces/woolworths.js";
import { BunningsNamespace } from "./namespaces/bunnings.js";
import { TescoNamespace } from "./namespaces/tesco.js";
import { SainsburysNamespace } from "./namespaces/sainsburys.js";
import { AsdaNamespace } from "./namespaces/asda.js";
import { MarktplaatsNamespace } from "./namespaces/marktplaats.js";
import { CdiscountNamespace } from "./namespaces/cdiscount.js";
import { OttoNamespace } from "./namespaces/otto.js";
import { MediaMarktNamespace } from "./namespaces/mediamarkt.js";
import { FnacNamespace } from "./namespaces/fnac.js";
import { DartyNamespace } from "./namespaces/darty.js";
import { CurrysNamespace } from "./namespaces/currys.js";
import { PcComponentesNamespace } from "./namespaces/pccomponentes.js";
import { AlbertHeijnNamespace } from "./namespaces/albertheijn.js";
import { JumboNamespace } from "./namespaces/jumbo.js";
import { JbHifiNamespace } from "./namespaces/jbhifi.js";
import { ElCorteInglesNamespace } from "./namespaces/elcorteingles.js";
import { BigWNamespace } from "./namespaces/bigw.js";
import { GoatNamespace } from "./namespaces/goat.js";
import { StockXNamespace } from "./namespaces/stockx.js";
import { SsenseNamespace } from "./namespaces/ssense.js";
import { VestiaireNamespace } from "./namespaces/vestiaire.js";
import { EbidNamespace } from "./namespaces/ebid.js";
import { BonanzaNamespace } from "./namespaces/bonanza.js";
import { DiscogsNamespace } from "./namespaces/discogs.js";
import { WhatnotNamespace } from "./namespaces/whatnot.js";
import { GrailedNamespace } from "./namespaces/grailed.js";
import { CurtsyNamespace } from "./namespaces/curtsy.js";
import { ReverbNamespace } from "./namespaces/reverb.js";
import { ShopifyNamespace } from "./namespaces/shopify.js";
import { HottopicNamespace } from "./namespaces/hottopic.js";
import { SpencersNamespace } from "./namespaces/spencers.js";
import { PartycityNamespace } from "./namespaces/partycity.js";
import { FivebelowNamespace } from "./namespaces/fivebelow.js";
import { FamilydollarNamespace } from "./namespaces/familydollar.js";
import { OfficedepotNamespace } from "./namespaces/officedepot.js";
import { QuillNamespace } from "./namespaces/quill.js";
import { TjmaxxNamespace } from "./namespaces/tjmaxx.js";
import { AlbertsonsNamespace } from "./namespaces/albertsons.js";
import { SkatewarehouseNamespace } from "./namespaces/skatewarehouse.js";
import { BooksamillionNamespace } from "./namespaces/booksamillion.js";
import { DisneystoreNamespace } from "./namespaces/disneystore.js";
import { BuildabearNamespace } from "./namespaces/buildabear.js";
import { HallmarkNamespace } from "./namespaces/hallmark.js";
import { EntertainmentearthNamespace } from "./namespaces/entertainmentearth.js";
import { JourneysNamespace } from "./namespaces/journeys.js";
import { PacsunNamespace } from "./namespaces/pacsun.js";
import { RackroomshoesNamespace } from "./namespaces/rackroomshoes.js";
import { ScheelsNamespace } from "./namespaces/scheels.js";
import { FarmandfleetNamespace } from "./namespaces/farmandfleet.js";
import { TackledirectNamespace } from "./namespaces/tackledirect.js";
import { AdidasNamespace } from "./namespaces/adidas.js";
import { CoachNamespace } from "./namespaces/coach.js";
import { CrocsNamespace } from "./namespaces/crocs.js";
import { OnrunningNamespace } from "./namespaces/onrunning.js";
import { UnderarmourNamespace } from "./namespaces/underarmour.js";
import { YetiNamespace } from "./namespaces/yeti.js";
import { SharkninjaNamespace } from "./namespaces/sharkninja.js";
import { TitleistNamespace } from "./namespaces/titleist.js";
import { TaylormadeNamespace } from "./namespaces/taylormade.js";
import { HarleydavidsonNamespace } from "./namespaces/harleydavidson.js";
import { StoneislandNamespace } from "./namespaces/stoneisland.js";
import { LouisvuittonNamespace } from "./namespaces/louisvuitton.js";
import { SupremeNamespace } from "./namespaces/supreme.js";
import { HersheysNamespace } from "./namespaces/hersheys.js";
import { AsicsNamespace } from "./namespaces/asics.js";
import { IlvaNamespace } from "./namespaces/ilva.js";
import { PokemoncenterNamespace } from "./namespaces/pokemoncenter.js";
import { SubitoNamespace } from "./namespaces/subito.js";
import { WallapopNamespace } from "./namespaces/wallapop.js";
import { VictoriassecretNamespace } from "./namespaces/victoriassecret.js";
import { MicrosoftstoreNamespace } from "./namespaces/microsoftstore.js";
import { PlaystationdirectNamespace } from "./namespaces/playstationdirect.js";
import { BhphotoNamespace } from "./namespaces/bhphoto.js";
import { AdoramaNamespace } from "./namespaces/adorama.js";
import { DysonNamespace } from "./namespaces/dyson.js";
import { LenovoNamespace } from "./namespaces/lenovo.js";
import { MsiNamespace } from "./namespaces/msi.js";
import { OverclockersNamespace } from "./namespaces/overclockers.js";
import { MichaelkorsNamespace } from "./namespaces/michaelkors.js";
import { JellycatNamespace } from "./namespaces/jellycat.js";
import { AmericaneagleNamespace } from "./namespaces/americaneagle.js";
import { ScanNamespace } from "./namespaces/scan.js";
import { LgNamespace } from "./namespaces/lg.js";
import { LululemonNamespace } from "./namespaces/lululemon.js";
import { WootNamespace } from "./namespaces/woot.js";
import { UggNamespace } from "./namespaces/ugg.js";
import { RevolveNamespace } from "./namespaces/revolve.js";
import { AsusNamespace } from "./namespaces/asus.js";
import { DellNamespace } from "./namespaces/dell.js";
import { CorsairNamespace } from "./namespaces/corsair.js";
import { CanadacomputersNamespace } from "./namespaces/canadacomputers.js";
import { UbiquitiNamespace } from "./namespaces/ubiquiti.js";
import { SparkfunNamespace } from "./namespaces/sparkfun.js";
import { PishopNamespace } from "./namespaces/pishop.js";
import { HpstoreNamespace } from "./namespaces/hpstore.js";
import { VerizonNamespace } from "./namespaces/verizon.js";
import { CanonNamespace } from "./namespaces/canon.js";
import { BrotherNamespace } from "./namespaces/brother.js";
import { AntonlineNamespace } from "./namespaces/antonline.js";
import { CanakitNamespace } from "./namespaces/canakit.js";
import { SamsungNamespace } from "./namespaces/samsung.js";
import { RazerNamespace } from "./namespaces/razer.js";
import { OnbuyNamespace } from "./namespaces/onbuy.js";
import { WaterstonesNamespace } from "./namespaces/waterstones.js";
import { TheworksNamespace } from "./namespaces/theworks.js";
import { VidaxlNamespace } from "./namespaces/vidaxl.js";
import { HmvNamespace } from "./namespaces/hmv.js";
import { CostwayNamespace } from "./namespaces/costway.js";
import { OverstockNamespace } from "./namespaces/overstock.js";
import { KleinanzeigenNamespace } from "./namespaces/kleinanzeigen.js";
import { TraderaNamespace } from "./namespaces/tradera.js";
import { DhgateNamespace } from "./namespaces/dhgate.js";
import { LondondrugsNamespace } from "./namespaces/londondrugs.js";
import { TrademeNamespace } from "./namespaces/trademe.js";
import { ShoppersdrugmartNamespace } from "./namespaces/shoppersdrugmart.js";
import { SimilarwebNamespace } from "./namespaces/similarweb.js";
import { ShopeeNamespace } from "./namespaces/shopee.js";
import { WeiboNamespace } from "./namespaces/weibo.js";
import { TwitchNamespace } from "./namespaces/twitch.js";
import { PinterestNamespace } from "./namespaces/pinterest.js";
import { GitHubNamespace } from "./namespaces/github.js";
import { FacebookNamespace } from "./namespaces/facebook.js";
import { EtsyNamespace } from "./namespaces/etsy.js";
import { DouyinNamespace } from "./namespaces/douyin.js";
import { BehanceNamespace } from "./namespaces/behance.js";
import { BlueskyNamespace } from "./namespaces/bluesky.js";
import { DeviantArtNamespace } from "./namespaces/deviantart.js";
import { DiscordNamespace } from "./namespaces/discord.js";
import { DiscourseNamespace } from "./namespaces/discourse.js";
import { DoubanNamespace } from "./namespaces/douban.js";
import { DribbbleNamespace } from "./namespaces/dribbble.js";
import { GabNamespace } from "./namespaces/gab.js";
import { HackerNewsNamespace } from "./namespaces/hackernews.js";
import { JuejinNamespace } from "./namespaces/juejin.js";
import { LemmyNamespace } from "./namespaces/lemmy.js";
import { LobstersNamespace } from "./namespaces/lobsters.js";
import { LowEndTalkNamespace } from "./namespaces/lowendtalk.js";
import { MastodonNamespace } from "./namespaces/mastodon.js";
import { MediumNamespace } from "./namespaces/medium.js";
import { NextdoorNamespace } from "./namespaces/nextdoor.js";
import { NodeSeekNamespace } from "./namespaces/nodeseek.js";
import { PatreonNamespace } from "./namespaces/patreon.js";
import { ProductHuntNamespace } from "./namespaces/producthunt.js";
import { PttNamespace } from "./namespaces/ptt.js";
import { SnapchatNamespace } from "./namespaces/snapchat.js";
import { SspaiNamespace } from "./namespaces/sspai.js";
import { StackOverflowNamespace } from "./namespaces/stackoverflow.js";
import { SubstackNamespace } from "./namespaces/substack.js";
import { TelegramNamespace } from "./namespaces/telegram.js";
import { ToutiaoNamespace } from "./namespaces/toutiao.js";
import { TruthSocialNamespace } from "./namespaces/truthsocial.js";
import { TumblrNamespace } from "./namespaces/tumblr.js";
import { V2exNamespace } from "./namespaces/v2ex.js";
import { VkNamespace } from "./namespaces/vk.js";
import { WechatNamespace } from "./namespaces/wechat.js";
import { WechatChannelsNamespace } from "./namespaces/wechat-channels.js";
import { XiaohongshuNamespace } from "./namespaces/xiaohongshu.js";
import { ZhihuNamespace } from "./namespaces/zhihu.js";
import { TemuNamespace } from "./namespaces/temu.js";
import { WorldmarketNamespace } from "./namespaces/worldmarket.js";
import { SkechersNamespace } from "./namespaces/skechers.js";
import { PandoraNamespace } from "./namespaces/pandora.js";
import { BoseNamespace } from "./namespaces/bose.js";
import { LandsendNamespace } from "./namespaces/landsend.js";
import { NeimanmarcusNamespace } from "./namespaces/neimanmarcus.js";
import { RalphlaurenNamespace } from "./namespaces/ralphlauren.js";
import { ColumbiaNamespace } from "./namespaces/columbia.js";
import { BootbarnNamespace } from "./namespaces/bootbarn.js";
import { SportsmansNamespace } from "./namespaces/sportsmans.js";
import { DoordashNamespace } from "./namespaces/doordash.js";
import { UbereatsNamespace } from "./namespaces/ubereats.js";
import { TalabatNamespace } from "./namespaces/talabat.js";
import { AdsNamespace } from "./namespaces/ads.js";
import { MicroCenterNamespace } from "./namespaces/micro-center.js";
import { WalgreensNamespace } from "./namespaces/walgreens.js";
import { CvsNamespace } from "./namespaces/cvs.js";
import { WholeFoodsNamespace } from "./namespaces/whole-foods.js";
import { HarborFreightNamespace } from "./namespaces/harbor-freight.js";
import { AutozoneNamespace } from "./namespaces/autozone.js";
import { OreillyNamespace } from "./namespaces/oreilly.js";
import { PetsmartNamespace } from "./namespaces/petsmart.js";
import { PetcoNamespace } from "./namespaces/petco.js";
import { IherbNamespace } from "./namespaces/iherb.js";
import { ChewyNamespace } from "./namespaces/chewy.js";
import { MenardsNamespace } from "./namespaces/menards.js";
import { NordstromNamespace } from "./namespaces/nordstrom.js";
import { NordstromRackNamespace } from "./namespaces/nordstrom-rack.js";
import { BestBuyNamespace } from "./namespaces/best-buy.js";
import { TcgplayerNamespace } from "./namespaces/tcgplayer.js";
import { VintedNamespace } from "./namespaces/vinted.js";
import { MacysNamespace } from "./namespaces/macys.js";
import { SaksNamespace } from "./namespaces/saks.js";
import { KohlsNamespace } from "./namespaces/kohls.js";
import { JcpenneyNamespace } from "./namespaces/jcpenney.js";
import { DicksNamespace } from "./namespaces/dicks.js";
import { FootlockerNamespace } from "./namespaces/footlocker.js";
import { FanaticsNamespace } from "./namespaces/fanatics.js";
import { CarrefourNamespace } from "./namespaces/carrefour.js";
import { AllegroNamespace } from "./namespaces/allegro.js";
import { OlxNamespace } from "./namespaces/olx.js";
import { TrendyolNamespace } from "./namespaces/trendyol.js";
import { NintendoNamespace } from "./namespaces/nintendo.js";
import { HmNamespace } from "./namespaces/hm.js";
import { ZaraNamespace } from "./namespaces/zara.js";
import { AsosNamespace } from "./namespaces/asos.js";
import { FashionnovaNamespace } from "./namespaces/fashionnova.js";
import { ArgosNamespace } from "./namespaces/argos.js";
import { MediaExpertNamespace } from "./namespaces/mediaexpert.js";
import { ActionNamespace } from "./namespaces/action.js";
import { HemaNamespace } from "./namespaces/hema.js";
import { MercariNamespace } from "./namespaces/mercari.js";
import { BolcomNamespace } from "./namespaces/bolcom.js";
import { UniqloNamespace } from "./namespaces/uniqlo.js";
import { DepopNamespace } from "./namespaces/depop.js";
import { PoshmarkNamespace } from "./namespaces/poshmark.js";
import { OfferupNamespace } from "./namespaces/offerup.js";
import { ThredupNamespace } from "./namespaces/thredup.js";
import { CompanyNamespace } from "./namespaces/company.js";
import { BatchNamespace } from "./namespaces/batch.js";
import { TrustpilotNamespace } from "./namespaces/trustpilot.js";
import { ChatgptNamespace } from "./namespaces/chatgpt.js";
import { GeminiNamespace } from "./namespaces/gemini.js";
import { RealtorNamespace } from "./namespaces/realtor.js";
import { RightmoveNamespace } from "./namespaces/rightmove.js";
import { MercadoLibreNamespace } from "./namespaces/mercadolibre.js";
import { ExtractNamespace } from "./namespaces/extract.js";

/**
 * Default client-side rate limit, safe on every plan including free.
 */
export const DEFAULT_MAX_REQUESTS_PER_SECOND = 1;

/**
 * Highest client-side rate limit accepted, matching the largest plan limit.
 */
export const MAX_REQUESTS_PER_SECOND = 50;

export interface ScavioConfig {
  apiKey?: string;
  baseUrl?: string;
  timeout?: number;
  maxRequestsPerSecond?: number;
  /**
   * Additional retry attempts after the first request on transient failures
   * (HTTP 429/500/502/503/504 and network/timeout errors). Defaults to 2.
   * Set to 0 to disable retries.
   */
  maxRetries?: number;
}

/**
 * Options for the top-level `extract()` method.
 *
 * Extract is a CORE endpoint, not a platform: it reads any URL, so it hangs
 * off the client itself rather than a namespace.
 */
export interface ExtractOptions {
  /**
   * Page to read. http(s) only; a bare host is upgraded to https. Loopback,
   * private, link-local and cloud-metadata hosts are rejected with a 400.
   * 1-2048 characters.
   */
  url: string;
  /**
   * Output format (default "markdown").
   *
   * - "html": the raw page, unmodified.
   * - "markdown": readability extraction - boilerplate stripped.
   * - "text": that markdown flattened to plain text.
   */
  format?: "html" | "markdown" | "text";
  /**
   * Fetch tier, and THE PRICE-BEARING PARAM (default "normal").
   *
   * - "normal": the standard fetch - 1 credit.
   * - "advanced": renders JavaScript, for JS-built pages - 1 credit.
   * - "ultra": the hardest pages - 2 credits.
   */
  mode?: "normal" | "advanced" | "ultra";
  [key: string]: unknown;
}

/**
 * `scavio.extract`: call it to read one page, or use its methods for the
 * website operations - `scavio.extract.map()`, `.crawl()`, `.crawlStatus()`,
 * `.cancelCrawl()`, `.batch()`, `.batchStatus()`, `.cancelBatch()`.
 */
export interface Extract extends ExtractNamespace {
  (options: ExtractOptions): Promise<Record<string, unknown>>;
}

/**
 * Holds the single-page Extract call. TypeScript cannot declare a method and
 * a property of the same name on one class, so the implementation lives here
 * and `Scavio` narrows `extract` to the callable `Extract` namespace, which
 * delegates to this method when called.
 */
abstract class ScavioCore {
  /** @internal */
  abstract _post(
    path: string,
    body: object,
    headers?: Record<string, string>,
  ): Promise<Record<string, unknown>>;

  /**
   * Read ANY web page and get it back as readability Markdown (the default),
   * plain text, or raw HTML. Returns `{ url, format, mode, content,
   * content_length }`.
   *
   * Extract is a core endpoint, not a platform: `scavio.extract({ url })`
   * reads one page, and `scavio.extract.map()` / `.crawl()` / `.batch()` work
   * on whole sites and URL lists.
   *
   * Credits are a function of `mode`, not a flat per-call constant:
   * "normal" costs 1, "advanced" costs 1, "ultra" costs 2. Billing happens
   * only on a successful extraction - a dead link, bot wall or timeout costs
   * nothing.
   *
   * Start on "normal". Move to "advanced" when the page builds its content in
   * the browser, and to "ultra" only when a bot wall blocks the other two.
   *
   * @example
   * const page = await scavio.extract({ url: "https://example.com/pricing" });
   * console.log(page.content);
   */
  async extract(options: ExtractOptions): Promise<Record<string, unknown>> {
    return this._post("/api/v1/extract", options);
  }
}

export class Scavio extends ScavioCore {
  /** Read one page (call it), or map / crawl / batch-extract (its methods). */
  declare readonly extract: Extract;
  readonly google: GoogleNamespace;
  readonly amazon: AmazonNamespace;
  readonly walmart: WalmartNamespace;
  readonly youtube: YouTubeNamespace;
  readonly reddit: RedditNamespace;
  readonly tiktok: TikTokNamespace;
  readonly tiktokShop: TikTokShopNamespace;
  readonly instagram: InstagramNamespace;
  readonly x: XNamespace;
  readonly linkedin: LinkedInNamespace;
  readonly threads: ThreadsNamespace;
  readonly kuaishou: KuaishouNamespace;
  readonly ebay: EbayNamespace;
  readonly target: TargetNamespace;
  readonly homeDepot: HomeDepotNamespace;
  readonly zillow: ZillowNamespace;
  readonly redfin: RedfinNamespace;
  readonly booking: BookingNamespace;
  readonly airbnb: AirbnbNamespace;
  readonly tripadvisor: TripadvisorNamespace;
  readonly yelp: YelpNamespace;
  readonly indeed: IndeedNamespace;
  readonly glassdoor: GlassdoorNamespace;
  readonly appStore: AppStoreNamespace;
  readonly googlePlay: GooglePlayNamespace;
  readonly g2: G2Namespace;
  readonly capterra: CapterraNamespace;
  readonly sec: SECNamespace;
  readonly companiesHouse: CompaniesHouseNamespace;
  readonly googleAds: GoogleAdsNamespace;
  readonly metaAds: MetaAdsNamespace;
  readonly costco: CostcoNamespace;
  readonly heb: HebNamespace;
  readonly kroger: KrogerNamespace;
  readonly publix: PublixNamespace;
  readonly ikea: IkeaNamespace;
  readonly wayfair: WayfairNamespace;
  readonly ashley: AshleyNamespace;
  readonly maisonsdumonde: MaisonsDuMondeNamespace;
  readonly decathlon: DecathlonNamespace;
  readonly specs: SpecsNamespace;
  readonly lowes: LowesNamespace;
  readonly acehardware: AcehardwareNamespace;
  readonly tractorsupply: TractorsupplyNamespace;
  readonly michaels: MichaelsNamespace;
  readonly nike: NikeNamespace;
  readonly staples: StaplesNamespace;
  readonly samsClub: SamsClubNamespace;
  readonly canadianTire: CanadianTireNamespace;
  readonly sportchek: SportchekNamespace;
  readonly marks: MarksNamespace;
  readonly rona: RonaNamespace;
  readonly dollarGeneral: DollarGeneralNamespace;
  readonly dollartree: DollarTreeNamespace;
  readonly discounttire: DiscountTireNamespace;
  readonly vevor: VevorNamespace;
  readonly nellis: NellisNamespace;
  readonly sephora: SephoraNamespace;
  readonly ulta: UltaNamespace;
  readonly dermstore: DermstoreNamespace;
  readonly aldi: AldiNamespace;
  readonly instacart: InstacartNamespace;
  readonly pcexpress: PcexpressNamespace;
  readonly spacenk: SpacenkNamespace;
  readonly lookfantastic: LookfantasticNamespace;
  readonly cultbeauty: CultbeautyNamespace;
  readonly yesstyle: YesstyleNamespace;
  readonly notino: NotinoNamespace;
  readonly douglas: DouglasNamespace;
  readonly boots: BootsNamespace;
  readonly rockauto: RockautoNamespace;
  readonly carscom: CarscomNamespace;
  readonly autotrader: AutotraderNamespace;
  readonly cargurus: CargurusNamespace;
  readonly carmax: CarmaxNamespace;
  readonly carvana: CarvanaNamespace;
  readonly bringatrailer: BringatrailerNamespace;
  readonly rentcom: RentcomNamespace;
  readonly trulia: TruliaNamespace;
  readonly streeteasy: StreeteasyNamespace;
  readonly rentcafe: RentcafeNamespace;
  readonly vrbo: VrboNamespace;
  readonly truecar: TruecarNamespace;
  readonly edmunds: EdmundsNamespace;
  readonly kbb: KbbNamespace;
  readonly movoto: MovotoNamespace;
  readonly hotpads: HotpadsNamespace;
  readonly apartmentlist: ApartmentlistNamespace;
  readonly compass: CompassNamespace;
  readonly affordablehousing: AffordablehousingNamespace;
  readonly lennar: LennarNamespace;
  readonly extraspace: ExtraspaceNamespace;
  readonly publicstorage: PublicstorageNamespace;
  readonly estatesales: EstatesalesNamespace;
  readonly goodreads: GoodreadsNamespace;
  readonly expedia: ExpediaNamespace;
  readonly academy: AcademyNamespace;
  readonly bathandbodyworks: BathandbodyworksNamespace;
  readonly gap: GapNamespace;
  readonly rakuten: RakutenNamespace;
  readonly bjs: BjsNamespace;
  readonly zappos: ZapposNamespace;
  readonly newegg: NeweggNamespace;
  readonly rei: ReiNamespace;
  readonly qvc: QvcNamespace;
  readonly barnesandnoble: BarnesandnobleNamespace;
  readonly thriftbooks: ThriftbooksNamespace;
  readonly uhaul: UhaulNamespace;
  readonly williamssonoma: WilliamssonomaNamespace;
  readonly belk: BelkNamespace;
  readonly abercrombie: AbercrombieNamespace;
  readonly llbean: LlbeanNamespace;
  readonly sweetwater: SweetwaterNamespace;
  readonly bedbathbeyond: BedbathbeyondNamespace;
  readonly kabum: KabumNamespace;
  readonly magalu: MagaluNamespace;
  readonly casasbahia: CasasbahiaNamespace;
  readonly buscape: BuscapeNamespace;
  readonly rdsaude: RdsaudeNamespace;
  readonly reclameaqui: ReclameaquiNamespace;
  readonly leroymerlin: LeroymerlinNamespace;
  readonly natura: NaturaNamespace;
  readonly boticario: BoticarioNamespace;
  readonly centauro: CentauroNamespace;
  readonly enjoei: EnjoeiNamespace;
  readonly atacadao: AtacadaoNamespace;
  readonly carrefourbr: CarrefourbrNamespace;
  readonly terabyte: TerabyteNamespace;
  readonly cobasi: CobasiNamespace;
  readonly netshoes: NetshoesNamespace;
  readonly estantevirtual: EstantevirtualNamespace;
  readonly cea: CeaNamespace;
  readonly renner: RennerNamespace;
  readonly pichau: PichauNamespace;
  readonly dafiti: DafitiNamespace;
  readonly riachuelo: RiachueloNamespace;
  readonly petz: PetzNamespace;
  readonly globalindustrial: GlobalindustrialNamespace;
  readonly msc: MscNamespace;
  readonly zoro: ZoroNamespace;
  readonly bstock: BstockNamespace;
  readonly mcmaster: McmasterNamespace;
  readonly sallybeauty: SallybeautyNamespace;
  readonly liquidation: LiquidationNamespace;
  readonly ferguson: FergusonNamespace;
  readonly supplyhouse: SupplyhouseNamespace;
  readonly digikey: DigikeyNamespace;
  readonly mouser: MouserNamespace;
  readonly rscomponents: RscomponentsNamespace;
  readonly meijer: MeijerNamespace;
  readonly aliexpress: AliexpressNamespace;
  readonly metro: MetroNamespace;
  readonly ankorstore: AnkorstoreNamespace;
  readonly veepee: VeepeeNamespace;
  readonly alibaba: AlibabaNamespace;
  readonly alibaba1688: Alibaba1688Namespace;
  readonly mercato: MercatoNamespace;
  readonly coles: ColesNamespace;
  readonly woolworths: WoolworthsNamespace;
  readonly bunnings: BunningsNamespace;
  readonly tesco: TescoNamespace;
  readonly sainsburys: SainsburysNamespace;
  readonly asda: AsdaNamespace;
  readonly marktplaats: MarktplaatsNamespace;
  readonly cdiscount: CdiscountNamespace;
  readonly otto: OttoNamespace;
  readonly mediamarkt: MediaMarktNamespace;
  readonly fnac: FnacNamespace;
  readonly darty: DartyNamespace;
  readonly currys: CurrysNamespace;
  readonly pccomponentes: PcComponentesNamespace;
  readonly albertheijn: AlbertHeijnNamespace;
  readonly jumbo: JumboNamespace;
  readonly jbhifi: JbHifiNamespace;
  readonly elcorteingles: ElCorteInglesNamespace;
  readonly bigw: BigWNamespace;
  readonly goat: GoatNamespace;
  readonly stockx: StockXNamespace;
  readonly ssense: SsenseNamespace;
  readonly vestiaire: VestiaireNamespace;
  readonly ebid: EbidNamespace;
  readonly bonanza: BonanzaNamespace;
  readonly discogs: DiscogsNamespace;
  readonly whatnot: WhatnotNamespace;
  readonly grailed: GrailedNamespace;
  readonly curtsy: CurtsyNamespace;
  readonly reverb: ReverbNamespace;
  readonly shopify: ShopifyNamespace;
  readonly hottopic: HottopicNamespace;
  readonly spencers: SpencersNamespace;
  readonly partycity: PartycityNamespace;
  readonly fivebelow: FivebelowNamespace;
  readonly familydollar: FamilydollarNamespace;
  readonly officedepot: OfficedepotNamespace;
  readonly quill: QuillNamespace;
  readonly tjmaxx: TjmaxxNamespace;
  readonly albertsons: AlbertsonsNamespace;
  readonly skatewarehouse: SkatewarehouseNamespace;
  readonly booksamillion: BooksamillionNamespace;
  readonly disneystore: DisneystoreNamespace;
  readonly buildabear: BuildabearNamespace;
  readonly hallmark: HallmarkNamespace;
  readonly entertainmentearth: EntertainmentearthNamespace;
  readonly journeys: JourneysNamespace;
  readonly pacsun: PacsunNamespace;
  readonly rackroomshoes: RackroomshoesNamespace;
  readonly scheels: ScheelsNamespace;
  readonly farmandfleet: FarmandfleetNamespace;
  readonly tackledirect: TackledirectNamespace;
  readonly adidas: AdidasNamespace;
  readonly coach: CoachNamespace;
  readonly crocs: CrocsNamespace;
  readonly onrunning: OnrunningNamespace;
  readonly underarmour: UnderarmourNamespace;
  readonly yeti: YetiNamespace;
  readonly sharkninja: SharkninjaNamespace;
  readonly titleist: TitleistNamespace;
  readonly taylormade: TaylormadeNamespace;
  readonly harleydavidson: HarleydavidsonNamespace;
  readonly stoneisland: StoneislandNamespace;
  readonly louisvuitton: LouisvuittonNamespace;
  readonly supreme: SupremeNamespace;
  readonly hersheys: HersheysNamespace;
  readonly asics: AsicsNamespace;
  readonly ilva: IlvaNamespace;
  readonly pokemoncenter: PokemoncenterNamespace;
  readonly subito: SubitoNamespace;
  readonly wallapop: WallapopNamespace;
  readonly victoriassecret: VictoriassecretNamespace;
  readonly microsoftstore: MicrosoftstoreNamespace;
  readonly playstationdirect: PlaystationdirectNamespace;
  readonly bhphoto: BhphotoNamespace;
  readonly adorama: AdoramaNamespace;
  readonly dyson: DysonNamespace;
  readonly lenovo: LenovoNamespace;
  readonly msi: MsiNamespace;
  readonly overclockers: OverclockersNamespace;
  readonly michaelkors: MichaelkorsNamespace;
  readonly jellycat: JellycatNamespace;
  readonly americaneagle: AmericaneagleNamespace;
  readonly scan: ScanNamespace;
  readonly lg: LgNamespace;
  readonly lululemon: LululemonNamespace;
  readonly woot: WootNamespace;
  readonly ugg: UggNamespace;
  readonly revolve: RevolveNamespace;
  readonly asus: AsusNamespace;
  readonly dell: DellNamespace;
  readonly corsair: CorsairNamespace;
  readonly canadacomputers: CanadacomputersNamespace;
  readonly ubiquiti: UbiquitiNamespace;
  readonly sparkfun: SparkfunNamespace;
  readonly pishop: PishopNamespace;
  readonly hpstore: HpstoreNamespace;
  readonly verizon: VerizonNamespace;
  readonly canon: CanonNamespace;
  readonly brother: BrotherNamespace;
  readonly antonline: AntonlineNamespace;
  readonly canakit: CanakitNamespace;
  readonly samsung: SamsungNamespace;
  readonly razer: RazerNamespace;
  readonly onbuy: OnbuyNamespace;
  readonly waterstones: WaterstonesNamespace;
  readonly theworks: TheworksNamespace;
  readonly vidaxl: VidaxlNamespace;
  readonly hmv: HmvNamespace;
  readonly costway: CostwayNamespace;
  readonly overstock: OverstockNamespace;
  readonly kleinanzeigen: KleinanzeigenNamespace;
  readonly tradera: TraderaNamespace;
  readonly dhgate: DhgateNamespace;
  readonly londondrugs: LondondrugsNamespace;
  readonly trademe: TrademeNamespace;
  readonly shoppersdrugmart: ShoppersdrugmartNamespace;
  readonly similarweb: SimilarwebNamespace;
  readonly shopee: ShopeeNamespace;
  readonly weibo: WeiboNamespace;
  readonly twitch: TwitchNamespace;
  readonly pinterest: PinterestNamespace;
  readonly github: GitHubNamespace;
  readonly facebook: FacebookNamespace;
  readonly etsy: EtsyNamespace;
  readonly douyin: DouyinNamespace;
  readonly behance: BehanceNamespace;
  readonly bluesky: BlueskyNamespace;
  readonly deviantart: DeviantArtNamespace;
  readonly discord: DiscordNamespace;
  readonly discourse: DiscourseNamespace;
  readonly douban: DoubanNamespace;
  readonly dribbble: DribbbleNamespace;
  readonly gab: GabNamespace;
  readonly hackernews: HackerNewsNamespace;
  readonly juejin: JuejinNamespace;
  readonly lemmy: LemmyNamespace;
  readonly lobsters: LobstersNamespace;
  readonly lowendtalk: LowEndTalkNamespace;
  readonly mastodon: MastodonNamespace;
  readonly medium: MediumNamespace;
  readonly nextdoor: NextdoorNamespace;
  readonly nodeseek: NodeSeekNamespace;
  readonly patreon: PatreonNamespace;
  readonly producthunt: ProductHuntNamespace;
  readonly ptt: PttNamespace;
  readonly snapchat: SnapchatNamespace;
  readonly sspai: SspaiNamespace;
  readonly stackoverflow: StackOverflowNamespace;
  readonly substack: SubstackNamespace;
  readonly telegram: TelegramNamespace;
  readonly toutiao: ToutiaoNamespace;
  readonly truthsocial: TruthSocialNamespace;
  readonly tumblr: TumblrNamespace;
  readonly v2ex: V2exNamespace;
  readonly vk: VkNamespace;
  readonly wechat: WechatNamespace;
  readonly wechatChannels: WechatChannelsNamespace;
  readonly xiaohongshu: XiaohongshuNamespace;
  readonly zhihu: ZhihuNamespace;
  readonly temu: TemuNamespace;
  readonly worldmarket: WorldmarketNamespace;
  readonly skechers: SkechersNamespace;
  readonly pandora: PandoraNamespace;
  readonly bose: BoseNamespace;
  readonly landsend: LandsendNamespace;
  readonly neimanmarcus: NeimanmarcusNamespace;
  readonly ralphlauren: RalphlaurenNamespace;
  readonly columbia: ColumbiaNamespace;
  readonly bootbarn: BootbarnNamespace;
  readonly sportsmans: SportsmansNamespace;
  readonly doordash: DoordashNamespace;
  readonly ubereats: UbereatsNamespace;
  readonly talabat: TalabatNamespace;
  readonly ads: AdsNamespace;
  readonly microCenter: MicroCenterNamespace;
  readonly walgreens: WalgreensNamespace;
  readonly cvs: CvsNamespace;
  readonly wholeFoods: WholeFoodsNamespace;
  readonly harborFreight: HarborFreightNamespace;
  readonly autozone: AutozoneNamespace;
  readonly oreilly: OreillyNamespace;
  readonly petsmart: PetsmartNamespace;
  readonly petco: PetcoNamespace;
  readonly iherb: IherbNamespace;
  readonly chewy: ChewyNamespace;
  readonly menards: MenardsNamespace;
  readonly nordstrom: NordstromNamespace;
  readonly nordstromRack: NordstromRackNamespace;
  readonly bestBuy: BestBuyNamespace;
  readonly tcgplayer: TcgplayerNamespace;
  readonly vinted: VintedNamespace;
  readonly macys: MacysNamespace;
  readonly saks: SaksNamespace;
  readonly kohls: KohlsNamespace;
  readonly jcpenney: JcpenneyNamespace;
  readonly dicks: DicksNamespace;
  readonly footlocker: FootlockerNamespace;
  readonly fanatics: FanaticsNamespace;
  readonly carrefour: CarrefourNamespace;
  readonly allegro: AllegroNamespace;
  readonly olx: OlxNamespace;
  readonly trendyol: TrendyolNamespace;
  readonly nintendo: NintendoNamespace;
  readonly hm: HmNamespace;
  readonly zara: ZaraNamespace;
  readonly asos: AsosNamespace;
  readonly fashionnova: FashionnovaNamespace;
  readonly argos: ArgosNamespace;
  readonly mediaexpert: MediaExpertNamespace;
  readonly action: ActionNamespace;
  readonly hema: HemaNamespace;
  readonly mercari: MercariNamespace;
  readonly bolcom: BolcomNamespace;
  readonly uniqlo: UniqloNamespace;
  readonly depop: DepopNamespace;
  readonly poshmark: PoshmarkNamespace;
  readonly offerup: OfferupNamespace;
  readonly thredup: ThredupNamespace;
  readonly company: CompanyNamespace;
  /** The Batch API: many calls to any data endpoint as one background job. */
  readonly batch: BatchNamespace;
  /**
   * Every endpoint by name, including ones reached through a named method:
   * `search` (rank tools for a plain-language request), `list`, `describe`
   * (inputs as JSON Schema), `definitions` (function definitions for an LLM
   * API), `call` (run one by name, billed like the endpoint), and
   * `agentTools` / `runAgentTool`: search_tools, get_tool_details and
   * call_tool, three tools that give an agent every endpoint.
   */
  readonly tools: ToolsNamespace;
  readonly trustpilot: TrustpilotNamespace;
  readonly chatgpt: ChatgptNamespace;
  readonly gemini: GeminiNamespace;
  readonly realtor: RealtorNamespace;
  readonly rightmove: RightmoveNamespace;
  readonly mercadolibre: MercadoLibreNamespace;

  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeout: number;
  private readonly maxRetries: number;
  private readonly rateLimiter: RateLimiter;

  constructor(config?: ScavioConfig) {
    super();
    this.apiKey = config?.apiKey ?? process.env.SCAVIO_API_KEY ?? "";
    if (!this.apiKey) {
      throw new MissingAPIKeyError();
    }

    this.baseUrl = (config?.baseUrl ?? BASE_URL).replace(/\/+$/, "");
    this.timeout = config?.timeout ?? DEFAULT_TIMEOUT;
    this.maxRetries = config?.maxRetries ?? DEFAULT_MAX_RETRIES;

    const rps = config?.maxRequestsPerSecond ?? DEFAULT_MAX_REQUESTS_PER_SECOND;
    if (rps < 1 || rps > MAX_REQUESTS_PER_SECOND) {
      throw new ScavioError(
        `maxRequestsPerSecond must be between 1 and ${MAX_REQUESTS_PER_SECOND}`,
      );
    }
    this.rateLimiter = new RateLimiter(rps);

    this.google = new GoogleNamespace(this);
    this.amazon = new AmazonNamespace(this);
    this.walmart = new WalmartNamespace(this);
    this.youtube = new YouTubeNamespace(this);
    this.reddit = new RedditNamespace(this);
    this.tiktok = new TikTokNamespace(this);
    this.tiktokShop = new TikTokShopNamespace(this);
    this.instagram = new InstagramNamespace(this);
    this.x = new XNamespace(this);
    this.linkedin = new LinkedInNamespace(this);
    this.threads = new ThreadsNamespace(this);
    this.kuaishou = new KuaishouNamespace(this);
    this.ebay = new EbayNamespace(this);
    this.target = new TargetNamespace(this);
    this.homeDepot = new HomeDepotNamespace(this);
    this.zillow = new ZillowNamespace(this);
    this.redfin = new RedfinNamespace(this);
    this.booking = new BookingNamespace(this);
    this.airbnb = new AirbnbNamespace(this);
    this.tripadvisor = new TripadvisorNamespace(this);
    this.yelp = new YelpNamespace(this);
    this.indeed = new IndeedNamespace(this);
    this.glassdoor = new GlassdoorNamespace(this);
    this.appStore = new AppStoreNamespace(this);
    this.googlePlay = new GooglePlayNamespace(this);
    this.g2 = new G2Namespace(this);
    this.capterra = new CapterraNamespace(this);
    this.sec = new SECNamespace(this);
    this.companiesHouse = new CompaniesHouseNamespace(this);
    this.googleAds = new GoogleAdsNamespace(this);
    this.metaAds = new MetaAdsNamespace(this);
    this.costco = new CostcoNamespace(this);
    this.heb = new HebNamespace(this);
    this.kroger = new KrogerNamespace(this);
    this.publix = new PublixNamespace(this);
    this.ikea = new IkeaNamespace(this);
    this.wayfair = new WayfairNamespace(this);
    this.ashley = new AshleyNamespace(this);
    this.maisonsdumonde = new MaisonsDuMondeNamespace(this);
    this.decathlon = new DecathlonNamespace(this);
    this.specs = new SpecsNamespace(this);
    this.lowes = new LowesNamespace(this);
    this.acehardware = new AcehardwareNamespace(this);
    this.tractorsupply = new TractorsupplyNamespace(this);
    this.michaels = new MichaelsNamespace(this);
    this.nike = new NikeNamespace(this);
    this.staples = new StaplesNamespace(this);
    this.samsClub = new SamsClubNamespace(this);
    this.canadianTire = new CanadianTireNamespace(this);
    this.sportchek = new SportchekNamespace(this);
    this.marks = new MarksNamespace(this);
    this.rona = new RonaNamespace(this);
    this.dollarGeneral = new DollarGeneralNamespace(this);
    this.dollartree = new DollarTreeNamespace(this);
    this.discounttire = new DiscountTireNamespace(this);
    this.vevor = new VevorNamespace(this);
    this.nellis = new NellisNamespace(this);
    this.sephora = new SephoraNamespace(this);
    this.ulta = new UltaNamespace(this);
    this.dermstore = new DermstoreNamespace(this);
    this.aldi = new AldiNamespace(this);
    this.instacart = new InstacartNamespace(this);
    this.pcexpress = new PcexpressNamespace(this);
    this.spacenk = new SpacenkNamespace(this);
    this.lookfantastic = new LookfantasticNamespace(this);
    this.cultbeauty = new CultbeautyNamespace(this);
    this.yesstyle = new YesstyleNamespace(this);
    this.notino = new NotinoNamespace(this);
    this.douglas = new DouglasNamespace(this);
    this.boots = new BootsNamespace(this);
    this.rockauto = new RockautoNamespace(this);
    this.carscom = new CarscomNamespace(this);
    this.autotrader = new AutotraderNamespace(this);
    this.cargurus = new CargurusNamespace(this);
    this.carmax = new CarmaxNamespace(this);
    this.carvana = new CarvanaNamespace(this);
    this.bringatrailer = new BringatrailerNamespace(this);
    this.rentcom = new RentcomNamespace(this);
    this.trulia = new TruliaNamespace(this);
    this.streeteasy = new StreeteasyNamespace(this);
    this.rentcafe = new RentcafeNamespace(this);
    this.vrbo = new VrboNamespace(this);
    this.truecar = new TruecarNamespace(this);
    this.edmunds = new EdmundsNamespace(this);
    this.kbb = new KbbNamespace(this);
    this.movoto = new MovotoNamespace(this);
    this.hotpads = new HotpadsNamespace(this);
    this.apartmentlist = new ApartmentlistNamespace(this);
    this.compass = new CompassNamespace(this);
    this.affordablehousing = new AffordablehousingNamespace(this);
    this.lennar = new LennarNamespace(this);
    this.extraspace = new ExtraspaceNamespace(this);
    this.publicstorage = new PublicstorageNamespace(this);
    this.estatesales = new EstatesalesNamespace(this);
    this.goodreads = new GoodreadsNamespace(this);
    this.expedia = new ExpediaNamespace(this);
    this.academy = new AcademyNamespace(this);
    this.bathandbodyworks = new BathandbodyworksNamespace(this);
    this.gap = new GapNamespace(this);
    this.rakuten = new RakutenNamespace(this);
    this.bjs = new BjsNamespace(this);
    this.zappos = new ZapposNamespace(this);
    this.newegg = new NeweggNamespace(this);
    this.rei = new ReiNamespace(this);
    this.qvc = new QvcNamespace(this);
    this.barnesandnoble = new BarnesandnobleNamespace(this);
    this.thriftbooks = new ThriftbooksNamespace(this);
    this.uhaul = new UhaulNamespace(this);
    this.williamssonoma = new WilliamssonomaNamespace(this);
    this.belk = new BelkNamespace(this);
    this.abercrombie = new AbercrombieNamespace(this);
    this.llbean = new LlbeanNamespace(this);
    this.sweetwater = new SweetwaterNamespace(this);
    this.bedbathbeyond = new BedbathbeyondNamespace(this);
    this.kabum = new KabumNamespace(this);
    this.magalu = new MagaluNamespace(this);
    this.casasbahia = new CasasbahiaNamespace(this);
    this.buscape = new BuscapeNamespace(this);
    this.rdsaude = new RdsaudeNamespace(this);
    this.reclameaqui = new ReclameaquiNamespace(this);
    this.leroymerlin = new LeroymerlinNamespace(this);
    this.natura = new NaturaNamespace(this);
    this.boticario = new BoticarioNamespace(this);
    this.centauro = new CentauroNamespace(this);
    this.enjoei = new EnjoeiNamespace(this);
    this.atacadao = new AtacadaoNamespace(this);
    this.carrefourbr = new CarrefourbrNamespace(this);
    this.terabyte = new TerabyteNamespace(this);
    this.cobasi = new CobasiNamespace(this);
    this.netshoes = new NetshoesNamespace(this);
    this.estantevirtual = new EstantevirtualNamespace(this);
    this.cea = new CeaNamespace(this);
    this.renner = new RennerNamespace(this);
    this.pichau = new PichauNamespace(this);
    this.dafiti = new DafitiNamespace(this);
    this.riachuelo = new RiachueloNamespace(this);
    this.petz = new PetzNamespace(this);
    this.globalindustrial = new GlobalindustrialNamespace(this);
    this.msc = new MscNamespace(this);
    this.zoro = new ZoroNamespace(this);
    this.bstock = new BstockNamespace(this);
    this.mcmaster = new McmasterNamespace(this);
    this.sallybeauty = new SallybeautyNamespace(this);
    this.liquidation = new LiquidationNamespace(this);
    this.ferguson = new FergusonNamespace(this);
    this.supplyhouse = new SupplyhouseNamespace(this);
    this.digikey = new DigikeyNamespace(this);
    this.mouser = new MouserNamespace(this);
    this.rscomponents = new RscomponentsNamespace(this);
    this.meijer = new MeijerNamespace(this);
    this.aliexpress = new AliexpressNamespace(this);
    this.metro = new MetroNamespace(this);
    this.ankorstore = new AnkorstoreNamespace(this);
    this.veepee = new VeepeeNamespace(this);
    this.alibaba = new AlibabaNamespace(this);
    this.alibaba1688 = new Alibaba1688Namespace(this);
    this.mercato = new MercatoNamespace(this);
    this.coles = new ColesNamespace(this);
    this.woolworths = new WoolworthsNamespace(this);
    this.bunnings = new BunningsNamespace(this);
    this.tesco = new TescoNamespace(this);
    this.sainsburys = new SainsburysNamespace(this);
    this.asda = new AsdaNamespace(this);
    this.marktplaats = new MarktplaatsNamespace(this);
    this.cdiscount = new CdiscountNamespace(this);
    this.otto = new OttoNamespace(this);
    this.mediamarkt = new MediaMarktNamespace(this);
    this.fnac = new FnacNamespace(this);
    this.darty = new DartyNamespace(this);
    this.currys = new CurrysNamespace(this);
    this.pccomponentes = new PcComponentesNamespace(this);
    this.albertheijn = new AlbertHeijnNamespace(this);
    this.jumbo = new JumboNamespace(this);
    this.jbhifi = new JbHifiNamespace(this);
    this.elcorteingles = new ElCorteInglesNamespace(this);
    this.bigw = new BigWNamespace(this);
    this.goat = new GoatNamespace(this);
    this.stockx = new StockXNamespace(this);
    this.ssense = new SsenseNamespace(this);
    this.vestiaire = new VestiaireNamespace(this);
    this.ebid = new EbidNamespace(this);
    this.bonanza = new BonanzaNamespace(this);
    this.discogs = new DiscogsNamespace(this);
    this.whatnot = new WhatnotNamespace(this);
    this.grailed = new GrailedNamespace(this);
    this.curtsy = new CurtsyNamespace(this);
    this.reverb = new ReverbNamespace(this);
    this.shopify = new ShopifyNamespace(this);
    this.hottopic = new HottopicNamespace(this);
    this.spencers = new SpencersNamespace(this);
    this.partycity = new PartycityNamespace(this);
    this.fivebelow = new FivebelowNamespace(this);
    this.familydollar = new FamilydollarNamespace(this);
    this.officedepot = new OfficedepotNamespace(this);
    this.quill = new QuillNamespace(this);
    this.tjmaxx = new TjmaxxNamespace(this);
    this.albertsons = new AlbertsonsNamespace(this);
    this.skatewarehouse = new SkatewarehouseNamespace(this);
    this.booksamillion = new BooksamillionNamespace(this);
    this.disneystore = new DisneystoreNamespace(this);
    this.buildabear = new BuildabearNamespace(this);
    this.hallmark = new HallmarkNamespace(this);
    this.entertainmentearth = new EntertainmentearthNamespace(this);
    this.journeys = new JourneysNamespace(this);
    this.pacsun = new PacsunNamespace(this);
    this.rackroomshoes = new RackroomshoesNamespace(this);
    this.scheels = new ScheelsNamespace(this);
    this.farmandfleet = new FarmandfleetNamespace(this);
    this.tackledirect = new TackledirectNamespace(this);
    this.adidas = new AdidasNamespace(this);
    this.coach = new CoachNamespace(this);
    this.crocs = new CrocsNamespace(this);
    this.onrunning = new OnrunningNamespace(this);
    this.underarmour = new UnderarmourNamespace(this);
    this.yeti = new YetiNamespace(this);
    this.sharkninja = new SharkninjaNamespace(this);
    this.titleist = new TitleistNamespace(this);
    this.taylormade = new TaylormadeNamespace(this);
    this.harleydavidson = new HarleydavidsonNamespace(this);
    this.stoneisland = new StoneislandNamespace(this);
    this.louisvuitton = new LouisvuittonNamespace(this);
    this.supreme = new SupremeNamespace(this);
    this.hersheys = new HersheysNamespace(this);
    this.asics = new AsicsNamespace(this);
    this.ilva = new IlvaNamespace(this);
    this.pokemoncenter = new PokemoncenterNamespace(this);
    this.subito = new SubitoNamespace(this);
    this.wallapop = new WallapopNamespace(this);
    this.victoriassecret = new VictoriassecretNamespace(this);
    this.microsoftstore = new MicrosoftstoreNamespace(this);
    this.playstationdirect = new PlaystationdirectNamespace(this);
    this.bhphoto = new BhphotoNamespace(this);
    this.adorama = new AdoramaNamespace(this);
    this.dyson = new DysonNamespace(this);
    this.lenovo = new LenovoNamespace(this);
    this.msi = new MsiNamespace(this);
    this.overclockers = new OverclockersNamespace(this);
    this.michaelkors = new MichaelkorsNamespace(this);
    this.jellycat = new JellycatNamespace(this);
    this.americaneagle = new AmericaneagleNamespace(this);
    this.scan = new ScanNamespace(this);
    this.lg = new LgNamespace(this);
    this.lululemon = new LululemonNamespace(this);
    this.woot = new WootNamespace(this);
    this.ugg = new UggNamespace(this);
    this.revolve = new RevolveNamespace(this);
    this.asus = new AsusNamespace(this);
    this.dell = new DellNamespace(this);
    this.corsair = new CorsairNamespace(this);
    this.canadacomputers = new CanadacomputersNamespace(this);
    this.ubiquiti = new UbiquitiNamespace(this);
    this.sparkfun = new SparkfunNamespace(this);
    this.pishop = new PishopNamespace(this);
    this.hpstore = new HpstoreNamespace(this);
    this.verizon = new VerizonNamespace(this);
    this.canon = new CanonNamespace(this);
    this.brother = new BrotherNamespace(this);
    this.antonline = new AntonlineNamespace(this);
    this.canakit = new CanakitNamespace(this);
    this.samsung = new SamsungNamespace(this);
    this.razer = new RazerNamespace(this);
    this.onbuy = new OnbuyNamespace(this);
    this.waterstones = new WaterstonesNamespace(this);
    this.theworks = new TheworksNamespace(this);
    this.vidaxl = new VidaxlNamespace(this);
    this.hmv = new HmvNamespace(this);
    this.costway = new CostwayNamespace(this);
    this.overstock = new OverstockNamespace(this);
    this.kleinanzeigen = new KleinanzeigenNamespace(this);
    this.tradera = new TraderaNamespace(this);
    this.dhgate = new DhgateNamespace(this);
    this.londondrugs = new LondondrugsNamespace(this);
    this.trademe = new TrademeNamespace(this);
    this.shoppersdrugmart = new ShoppersdrugmartNamespace(this);
    this.similarweb = new SimilarwebNamespace(this);
    this.shopee = new ShopeeNamespace(this);
    this.weibo = new WeiboNamespace(this);
    this.twitch = new TwitchNamespace(this);
    this.pinterest = new PinterestNamespace(this);
    this.github = new GitHubNamespace(this);
    this.facebook = new FacebookNamespace(this);
    this.etsy = new EtsyNamespace(this);
    this.douyin = new DouyinNamespace(this);
    this.behance = new BehanceNamespace(this);
    this.bluesky = new BlueskyNamespace(this);
    this.deviantart = new DeviantArtNamespace(this);
    this.discord = new DiscordNamespace(this);
    this.discourse = new DiscourseNamespace(this);
    this.douban = new DoubanNamespace(this);
    this.dribbble = new DribbbleNamespace(this);
    this.gab = new GabNamespace(this);
    this.hackernews = new HackerNewsNamespace(this);
    this.juejin = new JuejinNamespace(this);
    this.lemmy = new LemmyNamespace(this);
    this.lobsters = new LobstersNamespace(this);
    this.lowendtalk = new LowEndTalkNamespace(this);
    this.mastodon = new MastodonNamespace(this);
    this.medium = new MediumNamespace(this);
    this.nextdoor = new NextdoorNamespace(this);
    this.nodeseek = new NodeSeekNamespace(this);
    this.patreon = new PatreonNamespace(this);
    this.producthunt = new ProductHuntNamespace(this);
    this.ptt = new PttNamespace(this);
    this.snapchat = new SnapchatNamespace(this);
    this.sspai = new SspaiNamespace(this);
    this.stackoverflow = new StackOverflowNamespace(this);
    this.substack = new SubstackNamespace(this);
    this.telegram = new TelegramNamespace(this);
    this.toutiao = new ToutiaoNamespace(this);
    this.truthsocial = new TruthSocialNamespace(this);
    this.tumblr = new TumblrNamespace(this);
    this.v2ex = new V2exNamespace(this);
    this.vk = new VkNamespace(this);
    this.wechat = new WechatNamespace(this);
    this.wechatChannels = new WechatChannelsNamespace(this);
    this.xiaohongshu = new XiaohongshuNamespace(this);
    this.zhihu = new ZhihuNamespace(this);
    this.temu = new TemuNamespace(this);
    this.worldmarket = new WorldmarketNamespace(this);
    this.skechers = new SkechersNamespace(this);
    this.pandora = new PandoraNamespace(this);
    this.bose = new BoseNamespace(this);
    this.landsend = new LandsendNamespace(this);
    this.neimanmarcus = new NeimanmarcusNamespace(this);
    this.ralphlauren = new RalphlaurenNamespace(this);
    this.columbia = new ColumbiaNamespace(this);
    this.bootbarn = new BootbarnNamespace(this);
    this.sportsmans = new SportsmansNamespace(this);
    this.doordash = new DoordashNamespace(this);
    this.ubereats = new UbereatsNamespace(this);
    this.talabat = new TalabatNamespace(this);
    this.ads = new AdsNamespace(this);
    this.microCenter = new MicroCenterNamespace(this);
    this.walgreens = new WalgreensNamespace(this);
    this.cvs = new CvsNamespace(this);
    this.wholeFoods = new WholeFoodsNamespace(this);
    this.harborFreight = new HarborFreightNamespace(this);
    this.autozone = new AutozoneNamespace(this);
    this.oreilly = new OreillyNamespace(this);
    this.petsmart = new PetsmartNamespace(this);
    this.petco = new PetcoNamespace(this);
    this.iherb = new IherbNamespace(this);
    this.chewy = new ChewyNamespace(this);
    this.menards = new MenardsNamespace(this);
    this.nordstrom = new NordstromNamespace(this);
    this.nordstromRack = new NordstromRackNamespace(this);
    this.bestBuy = new BestBuyNamespace(this);
    this.tcgplayer = new TcgplayerNamespace(this);
    this.vinted = new VintedNamespace(this);
    this.macys = new MacysNamespace(this);
    this.saks = new SaksNamespace(this);
    this.kohls = new KohlsNamespace(this);
    this.jcpenney = new JcpenneyNamespace(this);
    this.dicks = new DicksNamespace(this);
    this.footlocker = new FootlockerNamespace(this);
    this.fanatics = new FanaticsNamespace(this);
    this.carrefour = new CarrefourNamespace(this);
    this.allegro = new AllegroNamespace(this);
    this.olx = new OlxNamespace(this);
    this.trendyol = new TrendyolNamespace(this);
    this.nintendo = new NintendoNamespace(this);
    this.hm = new HmNamespace(this);
    this.zara = new ZaraNamespace(this);
    this.asos = new AsosNamespace(this);
    this.fashionnova = new FashionnovaNamespace(this);
    this.argos = new ArgosNamespace(this);
    this.mediaexpert = new MediaExpertNamespace(this);
    this.action = new ActionNamespace(this);
    this.hema = new HemaNamespace(this);
    this.mercari = new MercariNamespace(this);
    this.bolcom = new BolcomNamespace(this);
    this.uniqlo = new UniqloNamespace(this);
    this.depop = new DepopNamespace(this);
    this.poshmark = new PoshmarkNamespace(this);
    this.offerup = new OfferupNamespace(this);
    this.thredup = new ThredupNamespace(this);
    this.company = new CompanyNamespace(this);
    this.batch = new BatchNamespace(this);
    this.trustpilot = new TrustpilotNamespace(this);
    this.chatgpt = new ChatgptNamespace(this);
    this.gemini = new GeminiNamespace(this);
    this.realtor = new RealtorNamespace(this);
    this.rightmove = new RightmoveNamespace(this);
    this.mercadolibre = new MercadoLibreNamespace(this);

    this.tools = new ToolsNamespace(this);
    const extractNs = new ExtractNamespace(this);
    this.extract = Object.assign(ScavioCore.prototype.extract.bind(this), {
      map: extractNs.map.bind(extractNs),
      crawl: extractNs.crawl.bind(extractNs),
      crawlStatus: extractNs.crawlStatus.bind(extractNs),
      cancelCrawl: extractNs.cancelCrawl.bind(extractNs),
      batch: extractNs.batch.bind(extractNs),
      batchStatus: extractNs.batchStatus.bind(extractNs),
      cancelBatch: extractNs.cancelBatch.bind(extractNs),
      screenshot: extractNs.screenshot.bind(extractNs),
    }) as unknown as Extract;
  }

  /** @internal */
  async _post(
    path: string,
    body: object,
    headers?: Record<string, string>,
    /** Raise the timeout to at least this many ms for a slow endpoint; never lowers it. */
    minTimeout?: number,
    /** Statuses thrown at once on this endpoint, never retried. */
    noRetry?: readonly number[],
  ): Promise<Record<string, unknown>> {
    return request({
      method: "POST",
      path,
      apiKey: this.apiKey,
      baseUrl: this.baseUrl,
      timeout: Math.max(this.timeout, minTimeout ?? 0),
      maxRetries: this.maxRetries,
      rateLimiter: this.rateLimiter,
      body: body as Record<string, unknown>,
      headers,
      noRetry,
    });
  }

  /** @internal */
  async _get(
    path: string,
    query?: Record<string, string | number | boolean | undefined>,
  ): Promise<Record<string, unknown>> {
    return request({
      method: "GET",
      path,
      apiKey: this.apiKey,
      baseUrl: this.baseUrl,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      rateLimiter: this.rateLimiter,
      query,
    });
  }

  /**
   * @internal A streamed GET (the Batch API's JSON-lines results). The timeout
   * covers only the wait for response headers, so a long download is never
   * cut off; a non-2xx answer throws the usual typed error.
   */
  async _stream(
    path: string,
    query?: Record<string, string | number | boolean | undefined>,
  ): Promise<Response> {
    await this.rateLimiter.wait();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    let response: Response;
    try {
      response = await fetch(`${this.baseUrl}${path}${buildQuery(query)}`, {
        method: "GET",
        headers: { ...buildHeaders(this.apiKey), Accept: "application/x-ndjson" },
        signal: controller.signal,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (err instanceof Error && (err.name === "AbortError" || err.name === "TimeoutError")) {
        throw new ScavioTimeoutError(msg);
      }
      throw new ScavioConnectionError(msg);
    } finally {
      clearTimeout(timeoutId);
    }
    if (!response.ok) {
      let body: Record<string, unknown> = {};
      try {
        body = (await response.json()) as Record<string, unknown>;
      } catch {
        // ignore parse failures
      }
      handleError(response.status, body);
    }
    return response;
  }

  /** @internal */
  async _delete(path: string): Promise<Record<string, unknown>> {
    return request({
      method: "DELETE",
      path,
      apiKey: this.apiKey,
      baseUrl: this.baseUrl,
      timeout: this.timeout,
      maxRetries: this.maxRetries,
      rateLimiter: this.rateLimiter,
    });
  }

  async search(
    options: GoogleSearchOptions,
  ): Promise<Record<string, unknown>> {
    return this.google.search(options);
  }

  async getUsage(): Promise<Record<string, unknown>> {
    return this._get("/api/v1/usage");
  }
}
