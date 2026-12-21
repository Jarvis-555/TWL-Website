/* ==========================================================================
   SITE CONFIG                              ✏️  SAFE TO EDIT
   --------------------------------------------------------------------------
   Contact details, navigation, social links and headline numbers.
   The header, footer, WhatsApp button and contact page all read from here.
   Items marked  // TODO  are placeholders — replace them before going live.
   ========================================================================== */

window.TWL_CONFIG = {
  company: "Timber World Limited",
  shortName: "Timber World",
  tagline: "Turning ideas into crafted realities.",
  descriptor: "Bespoke Joinery · Fabrication · Interiors",

  contact: {
    phoneDisplay: "+254 700 000 000",          // TODO: real phone number
    phoneLink:    "+254700000000",             // TODO: same number, no spaces
    whatsapp:     "254700000000",              // TODO: WhatsApp number, country code, no "+"
    email:        "info@timberworld.co.ke",    // TODO: confirm inbox
    address:      "Gilgil Road, Industrial Area, Nairobi, Kenya",
    hours:        "Mon – Fri 8:00 – 17:30 · Sat 8:00 – 13:00", // TODO: confirm hours
    mapEmbed:     "https://www.google.com/maps?q=Gilgil+Road+Industrial+Area+Nairobi&output=embed",
    mapLink:      "https://maps.google.com/?q=Gilgil+Road+Industrial+Area+Nairobi"
  },

  /* Optional: paste a Formspree (or similar) endpoint to receive form
     submissions by email, e.g. "https://formspree.io/f/abcdwxyz".
     Leave empty and the contact form opens WhatsApp with the enquiry filled in. */
  formEndpoint: "",

  socials: {
    instagram: "https://www.instagram.com/",   // TODO
    linkedin:  "https://www.linkedin.com/",    // TODO
    facebook:  "https://www.facebook.com/"     // TODO
  },

  /* Main navigation — order here = order in header and footer */
  nav: [
    { label: "Home",        href: "index.html" },
    { label: "About",       href: "about.html" },
    { label: "Craft",       href: "craft.html" },
    { label: "Collections", href: "collections.html" },
    { label: "Projects",    href: "projects.html" }
  ],
  navCta: { label: "Start a Project", href: "contact.html" },

  /* Headline numbers (homepage + about) */
  stats: [
    { value: 58,  suffix: "",  label: "People on the team" },
    { value: 36,  suffix: "",  label: "In the workshop" },
    { value: 107, suffix: "",  label: "Projects delivered" },
    { value: 3,   suffix: "",  label: "Countries served" }
  ],

  /* Catalogue PDF — drop the file into assets/docs/ and set the name here */
  cataloguePdf: "assets/docs/timber-world-catalogue.pdf",
  profilePdf:   "assets/docs/timber-world-company-profile.pdf"
};
