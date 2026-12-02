/* =====================================================================
   TANZIL. — CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to change what the site says.
   Everything else reads from here.

   - Add a project:   copy one { ... } block in PROJECTS and change it.
   - Remove one:      delete its block (or set draft: true to hide it).
   - Reorder:         change the `order` numbers (lower = first).
   - Homepage:        featured: true puts it in "Selected work".
   - Images:          put files in /images and set cover: { image: "images/cycora/cover.jpg", alt: "..." }
                      Without an image, a generative artwork (`art`) is drawn.
   - New category:    add one to CATEGORIES; filters update automatically.

   Anything marked todo: true is a placeholder and stays hidden on the site.
   To preview hidden placeholders, add ?drafts to the address,
   e.g. project.html?p=museum-visitors&drafts
   ===================================================================== */

var SITE = {
  wordmark: "TANZIL",
  fullName: "Tanzil Garg",
  tagline: "A multidisciplinary creative exploring the relationship between people, design and technology.",
  location: "London, UK",
  email: "tanzilgarg14@gmail.com",
  cv: "cv/tanzil-garg-cv.pdf",
  /* Optional: paste a Formspree URL here to receive form messages directly.
     Left empty, the contact form opens the visitor's email app instead. */
  formEndpoint: "",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tanzilgarg" },
    { label: "GitHub", href: "https://github.com/tanzilgargg" },
    { label: "itch.io", href: "https://tanzilgargg.itch.io/" }
  ],
  clocks: [
    { city: "London", tz: "Europe/London" },
    { city: "Toronto", tz: "America/Toronto" }
  ],
  disciplines: [
    "HCI & UX research",
    "Interaction design",
    "Information architecture",
    "Digital products",
    "Creative coding",
    "Game design"
  ]
};

var NAV = [
  { href: "work.html", label: "Work", page: "work" },
  { href: "playground.html", label: "Playground", page: "playground" },
  { href: "about.html", label: "About", page: "about" },
  { href: "contact.html", label: "Contact", page: "contact" }
];

var CATEGORIES = [
  { slug: "research-design", label: "Research & Design", short: "Research", blurb: "Watching, listening and making sense of how people actually behave." },
  { slug: "digital-products", label: "Digital Products", short: "Products", blurb: "Apps and platforms, from first idea to something people can use." },
  { slug: "games", label: "Games & Interactive Experiences", short: "Games", blurb: "Rules, play and the feeling of being in control of something." },
  { slug: "creative-technology", label: "Creative Technology", short: "Creative Tech", blurb: "Code used as a material, not just a tool." },
  { slug: "passion-projects", label: "Passion Projects", short: "Passion", blurb: "Things made purely because I wanted them to exist." },
  { slug: "experiments", label: "Experiments", short: "Experiments", blurb: "Small tests, loose ends and ideas worth keeping." }
];

/* Section types for project pages:
   { type: "text", kicker, heading, body: ["paragraph", ...] }
   { type: "list", kicker, heading, items: [{ title, text }] }
   { type: "gallery", layout: "wide" | "pair" | "trio", items: [{ image or art, alt, caption }] }
   { type: "statement", text }
   Add todo: true to hide one until it's written. */

/* Gallery items can be images: { image: "images/...", alt: "...", caption: "..." }
   Images in galleries show at their natural shape and open full-size when clicked. */

