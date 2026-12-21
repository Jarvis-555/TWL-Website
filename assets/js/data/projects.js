/* ==========================================================================
   PROJECTS                                 ✏️  SAFE TO EDIT
   --------------------------------------------------------------------------
   Each project = one card on projects.html (and the homepage if featured).
   Clicking a card opens the gallery lightbox.

   HOW TO ADD A PROJECT
   1. Create a folder:  assets/images/projects/<project-slug>/
   2. Put your photos in it (JPG, ~1800px wide, under ~400 KB each)
   3. Copy one block below, paste it, and update the fields
   4. "sector" must match one of TWL_SECTORS (it drives the filter buttons)
   5. featured: true  → also shown in the homepage "Signature Projects" strip
   ========================================================================== */

window.TWL_SECTORS = [
  "Hotels & Resorts",
  "Golf & Sports Clubs",
  "Bars & Lounges",
  "Restaurants & Cafés",
  "Retail & Brand Assets",
  "Signage & Fabrication"
];

window.TWL_PROJECTS = [
  {
    slug: "muthaiga-golf-club",
    title: "Muthaiga Golf Club",
    sector: "Golf & Sports Clubs",
    location: "Nairobi",
    summary: "Bar, lounge and cellar joinery across the clubhouse: CNC relief, backlit shelving and a walk-in vault.",
    featured: true,
    gallery: [
      { src: "assets/images/hero/hero-muthaiga-clubhouse.jpg", caption: "The clubhouse bar and lounge" },
      { src: "assets/images/projects/muthaiga/back-bar.jpg",    caption: "Backlit bottle display" },
      { src: "assets/images/projects/muthaiga/vault.jpg",       caption: "Vault-style display room" },
      { src: "assets/images/process/cnc-relief-muthaiga.jpg",   caption: "Machined relief niche" },
      { src: "assets/images/process/handover-clubhouse.jpg",    caption: "Finished clubhouse joinery" }
    ]
  },
  {
    slug: "sarova-hotel",
    title: "Sarova Hotel",
    sector: "Hotels & Resorts",
    location: "Nairobi",
    summary: "Large-format hospitality joinery for a flagship hotel brand: halls, boardrooms and public areas.",
    featured: true,
    gallery: [
      { src: "assets/images/projects/sarova/hall.jpg",      caption: "Hall interior" },
      { src: "assets/images/projects/sarova/boardroom.jpg", caption: "Boardroom" }
    ]
  },
  {
    slug: "outspan-hotel",
    title: "Outspan Hotel",
    sector: "Hotels & Resorts",
    location: "Nyeri",
    summary: "A round bar with green velvet stools under a timber-fin ceiling, and an arched Don Julio bar in red.",
    featured: true,
    gallery: [
      { src: "assets/images/projects/outspan/round-bar.jpg",       caption: "Round bar, green velvet stools" },
      { src: "assets/images/projects/outspan/don-julio-bar.jpg",   caption: "Arched, lit Don Julio back-bar" },
      { src: "assets/images/projects/outspan/ceiling-feature.jpg", caption: "Timber fins above the bar" },
      { src: "assets/images/projects/outspan/back-bar.jpg",        caption: "Textured glass, lit shelving" }
    ]
  },
  {
    slug: "carnivore",
    title: "Carnivore — Tamarind Group",
    sector: "Bars & Lounges",
    location: "Nairobi",
    summary: "A sculpted Tanqueray bar: contoured fin-and-block ceiling, lit ovals, living green walls and a backlit shelf wall.",
    featured: true,
    gallery: [
      { src: "assets/images/projects/carnivore/bar.jpg",         caption: "Long counter, lit ovals above" },
      { src: "assets/images/projects/carnivore/wall.jpg",        caption: "Contoured fins, lit shelves" },
      { src: "assets/images/projects/carnivore/centrepiece.jpg", caption: "Backlit logo panel" },
      { src: "assets/images/projects/carnivore/ceiling.jpg",     caption: "Stepped timber blocks" }
    ]
  },
  {
    slug: "thika-sports-club",
    title: "Thika Sports Club",
    sector: "Golf & Sports Clubs",
    location: "Thika",
    summary: "A Johnnie Walker whisky bar with a lit fan-form feature corner and a keyed, backlit whisky locker wall.",
    gallery: [
      { src: "assets/images/projects/thika/bar.jpg",            caption: "Granite top, lit signage" },
      { src: "assets/images/projects/thika/feature-corner.jpg", caption: "Fluted fan with LED lines" },
      { src: "assets/images/projects/thika/locker-wall.jpg",    caption: "Keyed, backlit whisky lockers" },
      { src: "assets/images/projects/thika/lounge.jpg",         caption: "Locker wall as the room feature" }
    ]
  },
  {
    slug: "ruiru-sports-club",
    title: "Ruiru Sports Club",
    sector: "Golf & Sports Clubs",
    location: "Ruiru",
    summary: "A sweeping timber-slat bar under a lit ceiling, with a glazed display tower in front of backlit diamond niches.",
    gallery: [
      { src: "assets/images/projects/ruiru/bar.jpg",           caption: "Curved timber-slat counter" },
      { src: "assets/images/projects/ruiru/display-tower.jpg", caption: "Glazed, etched display case" }
    ]
  },
  {
    slug: "machakos-golf-club",
    title: "Machakos Golf Club",
    sector: "Golf & Sports Clubs",
    location: "Machakos",
    summary: "An L-shaped bar clad in herringbone timber, with a marble-look feature niche and illuminated signage.",
    gallery: [
      { src: "assets/images/projects/machakos/bar.jpg",           caption: "L-shaped counter, granite top" },
      { src: "assets/images/projects/machakos/feature-niche.jpg", caption: "Herringbone panels" },
      { src: "assets/images/projects/machakos/back-bar.jpg",      caption: "Lit shelving, glazed cabinets" },
      { src: "assets/images/projects/machakos/signage.jpg",       caption: "Illuminated signage" }
    ]
  },
  {
    slug: "eldoret-sports-club",
    title: "Eldoret Sports Club",
    sector: "Golf & Sports Clubs",
    location: "Eldoret",
    summary: "A mobile Tanqueray bar on castors, with a perforated arched frame, clear canopy and brass pendants.",
    gallery: [
      { src: "assets/images/projects/eldoret/mobile-bar.jpg", caption: "On castors, on the club lawn" },
      { src: "assets/images/projects/eldoret/front.jpg",      caption: "Corrugated green face, lit top" },
      { src: "assets/images/projects/eldoret/canopy.jpg",     caption: "White frame, clear roof" },
      { src: "assets/images/projects/eldoret/arches.jpg",     caption: "Perforated arches, brass lamps" }
    ]
  },
  {
    slug: "phoenician",
    title: "Phoenician",
    sector: "Hotels & Resorts",
    location: "Westlands & Karen",
    summary: "A curved bar with a distressed timber face and carved back panels, and a branded garden stage.",
    gallery: [
      { src: "assets/images/projects/phoenician/tanqueray-bar.jpg", caption: "Distressed timber, carved panels" },
      { src: "assets/images/projects/phoenician/garden-stage.jpg",  caption: "Branded stage under a pergola" }
    ]
  },
  {
    slug: "bar-next-door",
    title: "Bar Next Door",
    sector: "Bars & Lounges",
    location: "Nairobi",
    summary: "Stave-built barrel lounge pods with backlit trims under branded canopies on an open garden terrace.",
    gallery: [
      { src: "assets/images/projects/bar-next-door/terrace.jpg",    caption: "Festoon lights at dusk" },
      { src: "assets/images/projects/bar-next-door/barrel-pod.jpg", caption: "Timber staves, yellow cushions" },
      { src: "assets/images/projects/bar-next-door/three-pods.jpg", caption: "One shared canopy" },
      { src: "assets/images/projects/bar-next-door/path.jpg",       caption: "Pods, benches and lawn" }
    ]
  },
  {
    slug: "chui-bar",
    title: "Chui Bar",
    sector: "Bars & Lounges",
    location: "Nairobi",
    summary: "Raw shell to handover in one coordinated programme — the same crew from first fix to final snag.",
    gallery: [
      { src: "assets/images/projects/chui-bar/handover.jpg", caption: "The finished Chui Bar" },
      { src: "assets/images/projects/chui-bar/before.jpg",   caption: "Raw shell on site" }
    ]
  },
  {
    slug: "tamarind",
    title: "Tamarind",
    sector: "Bars & Lounges",
    location: "Nairobi",
    summary: "Completed bar fit-out, installed by our own site crew.",
    gallery: [
      { src: "assets/images/projects/tamarind/bar-fit-out.jpg", caption: "Completed bar fit-out" },
      { src: "assets/images/process/onsite-fitter.jpg",          caption: "Our fitter on site" }
    ]
  },
  {
    slug: "artcaffe-gastro-westlands",
    title: "Artcaffe Gastro Westlands",
    sector: "Restaurants & Cafés",
    location: "Nairobi",
    summary: "Photo-ready brand moments: a neon bottle seat, a truck-front sofa and agave neon on timber slats.",
    gallery: [
      { src: "assets/images/projects/artcaffe/don-julio.jpg",      caption: "Agave neon on timber slats" },
      { src: "assets/images/projects/artcaffe/truck-sofa.jpg",     caption: "Upholstered pick-up front" },
      { src: "assets/images/projects/artcaffe/tanqueray.jpg",      caption: "Neon bottle and living wall" },
      { src: "assets/images/projects/artcaffe/bar-top-stands.jpg", caption: "Cut-out stands, engraved tray" }
    ]
  },
  {
    slug: "chandarana-abc-place",
    title: "Chandarana, ABC Place",
    sector: "Retail & Brand Assets",
    location: "Nairobi",
    summary: "In-store brand theatre: free-standing units fitted into the liquor aisle under a shared green arch.",
    gallery: [
      { src: "assets/images/projects/chandarana/tanqueray.jpg",      caption: "Arched canopy, perforated panels" },
      { src: "assets/images/projects/chandarana/johnnie-walker.jpg", caption: "Timber shelf unit, lit display" },
      { src: "assets/images/projects/chandarana/don-julio.jpg",      caption: "Barrel-form unit, lit slats" },
      { src: "assets/images/projects/chandarana/tanqueray-fsu.jpg",  caption: "Backlit shelves, wax-seal base" }
    ]
  },
  {
    slug: "metalwork-signage",
    title: "Metalwork & 3D Signage",
    sector: "Signage & Fabrication",
    location: "Various",
    summary: "Laser-cut metal, backlit logos and dimensional signage, fabricated in-house and integrated with the joinery.",
    gallery: [
      { src: "assets/images/projects/metalwork/laser-facade.jpg", caption: "Laser-cut agave motif and backlit logo" },
      { src: "assets/images/projects/metalwork/dj-booth.jpg",     caption: "Branded DJ booth, integrated lighting" },
      { src: "assets/images/services/signage.jpg",                caption: "Dimensional backlit signage" }
    ]
  },
  {
    slug: "pos-outdoor",
    title: "POS & Outdoor Joinery",
    sector: "Signage & Fabrication",
    location: "Various",
    summary: "Branded point-of-sale units and weatherproof outdoor structures built to the same standard as our interiors.",
    gallery: [
      { src: "assets/images/projects/pos-outdoor/pos-arches.jpg",   caption: "Branded point-of-sale arches" },
      { src: "assets/images/projects/pos-outdoor/slatted-arch.jpg", caption: "Slatted timber arch, brass inlay" }
    ]
  }
];
