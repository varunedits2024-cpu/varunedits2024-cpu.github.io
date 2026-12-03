/* ==========================================================================
   SITE SETTINGS — everything on the website is controlled from this file.

   1. THEME     colors, fonts, roundness, effects
   2. SECTIONS  which sections appear, and in what order
   3. CONTENT   every piece of text, video, service and link

   Anything marked  PLACEHOLDER  still needs the real details.
   Tip: wrap words in *stars* inside any heading to highlight them.
   ========================================================================== */

window.SITE = {

  /* ======================================================================
     1. THEME
     ====================================================================== */
  theme: {
    // Current look: "Slate & Off-white" — grey #4A515A on Apple-style off-white,
    // with pure white cards so they lift off the page
    colors: {
      background: "#F5F5F7",                // page background (soft off-white)
      surface:    "#FFFFFF",                // cards and panels
      surface2:   "#E8E8ED",                // raised elements, hover states
      text:       "#4A515A",                // main text
      muted:      "#656C75",                // secondary text
      border:     "rgba(74,81,90,0.14)",    // thin lines around cards
      accent:     "#4A515A",                // buttons, highlights
      accentText: "#FFFFFF",                // text that sits on the accent color
      frame:      "#4A515A",                // video frames and photo placeholders
      online:     "#3DDC84"                 // the "available" status dot
    },

    /* Ready-made looks — copy any of these into `colors` above:
       Cinematic dark (the first version) →
                       background "#0B0B0C", surface "#141416", surface2 "#1E1E22",
                       text "#F5F5F4", muted "#A1A1A6", border "rgba(255,255,255,0.09)",
                       accent "#FF5A1F", accentText "#0B0B0C", frame "#1E1E22"
       Warm light    → background "#F7F6F2", surface "#FFFFFF", surface2 "#EFEDE7",
                       text "#141414", muted "#5E5E5E", border "rgba(0,0,0,0.09)",
                       accent "#FF5A1F", accentText "#FFFFFF", frame "#26262A"
       Accent swaps (work with any background):
       Electric lime → accent "#C8FF3D", accentText "#0B0B0C"
       Royal violet  → accent "#8B5CF6", accentText "#FFFFFF"
       Ocean blue    → accent "#2F7BFF", accentText "#FFFFFF"
       Gold          → accent "#E8B44C", accentText "#0B0B0C"                */

    // One font everywhere (Inter), in two weights: bold and light.
    // *Starred* words in headings switch to the light weight.
    // `load` = fonts to download from Google Fonts ("Family:axes").
    fonts: {
      heading: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      body:    'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      accent:  'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      load:    ["Inter:opsz,wght@14..32,300..700"],
      boldWeight:  700,
      lightWeight: 300
    },

    radius:   18,     // corner roundness in px — 0 = sharp, 28 = very round
    maxWidth: 1200,   // content width in px

    effects: {
      filmGrain:  false, // subtle film-grain texture over the page (best on dark looks)
      glow:       true,  // soft glow behind the headline and the showreel
      bands:      false, // true = sections alternate off-white / white backgrounds
      gradients:  true,  // soft gradients on buttons, cards, frames (false = flat colors)
      animations: true,  // sections fade in as you scroll, plus scroll-linked motion
      smoothScroll: true // soft, gliding mouse-wheel scrolling (phones keep their own)
    }
  },

  /* ======================================================================
     2. SECTIONS — reorder or remove names to change the page.
        Available: "hero", "work", "process", "about", "testimonials", "booking", "socials", "faq"
        "booking" is the only Book-a-Call spot; the header's "Contact us" jumps to it.
        The client logos ("clients" below) show inside the hero, under the buttons.
     ====================================================================== */
  sections: ["hero", "work", "process", "about", "testimonials", "booking", "socials", "faq"],

  /* ======================================================================
     3. CONTENT
     ====================================================================== */

  brand: {
    name: "Varun Kumar",
    wordmark: "Varun",               // how the name looks in the header; *stars* = light weight
    avatar: "assets/varun-avatar.jpg", // small round photo in the header
    logo: "",                        // optional, e.g. "assets/logo.png" — replaces photo + name in the header
    role: "Video Editor & Motion Designer"
  },

  nav: {
    button: "Contact us",       // the round button on the right (jumps to the booking section)
    // menu links, in this order — delete a line to hide one, or add any of:
    // work, process, about, testimonials, faq, booking, email
    links: {
      work: "Work",
      process: "Process",
      testimonials: "Testimonials",
      email: "Email"
    }
  },

  contact: {
    email:    "varunedits2024@gmail.com",
    phone:    "+91 95568 07771",      // used by the "Call now" button
    whatsapp: "+91 95568 07771",      // include the country code
    whatsappMessage: "Hi! I saw your portfolio and I'd like to talk about a video project.",
    callLabel: "Call now",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    showNumbers: true,                // show the number under the call buttons
    floatingWhatsApp: true,           // round WhatsApp button in the corner
    location: "Hyderabad, India"
  },

  // Icons available: instagram, x, youtube, linkedin, tiktok, behance, vimeo
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/theeditroom.mp4/" },
    { name: "X",         icon: "x",         url: "https://x.com/the_editroomx" }
  ],

  // The "socials" section (just before the FAQ): a card per link above, with the real
  // Instagram / X logos and the @handle (taken from the link). While "socials" is in
  // `sections`, the footer leaves out its own "Follow" links.
  follow: {
    eyebrow: "Socials",
    heading: "Follow my *work*"
  },

  booking: {
    // Calendly (or Cal.com) booking link — shows the live booking calendar
    url: "https://calendly.com/varunedits2024/30min",
    buttonLabel: "Book a Free Call",
    callName: "15-min discovery call",
    callDetails: "Free · Google Meet",
    eyebrow: "Book a call",
    heading: "Let's talk about your *next video.*",
    text: "Pick a time that suits you. In 15 minutes we'll go over your project, and you'll leave with a clear plan, timeline and quote. No pressure, no commitment.",
    points: [
      "Share your goals, style and references",
      "Get honest ideas to make your videos better",
      "Leave with a clear quote and timeline"
    ],
    directLabel: "Prefer to reach out directly?"
  },

  hero: {
    availability: "Available for new projects",
    // \n starts a new line; *stars* = light-weight highlight
    headline: "EVERY EDIT HAS A PURPOSE\nEVERY STORY HAS AN IMPACT",
    subheadline: "A VIDEO EDITOR & MOTION DESIGNER CRAFTING ENGAGING VISUAL EXPERIENCES FOR CREATORS AND BRANDS",
    primaryButton: "See My Work",      primaryLink: "#work",
    secondaryButton: "How I Work",     secondaryLink: "#process",
    // true = the showreel box shows a silent, slowly sliding preview of the covers of all the
    // videos in work.videos (long-form on top, short-form below); clicking it goes to the videos.
    // false = a normal showreel frame that plays showreel.url.
    preview: true,
    showreel: {
      url: "",                 // used when preview is false — YouTube, Vimeo or Google Drive link
      thumbnail: "",           // optional cover image
      label: "Showreel"        // read out to screen readers
    },
    backgroundVideo: ""        // optional muted looping clip behind the top section, e.g. "assets/loop.mp4"
  },

  // Round, overlapping logos under the hero buttons (like the reference site)
  clients: {
    heading: "Trusted by creators & brands",
    logos: [   // shown left to right in this order
      { name: "Creator",             image: "assets/client-creator.png" },
      { name: "Inkscale",            image: "assets/client-inkscale.png" },
      { name: "Six Figure Detailer", image: "assets/client-six-figure-detailer.png" }
    ]
  },

  work: {
    heading: "",              // optional title above the videos (empty = no title)
    filters: false,           // true = show category buttons (All, YouTube, Ads…) above the videos
    allLabel: "All",
    longLabel: "Long-form",
    shortLabel: "Short-form",
    emptyText: "No videos in this category yet.",
    // format: "horizontal" (16:9), "vertical" (9:16) or "square" (1:1)
    // url: a YouTube, YouTube Shorts, Vimeo, Google Drive or Instagram Reel link, or an .mp4 file
    // thumbnail: optional cover image (YouTube covers are added automatically)
    // preview: a short silent clip that plays in the sliding showreel preview (hero.preview)
    videos: [   // shown in this order. Optional extras: title, client, category (left out = no text under the video)
      // Long-form
      { format: "horizontal", duration: "0:32", url: "https://youtu.be/WcSSEtAKEDo", preview: "assets/previews/WcSSEtAKEDo.mp4" },
      { format: "horizontal", duration: "1:59", url: "https://youtu.be/UiR2KQy6n2s", preview: "assets/previews/UiR2KQy6n2s.mp4" },
      { format: "horizontal", duration: "1:21", url: "https://youtu.be/chyYJTG430M", preview: "assets/previews/chyYJTG430M.mp4" },
      { format: "horizontal", duration: "3:32", url: "https://youtu.be/hKuzNjd0irw", preview: "assets/previews/hKuzNjd0irw.mp4" },
      // Short-form
      { format: "vertical", duration: "0:43", url: "https://youtube.com/shorts/TWVLvtCJwrM", preview: "assets/previews/TWVLvtCJwrM.mp4" },
      { format: "vertical", duration: "0:51", url: "https://youtube.com/shorts/_xQXZBCL7ss", preview: "assets/previews/_xQXZBCL7ss.mp4" },
      { format: "vertical", duration: "1:08", url: "https://youtube.com/shorts/0qZ57AqBvS0", preview: "assets/previews/0qZ57AqBvS0.mp4" },
      { format: "vertical", duration: "1:04", url: "https://youtube.com/shorts/KsCIxLE0GcQ", preview: "assets/previews/KsCIxLE0GcQ.mp4" },
      { format: "vertical", duration: "1:24", url: "https://youtube.com/shorts/OUT5I-wQRXk", preview: "assets/previews/OUT5I-wQRXk.mp4" },
      { format: "vertical", duration: "0:44", url: "https://youtube.com/shorts/1KUJe0SmOTA", preview: "assets/previews/1KUJe0SmOTA.mp4" },
      { format: "vertical", duration: "0:07", url: "https://youtube.com/shorts/2rAd986jmf4", preview: "assets/previews/2rAd986jmf4.mp4" },
      { format: "vertical", duration: "0:56", url: "https://youtube.com/shorts/nhHd-Ob1Cl0", preview: "assets/previews/nhHd-Ob1Cl0.mp4" }
    ]
  },

  process: {
    eyebrow: "Process",
    heading: "Simple from *start to finish*",
    steps: [
      { title: "Book a call",       text: "We talk through your goals, style, deadline and budget." },
      { title: "Send your footage", text: "Share raw files through Google Drive, Dropbox or WeTransfer." },
      { title: "Get a first draft", text: "You receive the first draft, usually within 48 hours." },
      { title: "Revise & deliver",  text: "We refine it together, then you get final files ready to post." }
    ]
  },

  about: {
    eyebrow: "About",
    heading: "*Hi, I'm* Varun",
    photo: "assets/varun.jpg",
    photoLabel: "Varun Kumar",
    paragraphs: [
      "I'm a video editor and motion designer helping creators and brands turn raw footage into videos people actually finish watching.",
      "With over 3 years of experience, I've edited for YouTube channels and helped business coaches and entrepreneurs to scale their businesses."
    ],
    toolsLabel: "Tools I use",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop"]
  },

  testimonials: {
    eyebrow: "Reviews",
    heading: "What clients *say*",
    // Cards stack on top of each other as you scroll.
    // Each card is either a screenshot of a client's message
    //   { image, width, height, alt, fade }   (fade: true softly fades out the bottom edge)
    // or a written review { quote, name, role, photo }.
    // Screenshots are cropped from WhatsApp chats with file names, links and contacts blurred.
    // All cards share one size; each screenshot sits at the bottom like a real chat.
    // Best reviews first.
    items: [
      { image: "assets/review-1.jpg", width: 900, height: 566, alt: "Client message: Really amazing work my bro. I'm impressed. Overall great, just some final tweaks." },
      { image: "assets/review-2.jpg", width: 900, height: 480, alt: "Client message: This is better than I could of thought of bro, good work." },
      { image: "assets/review-3.jpg", width: 900, height: 350, alt: "Client reply to a delivered edit: Crazy 🚀" },
      { image: "assets/review-4.jpg", width: 900, height: 498, alt: "Client reply to a delivered reel: Super bro 👍" },
      { image: "assets/review-5.jpg", width: 900, height: 478, alt: "Client reply to a delivered website video: Nice bro 👊" },
      { image: "assets/review-6.jpg", width: 900, height: 420, alt: "Client reply to a delivered video: Nice bro 👍" }
    ]
  },

  faq: {
    eyebrow: "FAQ",
    heading: "Questions, *answered*",
    text: "Can't find your answer? Just reach out and ask me directly.",
    items: [
      { q: "How long does an edit take?", a: "Short-form videos usually take 1–2 days and long-form videos 3–5 days, depending on length and complexity. Rush delivery is available." },
      { q: "How many revisions do I get?", a: "Every project includes three rounds of revisions. Extra rounds can be added if needed with extra charges." },
      { q: "How do I send my footage?", a: "Upload your raw files to Google Drive, Dropbox or WeTransfer and share the link, whichever is easiest for you." },
      { q: "How does payment work?", a: "Usually 50% upfront and 50% on delivery. For ongoing monthly work, we can set up a package." },
      { q: "Which payment methods do you accept?", a: "I accept payments through Wise, PayPal, UPI, and direct bank transfers." }
    ]
  },

  footer: {
    tagline: "Got footage? Let's make it *unforgettable.*",
    contactLabel: "Contact",
    socialLabel: "Follow",
    backToTop: "Back to top",
    note: "All rights reserved."
  }
};