var PROJECTS = [
  {
    slug: "cycora",
    title: "CYCORA",
    categories: ["games", "digital-products"],
    year: "2026",
    status: "Released",
    summary: "A cosy typing game where every lesson builds your restaurant — and teaches you to waste less along the way.",
    intro: "CYCORA starts with a completely empty restaurant. Every typing lesson you finish adds something: jars on the pantry shelves, a stove in the kitchen, tables in the dining room, recycling bins out the back. By the end, you're running the whole place.",
    cover: { art: "keys", alt: "Keyboard with the letters of CYCORA lit up" },
    facts: [
      { label: "Role", value: "Independent — concept, game design, UI/UX & development" },
      { label: "Built with", value: "HTML5, CSS, vanilla JavaScript" },
      { label: "Scope", value: "42 lessons · 7 worlds · Restaurant Licence exam" },
      { label: "Recognition", value: "Featured on OMNI News · Showcased at GradEx 111" }
    ],
    tags: ["Game design", "Educational", "Sustainability", "Accessibility", "Vanilla JS"],
    links: [{ label: "Play on itch.io", href: "https://tanzilgargg.itch.io/cycora" }],
    featured: true,
    order: 1,
    sections: [
      { type: "text", kicker: "The idea", heading: "Typing practice, but you're building something.", body: [
        "Most typing tutors measure speed and stop there. CYCORA gives every lesson a reason: you learn the keyboard by stocking the pantry, take orders before customers lose patience, follow Chef Momo's recipes, and juggle tickets for several tables at once.",
        "Alongside the typing, it teaches English and circular-business ideas — sorting rubbish into the right bins, rescuing leftover food, and turning coffee grounds, cooking oil and cardboard into something useful."
      ] },
      { type: "gallery", layout: "wide", items: [
        { image: "images/cycora/cover.jpg", alt: "CYCORA title screen", caption: "Title screen" }
      ] },
      { type: "gallery", layout: "wide", items: [
        { image: "images/cycora/gameplay.gif", alt: "CYCORA gameplay: typing to serve customers", caption: "Gameplay" }
      ] },
      { type: "list", kicker: "Mechanics", heading: "Seven worlds, one licence.", items: [
        { title: "42 lessons across seven worlds", text: "From the home row through to capitals and Enter, plus a daily special and typing races against AI chefs and a ghost of your own best run." },
        { title: "Planet Health", text: "The street outside reacts to your choices: get things in the right bin and the smog clears, flowers come back, and eventually bees and butterflies turn up. Every answer comes with a short explanation, based on UK guidance from the Food Standards Agency and WRAP / Recycle Now." },
        { title: "Restaurant Licence", text: "A final exam that ties every lesson together." }
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/cycora/restaurant.jpg", alt: "The restaurant filling up as lessons are completed", caption: "The restaurant grows with every lesson" },
        { image: "images/cycora/orders.jpg", alt: "Typing customers' orders", caption: "Taking orders" },
        { image: "images/cycora/sorting.jpg", alt: "Sorting rubbish into the right bins", caption: "Sorting waste" },
        { image: "images/cycora/planet.jpg", alt: "The Planet Health street view", caption: "Planet Health" }
      ] },
      { type: "text", kicker: "Designed for everyone", heading: "For slower typists too.", body: [
        "The game adjusts to the player. New typists get more time and more patient customers, and there's a no-hearts mode for practising without pressure. Players can turn on a finger guide, make text bigger, switch on high contrast, or turn off animations.",
        "It's free, with no account, no ads and no tracking. Progress is saved in the browser, with a backup option to move it between devices."
      ] },
      { type: "text", kicker: "Outcome", heading: "Out in the world.", body: [
        "I designed and developed CYCORA independently between May and November 2026 and launched it on itch.io as a browser game. It was featured on OMNI News and showcased at GradEx 111."
      ] },
      { type: "text", kicker: "Reflection", heading: "What I'd do next", todo: true, body: [
        "Placeholder — what you learned from building and launching it solo."
      ] }
    ]
  },

  {
    slug: "instagram",
    title: "Instagram UX Research",
    categories: ["research-design", "digital-products"],
    year: "2025",
    status: "UX case study",
    summary: "Exploring how people really use Instagram — and how it leaves them feeling — then designing five features around what they said.",
    intro: "Instagram is part of most people's day, but it doesn't always leave them feeling good. I surveyed users about what they use it for, what frustrates them and how they feel afterwards, then designed features that give people more control over their time and their feed.",
    cover: { image: "images/instagram/cover.jpg", alt: "Instagram UX Research title board" },
    /* optional `card`: a different image for the homepage feature (shape suits the layout) */
    card: { image: "images/instagram/wellbeing.jpg", alt: "Digital Wellbeing Mode screens" },
    facts: [
      { label: "Type", value: "UX research & design case study" },
      { label: "Research", value: "Online survey · 80 responses, ages under 18 to 45+" },
      { label: "Output", value: "Wireframes · high-fidelity mobile screens" },
      { label: "Focus", value: "Digital wellbeing · feed control · accessibility" }
    ],
    tags: ["UX research", "Survey", "Wireframing", "Mobile UI", "Digital wellbeing"],
    featured: true,
    order: 2,
    sections: [
      { type: "text", kicker: "Research", heading: "Starting with a survey.", body: [
        "I ran an online survey asking how often people use Instagram, what they use it for, how easy it is to use, how they feel afterwards, whether they've taken breaks, whether they feel pressure to post, and what they wish they could change. It received 80 responses across every age group from under 18 to 45+, and respondents could opt in to a follow-up interview."
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/instagram/survey.jpg", alt: "Instagram user survey invitation", caption: "Recruiting participants" },
        { image: "images/instagram/wire-before.jpg", alt: "Wireframe of the current Instagram feed", caption: "Wireframe — the current feed" }
      ] },
      { type: "text", kicker: "What people said", heading: "Entertained — but not always in control.", body: [
        "Most respondents said Instagram left them entertained, but some described feeling drained or anxious. The algorithm and feed came up again and again as a source of frustration, alongside ads and a lack of control over what people see and who sees them — and a couple of people simply wanted a way to find a Reel they'd already watched."
      ] },
      { type: "list", kicker: "Design response", heading: "Five feature concepts.", items: [
        { title: "Rewatch History", text: "A history of Stories, Reels and Posts you've seen, grouped by day — so nothing is lost after a refresh." },
        { title: "Modes / Account filters", text: "Switchable feeds like Study, Chill, Explore and Work, each with its own content and notification settings." },
        { title: "Digital Wellbeing Mode", text: "A daily mood check-in, a breakdown of time spent, daily reminders, break reminders and a bedtime mode." },
        { title: "Beginner Interface", text: "A simplified, step-by-step way to create a post, with quick tips and help along the way." },
        { title: "Features Hub", text: "One place to discover and switch on new tools, instead of hunting through settings." }
      ] },
      { type: "gallery", layout: "trio", items: [
        { image: "images/instagram/wire-rewatch.jpg", alt: "Rewatch History wireframe", caption: "Wireframe — Rewatch History" },
        { image: "images/instagram/wire-wellbeing.jpg", alt: "Digital Wellbeing wireframe", caption: "Wireframe — Digital Wellbeing" },
        { image: "images/instagram/wire-feed.jpg", alt: "Feed control settings wireframe", caption: "Wireframe — Feed control" }
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/instagram/rewatch.jpg", alt: "Rewatch History high-fidelity screens", caption: "Rewatch History" },
        { image: "images/instagram/modes.jpg", alt: "Account filter modes screens", caption: "Modes — Study, Chill, Explore, Work" },
        { image: "images/instagram/wellbeing.jpg", alt: "Digital Wellbeing Mode screens", caption: "Digital Wellbeing Mode" },
        { image: "images/instagram/beginner.jpg", alt: "Beginner Interface screens", caption: "Beginner Interface" }
      ] },
      { type: "text", kicker: "Reflection", heading: "What I learned", todo: true, body: [
        "Placeholder — what you learned, and what you'd test next."
      ] }
    ]
  },

  {
    slug: "zara",
    title: "ZARA UX Research",
    categories: ["research-design"],
    year: "2025",
    status: "UX case study",
    summary: "Analysing how people shop Zara online, then redesigning the moments where they lose confidence — size, product detail and navigation.",
    intro: "Shopping fast fashion on a phone often stalls at the same question: will this actually fit? I surveyed Zara's online shoppers and redesigned the parts of the experience that stop people from buying with confidence.",
    cover: { image: "images/zara/cover.jpg", alt: "Zara UX Research title board" },
    facts: [
      { label: "Type", value: "UX research & design case study" },
      { label: "Research", value: "Online shopper survey" },
      { label: "Output", value: "Wireframes · high-fidelity mobile screens" },
      { label: "Focus", value: "Fit confidence · product detail · navigation" }
    ],
    tags: ["UX research", "E-commerce", "Wireframing", "Mobile UI", "AR"],
    featured: true,
    order: 3,
    sections: [
      { type: "text", kicker: "Research", heading: "Where online shopping breaks down.", body: [
        "The survey asked how often people shop Zara online, on which device, how easy it is to find what they want, which parts are frustrating, whether they've left without buying, and whether there's enough information to buy with confidence.",
        "Almost everyone shopped on their phone, and size came up again and again: finding the right size, unclear measurements, and not enough detail about materials. Filters, moving between categories and the returns process were the other sticking points."
      ] },
      { type: "gallery", layout: "trio", items: [
        { image: "images/zara/wire-home.jpg", alt: "Home page wireframe", caption: "Wireframe — Home" },
        { image: "images/zara/wire-filters.jpg", alt: "Filters page wireframe", caption: "Wireframe — Filters" },
        { image: "images/zara/wire-product.jpg", alt: "Product page wireframe", caption: "Wireframe — Product page" }
      ] },
      { type: "list", kicker: "Design response", heading: "Three ways to build confidence.", items: [
        { title: "Navigation improvements", text: "Breadcrumbs, quick sub-category chips (Oversized, Cropped, Linen…) and a clear product count, so it's always obvious where you are." },
        { title: "Content enhancements", text: "A material breakdown, care instructions, a measured size guide and model information on every product page." },
        { title: "Confidence boosters", text: "An AI fit advisor and an AR virtual try-on — with a clear privacy note that the camera feed stays on the device." }
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/zara/navigation.jpg", alt: "Navigation improvements screens", caption: "Navigation improvements" },
        { image: "images/zara/content.jpg", alt: "Content enhancements screens", caption: "Content enhancements" },
        { image: "images/zara/confidence.jpg", alt: "Confidence boosters screens", caption: "Confidence boosters" },
        { image: "images/zara/ar-try-on.jpg", alt: "AR virtual try-on screens", caption: "AR virtual try-on" }
      ] },
      { type: "text", kicker: "Reflection", heading: "What I learned", todo: true, body: [
        "Placeholder — what you learned, and what you'd test next."
      ] }
    ]
  },

  {
    slug: "kids-learning",
    title: "Kids Learning Homepage",
    categories: ["digital-products", "research-design"],
    year: "2025",
    status: "Design assignment",
    summary: "A joyful, easy-to-navigate homepage for an EdTech web app for children from Pre-K to Class 6.",
    intro: "A UI/UX design assignment for an EdTech startup: design the homepage of a learning web app for children aged Pre-K to Class 6. It needed to feel playful without becoming cartoonish, work within the brand's colours, and be easy to use for children who are still learning to read.",
    cover: { image: "images/edtech/cover.jpg", alt: "Kids learning homepage shown on laptop screens" },
    facts: [
      { label: "Brief", value: "Homepage for an EdTech web app, Pre-K – Class 6" },
      { label: "Delivered", value: "Wireframes · high-fidelity mockups · design rationale" },
      { label: "Type", value: "Nunito — rounded, friendly, readable" },
      { label: "Date", value: "August 2025" }
    ],
    tags: ["UI design", "Child-computer interaction", "Copywriting", "Accessibility"],
    featured: true,
    order: 4,
    sections: [
      { type: "gallery", layout: "wide", items: [
        { image: "images/edtech/cards.jpg", alt: "Course cards with progress bars and ratings", caption: "Course cards with progress indicators" }
      ] },
      { type: "text", kicker: "Layout", heading: "Familiar, motivating, transparent.", body: [
        "The page opens with a banner carousel of grade-specific content, followed by a personal \"Pick Up Where You Left Off!\" row and horizontal carousels for Courses, Books, Videos, Games and Coding Activities — a pattern children already know from YouTube Kids and Netflix Kids.",
        "Progress bars and star ratings keep learners motivated, while lesson counts and reading times keep things clear for parents too."
      ] },
      { type: "gallery", layout: "trio", items: [
        { image: "images/edtech/wire-home.jpg", alt: "Homepage wireframe", caption: "Wireframe — Home" },
        { image: "images/edtech/wire-lesson.jpg", alt: "Lesson wireframe", caption: "Wireframe — Lesson" },
        { image: "images/edtech/wire-quiz.jpg", alt: "Quiz wireframe", caption: "Wireframe — Quiz" }
      ] },
      { type: "list", kicker: "Designing for young learners", heading: "Small words, big targets.", items: [
        { title: "Copy", text: "Short, fun and easy to follow — \"Let's Learn & Play!\", \"Start Learning!\" — paired with icons and emoji for children still learning to read." },
        { title: "Accessibility", text: "High colour contrast, simple navigation and large touch areas; every navigation icon has a text label." },
        { title: "Colour", text: "Caribbean Green for freshness and growth, Golden Yellow for calls to action, Dark Purple for contrast and Moonstone Blue for calm card backgrounds." },
        { title: "Interaction", text: "An auto-rotating banner with themes like Math Adventures, Reading Rainbow and Code Like a Pro, plus hover and tap feedback and progressive disclosure to keep cognitive load low." }
      ] },
      { type: "text", kicker: "Competitors", heading: "Learning from what's out there.", body: [
        "BYJU'S is content-rich but text-heavy, so this design keeps copy brief. Khan Academy Kids leans cartoonish, so this design stays playful without overdoing it. Duolingo Kids uses gamification well, so progress and rewards are there — without distracting from learning."
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/edtech/homepage.jpg", alt: "Full homepage mockup", caption: "Full homepage" },
        { image: "images/edtech/banners.jpg", alt: "Banner carousel variations on laptops", caption: "Banner variations" }
      ] }
    ]
  },

  {
    slug: "anti-monopoly",
    title: "Anti-Monopoly",
    categories: ["games"],
    year: "2026",
    status: "Playable",
    summary: "A Twine game that flips Monopoly: instead of building an empire, you slowly uncover how one corporation came to own a city.",
    intro: "\"Anti-Monopoly: Breaking the System\" is an interactive story game made in Twine. Monopoly rewards players for owning everything and bankrupting everyone else; this game turns those same mechanics into a story about power, control and resistance.",
    cover: { image: "images/anti-monopoly/cover.jpg", alt: "Anti-Monopoly opening screen" },
    facts: [
      { label: "Built with", value: "Twine · CSS · JavaScript" },
      { label: "Approach", value: "Countergaming (Alexander Galloway)" },
      { label: "Inspired by", value: "Monopoly / Monopoly Deal" },
      { label: "Role", value: "Concept, writing, design & build" }
    ],
    tags: ["Game design", "Interactive narrative", "Twine", "Critical play"],
    links: [{ label: "Play the game", href: "play/anti-monopoly.html" }],
    featured: true,
    order: 5,
    sections: [
      { type: "text", kicker: "Concept", heading: "You're the intern, not the tycoon.", body: [
        "Players become city interns working on urban development. As they explore, they notice the same corporate name across housing, transport, retail and delivery — and gradually realise that one company controls the city's economy and social infrastructure.",
        "The project draws on Alexander Galloway's idea of countergaming: changing not just a game's visuals or rules, but its purpose."
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/anti-monopoly/choice.jpg", alt: "A narrative choice in the game", caption: "Every decision changes the city's direction" },
        { image: "images/anti-monopoly/indicators.jpg", alt: "The four tracked factors", caption: "Corporate power, public trust, resistance, personal risk" }
      ] },
      { type: "list", kicker: "Mechanics", heading: "Four forces, tracked.", intro: "Branching decisions — joining corporate orientation, going to community meetings, investigating property records, supporting redevelopment — shift four values:", items: [
        { title: "Corporate power", text: "How far the corporation expands." },
        { title: "Public trust", text: "How much the community trusts you." },
        { title: "Resistance", text: "How organised the opposition becomes." },
        { title: "Personal risk", text: "What it costs you to challenge powerful institutions." }
      ] },
      { type: "text", kicker: "Iteration", heading: "What playtesting changed.", body: [
        "The first version was text only — strong for storytelling, but not visually engaging. After playtesting, I added Monopoly-inspired visuals: bold colours, card-like layouts, strong borders, animated backgrounds and layered gradients in CSS and JavaScript.",
        "Players also found it long, so I trimmed the number of narrative choices to keep the story moving while still leaving room to explore the city."
      ] },
      { type: "gallery", layout: "wide", items: [
        { image: "images/anti-monopoly/twine-map.jpg", alt: "The branching story map in Twine", caption: "The branching story structure in Twine" }
      ] }
    ]
  },

  {
    slug: "museum-visitors",
    title: "Museum Visitors",
    categories: ["research-design"],
    year: "2026",
    status: "MSc team project",
    summary: "A team research project on how people experience Tate Modern — from raw observations to affinity maps and personas.",
    intro: "Part of my MSc in Human-Computer Interaction Design: a team study of visitors at Tate Modern. My part of the story was synthesis — pulling scattered observations into patterns the whole team could design from.",
    cover: { art: "clusters", alt: "Abstract affinity map: small notes gathered into clusters" },
    facts: [
      { label: "Context", value: "MSc HCI Design · City St George's, University of London" },
      { label: "My part", value: "Affinity mapping synthesis & presenting it" },
      { label: "Methods", value: "Affinity mapping · Personas" },
      { label: "Team", value: "Group project" }
    ],
    tags: ["UX research", "Synthesis", "Affinity mapping", "Personas"],
    order: 6,
    sections: [
      { type: "text", kicker: "Context", heading: "A museum is full of small decisions.", body: [
        "Where to go first, how long to stay, what to skip, when to leave. Our team set out to understand the people making those decisions at Tate Modern."
      ] },
      { type: "text", kicker: "My contribution", heading: "Making the mess make sense.", body: [
        "I led the affinity mapping synthesis and presented it to the group — taking individual notes and observations and clustering them into themes the team could build personas and ideas on."
      ] },
      { type: "text", kicker: "Research", heading: "How the data was gathered", todo: true, body: [
        "Placeholder — methods, number of participants/observations, where and when."
      ] },
      { type: "list", kicker: "Insights", heading: "What we found", todo: true, items: [
        { title: "Placeholder", text: "Add the real themes from your synthesis." }
      ] }
    ]
  },

  {
    slug: "neon-fractal-tree",
    title: "Neon Fractal Tree",
    categories: ["creative-technology", "experiments"],
    year: "2025",
    status: "Live",
    summary: "Speak or play music and watch three neon fractal trees grow, sway and change colour in response.",
    intro: "Neon Fractal Tree Dynamics is an interactive, sound-reactive visual built with HTML canvas and JavaScript. The microphone listens, and the trees respond — while sliders let you reshape them by hand.",
    cover: { image: "images/neon/cover.jpg", alt: "Three neon fractal trees on a dark grid" },
    facts: [
      { label: "Built with", value: "HTML Canvas · JavaScript · Web Audio API" },
      { label: "Input", value: "Microphone (voice or music)" },
      { label: "Controls", value: "Branch angle · length · shrink factor · colour speed" }
    ],
    tags: ["Creative coding", "Generative art", "Audio-reactive", "Canvas"],
    links: [{ label: "Try it live", href: "play/neon-fractal-tree/index.html" }],
    order: 8,
    sections: [
      { type: "text", kicker: "How it works", heading: "Recursion, sound and colour.", body: [
        "Each tree is drawn recursively: a branch splits into two smaller branches at a set angle, again and again, until the branches get too short. The Web Audio API analyses sound from the microphone and feeds it into the drawing, while drifting particles and shifting hues keep the scene alive.",
        "Three trees — cyan, purple and yellow — share the canvas. Sliders control branch angle, length, shrink factor and colour speed, and a Randomize button reshuffles everything."
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/neon/visualization.jpg", alt: "Neon fractal trees visualization", caption: "Visualisation" },
        { image: "images/neon/process.jpg", alt: "Creative process stills", caption: "Creative process" }
      ] }
    ]
  },

  {
    slug: "copilot-agents",
    title: "AI Agents with Copilot Studio",
    categories: ["creative-technology", "digital-products"],
    year: "2025",
    status: "Microsoft Power Up Program",
    summary: "Three AI agents built in Microsoft Copilot Studio — a conversational assistant, an autonomous new-hire welcome agent and a parking management solution.",
    intro: "As part of the Microsoft Power Up Program (Pathfinder), I took on a series of Copilot Studio challenges, designing and building AI agents for everyday workplace problems.",
    cover: { image: "images/copilot/conversational.jpg", alt: "Conversational Agents Challenge title card" },
    facts: [
      { label: "Program", value: "Microsoft Power Up Program — Pathfinder" },
      { label: "Platform", value: "Microsoft Copilot Studio" },
      { label: "Challenges", value: "Conversational agents · Autonomous agents · Power Up" }
    ],
    tags: ["AI agents", "Conversational design", "Automation", "Copilot Studio"],
    order: 9,
    sections: [
      { type: "list", kicker: "Challenges", heading: "Three agents, three problems.", items: [
        { title: "Conversational Agents Challenge", text: "A Copilot Studio AI assistant." },
        { title: "Autonomous Agents Challenge", text: "Scenario A: an agent that sends welcome messages to new hires." },
        { title: "Power Up Challenge", text: "A parking management solution." }
      ] },
      { type: "gallery", layout: "trio", items: [
        { image: "images/copilot/conversational.jpg", alt: "Conversational Agents Challenge", caption: "Conversational agent" },
        { image: "images/copilot/new-hires.jpg", alt: "Autonomous Agents Challenge — New Hire Welcome Messages", caption: "New-hire welcome agent" },
        { image: "images/copilot/parking.jpg", alt: "Power Up Challenge — Parking Management Solution", caption: "Parking management" }
      ] },
      { type: "text", kicker: "Process", heading: "How each agent works", todo: true, body: [
        "Placeholder — what each agent does, its triggers/topics, and screenshots of it running."
      ] }
    ]
  },

  {
    slug: "art",
    title: "Sketchbook",
    categories: ["passion-projects"],
    year: "Ongoing",
    status: "Personal",
    summary: "Ink, paint and pencil — the drawing and painting I do away from the screen.",
    intro: "Before code and prototypes, there was drawing. This is a selection of my artwork: detailed pen-and-ink patterns, bright painted pieces, portraits, a Toronto skyline and studies in pencil.",
    cover: { image: "images/art/art-03.jpg", alt: "Circular painting with flowing vines on deep blue" },
    facts: [
      { label: "Media", value: "Pen & ink · paint · pencil · digital" },
      { label: "Type", value: "Personal work" }
    ],
    tags: ["Illustration", "Painting", "Drawing", "Pattern"],
    order: 10,
    sections: [
      { type: "gallery", layout: "pair", items: [
        { image: "images/art/art-01.jpg", alt: "Pen and ink elephants under a tree" },
        { image: "images/art/art-20.jpg", alt: "Patterned peacock in black ink and turquoise" }
      ] },
      { type: "gallery", layout: "trio", items: [
        { image: "images/art/art-04.jpg", alt: "Painted portrait of a woman in a yellow dupatta" },
        { image: "images/art/art-09.jpg", alt: "Toronto skyline with the CN Tower" },
        { image: "images/art/art-10.jpg", alt: "Bright floral pattern" },
        { image: "images/art/art-05.jpg", alt: "Nine painted faces in circles" },
        { image: "images/art/art-08.jpg", alt: "Ganesha drawing on a red and yellow background" },
        { image: "images/art/art-11.jpg", alt: "Figure praying among green leaves" },
        { image: "images/art/art-06.jpg", alt: "Mosaic-style painting on red" },
        { image: "images/art/art-12.jpg", alt: "The Mind Can Be The Friend, Also The Enemy Of The Self — illustration of two eyes" },
        { image: "images/art/art-23.jpg", alt: "Pencil study of an eye" }
      ] },
      { type: "gallery", layout: "pair", items: [
        { image: "images/art/art-02.jpg", alt: "Red ink mandala and pattern" },
        { image: "images/art/art-13.jpg", alt: "Blue spiral of hand-written text around a figure" }
      ] }
    ]
  },

  {
    slug: "rewritten-world",
    title: "Rewritten World",
    categories: ["passion-projects", "games"],
    year: "2026",
    status: "Ongoing",
    summary: "A personal game world and 3D art, made in Blender and Godot.",
    intro: "Placeholder — introduce this project in your own words.",
    cover: { art: "terrain", alt: "Low-poly wireframe landscape" },
    tags: ["3D", "Blender", "Godot"],
    order: 99,
    draft: true, /* hidden until you write it */
    sections: []
  }
];

