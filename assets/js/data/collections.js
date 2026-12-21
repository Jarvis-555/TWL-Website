/* ==========================================================================
   COLLECTIONS / CATALOGUE                  ✏️  SAFE TO EDIT
   --------------------------------------------------------------------------
   Each group = one section on collections.html.
   Each item = one product card. "code" is the catalogue reference clients
   quote in an enquiry (it is pre-filled into the WhatsApp message).

   fit: "contain" → product shot on a plain background (shows whole piece)
   fit: "cover"   → lifestyle / site photo (fills the frame)
   ========================================================================== */

window.TWL_COLLECTIONS = [
  {
    id: "doors",
    ratio: "3 / 4",   // card image shape: "3 / 4" tall, "4 / 3" wide, "1 / 1" square
    title: "Doors",
    intro: "Solid timber doors built as architecture: heavy leaves, honest joints and hardware that lasts. Every door follows one standard.",
    items: [
      { code: "D-01", name: "Carved Double",     text: "Carved borders, glazed sidelights and fanlight.",       image: "assets/images/collections/doors/d01-carved-double.jpg",   fit: "contain" },
      { code: "D-02", name: "Five-Panel",        text: "Raised panels in a rich red-brown finish.",            image: "assets/images/collections/doors/d02-five-panel.jpg",      fit: "contain" },
      { code: "D-03", name: "Glazed & Louvred",  text: "Obscure glass above, louvred panel below.",            image: "assets/images/collections/doors/d03-glazed-louvred.jpg",  fit: "contain" },
      { code: "D-04", name: "Four-Panel",        text: "Classic raised panels, natural finish.",               image: "assets/images/collections/doors/d04-four-panel.jpg",      fit: "contain" },
      { code: "D-05", name: "Chevron",           text: "Chevron timber panel with black lever.",               image: "assets/images/collections/doors/d05-chevron.jpg",         fit: "contain" },
      { code: "D-06", name: "Classic & Fretwork",text: "Fluted frame, cornice and fretwork transom.",          image: "assets/images/collections/doors/d06-classic-fretwork.jpg",fit: "contain" },
      { code: "D-07", name: "Pyramid Panel",     text: "Raised pyramid panels in solid timber.",               image: "assets/images/collections/doors/pyramid-panel-door.jpg",  fit: "cover" },
      { code: "D-08", name: "Studded Double",    text: "Solid timber double leaves with studded detail.",      image: "assets/images/collections/doors/double-doors.jpg",        fit: "cover" },
      { code: "D-09", name: "Studded Entrance",  text: "Heavy entrance leaves with dark studded finish.",       image: "assets/images/collections/doors/studded-door.jpg",        fit: "cover" }
    ]
  },
  {
    id: "seating",
    ratio: "4 / 3",   // card image shape: "3 / 4" tall, "4 / 3" wide, "1 / 1" square
    title: "Seating",
    intro: "Bespoke chairs that begin as sketches and end as sculpture — solid frames, shaped backs and upholstery fitted in-house, to your fabric and finish.",
    items: [
      { code: "S-01", name: "The Metador",         text: "Sculpted timber lounge chair.",              image: "assets/images/collections/seating/metador-lounge-chair.jpg", fit: "cover" },
      { code: "S-02", name: "Slat-Back Tub Chair", text: "Black slatted tub chair in timber.",         image: "assets/images/collections/seating/slat-back-tub-chair.jpg",  fit: "cover" },
      { code: "S-03", name: "Navy Wingback",       text: "Hand-upholstered, deep-buttoned wingback.",  image: "assets/images/collections/seating/navy-wingback.jpg",        fit: "cover" },
      { code: "S-04", name: "Mustard Tub Chair",   text: "Curved tub chair in mustard upholstery.",    image: "assets/images/collections/seating/mustard-tub-chair.jpg",    fit: "cover" },
      { code: "B-01", name: "Grey Bar Stool",      text: "Curved-back, upholstered bar stool.",        image: "assets/images/collections/seating/grey-bar-stool.jpg",       fit: "cover" },
      { code: "B-02", name: "Navy Bar Stool",      text: "Tufted, upholstered bar stool.",             image: "assets/images/collections/seating/navy-bar-stool.jpg",       fit: "cover" }
    ]
  },
  {
    id: "tables",
    ratio: "4 / 3",   // card image shape: "3 / 4" tall, "4 / 3" wide, "1 / 1" square
    title: "Tables & Feature Pieces",
    intro: "Statement tables designed in 3D and drawn in CAD before fabrication — from illuminated barrels to carved-relief boardroom tables.",
    items: [
      { code: "T-01", name: "Illuminated Barrel Table", text: "Barrel-form table with a backlit glow.",                  image: "assets/images/collections/tables/barrel-table-render.jpg",   fit: "cover" },
      { code: "T-02", name: "Relief Boardroom Table",   text: "Carved timber relief, LED edge and a glass cap.",         image: "assets/images/collections/tables/boardroom-relief-table.jpg", fit: "cover" },
      { code: "T-03", name: "Barrel Lounge Pod",        text: "Stave-built lounge pod with backlit trims.",              image: "assets/images/projects/bar-next-door/barrel-pod.jpg",        fit: "cover" }
    ]
  },
  {
    id: "brand-assets",
    ratio: "3 / 4",   // card image shape: "3 / 4" tall, "4 / 3" wide, "1 / 1" square
    title: "Brand Assets & FSUs",
    intro: "Premium retail displays and free-standing units with neon edging, branded shelves and bottle-form silhouettes — built for the world's leading drinks brands.",
    items: [
      { code: "F-01", name: "Bottle-Form FSU",   text: "Bottle-form unit with green neon outline.", image: "assets/images/collections/brand-assets/tanqueray-fsu.jpg",     fit: "cover" },
      { code: "F-02", name: "Shelf Takeover Unit", text: "Branded timber shelf unit, lit display.", image: "assets/images/collections/brand-assets/johnnie-walker-fsu.jpg", fit: "cover" },
      { code: "F-03", name: "Retail FSU",        text: "Free-standing lit display for the shop floor.", image: "assets/images/services/custom-fsu.jpg",               fit: "contain" },
      { code: "F-04", name: "Mobile Bar",        text: "Bar on castors with canopy and pendant lights.", image: "assets/images/projects/eldoret/mobile-bar.jpg",       fit: "cover" }
    ]
  }
];

/* Door standard — shown as a spec table on collections.html */
window.TWL_DOOR_STANDARD = [
  { value: "45 mm",   label: "Frame",          text: "Rebated frame, no planted stops, 12 mm leaf rebate." },
  { value: "45 mm",   label: "Leaf & Liners",  text: "Solid leaf and wooden liners at the same thickness." },
  { value: "10 mm",   label: "Wall Gap",       text: "Set around the opening and filled with foam glue." },
  { value: "20 × 70", label: "Architrave",     text: "Fitted with plinth blocks for a crisp finish." },
  { value: "2 pairs", label: "Hinges",         text: "Two pairs of butterfly hinges on every door." },
  { value: "Full",    label: "Wall Width",     text: "Frames run the full thickness of the wall." }
];
