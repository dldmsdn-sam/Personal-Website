// ─────────────────────────────────────────────────────────────
// Everything on the site comes from this file.
// To add something new, copy an entry below and edit it.
//
//   id       unique slug, used in the URL (entry.html?id=...)
//   type     "project" | "writing" | "media" | "link"
//   category "academic" | "creative" | "personal" — the Archive's main filter
//   section  groups with same-named entries in the Archive, in place of the
//            usual by-type grouping (e.g. "Modeling")        (optional)
//   title    string
//   date     "YYYY-MM-DD"
//   summary  one or two sentences, shown in lists and cards
//   tags     ["tag", ...]                         (optional)
//   featured true to list it on the home page     (optional)
//   image    "images/file.jpg" cover image        (optional)
//   thumb    "images/file.jpg" tile-only image — used for this entry's tile
//            (and, if it's a folder, the tile its parent shows for it)
//            instead of `image`, so the entry's own page doesn't also show
//            it as a big cover (optional)
//   caption  caption for the cover image          (optional)
//   gallery  [{ src, caption }] extra images      (optional)
//   url      external link                        (optional)
//   body     HTML for the full entry              (optional)
//
// A "link" entry without a body opens its url directly.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "Samuel Lee", // split in two on the home page: first word / the rest

  // Home page slideshow: each photo holds ~5 seconds, then crossfades.
  // Add, remove or reorder freely. Set shuffle to false to play in this order.
  shuffle: true,
  photos: [
    "images/home/01.jpg",
    "images/home/05.jpg",
    "images/home/09.jpg",
    "images/home/12.jpg",
    "images/home/13.jpg",
    "images/home/14.jpg",
    "images/home/15.jpg",
    "images/home/17.jpg",
    "images/home/18.jpg",
    "images/home/20.jpg",
    "images/home/22.jpg",
    "images/home/26.jpg",
    "images/home/28.jpg",
    "images/home/29.jpg",
    "images/home/31.jpg",
    "images/home/32.jpg",
    "images/home/33.jpg",
    "images/home/35.jpg",
    "images/home/38.jpg",
    "images/home/39.jpg",
    "images/home/40.jpg",
    "images/home/41.jpg",
    "images/home/42.jpg",
    "images/home/43.jpg",
    "images/home/44.jpg",
    "images/home/47.jpg",
    "images/home/48.jpg",
    "images/home/49.jpg",
    "images/home/50.jpg",
    "images/home/51.jpg",
    "images/home/52.jpg",
    "images/home/53.jpg",
  ],
};