/* PLAYGROUND — `demo` runs a live sketch ("field" | "pressure" | "orbit" | "stack"),
   or give it a `visual` (image) plus `images` and `links`. */
var EXPERIMENTS = [
  {
    slug: "neon-fractal-tree", title: "Neon Fractal Tree", year: "2025", status: "Live", kind: "Creative coding",
    description: "Speak or play music and three neon fractal trees respond. Sliders reshape the branches; Randomize shuffles everything.",
    notes: ["Canvas + Web Audio API", "Allow the microphone when asked", "See the project page for the full story"],
    visual: { image: "images/neon/cover.jpg", alt: "Neon fractal trees" },
    links: [{ label: "Open it live", href: "play/neon-fractal-tree/index.html" }, { label: "Project page", href: "project.html?p=neon-fractal-tree" }],
    tags: ["Generative", "Audio-reactive"], order: 1
  },
  {
    slug: "dot-field", title: "Dot Field", year: "2026", status: "Live", kind: "Creative coding",
    description: "A grid of points that leans away from you — the same field behind the homepage.",
    notes: ["Canvas 2D, no libraries", "Works with mouse and touch"],
    demo: "field", tags: ["Canvas", "Interaction"], order: 4
  },
  {
    slug: "type-pressure", title: "Type Pressure", year: "2026", status: "Prototype", kind: "Experimental interface",
    description: "Letters get heavier the closer you get. What if type responded to attention?",
    notes: ["Variable font weight axis", "Distance → weight mapping"],
    demo: "pressure", tags: ["Typography"], order: 5
  },
  {
    slug: "orbit-for-two", title: "Orbit for Two", year: "2026", status: "WIP", kind: "Interaction study",
    description: "Two bodies on separate paths that drift closer when you hold down. A motion sketch about distance and closeness.",
    notes: ["Press and hold (or touch) to pull them together"],
    demo: "orbit", tags: ["Motion"], order: 6
  },
  {
    slug: "stack", title: "Stack", year: "2026", status: "Prototype", kind: "Game concept",
    description: "Click to drop a block. Miss the tower and it's gone. A tiny timing game.",
    notes: ["Click, tap or press Space to drop"],
    demo: "stack", tags: ["Game", "Timing"], order: 7
  }
];

var ABOUT = {
  /* Replace with your photo: portrait: { image: "images/about/portrait.jpg", alt: "Tanzil Garg" } */
  portrait: { art: "field", alt: "Abstract dot field" },
  headline: "Curious about how *people* and *technology* meet.",
  intro: [
    "I'm Tanzil Garg, a designer and maker based in London. I trained in design at OCAD University in Toronto, and I'm now studying Human-Computer Interaction Design at City St George's, University of London.",
    "My work moves between research, interfaces, code and games. Sometimes that's a team study of museum visitors; sometimes it's a typing game about running a sustainable restaurant. The thread is the same: how people experience things, and how to make those experiences better — or just more fun."
  ],
  timeline: [
    { title: "MSc Human-Computer Interaction Design with Placement", place: "City St George's, University of London", short: "City St George's", when: "2026 — 2028" },
    { title: "BDes Digital Futures (Honours)", place: "OCAD University, Toronto", short: "OCAD University", when: "2022 — 2026" }
  ],
  approach: {
    todo: true,
    items: [
      { title: "Start with people", text: "Placeholder — how you begin a project." },
      { title: "Make it to understand it", text: "Placeholder — the role prototyping and code play in how you think." },
      { title: "Stay playful", text: "Placeholder — why games and experiments matter to you." }
    ]
  },
  interests: ["HCI", "interaction", "games", "creative code", "3D worlds", "sustainability", "research"],
  outside: "Away from the screen: dance, baking, exploring new places and volunteering. I also build game worlds and 3D art in Blender and Godot.",
  toolkit: [
    { label: "Research & design", value: "Affinity mapping, personas, UX research, Figma" },
    { label: "Build", value: "HTML, CSS, JavaScript, TypeScript, React, Three.js, Twine, Copilot Studio" },
    { label: "3D & games", value: "Blender, Godot, React Three Fiber" },
    { label: "Languages", value: "English (professional), Hindi (native)" },
    { label: "Community", value: "Google Product Experts — Bronze" }
  ]
};