window.ENTRIES = [
  {
    id: "beli",
    type: "link",
    category: "personal",
    title: "Beli",
    date: "2026-09-30",
    summary: "Restaurant rankings and reviews on Beli.",
    tags: ["food", "individual"],
    url: "https://beliapp.co/app/dldmsdn",
  },
  {
    id: "goodreads",
    type: "link",
    category: "personal",
    title: "Goodreads",
    date: "2026-09-30",
    summary: "What I'm reading, on Goodreads.",
    tags: ["reading", "individual"],
    thumb: "images/projects/goodreads.png",
    url: "https://www.goodreads.com/user/show/184439208-sam-lee",
  },
  {
    id: "the-death-and-life-of-great-american-cities",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Death and Life of Great American Cities",
    author: "Jane Jacobs",
    date: "2026-09-28",
    summary: "The Death and Life of Great American Cities by Jane Jacobs.",
    tags: ["reading", "urbanism", "individual"],
    thumb: "images/projects/the-death-and-life-of-great-american-cities.png",
    image: "images/projects/the-death-and-life-of-great-american-cities.png",
  },
  {
    id: "the-gatekeepers",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Gatekeepers",
    subtitle: "How the White House Chiefs of Staff Define Every Presidency",
    author: "Chris Whipple",
    date: "2026-09-30",
    summary: "How the White House Chiefs of Staff Define Every Presidency by Chris Whipple.",
    tags: ["reading", "politics", "individual"],
    thumb: "images/projects/the-gatekeepers.png",
    image: "images/projects/the-gatekeepers.png",
  },
  {
    id: "the-curse-of-bigness",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Curse of Bigness",
    subtitle: "Antitrust in the New Gilded Age",
    author: "Tim Wu",
    date: "2026-09-29",
    summary: "Antitrust in the New Gilded Age by Tim Wu.",
    tags: ["reading", "law", "individual"],
    thumb: "images/projects/the-curse-of-bigness.png",
    image: "images/projects/the-curse-of-bigness.png",
  },
  {
    id: "a-discourse-on-inequality",
    type: "project",
    category: "personal",
    section: "Books",
    title: "A Discourse on Inequality",
    author: "Jean-Jacques Rousseau",
    date: "2026-09-27",
    summary: "A Discourse on Inequality by Jean-Jacques Rousseau.",
    tags: ["reading", "philosophy", "individual"],
    thumb: "images/projects/a-discourse-on-inequality.png",
    image: "images/projects/a-discourse-on-inequality.png",
  },
  {
    id: "walkable-city",
    type: "project",
    category: "personal",
    section: "Books",
    title: "Walkable City",
    subtitle: "How Downtown Can Save America, One Step at a Time",
    author: "Jeff Speck",
    date: "2026-09-26",
    summary: "How Downtown Can Save America, One Step at a Time by Jeff Speck.",
    tags: ["reading", "urbanism", "individual"],
    thumb: "images/projects/walkable-city.png",
    image: "images/projects/walkable-city.png",
  },
  {
    id: "the-sun-also-rises",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Sun Also Rises",
    author: "Ernest Hemingway",
    date: "2026-09-25",
    summary: "The Sun Also Rises by Ernest Hemingway.",
    tags: ["reading", "fiction", "individual"],
    thumb: "images/projects/the-sun-also-rises.png",
    image: "images/projects/the-sun-also-rises.png",
  },
  {
    id: "carbon-democracy",
    type: "project",
    category: "personal",
    section: "Books",
    title: "Carbon Democracy",
    subtitle: "Political Power in the Age of Oil",
    author: "Timothy Mitchell",
    date: "2026-09-24",
    summary: "Political Power in the Age of Oil by Timothy Mitchell.",
    tags: ["reading", "energy", "politics", "individual"],
    thumb: "images/projects/carbon-democracy.png",
    image: "images/projects/carbon-democracy.png",
  },
  {
    id: "the-new-map",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The New Map",
    subtitle: "Energy, Climate, and the Clash of Nations",
    author: "Daniel Yergin",
    date: "2026-09-23",
    summary: "Energy, Climate, and the Clash of Nations by Daniel Yergin.",
    tags: ["reading", "energy", "climate", "individual"],
    thumb: "images/projects/the-new-map.png",
    image: "images/projects/the-new-map.png",
  },
  {
    id: "deaths-of-despair",
    type: "project",
    category: "personal",
    section: "Books",
    title: "Deaths of Despair and the Future of Capitalism",
    author: "Anne Case and Angus Deaton",
    date: "2026-09-22",
    summary: "Deaths of Despair and the Future of Capitalism by Anne Case and Angus Deaton.",
    tags: ["reading", "economics", "individual"],
    thumb: "images/projects/deaths-of-despair.png",
    image: "images/projects/deaths-of-despair.png",
  },
  {
    id: "how-the-railways-will-fix-the-future",
    type: "project",
    category: "personal",
    section: "Books",
    title: "How the Railways Will Fix the Future",
    subtitle: "Rediscovering the Essential Brilliance of the Iron Road",
    author: "Gareth Dennis",
    date: "2026-09-21",
    summary: "Rediscovering the Essential Brilliance of the Iron Road by Gareth Dennis.",
    tags: ["reading", "transportation", "individual"],
    thumb: "images/projects/how-railways-will-fix-the-future.png",
    image: "images/projects/how-railways-will-fix-the-future.png",
  },
  {
    id: "origin-of-family-private-property-state",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Origin of the Family, Private Property, and the State",
    author: "Friedrich Engels",
    date: "2026-09-20",
    summary: "The Origin of the Family, Private Property, and the State by Friedrich Engels.",
    tags: ["reading", "politics", "individual"],
    thumb: "images/projects/origin-of-family-private-property-state.png",
    image: "images/projects/origin-of-family-private-property-state.png",
  },
  {
    id: "mobility-justice",
    type: "project",
    category: "personal",
    section: "Books",
    title: "Mobility Justice",
    subtitle: "The Politics of Movement in an Age of Extremes",
    author: "Mimi Sheller",
    date: "2026-09-19",
    summary: "The Politics of Movement in an Age of Extremes by Mimi Sheller.",
    tags: ["reading", "transportation", "individual"],
    thumb: "images/projects/mobility-justice.png",
    image: "images/projects/mobility-justice.png",
  },
  {
    id: "the-value-of-everything",
    type: "project",
    category: "personal",
    section: "Books",
    title: "The Value of Everything",
    subtitle: "Making and Taking the Global Economy",
    author: "Mariana Mazzucato",
    date: "2026-09-18",
    summary: "Making and Taking the Global Economy by Mariana Mazzucato.",
    tags: ["reading", "economics", "individual"],
    thumb: "images/projects/value-of-everything.png",
    image: "images/projects/value-of-everything.png",
  },
  {
    id: "road-to-nowhere",
    type: "project",
    category: "personal",
    section: "Books",
    title: "Road to Nowhere",
    subtitle: "What Silicon Valley Gets Wrong about the Future of Transportation",
    author: "Paris Marx",
    date: "2026-09-17",
    summary: "What Silicon Valley Gets Wrong about the Future of Transportation by Paris Marx.",
    tags: ["reading", "transportation", "technology", "individual"],
    thumb: "images/projects/road-to-nowhere.png",
    image: "images/projects/road-to-nowhere.png",
  },
  {
    id: "marilyn-agency",
    type: "link",
    category: "creative",
    section: "Modeling",
    title: "Marilyn Agency NY",
    date: "2026-09-30",
    summary: "Model development profile, Marilyn Agency New York.",
    tags: ["modeling", "individual"],
    thumb: "images/modeling/marilyn-logo.jpg",
    url: "https://www.marilyn-ny.com/men/development/1178-samuel-lee/",
  },
  {
    id: "glass-cypress-ss27",
    type: "project",
    category: "creative",
    section: "Modeling",
    title: "Glass Cypress SS27",
    date: "2026-09-30",
    summary: "",
    tags: ["modeling", "photography"],
    thumb: "images/modeling/glass-cypress/logo.jpg",
    gallery: [
      { src: "images/modeling/glass-cypress/01.jpg" },
      { src: "images/modeling/glass-cypress/02.jpg" },
      { src: "images/modeling/glass-cypress/03.jpg" },
      { src: "images/modeling/glass-cypress/04.jpg" },
      { src: "images/modeling/glass-cypress/05.jpg" },
      { src: "images/modeling/glass-cypress/06.jpg" },
      { src: "images/modeling/glass-cypress/07.jpg" },
      { src: "images/modeling/glass-cypress/08.jpg" },
      { src: "images/modeling/glass-cypress/09.jpg" },
      { src: "images/modeling/glass-cypress/10.jpg" },
      { src: "images/modeling/glass-cypress/11.jpg" },
      { src: "images/modeling/glass-cypress/12.jpg" },
      { src: "images/modeling/glass-cypress/13.jpg" },
      { src: "images/modeling/glass-cypress/14.jpg" },
      { src: "images/modeling/glass-cypress/15.jpg" },
      { src: "images/modeling/glass-cypress/16.jpg" },
      { src: "images/modeling/glass-cypress/17.jpg" },
      { src: "images/modeling/glass-cypress/18.jpg" },
      { src: "images/modeling/glass-cypress/19.jpg" },
      { src: "images/modeling/glass-cypress/20.jpg" },
      { src: "images/modeling/glass-cypress/21.jpg" },
      { src: "images/modeling/glass-cypress/22.jpg" },
      { src: "images/modeling/glass-cypress/23.jpg" },
      { src: "images/modeling/glass-cypress/24.jpg" },
      { src: "images/modeling/glass-cypress/25.jpg" },
      { src: "images/modeling/glass-cypress/26.jpg" },
      { src: "images/modeling/glass-cypress/27.jpg" },
      { src: "images/modeling/glass-cypress/28.jpg" },
      { src: "images/modeling/glass-cypress/29.jpg" },
      { src: "images/modeling/glass-cypress/30.jpg" },
      { src: "images/modeling/glass-cypress/31.jpg" },
      { src: "images/modeling/glass-cypress/32.jpg" },
      { src: "images/modeling/glass-cypress/33.jpg" },
      { src: "images/modeling/glass-cypress/34.jpg" },
      { src: "images/modeling/glass-cypress/35.jpg" },
      { src: "images/modeling/glass-cypress/36.jpg" },
    ],
  },
  {
    id: "new-madison-models",
    type: "project",
    category: "creative",
    section: "Modeling",
    title: "New Madison Models Paris",
    date: "2026-09-30",
    summary: "",
    tags: ["modeling", "photography"],
    thumb: "images/modeling/new-madison-logo.jpg",
    // Add photos below as { src: "images/modeling/....jpg", caption: "..." }.
    gallery: [
      { src: "images/modeling/new-madison/01.jpg" },
      { src: "images/modeling/new-madison/02.jpg" },
    ],
  },
  {
    id: "linkedin",
    type: "link",
    category: "academic",
    title: "LinkedIn",
    date: "2026-09-30",
    summary: "Professional profile on LinkedIn.",
    tags: ["professional"],
    thumb: "images/projects/linkedin.png",
    url: "https://www.linkedin.com/in/dldmsdn/",
  },
  {
    id: "nyc-urban-fellows-2025-2026",
    type: "link",
    category: "academic",
    title: "NYC Urban Fellows, Class of 2025–2026",
    date: "2025-09-01",
    tags: ["professional", "urban fellows"],
    thumb: "images/projects/nyc-edc-logo.png",
    url: "https://www.nyc.gov/site/dcas/employment/urban-fellows-class-of-2025-2026.page",
  },
  {
    id: "vsco-gallery",
    type: "link",
    category: "creative",
    section: "Photos",
    title: "VSCO",
    date: "2026-09-29",
    summary: "Photo gallery on VSCO.",
    tags: ["photography", "individual"],
    thumb: "images/projects/vsco.png",
    url: "https://vsco.co/sam-e-lee/gallery",
  },
  {
    id: "roadstaken",
    type: "project",
    category: "academic",
    title: "roadsTaken",
    date: "2024-07-17",
    summary: "An interactive map of the Houston buildings cleared for highway construction and the residents they displaced, drawn from the 1940 and 1950 census rolls. A collaboration with Diluvial Houston, with Rice's Baker Institute and CRC Spatial Studies Lab.",
    tags: ["professional", "research", "mapping", "houston"],
    featured: true,
    image: "images/projects/roadstaken.jpg",
    caption: "The map in 1940: highway routes in orange over the city grid.",
    url: "https://www.bakerinstitute.org/roadstaken",
    body: `<p><a href="https://roadstaken.org/" target="_blank" rel="noopener">Open the map ↗</a></p>`,
  },
  {
    id: "independence-heights",
    type: "project",
    category: "academic",
    title: "Independence Heights StoryMap",
    date: "2023-03-22",
    summary: "A StoryMap on the Houston neighborhood of Independence Heights and its history with highway construction, made for the Baker Institute's Center for Energy Studies.",
    tags: ["professional", "research", "mapping", "houston"],
    featured: true,
    image: "images/projects/independence-heights.jpg",
    url: "https://storymaps.arcgis.com/stories/2dc269dc2e064688a89e8145438d4c36",
  },
  {
    id: "nycedc-faa-eipp",
    type: "project",
    category: "academic",
    title: "NYCEDC: FAA eIPP",
    date: "2026-12-01",
    thumb: "images/projects/nycedc-faa-eipp.png",
    body: `
      <div class="nycedc-project-layout">
        <img class="nycedc-project-background" src="images/projects/nycedc-faa-eipp.png" alt="" loading="lazy" fetchpriority="high">
        <div class="nycedc-project-copy">
          <p>The Federal Aviation Administration's Electric Vertical Takeoff and Landing and Advanced Air Mobility Pilot Program (eIPP) is an initiative to kickstart the advanced air mobility industry in the United States. Led by NYCEDC, the New York–New Jersey region submitted a competitive bid to become a host site for the pilot program. Developed in partnership with leading private-sector firms, nonprofit organizations, and public agencies, the NY/NJ application was one of eight selected nationwide. Working directly with Philip Weissman, then Director of Aviation, I co-authored the eIPP application that NYCEDC submitted to the FAA. The effort brought together a coalition of more than 35 members and was driven by a three-person NYCEDC aviation team. Beyond drafting, I helped conduct the research and the qualitative and quantitative analysis behind our arguments, and I wrote the application's economic impact section, which made the case for why bringing advanced air mobility to New York makes economic sense. I also engaged with stakeholders and partner firms across the coalition to gather their input, align their contributions, and strengthen the final submission. The region's selection in March 2026 was followed by Joby Aviation's eVTOL demonstration flights between JFK and Downtown Skyport in April.</p>
          <p>Advanced air mobility is now beginning to take off in New York. The region's selection and Joby Aviation's demonstration flights show how the work we did at NYCEDC, alongside our partners across the coalition, helped move the eIPP from application to real-world progress.</p>
        </div>
        <nav class="nycedc-project-links" aria-label="Related coverage">
          <a href="https://edc.nyc/press-release/nycedc-joby-aviation-partners-hold-evtol-demonstration-flights-nyc" target="_blank" rel="noopener">Read the NYCEDC press release ↗</a>
          <a href="https://www.nytimes.com/2026/06/02/nyregion/electric-air-taxi-airport.html" target="_blank" rel="noopener">Read The New York Times coverage ↗</a>
          <a href="https://www.jobyaviation.com/news/joby-brings-electric-air-taxis-to-new-york-city-in-week-long-flight-campaign" target="_blank" rel="noopener">Read Joby Aviation's coverage ↗</a>
        </nav>
      </div>
    `,
  },
  {
    id: "princeton-junior-summer-institute-2024",
    type: "link",
    category: "academic",
    title: "Princeton Junior Summer Institute",
    date: "2024-08-07",
    summary: "Profiled by Princeton SPIA as a 2024 JSI fellow, on urban transportation policy, accessibility and socioeconomic mobility.",
    tags: ["student", "policy"],
    thumb: "images/projects/princeton-jsi.png",
    url: "https://spia.princeton.edu/news/princeton-junior-summer-institute-prepares-rising-college-seniors-careers-public-policy",
  },
  {
    id: "stanford-law-scholars-institute-2023",
    type: "link",
    category: "academic",
    title: "Stanford Law Scholars Institute, 2023 Cohort",
    date: "2023-06-01",
    summary: "Selected for the 2023 cohort of Stanford Law School's program for undergraduates pursuing legal careers.",
    tags: ["student", "law"],
    thumb: "images/projects/stanford-lsli.png",
    url: "https://law.stanford.edu/education/special-programs/stanford-law-scholars-institute/slsi-2023-cohort/",
  },
  {
    id: "shale-boom-east-asia-lng",
    type: "writing",
    category: "academic",
    title: "2000s Energy Revolution: U.S. Shale Boom and East Asia LNG Import Prices",
    subtitle:
      "Does the U.S. LNG export market have a market linkage to the East Asia LNG import price (JKM price marker)? Did the U.S. shale boom have an impact on the JKM price marker?",
    byline: "Samuel",
    date: "2026-02-02",
    summary: "A regression study on whether the U.S. shale boom created a market linkage with Korea/Japan LNG import prices, against a 2016 finding that no such linkage existed.",
    tags: ["writing", "student", "economics"],
    url: "https://dldmsdn.substack.com/p/2000s-energy-revolution-us-shale",
    reader: true,
    body: `
      <p><em>This study was conducted in one semester so please don&rsquo;t expect insanely rigorous,
      PhD-level statistical modeling or methodologies lol.</em></p>

      <h2>1. Introduction</h2>

      <p>The U.S. shale boom, also known as the shale revolution, took off recently during the mid to
      late-2000&rsquo;s. Engineering and technological advances in hydraulic fracking and horizontal
      drilling in shale formations led to an influx of U.S. shale gas supply. This American gas supply
      influx has not only impacted the domestic American oil and gas markets, but also those foreign.
      Take for example Latin America; oil and gas giants like Brazil&rsquo;s Petrobras have moved to
      contracts that are strictly indexed to the U.S.&rsquo; Henry Hub.<sup class="fn"><a href="#fn1" id="fnref1">1</a></sup></p>

      <p>One region, however, has remained an outlier: East Asia, specifically the Korea and Japan gas
      market. According to the U.S. Energy Information Administration, the three largest importers of
      liquified natural gas (LNG) in the world are China, Japan and South Korea given their lack of
      natural oil and gas reserves. Despite this, they have historically shown little to no connection
      with the U.S. gas market. The Shanghai Petroleum and Natural Gas Exchange (SHPGX) and the
      Japan-Korea Marker (JKM) price indices have historically seen some of the highest prices of LNG
      spot transactions in the world. Such hubs in the Asia-Pacific region have historically used
      oil-indexed prices and long-term contracts for stability, as the gas markets of the other regions
      were yet to be linked to Korea and Japan&rsquo;s.<sup class="fn"><a href="#fn2" id="fnref2">2</a></sup> Yet, global gas markets have grown immensely in
      the past twenty years and have become increasingly interconnected.</p>

      <p>Thus, in this research study, I seek to explore the relationship between the U.S. gas market and
      the Korea/Japan LNG import market. I specifically hope to identify a potential change in East Asian
      LNG import prices after the shale boom. It is my goal to potentially show the existence of a market
      linkage between the U.S. gas market and those of Korea and Japan, and to potentially see if the
      U.S. shale boom and the subsequent influx of American gas had any real impact on the LNG import
      prices of said region.</p>

      <p>The value of this research is multifold. Firstly, one of the most important benchmarks of the
      global LNG market is the Japan-Korea Marker (JKM). The JKM price index serves as the primary price
      reference for LNG spot transactions in the Asia-Pacific region. This is particularly important for
      me due to personal reasons, with my family living in South Korea. More importantly, however, I
      believe this research study is valuable in that I can potentially fill a gap in the literature to
      provide new insights on the relationship between the U.S. and East Asian gas markets.</p>

      <h2>2. Literature and Theory</h2>

      <p>Since the onset of the shale boom, studies have been conducted to test whether the shale boom
      has had any real impacts on the oil and gas markets of the United States and beyond. Intuitively,
      one might expect the fact that it immediately impacted the domestic gas market. Though, many
      scholars have inquired about its potential global impacts as well. Gundersen published one of the
      first papers that explicitly studies the role of the United States&rsquo; shale boom, its supply
      shocks, and its impact on global oil and gas market prices.<sup class="fn"><a href="#fn3" id="fnref3">3</a></sup> Gundersen specifically isolates the
      U.S. oil/gas supply shock from those around the world to study whether the shale boom and its
      subsequent influx of gas led to any downward pressures on global gas prices. This isolation of the
      shale boom as a predictor variable is a simple, yet critical, theoretical framework that I seek to
      include in my own quantitative analysis.</p>

      <p>Other studies have built off the idea of isolating the shale boom from other oil/gas supply
      shocks around the world to study its potential impacts on global oil and gas markets. Balke et al.
      find that global oil costs would have been roughly 36% higher had the shale boom not occurred (in
      2018).<sup class="fn"><a href="#fn4" id="fnref4">4</a></sup> Additionally, they find real market linkages between the U.S. gas market and those of the
      Middle East, particularly the Middle East OPEC nations. They specifically find that the increase in
      U.S. shale gas supply altered the market power of OPEC nations like Saudi Arabia, who then
      responded by changing the supply and availability of their oil on the global market.</p>

      <p>This concept of market linkages between the U.S. gas supply and global gas markets after the
      shale boom is critical to my study as well. The two previous studies have shown that the U.S. gas
      supply influx from the shale boom have had real impacts on oil and gas markets around the world.
      This shows that there is now a market linkage between such sectors. Market linkage is extremely
      nuanced and can be proxied in various ways. Though, in the context of my study, market linkage is
      concerned with the potential interconnectedness of one oil/gas market in one region of the world to
      another. Of course, in the context of my study, that pertains to the U.S. gas market and the
      Korea/Japan gas market. In 2016, Kentaka released a research paper in which he states prior
      literature shows that the U.S. gas market was not integrated with that of Japan (and Korea). And,
      in his study, he finds that the U.S. shale boom did not increase gas exports to Japan and limits its
      price impact to the domestic American market and other parts of the Americas.<sup class="fn"><a href="#fn5" id="fnref5">5</a></sup></p>

      <p>In this study, I seek to challenge Kentaka&rsquo;s notion. Building off these three studies, I
      seek to isolate the shale boom&rsquo;s supply influx and to analyze its potential impacts on East
      Asian (Korea/Japan) LNG import prices. Though Kentaka has argued that there is no market linkage
      back in 2016, nine years have passed since that study.</p>

      <p>Ultimately, I theorize that the U.S. shale boom has led to a real decrease in LNG import prices
      in Korea/Japan based on two causal mechanisms: (i) increased U.S. gas production, and (ii) increased
      market integration and price convergence. Firstly, the increase of U.S. gas production from the
      shale boom has led to oversupply effects. Based on simple supply-demand mechanisms that the other
      studies also utilized, I theorize that an increase in global gas supply must have led to a decrease
      in gas prices around the world including in Korea and Japan. Secondly, LNG markets have become
      increasingly integrated as shown by the studies above. And, with the increase of American gas,
      American gas markets have been able to send price signals to other markets around the world, like
      those of the Middle East as shown by Balke et al. I seek to apply this same causal mechanism to the
      gas markets of Korea and Japan. Given these factors, then, I provide the following research
      questions.</p>

      <h2>3. Research Question</h2>

      <blockquote>
        <p><strong>Q1:</strong> <em>Did the U.S. Shale Boom lead to a decrease in East Asia (Korea/Japan)
        LNG import prices?</em></p>
        <p><strong>Q2:</strong> <em>Is there a market linkage between the U.S. LNG supply sector and the
        East Asia (Korea/Japan) LNG import sector?</em></p>
      </blockquote>

      <h2>4. Methodology</h2>

      <p>The datasets used in this study are from the Federal Reserve Bank of St. Louis and the Federal
      Reserve Bank of New York. The data from the former is a part of the publicly available FRED economic
      dataset series. As a whole, the FRED dataset series provides 825,000 U.S. and international time
      series datasets compiled form 114 different sources. The latter is also publicly available.</p>

      <h3>4.1 Dependent Variable</h3>

      <p>For the dependent variable, I utilize the FRED Global price of LNG, Asia (PNGASJPUSDM) time
      series data. Though the dataset is labeled as &ldquo;Asia,&rdquo; it should be noted that this data
      works as a proxy for the S&amp;P Global Platts JKM (Japan-Korea Marker) Price Index for LNG import
      prices; it is focused on the Korea-Japan&rsquo;s LNG import hub prices. The data specifically
      derives East Asia (Korea-Japan) LNG import prices from the International Monetary Fund and is
      measured in U.S. Dollars per Million British Thermal Unit.<sup class="fn"><a href="#fn6" id="fnref6">6</a></sup> This time series data tracks the monthly
      average LNG import price in Korea/Japan between January 1992 to March 2025. With regard to this
      data, some may inquire as to why I did not use the S&amp;P Global Platts JKM Price Index itself. To
      be quite frank, there were challenges to accessing the data; the S&amp;P Global Platts database has
      a steep price point that is generally only obtainable as a package for universities or other
      research organizations. Unfortunately, when I inquired about the data to the librarians at both the
      Rice Business School and Fondren Library, and researchers at the Baker Institute for Public Policy,
      no one was able to provide me access to this dataset. Secondly, however, the FRED Global price of
      LNG, Asia (PNGASJPUSDM) time series data fits the nature of my research better than the JKM Price
      Index. The JKM Price Index is generally used for high-frequency, day-to-day spot price analysis,
      trading, and specific/granular market analysis. On the contrary, a cleaned and standardized monthly
      time series data is a better fit for econometric analysis, and the FRED PNGASJPUSDM provides exactly
      this; it gives a monthly-average value of the JKM price.</p>

      <h3>4.2 Control Variables</h3>

      <p>Given that this research study is based on the findings of regression analyses that utilize a
      binary dummy (independent) variable (pre/post-Shale Boom), the use of control variables is of
      utmost importance. In this study, I utilize the following as control variables: (i) Global Price of
      Natural Gas, Henry Hub Price Index; (ii) Global Price of Brent Crude; (iii) South Korea Won to U.S.
      Dollar spot exchange rate; (iv) Global Supply Chain Pressure Index. In this section, I go into
      detail about what each control variable is and my justification for selecting them.</p>

      <p>The first of my control variables is Henry Hub gas price. I specifically use the <em>FRED Global
      price of Natural Gas, US Henry Hub (PEGASUSUSDM)</em> time series data. The FRED PEGASUSUSDM data is
      based on the Henry Hub spot price index in Louisiana. For context, the Henry Hub spot price index is
      the industry standard benchmark price for natural gas in the United States. In the oil and gas
      industry, it is often used as a reference for natural gas futures contracts and price-indexing for
      other gas price hubs throughout North America, and even parts of South America. The FRED
      PEGASUSUSDM time series data, then, differs from the Henry Hub spot price index in that it is
      standardized to reflect the U.S. gas market in a way that is internationally comparable; in
      essence, it considers global fluctuations and is therefore a better measure for broad, econometric
      and macroeconomic time series research. In this sense, it is less raw than the day-to-day data of
      the Henry Hub spot price index. Given these things, I utilize the FRED PEGASUSUSDM as a control
      variable to account for underlying market fluctuations in the U.S. LNG market. This is important to
      my study as the shale boom stems from the U.S. gas supply and therefore, if left out, I would may
      potentially have omitted variable bias. To explain, my Shale Boom dummy independent variable would
      absorb both the influx of gas supply after the shale boom but also price fluctuations in American
      gas over time. In essence, controlling for the standardized Henry Hub gas prices allows me to
      properly isolate the structural shift of the Shale Boom (before and after) and its effects on East
      Asia LNG import prices from the effects of price level changes.</p>

      <p>The second control variable included in my study is the <em>FRED Global price of Brent Crude
      (POILBREUUSDM).</em> The FRED POILBREUUSDM time series data provides values on the monthly values of
      benchmark prices that are representative of the global market and is measured in U.S. Dollars per
      Barrel. As implied by the name, it derives its benchmark pricing from Brent crude oil, which itself
      is sourced from the North Sea and is one of the leading benchmark prices for oil globally. The FRED
      POILBREUUSDM time series data gives us monthly averages of Brent crude so that it can be better fit
      for econometric analysis, as opposed to day-to-day spot prices and quotas which can change any
      second. I included FRED POILBREUUSDM as a control variable because it allows me to account for
      influence and impact that global oil prices, and their movements, may have on the relationship
      between the Shale Boom and East Asian LNG import prices. As we saw in the literature, this is
      important as some LNG contracts are indexed to oil-prices, including those of Korea and Japan
      (JKM).</p>

      <p>A third control variable I included in my study was <em>FRED South Korean Won to U.S. Dollar
      Spot Exchange Rate (DEXKOUS).</em> This exchange rate data series uses daily buying rates of Korean
      Won in dollars in New York City since April 13, 1981. Because this data gives daily exchange rates,
      I create a subset of the data in R utilizing the average observed value approach to get the average
      exchange rate for each month from April 1981 to January 2025. I included this variable on the
      grounds that LNG imports are priced in U.S. Dollars. As such, this control variable allows me to
      control for movements in currency exchange rates (between the Korean Won and U.S. Dollar) that
      potentially impact East Asia LNG import prices.</p>

      <p>The final control variable I include in this study is the Global Supply Chain Pressure Index
      (GSCPI) from the Federal Reserve Bank of New York. Supply chain disruptions are a major challenge
      that must be accounted for in energy studies, especially their intensity. The GSCPI does exactly
      so; it is a monthly composite indicator that measures global supply chain pressures and stresses. It
      was constructed by integrating some of the most used metrics and indices of supply chain pressures
      including (i) the Baltic Dry Index, (ii) the Harpes Index, (iii) airfreight cost indices from the
      U.S. Bureau of Labor Statistics, and (iv) supply-chain related components of the Purchasing
      Managers&rsquo; Index (PMI) surveys. In addition, it focuses on seven major interconnected
      economies, including the United States, Korea, and Japan. By adding this control variable, it
      allows me to robustly account for various supply chain pressures that may impact the relationship
      between the U.S. gas supply and East Asia LNG import prices. This is particularly important as LNG
      is shipped into Korea and Japan from other regions.</p>

      <h3>4.3 Model Overview</h3>

      <p>The fundamental linear regression model equation is:</p>
      <p class="eq">Y = &beta;<sub>0</sub> + &beta;<sub>1</sub>X<sub>1</sub> + &beta;<sub>2</sub>X<sub>2</sub> + &beta;<sub>3</sub>(X<sub>1</sub>&sdot;X<sub>2</sub>) + &epsilon;</p>

      <p>Within the context of my study, then, the structural relationship representing the relationship
      between the Shale Boom and East Asian LNG import prices is given by the following regression
      model:</p>
      <p class="eq">East Asian LNG Import Prices = &beta;<sub>0</sub> + &beta;<sub>1</sub>&middot;Shale Boom + &beta;<sub>2</sub>&middot;KRW/USD Exchange Rate + &beta;<sub>3</sub>&middot;Global Price of Brent Crude + &beta;<sub>4</sub>&middot;Henry Hub Price + &beta;<sub>5</sub>&middot;GSCPI + &beta;<sub>6</sub>&middot;(Shale Boom &times; Henry Hub Price) + &epsilon;</p>

      <p>where <em>&beta;<sub>0</sub></em> is the baseline East Asian LNG import price when all predictor
      variables are set to zero, <em>&beta;<sub>1</sub></em> is the level shift in East Asian LNG import
      price when we move from pre-Shale Boom (0) to post-Shale Boom (1) holding all other predictors
      constant and evaluated where Henry Hub = 0, <em>&beta;<sub>2</sub></em> is the change in East Asian
      LNG price for a one unit increase in KRW to US exchange rate, <em>&beta;<sub>3</sub></em> is the
      marginal effect of global Brent crude oil prices on East Asian LNG import prices,
      <em>&beta;<sub>4</sub></em> is the effect of U.S. Henry Hub price (before the Shale Boom) on East
      Asia LNG import prices, <em>&beta;<sub>5</sub></em> is change in East Asian LNG import prices for a
      one-unit increase in GSCPI.</p>

      <p>One will also notice that I have added an interaction term between Shale Boom and Henry Hub
      Price. Conceptually speaking, an interaction term is useful when we believe that one predictor
      variable&rsquo;s effect is moderated by another in the same regression model. Within my regression
      model, the interaction term is denoted by <em>&beta;<sub>6</sub></em>. The coefficient of this value
      will measure the additional amount by which East Asian LNG import prices respond to a one-unit
      increase in our Henry Hub price post-shale boom.</p>

      <p>For this study, I run two regressions: one without a time trend variable, and one with a time
      trend variable. A regression analysis was chosen as it would (i) allow me to isolate the shale boom
      as a structural event (and therefore compare before/after effects), (ii) allow me to control for
      various variables despite having different measures, (iii) allow me to include the interaction
      terms, and (iv) provide causal inferences based on results.</p>

      <p>The inclusion of a time trend variable in the second regression analysis is to account for any
      potential shifts that may have occurred over time (duration of the dataset&rsquo;s time frame,
      April 1981 to January 2025) that are unrelated to the U.S. Shale Boom. By including the time trend
      variable in the second regression model, it allows me to isolate the shale boom&rsquo;s effects on
      East Asian LNG import prices more concretely.</p>

      <h3>4.4 Construction of Dataset</h3>

      <p>A major part to this research study was the construction of a merged dataset in order to run my
      binary dummy regression analysis.</p>

      <p>The FRED Global price of LNG, Asia (PNGASJPUSDM) time series data spans from January 1992 to
      March 2025. The FRED Global price of Natural Gas, US Henry Hub (PEGASUSUSDM) time series data spans
      from January 1990 to March 2025. The FRED Global price of Brent Crude (POILBREUUSDM) time series
      data spans from January 1990 to March 2025. The FRED South Korean Won to U.S. Dollar Spot Exchange
      Rate (DEXKOUS) time series data spans from May 1981 to April 2025. The Global Supply Chain Pressure
      Index (GSCPI) time series data spans from February 1998 to March 2025.</p>

      <p>There is clearly overlap in the time series data time spans, however, not all have the same
      start and end points. Moreover, each has an observation date but there are moments in which the
      observations are different even for the same month. Additionally, the DEXKOUS time series data had
      daily observations. As such, the first step I had to take was to re-structure the DEXKOUS data to
      merge it with the other data sets into one data frame. To achieve this, I used the average values
      approach to take the average exchange rate of each month and created a new column for said values.
      I then took these values and restructured the column in R. For sets of time series data, I filtered
      each of them to create a column that is marked by &ldquo;Year-month.&rdquo; Having created such a
      column for each set of data this way, it allowed me to then merge all the time series datasets into
      one large, merged data frame. With the newly merged data frame, I could then run a regression
      analysis.</p>

      <h3>4.5 Regression Analyses</h3>

      <p>The first regression analysis I ran was one without a time trend variable. I created a binary
      dummy variable using the &ldquo;Year-month&rdquo; column I have for the U.S. Shale Boom. For the
      cutoff, I decided to make it May 2008, as early to mid-2008 is when many scholars cite the
      beginning of the Shale Boom. I then used the following equation to run a linear regression in
      R:</p>
      <p class="eq">East Asian LNG Import Prices = &beta;<sub>0</sub> + &beta;<sub>1</sub>&middot;Shale Boom + &beta;<sub>2</sub>&middot;KRW/USD Exchange Rate + &beta;<sub>3</sub>&middot;Global Price of Brent Crude + &beta;<sub>4</sub>&middot;Henry Hub Price + &beta;<sub>5</sub>&middot;GSCPI + &beta;<sub>6</sub>&middot;(Shale Boom &times; Henry Hub Price) + &epsilon;</p>

      <p>For the second regression analysis, I include a time trend variable. To include such a variable,
      I create a new variable entirely using a sequencing function in R. In doing so, the second
      regression model includes a simple linear time trend, spanning from the beginning year of the
      merged dataset to the end. The time trend variable captures any steady upward or downward shifts in
      East Asian LNG import prices within my sample. Additionally, the interaction between the Shale Boom
      dummy independent variable and the time trend variable allows me to test for any changes after the
      shale boom.</p>

      <h2>5. Results</h2>

      <p>In this section, I discuss the results from both regression models and their statistical
      effects, before delving into the substantive effects and meanings of both, and their implications
      for my hypothesis and theory.</p>

      <h3>5.1 Regression Results</h3>

      <div class="reg-table-wrap">
        <table class="reg-table">
          <caption>Dependent Variable: East Asia (Korea/Japan) LNG Import Prices</caption>
          <tbody>
            <tr><td>Shale Boom</td><td>&minus;5.865***<span class="se">(1.743)</span></td></tr>
            <tr><td>KRW/USD Exchange Rate</td><td>0.018***<span class="se">(0.004)</span></td></tr>
            <tr><td>Global Price of Brent Crude</td><td>0.173***<span class="se">(0.018)</span></td></tr>
            <tr><td>Global Price of Gas, Henry Hub</td><td>0.130<span class="se">(0.252)</span></td></tr>
            <tr><td>Global Supply Chain Pressure Index</td><td>2.242***<span class="se">(0.331)</span></td></tr>
            <tr><td>Shale Boom &times; Henry Hub Price Interaction</td><td>1.256***<span class="se">(0.334)</span></td></tr>
            <tr class="rule-top"><td>Constant</td><td>&minus;25.346***<span class="se">(4.905)</span></td></tr>
          </tbody>
          <tbody>
            <tr class="rule-top"><td>Observations</td><td>210</td></tr>
            <tr><td>R&sup2;</td><td>0.670</td></tr>
            <tr><td>Adjusted R&sup2;</td><td>0.660</td></tr>
            <tr><td>Residual Standard Error</td><td>4.590 (df = 203)</td></tr>
            <tr><td>F Statistic</td><td>68.601*** (df = 6; 203)</td></tr>
          </tbody>
          <tfoot>
            <tr><td colspan="2" class="note">*p&lt;0.1; **p&lt;0.05; ***p&lt;0.01</td></tr>
          </tfoot>
        </table>
      </div>

      <p>First and foremost, the regression results show that the Shale Boom&rsquo;s coefficient is
      -5.865 at a highly statistically significant level, holding all else constant. This means that the
      shift from pre- to post-shale boom is associated with a decrease of about 5.085 units (USD per
      MMBtu) in East Asian LNG import prices (which is again, derived from FRED PNGASJPUSDM). It is
      important to note, however, that this effect is conditional on the other variables in the model,
      especially since there exists an interaction with Global gas prices of the Henry Hub price
      index.</p>

      <p>The KRW-USD Exchange Rate has a coefficient of 0.018 at a highly statistically significant
      level. A one-unit increase in the KRW to USD exchange rate is associated with an increase in East
      Asian LNG import prices of 0.018 units. Given that the exchange rate movements are relatively small
      on a monthly basis, the positive and significant coefficient likely indicates that exchange rate
      movements have a measurable effect on East Asian LNG import prices.</p>

      <p>The global price of Brent crude has a coefficient of 0.173 at a highly statistically significant
      level. This means that a one unit increase in the global price of Brent crude is associated with an
      increase of 0.187 units in East Asian LNG import prices.</p>

      <p>The global price of natural gas at Henry Hub on its own is not statistically significant.
      However, its interaction term with the shale boom binary dummy variable is, which will be discussed
      further in this section.</p>

      <p>The global supply chain pressure index has a coefficient of 2.242 at a highly statistically
      significant level. This means that a one unit increase in the global supply chain pressure index is
      associated with a 2.402 unit increase in East Asian LNG import prices. This makes sense, as you
      would expect prices of LNG to increase with greater issues in supply chains around the world.</p>

      <p>The interaction term between the shale boom binary dummy variable and global price of gas at
      Henry Hub has a coefficient of 1.256 at a statistically significant level. The interaction term
      pertains to the relationship between the Henry Hub global price of natural gas and East Asian LNG
      import prices after the shale boom (2008). The positive interaction essentially means that in the
      post-shale boom era, increases in global natural gas prices of Henry Hub have a stronger positive
      effect on LNG import prices.</p>

      <p>The adjusted R2 value is 0.66. This adjusted R2 value essentially indicates that approximately
      66% of the variation in East Asian LNG import prices is explained by my model. I would argue that
      this is a relatively strong fit, suggesting that my selected variables and interaction terms
      capture a substantial portion of the variation in East Asian LNG import prices &ndash; around
      two-thirds of the variation, in fact.</p>

      <h3>5.2 Regression with Time Trend Variable Results</h3>

      <div class="reg-table-wrap">
        <table class="reg-table">
          <caption>Dependent Variable: East Asia (Korea/Japan) LNG Import Prices</caption>
          <tbody>
            <tr><td>Shale Boom</td><td>&minus;17.542***<span class="se">(2.916)</span></td></tr>
            <tr><td>KRW/USD Exchange Rate</td><td>0.010***<span class="se">(0.004)</span></td></tr>
            <tr><td>Global Price of Brent Crude</td><td>0.165***<span class="se">(0.018)</span></td></tr>
            <tr><td>Global Price of Gas, Henry Hub</td><td>&minus;0.026<span class="se">(0.323)</span></td></tr>
            <tr><td>Global Supply Chain Pressure Index</td><td>1.414***<span class="se">(0.353)</span></td></tr>
            <tr><td>Time Trend Variable</td><td>&minus;0.013<span class="se">(0.037)</span></td></tr>
            <tr><td>Shale Boom &times; Henry Hub Price</td><td>1.964***<span class="se">(0.428)</span></td></tr>
            <tr><td>Shale Boom &times; Time Trend</td><td>0.072*<span class="se">(0.040)</span></td></tr>
            <tr class="rule-top"><td>Constant</td><td>&minus;10.663*<span class="se">(5.431)</span></td></tr>
          </tbody>
          <tbody>
            <tr class="rule-top"><td>Observations</td><td>210</td></tr>
            <tr><td>R&sup2;</td><td>0.707</td></tr>
            <tr><td>Adjusted R&sup2;</td><td>0.696</td></tr>
            <tr><td>Residual Standard Error</td><td>4.343 (df = 201)</td></tr>
            <tr><td>F Statistic</td><td>60.694*** (df = 8; 201)</td></tr>
          </tbody>
          <tfoot>
            <tr><td colspan="2" class="note">*p&lt;0.01; **p&lt;0.05; ***p&lt;0.01</td></tr>
          </tfoot>
        </table>
      </div>

      <p>In this section, I discuss the regression results and implications from the model that includes
      a time trend variable.</p>

      <p>My shale boom dummy independent variable has a coefficient of -17.542 at a highly statistically
      significant level. The main effect of the shale boom dummy variable is now more negative compared
      to the first regression model that I ran without the time trend variable. This suggests that, when
      controlling for a time trend, the structural break of the dummy variable (pre/post shale boom, in
      which the cutoff was May 2008) is associated with an even larger downward shift on East Asian LNG
      import prices. Specifically, a shift from pre- to post-shale boom period is associated with a
      17.542-unit decrease (USD per MMBtu) in East Asian LNG import prices. Substantively, this means
      that the shale boom (and by proxy, the increase in American gas supply) does appear to have had a
      real impact on East Asian LNG import prices, specifically one that lowers them compared to the
      pre-boom period, thereby proving my hypothesis correct.</p>

      <p>The KRW to USD exchange rate now has a coefficient 0.010 at a statistically significant level.
      This is a lower coefficient that the previous regression model without the time trend variable.
      Regardless, a one-unit increase in the KRW to USD exchange rate is associated with an increase in
      East Asian LNG import prices of 0.010 units. Again, because the exchange rate movements are
      relatively small on a monthly basis, the positive and significant coefficient likely indicates that
      exchange rate movements have a measurable effect on East Asian LNG import prices.</p>

      <p>The global price of Brent crude has a coefficient of 0.165 at a highly statistically significant
      level. This means that a one unit increase in the global price of Brent crude is associated with a
      0.165 unit-increase in East Asian LNG import prices. Specifically, a $1/bbl increase in Brent crude
      is associated with roughly a $0.17 increase in East Asian LNG import prices.</p>

      <p>Again, we see that the global price of gas at Henry Hub is not statistically significant as a
      control variable.</p>

      <p>The global supply chain pressure index has a coefficient of 1.414 at a highly statistically
      significant level. In essence, a one-unit increase in the global supply chain pressure index is
      associated with a 1.414 unit increase in East Asian LNG import prices. Substantively, this makes
      sense as one would expect issues with supply chain pressures to increase oil and gas import
      prices.</p>

      <p>The time trend variable is not statistically significant on its own. This means that East Asian
      LNG import prices before the shale boom had no real changes were trending flat. This adds
      robustness to our study, as it implies the post-shale boom period sees a real impact on price
      trends in East Asian LNG import prices.</p>

      <p>The interaction term between the shale boom and global price of natural gas at Henry Hub has a
      coefficient of 1.964 at a highly statistically significant value. This finding is critical, as this
      interaction term is much greater than the previous model&rsquo;s. Again, the main effect of the
      global price of gas at Henry Hub has virtually disappeared while the interaction term has become
      even stronger. This means that, in the post-shale boom period, the sensitivity of East Asian LNG
      prices to U.S. natural gas prices is even more pronounced. This suggests that the effect of Henry
      Hub prices is nearly entirely captured by its interaction with the post-shale boom period. When
      looking at our regression model:</p>
      <p class="eq">East Asian LNG Import Prices = &beta;<sub>0</sub> + &beta;<sub>1</sub>&middot;Shale Boom + &beta;<sub>2</sub>&middot;KRW/USD Exchange Rate + &beta;<sub>3</sub>&middot;Global Price of Brent Crude + &beta;<sub>4</sub>&middot;Henry Hub Price + &beta;<sub>5</sub>&middot;GSCPI + &beta;<sub>6</sub>&middot;(Shale Boom &times; Henry Hub Price) + &epsilon;</p>

      <p>we are concerned with two planes due to my binary dummy variable: pre- (0) and post-boom (1).
      And, as a linear regression model, it has two lines for these periods that show the relationship
      between the gas prices of Henry Hub (American gas prices) and East Asian LNG import prices. The
      interaction term allows us to find the differential slope between these two lines. It is this
      differential slope that is denoted by <em>&beta;<sub>6</sub></em>, which tells us how much stronger
      or weaker the relationship between East Asian LNG import prices and the global price of gas at
      Henry Hub (American gas prices) became after the shale boom period compared to before.
      Statistically, this coefficient has great implications. Prior to the U.S. shale boom, a one-unit
      increase in global gas price at Henry Hub was associated with a 0.22 unit increase in East Asian
      LNG import prices. Moreover, this coefficient was not even statistically significant, meaning there
      may have been no relationship at all. However, in the shale boom period, a $1/MMBtu increase in
      U.S. gas prices is associated with an increase of East Asian LNG import prices by around
      $1.96/MMBtu. Substantively, then, my regression results show that there is now the presence of
      market linkage between the LNG import markets of Korea/Japan and the U.S. gas market. We
      specifically see that there was potentially no relationship at all between the Henry Hub prices
      (American gas market) and the LNG import market of Korea and Japan prior to the shale boom. After
      the shale boom, however, we see that real price signals are sent from the U.S. gas market to those
      of Korea and Japan, as denoted by the interaction term described above. This proves my explanatory
      mechanism correct; market linkages seen elsewhere between the U.S. gas market and other regions
      (because of the shale boom) are now present in Korea and Japan as well.</p>

      <h2>Conclusion</h2>

      <p>In this research study, I sought to study the relationship between the U.S. gas supply and the
      LNG import market of Korea/Japan. I specifically sought to apply two different explanatory
      mechanisms that have been applied and tested in other regions: (i) increased U.S. gas production,
      and (ii) increased market integration and price convergence. I specifically theorized that
      increased U.S. gas production from the shale boom would lead to an increase in global gas supply.
      And, by simple supply-demand mechanisms, I theorized that LNG import prices in East Asia would have
      decreased after the U.S. shale boom. Secondly, I theorized that due to the increased
      interconnectedness of global gas markets, especially between the U.S. and other regions after the
      shale boom, the same could be applied to the relationship between the U.S. gas supply market and
      the LNG import market of Korea and Japan.</p>

      <p>By running regression analyses, I found both to be true. Both of my regression models (with and
      without a time trend variable) show that the East Asia (Korea/Japan) LNG import prices decreased
      after the shale boom (starting from 2008) at a statistically significant level. Additionally, by
      comparing the lone Henry Hub coefficient with the interaction term between the shale boom and Henry
      Hub price, I found that there was previously no statistically significant relationship between the
      American gas price and those of East Asia&rsquo;s LNG import market. However, after the shale boom,
      I found statistical evidence that the Henry Hub price began to impact the East Asia LNG import
      prices at a statistically significant level.</p>

      <p>One potential shortcoming of this research study is the cutoff for my binary dummy independent
      variable. It is still debated as to when the shale boom truly started. Some scholars argue that it
      started in mid 2008, and others argue that it fully took off in 2010. To solve this issue, I could
      potentially run another regression analysis with a structural cutoff at 2010 (in addition to the
      one I have at 2008) to add more robustness and credibility to my study. Though, I am confident that
      the results would actually be even stronger. By using a later cutoff date at 2010 (when prices
      start to exponentially rise) I would be studying the impacts on East Asia LNG import prices during
      the time of explosive supply growth. This would lead to perhaps even stronger coefficient
      estimates. Some of the strengths of my research study pertain to my regression analyses. By running
      a regression analysis with and without a time trend variable, I was able to control for changes in
      East Asia LNG prices not related to any of my control variables nor predictor variable. In doing
      so, I was better able to isolate the shale boom&rsquo;s effects. In fact, my results showed an even
      stronger coefficient estimate denoting a greater impact of the shale boom than before, which adds
      even more credibility to my study.</p>

      <p>Ultimately, my research seems to align with current trends in academic literature that are now
      being released. It appears that the U.S. gas market is truly making an impact globally, including
      in a region it had previously been secluded from: Korea and Japan. I believe that this research,
      and others like it, are important for future discussions on U.S. relations to the Far East. U.S.
      gas companies&rsquo; can now look towards other regions in the world to perhaps expand their market
      presence. Korea and Japan, who historically relied on long-term contracts and oil-indexed spot
      transactions, can now look towards diversifying their imports with the entry of U.S. gas into their
      markets. Such examples can have profound impacts on geopolitical and economic discussions between
      these two regions.</p>

      <h2>References</h2>
      <div class="references">
        <p>Aruya, Kentaka. &ldquo;The U.S. shale gas revolution and its effect on international gas
        markets,&rdquo; <em>Journal of Unconventional Oil and Gas Resources</em> 14 (2016): 1&ndash;5.</p>
        <p>Balke, Nathan et al. &ldquo;The Shale Revolution and the Dynamics of the Oil Market,&rdquo;
        Working Paper 2021. Federal Reserve Bank of Dallas (2020).</p>
        <p>Gundersen, Thomas S. &ldquo;The Impact of U.S. Supply Shocks on the Global Oil Price.&rdquo;
        <em>The Energy Journal</em> 41, no. 1 (2020): 151&ndash;74.</p>
        <p>&ldquo;Petrobras, Potigas index contract to Henry Hub.&rdquo; <em>Argus Media</em> (2023).</p>
        <p>&ldquo;The globalisation of gas markets: global LNG trade more than quadrupled since
        2020.&rdquo; <em>Global LNG Hub</em> (2025).</p>
      </div>

      <h2>Notes</h2>
      <ol class="footnotes">
        <li id="fn1">&ldquo;Petrobras, Potigas index contract to Henry Hub.&rdquo; <em>Argus
        Media</em>, 2023. <a href="#fnref1" class="fn-back" aria-label="Back to text">&#8617;</a></li>
        <li id="fn2">&ldquo;The globalisation of gas markets: global LNG trade more than quadrupled since
        2020.&rdquo; <em>Global LNG Hub</em>, 2025. <a href="#fnref2" class="fn-back" aria-label="Back to text">&#8617;</a></li>
        <li id="fn3">Gundersen, Thomas S. &ldquo;The Impact of U.S. Supply Shocks on the Global Oil
        Price.&rdquo; <em>The Energy Journal</em> 41, no. 1 (2020): 151&ndash;74.
        <a href="#fnref3" class="fn-back" aria-label="Back to text">&#8617;</a></li>
        <li id="fn4">Balke, Nathan S. et al. &ldquo;The Shale Revolution and the Dynamics of the Oil
        Market,&rdquo; Working Paper 2021. Federal Reserve Bank of Dallas, 2020.
        <a href="#fnref4" class="fn-back" aria-label="Back to text">&#8617;</a></li>
        <li id="fn5">Aruya, Kentaka. &ldquo;The U.S. shale gas revolution and its effect on international
        gas markets,&rdquo; <em>Journal of Unconventional Oil and Gas Resources</em> 14 (2016): 1&ndash;5.
        <a href="#fnref5" class="fn-back" aria-label="Back to text">&#8617;</a></li>
        <li id="fn6">&ldquo;Global price of LNG, Asia.&rdquo; <em>FRED Economic Data</em>, Federal Reserve
        Bank of St. Louis, 2025. <a href="#fnref6" class="fn-back" aria-label="Back to text">&#8617;</a></li>
      </ol>
    `,
  },
  {
    id: "american-transportation-networks",
    type: "writing",
    category: "academic",
    title: "American Transportation Networks: The Spatial Fix and Flow of Capital",
    subtitle: "A final research paper for ANTH 372: Cultures of Capitalism",
    byline: "Samuel Lee",
    date: "2025-05-07",
    summary: "An analysis of the decline of American passenger rail, the creation of Amtrak, and the shifting flow of capital between rail and automobile transportation.",
    tags: ["writing", "student", "transportation", "capitalism", "urbanism"],
    reader: true,
    body: `
      <p class="pdf-actions"><a href="pdfs/american-transportation-networks.pdf" target="_blank" rel="noopener">Open PDF ↗</a></p>
      <iframe class="pdf-document" src="pdfs/american-transportation-networks.pdf" title="American Transportation Networks: The Spatial Fix and Flow of Capital"></iframe>
    `,
  },
  {
    id: "urban-transportation-justice-new-york-city",
    type: "writing",
    category: "academic",
    title: "An Ethnography of Urban Transportation Justice in New York City",
    subtitle: "Senior Honors Thesis in Anthropology, Rice University",
    byline: "Samuel Lee",
    date: "2025-04-18",
    summary: "An ethnographic study of transportation justice in New York City, examining how Manhattan-centered investment, uneven transit access, and fiscal constraints shape mobility across the region.",
    tags: ["writing", "student", "anthropology", "transportation", "urbanism", "mobility justice"],
    reader: true,
    body: `
      <p class="pdf-actions"><a href="pdfs/department-senior-honors-thesis.pdf" target="_blank" rel="noopener">Open PDF ↗</a></p>
      <iframe class="pdf-document" src="pdfs/department-senior-honors-thesis.pdf" title="An Ethnography of Urban Transportation Justice in New York City"></iframe>
    `,
  },
  {
    id: "historic-western-legacies-clean-energy",
    type: "writing",
    category: "academic",
    title: "Short Essay: Historic Western Legacies In Energy and a Clean Energy Transition",
    subtitle: "By Samuel Lee for Dr. Boyer, ANTH 332 Social Life of Clean Energy (Rice Univ)",
    byline: "Samuel",
    date: "2025-11-26",
    summary: "On why the historical legacies of sugar, coal and oil — and their ties to Western ideas of work and trajectorism — are the biggest obstacles to a clean energy transition.",
    tags: ["writing", "student", "energy"],
    url: "https://dldmsdn.substack.com/p/short-essay-historic-western-legacies",
    reader: true,
    body: `
      <p>Since the industrial revolution, society has seen unprecedented growth and technological
      advancements. Those of us in the West (and to a broader extent, the Global North) are especially
      familiar with the comforts offered to us by these advancements; we have seen improvements in
      quality of life and a rise in consumerism that offers anything and everything we need and desire.
      Of course, none of this would have been possible without <em>energy</em>.</p>

      <p>Whether it be the coal that powered the Industrial Revolution, or the petroleum-based fibers in
      our clothes, the use of <em>energy</em> and its various mediums, particularly fuel, have
      been&mdash;and continue to be&mdash;instrumental to our society. However, this heavy reliance on
      energy has not been without costs. The widespread, high-level usage of energy, especially in
      Western society and the Global North, has led to detrimental environmental impacts and concerns
      regarding the future of the United States and our planet. Amidst such pressing issues, Western
      society finds itself in the midst of a profound energy transition seeking cleaner alternatives to
      our current dependence on fossil fuels. In this essay, I seek to address the first prompt which
      asks, &ldquo;Specify which historical legacies of energy have proven the greatest obstacles to a
      clean energy transition (especially one that centers values of social and environmental justice)
      and why.&rdquo; To answer this prompt, I reference relevant literature along with general ideas
      discussed in our class seminars. The ideas and explanations of the West&rsquo;s historical legacies
      are from Cara Dagget and Timothy Mitchell. Using their premises, I argue that there exists a
      <strong>specific, chronological set of historical developments in the energy sector (and with the
      concept of energy overall) that are deeply interconnected with one another. These historical
      developments, coupled with various Western principles like <em>trajectorism</em>, are specifically
      what make a clean energy transition extremely difficult, as they have created certain societal
      expectations and understandings of energy and its usage.</strong></p>

      <p>My essay shows that the first historical legacy in energy was the Sugar Revolution in the
      Americas, which laid the foundation for a society driven by what Dagget calls &ldquo;energy without
      conscience&rdquo; through slave labor. A society driven by the principle of &ldquo;energy without
      conscience&rdquo; was then actualized with the use of coal during the industrial revolution &ndash;
      the second historical legacy of energy that I identify. Coinciding the development of Western
      principles like <em>trajectorism</em> (a concept from Arjun Appadurai which will be expanded upon
      later) and profit-driven ventures, the carbon energy regime defined the modern understanding of
      energy-usage; it became absolutely essential that we maximize the output of energy and its
      products, moving beyond just necessity. This societal understanding of energy and its usage has
      only been amplified by the rise and proliferation of oil since the 20th century, which is the third
      historical legacy of energy in this essay. Ultimately, the historical legacies of sugar, coal (and
      tangentially, the industrial era), oil, and their relationship with fundamental Western principles
      are the biggest obstacles to a clean energy transition as they have instituted a high-energy use
      culture that is seemingly irreversible.</p>

      <h2>The Sugar Revolution and its Lasting Impact on Energy</h2>

      <p>By the end of the 17th century, the sugar revolution was in full swing throughout the West
      Indies. European colonial powers laid claim to various territories, establishing their respective
      sugar plantations and plantation slavery inevitably followed. Yet, through the slave trade, the
      European colonial powers unknowingly invented something revolutionary: <em>fuel</em>. As David
      Hughes argues, &ldquo;[a] fuel stores energy in a measurable, countable, transportable, and salable
      form&hellip; [energy] becomes <em>fuel</em> as a resource.&rdquo; And, that is exactly what
      happened. Slaves allowed energy, in the form of potential labor, to be viewed as a fluid commodity.
      At this point in time, however, there were some significant issues with the liquidity, fluidity,
      and overall form of fuel; slaves could run away or serve the same person for an entire lifetime.
      They also had a sense of independence and had a conscience. Thus, energy in the form of fuel was
      still imperfect. Slave labor as an energy source was, in essence, <em>with conscience</em>. So long
      as this fuel had any sense of individuality, it would disrupt the possibility of it becoming
      perfectly &ldquo;commodifiable.&rdquo;</p>

      <p>Nevertheless, the groundwork for &ldquo;energy without conscience&rdquo; was laid. As Hughes
      states, herein lay the lasting innovation of plantation slavery: &ldquo;a cultural understanding of
      production through long-distance high-volume energy transport.&rdquo; All that was needed now was
      an energy source that could take the form of a complete, liquid, and fluid commodity, and fuel
      would take its perfect form.</p>

      <h2>The Actualization of &ldquo;Energy Without Conscience&rdquo; and New Frontiers</h2>

      <p>By the mid-1800s, society found a revolutionary energy resource, a revolutionary type of fuel:
      coal. What slave labor lacked, coal made up for. Coal was easily measurable, countable,
      transportable, and thus, more <em>commodifiable</em>. Consequently, coal became the primary energy
      source of society during the industrial era, spurring the development of technological
      advancements. It powered the steam engines, the locomotives, and the machines that carried Western
      society&rsquo;s transition into what some denote as the beginning of the modern era. In a very
      short amount of time, the use of energy through its form in fuel brought society to new heights. It
      is here that modern the (Western) cultural understanding of energy was born. Energy and its use
      became tied to ideas of exponential growth and forward progress. In essence, energy became
      associated with what anthropologist Arjun Appadurai describes as <em>trajectorism</em>, that being
      a Western imperial project that entails ideas of unlimited progress, expansion, and growth.</p>

      <h2>Energy as Work</h2>

      <p>Around the same time energy was becoming equated with such Western principles like trajectorism,
      it also became associated with the concept of work. This idea that &ldquo;energy is work&rdquo;
      arose in the 19th century during the industrial revolution as &ldquo;physics and fossil fuels
      combined to birth the energy of ExxonMobil&rsquo;s business-as-usual.&rdquo; During this time, the
      logic of work and the physics of energy developed a strong association, intertwining themselves,
      birthing the modern conception of &ldquo;energy as work.&rdquo; In that birth, what Daggett
      describes as the <em>expansive and imaginative forms of preindustrial energy</em> were effectively
      &ldquo;captured and yoked to a mania to put the world to work.&rdquo; Energy, in a sense, was tamed
      and it was used for work, resulting in an underlying belief that energy equates to work or, at the
      very least, the potential to do work.</p>

      <p>The understanding of &ldquo;energy as work,&rdquo; then, is problematic for a clean energy
      transition for the following reason. When something involves work, there often arises a desire to
      maximize its output and efficiency. When observing something as simple as a student trying to
      maximize the output of their studying efforts (reflected by grades) or a business trying to
      maximize the output (revenue) of its costs (reflected by its net profit), there appears to be a
      common desire in our society to maximize the (net positive) outputs of anything that work is put
      into. Herein lies the issue with the idea of &ldquo;energy as work&rdquo;; if energy is work, then
      it too must have its output maximized.</p>

      <p>With this idea, there inherently arises another issue with the concept of &ldquo;energy as
      work&rdquo; &ndash; that being its relationship with the concept of efficiency. As the scientific
      knowledge of energy and efficiency were essentially born together, efficiency also became
      &ldquo;promiscuous, describing activities of all sorts&hellip; including fuel consumption.&rdquo;
      As energy, which we have established is understood as work, and efficiency were practically married
      into a cohesive relationship with one another since the dawn of their conceptions during the 19th
      century, the modern understanding of energy and its use came to entail the idea of maximizing its
      (i) output, and (ii) efficiency. Of course, society&rsquo;s perception that energy had to be
      maximized in output and efficiency was only reinforced by the beliefs that energy was also
      something that led to forward progress, growth, and expansion.</p>

      <p>As this nuanced cultural understanding of energy was born, society began to employ it anywhere
      and everywhere, often going beyond what was necessary in the name of work, efficiency, and forward
      progress. In the words of political scientist and sustainability expert Cara Daggett, &ldquo;Fossil
      fuels animated the dream of having our cake and eating it too, a fantasy that refuses to
      die.&rdquo; After all, fossil fuels, with their exponential power, suggest a solution to all our
      problems and satisfy all our desires. Take for example, the use of electrification in its early
      days. People employed artificial light for many pragmatic purposes, such as to deter crime at night
      or improve evening traffic. However, society then began to use it to lengthen the workday to
      increase production output, and eventually to pursue various grandeurs and luxuries. During the
      early 1900s, American cities used lights to transform their urban landscapes, creating the
      &ldquo;great white ways,&rdquo; boasting their technological prowess. Additionally, some cities
      hosted World&rsquo;s Fairs and showcased grand spectacles with artificial light to signal
      science&rsquo;s &ldquo;triumph over nature&rdquo; and boost civic pride.</p>

      <p>And thus, the industrial era allowed the modern cultural understanding of energy to find its
      place in society. Energy was inherently equated with work and efficiency, which perfectly
      complimented the Western principles encompassed by trajectorism (e.g., progress, growth, and
      expansion). By perceiving energy this way, society became obsessed with maximizing the use of
      energy and a high-energy use culture inevitably formed.</p>

      <h2>Petroculture: Energy without Conscience Continued with Oil</h2>

      <p>If the use of coal actualized our modern sociocultural understanding of energy, oil only
      amplified it. Throughout much of the 20th century, oil was seen as a cheap, inexhaustible,
      abundant resource. Moreover, it was more liquid and fluid, both physically and monetarily, making
      it more dynamic than coal could ever be. These characteristics allowed oil to perfectly embody and
      advance the modern cultural understanding of energy that had been developed during the industrial
      era. As Timothy Mitchell states in <em>Carbon Democracy</em>, &ldquo;Oil contributed to the new
      conception of the economy as an object that could grow without limit in two ways. First, oil
      declined continuously in price&hellip; although increasing quantities of energy were consumed, the
      cost of energy did not appear to represent a limited growth. Second, thanks to its relative
      abundance and the ease of shipping it across oceans, oil could be treated as something
      inexhaustible.&rdquo;</p>

      <p>Seen as both inexhaustible and a catalyst for infinite growth, oil made its way into everything
      from household items to the political sphere, creating a petroculture by the 20th century. For
      reference, oil is used to make pens, football cleats, golf balls, artificial turf, and more. It
      also powered the automobile industry with the invention of Henry Ford&rsquo;s Model T and has been
      the backbone of the American transportation industry since the post-war era. Ultimately, oil has
      only deepened society&rsquo;s belief of energy as being &ldquo;without conscience&rdquo; and its
      associations with work, efficiency, and trajectorism, leading to the continuation and increased
      proliferation of a high-energy use culture. As Cara Daggett says, we are locked into a high-energy
      society; one in which it is essential to continue to mobilize, transport, and use vast quantities
      of even the most basic items.</p>

      <h2>Is a Clean Energy Transition Possible?</h2>

      <p>If this sociocultural understanding of energy is so deeply engrained into society, then, one
      must ask, is a clean energy transition truly possible? During the time of this writing, there are
      two leading arguments that claim that high energy industrial productivity and (economic) growth
      are jointly sustainable. One argument is <em>decoupling</em> and &ldquo;green growth,&rdquo; which
      essentially states that society can still exhibit economic development and gains without
      increasing environmental burdens. This argument, however, has already been debunked. A study found
      that absolute decoupling is extremely difficult to accomplish and maintain. A major study published
      in 2021 examined &ldquo;production and consumption-based emissions&rdquo; in 116 mostly high-carbon
      national economies over the course of three years. Only 14 of them were found to have been able to
      decouple &ldquo;GDP growth from both types of emissions growth.&rdquo; The study further found that
      numerous economies that successfully achieved decoupling from 2010 to 2015 <em>recoupled</em> soon
      thereafter.</p>

      <p>The prevailing argument for environmental salvation and a successful clean energy transition,
      then, lies in <em>décroissance</em>. Originally introduced by social philosopher André Gorz,
      <em>décroissance</em> &ndash; or <em>degrowth</em> in English &ndash; is a planned, coherent
      approach that focuses on both environmental and social justice. It seeks to reduce ecological
      impact by reducing economic activity. To achieve this, degrowth looks to scale down ecologically
      destructive production and reduce certain luxuries that may not be necessary. For example, SUVs
      which are proven to be environmentally and logistically inefficient exist simply as a luxury. Such
      a commodity would be removed. Second, degrowth seeks to reduce inequality and well-being through
      the implementation of policies that focus on preventing unemployment, improve employment
      conditions, and expand socially important sectors whilst rolling people out of declining ones. For
      example, transitioning laborers from the coal industry to the nuclear energy industry.</p>

      <p>But is such degrowth possible? As examined earlier, the historical legacies of sugar, coal, and
      oil have all led to the development of &ldquo;energy without conscience,&rdquo; whilst developing a
      nuanced relationship with Western principles of work and trajectorism. This means society expects
      energy and its usage to be a certain way; energy is work and leads to expansion, growth, and
      progress. Therefore, it should be used as much and efficiently as possible, wherever and whenever
      applicable. Thus, to undergo a clean energy transition defined by degrowth would mean to usurp the
      complex sociocultural understandings and expectations of energy usage that have been developed for
      the past three centuries. A clean energy transition based on degrowth would be to challenge
      society&rsquo;s obsession of maximizing energy&rsquo;s output and use &ndash; especially in the
      West and Global North. This would mean sacrificing various luxuries and no longer using energy
      beyond what is necessary. By no longer employing energy to its maximum potential and/or extent,
      energy&rsquo;s use would no longer be perceived as pushing new boundaries to the same degree as
      before. Some might even argue that we would be devolving. As such, one may expect strong
      opposition, and even impossibility.</p>

      <h2>Conclusion</h2>

      <p>Ultimately, the historical legacies of the sugar revolution, coal and the industrial revolution,
      and <em>petroculture</em> in energy are the biggest obstacles to a clean energy transition,
      particularly one defined by degrowth. Slave labor during the sugar revolution laid the foundations
      for &ldquo;energy without conscience,&rdquo; which changed the way energy was viewed forever; it
      allowed energy to take the form of fuel, energy became countable, measurable, transportable, and
      <em>commodifiable.</em> As coal embodied the characteristics of a perfect fuel during the
      industrial era, its use became widespread leading to major technological innovations and
      &ldquo;progress.&rdquo; Here, energy&rsquo;s association with work and the Western ideals of
      trajectorism was born. Society developed a culture of maximizing the use of energy, utilizing it to
      satisfy all its needs and desires. Accustomed to such high energy-usage culture, undertaking a
      clean energy transition of degrowth now becomes extremely difficult. Pursuing degrowth not only
      means that society will have to sacrifice numerous luxuries offered by energy, but it also calls
      for the usurping of <em>what</em> we view energy to be, <em>what</em> it should do, and
      <em>how</em> it should be used. It can no longer implicitly equate to work and forward progress,
      and therefore society should not seek to use it to its most extreme or fullest ends.</p>
    `,
  },
  {
    id: "homogenization-of-american-cities",
    type: "writing",
    category: "personal",
    title: "The Homogenization of American Cities",
    subtitle: "Do we have distinct cities anymore?",
    byline: "Samuel",
    date: "2025-11-24",
    summary: "Do we have distinct cities anymore? On post-war demolition, suburban sprawl and corporate sameness, with Columbus, Ohio as a case study.",
    tags: ["writing", "urbanism", "columbus"],
    url: "https://dldmsdn.substack.com/p/the-homogenization-of-american-cities",
    reader: true, // render like the original Substack post: serif, narrow, byline
    body: `
      <p>I was recently watching a video by Ray Delahanty (known as CityNerd on Youtube) titled
      <em>&ldquo;Can We Agree on the 4 Major U.S. Cities?&rdquo;</em> As the title may imply, the video is
      centered on the fact that we, as Americans, cannot decide on what the four major U.S. cities are.
      More specifically, it alludes to the fact that we cannot decide what the fourth major city
      <em>is</em>, or if it even exists.</p>

      <p>Obviously, the first three major cities must be New York City, Los Angeles and Chicago. But, what
      comes after? What is the fourth major city? Many people argue that the title should be given to
      Houston, given the fact that it is the fourth-most populous city in America. Others argue on behalf
      of San Francisco based on its historical significance. Still yet, some say Washington, D.C. as it is
      the nation&rsquo;s capital. Perhaps the most interesting proposition I have come across, however, is
      New Orleans. At face value, New Orleans&rsquo; case for being the fourth major U.S. city seems
      laughable. But, when predicated on <em>culture</em> and <em>image</em>, it no longer sounds so
      ridiculous.</p>

      <p>When someone mentions New Orleans in conversation, most Americans have at least some vague image
      of the city. Festivities of Mardi Gras immediately come to mind. So too does the city&rsquo;s (and
      region&rsquo;s) distinct mix of French, Spanish, Creole, Indigenous, and Cajun identities. The
      City&rsquo;s architecture also comes to mind with its unique double-gallery and shotgun houses. Of
      course, we can&rsquo;t forget about the food scene either: shrimp gumbo, crawfish boils, and
      beyond.</p>

      <p>While I do not personally believe New Orleans is the fourth major U.S. city, I do find the
      argument behind it to be compelling. The city is <em>extremely</em> culturally distinct. In fact, I
      would go so far as to say it is more so than Houston and San Francisco &mdash; two cities that have
      increasingly lost their own cultural identities throughout the past century. And, this led me to
      wonder, why is there such a lack of culturally distinct American cities?</p>

      <p>Let&rsquo;s take a look at mid-major American cities, specifically. What exactly differentiates
      Columbus from Indianapolis? What exactly does the city of Charlotte entail? What is Rochester even
      about? How are Kansas City and St. Louis different? With the exception of people who are actually
      from these cities, the vast majority of Americans will have absolutely no idea what makes these
      cities unique. Often times, we cannot even begin to form an image of what these cities entail
      culturally. Barring a few, naturally-occurring differences (e.g., geographical factors, local
      industries and businesses, etc.) it seems as though American cities are lacking in character. In
      fact, they have become increasingly homogenized in the past century &mdash; particularly with the
      dilution of local urban cultures.</p>

      <p>When post-World War II development gripped America, multiple things happened. Firstly, our urban
      cores were absolutely gutted. There is perhaps no better example of this than my hometown of
      Columbus, OH. Throughout the mid- to late- 20th century, the city bulldozed local businesses, tore
      down historic buildings, and widened its streets in favor of car-centric infrastructure.</p>

      <p>With the destruction of such physical infrastructure (urban and transportation infrastructure,
      that is) came the destruction of <em>social infrastructure.</em> We destroyed the very things that
      made our cities unique and beautiful. In Columbus, they replaced people and third places with
      asphalt and concrete. Perhaps this wasn&rsquo;t the greatest idea; 25-30% of our downtown is now
      dedicated to parking spaces. Unique, urban infrastructure like the arches that line High Street (our
      city&rsquo;s main street) which once supported the city&rsquo;s street car network earned Columbus
      the nickname of the &ldquo;Arch City.&rdquo; Now, the city has nothing to show for it; we got rid of
      our final street car in 1948. The city is now the largest American city without any form of
      passenger rail &mdash; but Columbus&rsquo; (and more broadly, Ohio&rsquo;s) woeful treatment of
      public transit is a conversation for another time.</p>

      <p>To no surprise, downtown Columbus is now desolate, devoid of people and culture. Ironically, the
      two neighborhoods of Columbus that are currently the most vibrant and lively are the Short North
      Arts District and German Village &mdash; two historic, cultural enclaves that retained their urban
      integrity more than other parts of the city.</p>

      <p>In addition to being hollowed out, Columbus and other American cities became heavily
      suburbanized. Though suburbanization has its benefits, it also led to increased cultural and social
      uniformity. Everyone began to live in the same type of home, live the same lifestyle, and surround
      themselves with people that were just like them. This has had detrimental effects on local and
      regional culture (Hell, this is partially why the southern accent is slowly disappearing! This, too,
      would call for a whole different conversation of its own). There is endless anthropological and
      sociological literature that attests to such social and cultural homogenization, so I will not
      expand upon it here any further. Though, I am sure you get the point.</p>

      <p>Neoliberal economic development was also a large driving factor of homogenization. As large
      corporations and private equity began &mdash; and continue &mdash; to drive suburban developments,
      the same exact stores, restaurants, malls, and other commercial spaces began to pop up everywhere.
      Nothing was context-specific anymore. For better or worse, Walmart priced out local supermarkets.
      Starbucks pushed out local coffee shops. Though there has been a renewed movement to support local
      businesses throughout the country, it is no where near enough to make our cities distinct again.
      Even cities like New York are not immune to this &mdash; numerous private equity- and venture
      capital-backed restaurants, bars, and cafes have begun pricing out the small, local businesses for
      some time now.</p>

      <p>Another brilliant example within the realm of neoliberal economic development is the food
      supplier industry. Food service distributers like Sysco have been allowed to dominate the American
      market. By offering low prices and pricing out smaller food service providers, Sysco now supplies
      local restaurants ranging from midtown New York City to rural parts of Alaska; your local
      restaurants are literally serving the same exact food as others across the country. Does this not
      defeat the entire purpose of eating at a local restaurant? Mind you, this is not a dig at small
      businesses &mdash; but a criticism of the uncontrolled growth of corporations like Sysco (and by
      virtue, a criticism of the DOJ and FTC&rsquo;s failure in antitrust (this, too, calls for its own
      conversation some time). Ultimately, the point I am trying to make is that even local restaurants of
      American cities are becoming increasingly homogenized.</p>

      <p>Now, with the advent of social media and the extreme speed at which pop culture, trends, and
      ideas spread, this homogenization has only accelerated. Think about fashion, for example. Even up
      until the &rsquo;90s and early 2000&rsquo;s, hyper-localized fashion cultures existed. Timberlands
      meant you were from New York, and Dickies work pants signified California streetwear. Now, I see
      people wearing both in Dublin, Ohio. Don&rsquo;t get me wrong, nothing is wrong with this. One should
      dress how one wants. I myself own a pair of Dickies (they&rsquo;re great pants). My point, however,
      is that homogenization of cultures is ever increasing.</p>

      <p>The quiet erasure of local culture in our cities is a tragedy. It is thus my belief that urbanists
      need to do better. Revitalizing our urban cores is a start, but it isn&rsquo;t enough. Recently, I
      have been seeing many New Urbanist developments pop up around the country, especially in mid-major
      cities. Unfortunately, they all look the same. A mixed-use corporate neighborhood built in Columbus
      looks no different than one being built in Charlotte. If we truly want to breathe life back into our
      cities, we must push beyond generic revitalization and instead commit to cultivating genuine
      distinctiveness. In doing so, it is my belief that we would not only bring back local charm and
      cultural integrity, but even facilitate other forms of progress. Take for example passenger rail in
      America. Yes, we need to fix Amtrak. Yes, we need to subsidize rail. Yes, we need to hold private
      freight rail companies responsible. However, if we are to truly bring back passenger rail service
      between every little town and city in America (as we once had in the 1800&rsquo;s) we must make the
      trips worth taking. Would I take a train ride from Paris to Strasbourg for a weekend trip? Yes! Why?
      Because they are unique cities that have maintained their cultural and historic integrities, rather
      than homogenizing. What I get in Paris I cannot get in Strasbourg, and vice versa. Now, ask me if I
      would take a train ride from Columbus to Fort Wayne (IN). Unless it is for work or to see family, the
      answer is no. To entice people to visit the next town over, each destination must offer something
      singular &mdash; something rooted in its own history, culture, and sense of place.</p>

      <p>Making our cities unique again is not nostalgia but a prerequisite for a vibrant, connected, and
      compelling American urban future. Make our cities great again.</p>
    `,
  },
];
