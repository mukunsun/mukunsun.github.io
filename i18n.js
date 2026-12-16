export const DEFAULT_LANGUAGE = 'en';
export const STORAGE_KEY = 'portfolio-language';
export const I18N_CACHE_KEY = '20261121-resume';
export const PAGE_KEYS = ['home', 'vertex', 'teaching', 'campus', 'hotel', 'visual', 'music', 'photography', 'travel', 'xinyuyou', 'tutoring', 'microloud', 'airbnb'];

const en = {
  title: 'Mukun Sun | Website',
  description: "Marketing and communications work by Mukun Sun: campus campaigns, creator partnerships, campaign analysis, and an AI tool in development. Graduating August 2027.",
  metadata: {
    home: {
      title: 'Mukun Sun | Website',
      description: "Marketing and communications work by Mukun Sun: campus campaigns, creator partnerships, campaign analysis, and an AI tool in development. Graduating August 2027.",
      imageAlt: 'Mukun Sun | Communication, Community & Music',
    },
    vertex: {
      title: 'Reddit Community Operations | Mukun Sun',
      description: "Mukun Sun's overseas community operations internship at Vertex Marketing: community entry strategy, native English content, and data-driven iteration across 15+ communities for Chinese brands going global.",
    },
    xinyuyou: {
      title: 'Influencer Marketing | Mukun Sun',
      description: "Mukun Sun's influencer marketing internship at YUYO INNOVATIONS LLC (Pawreto): sourcing, negotiating, and running creator partnerships across the US and Canada for a pet brand going global.",
    },
    teaching: {
      title: "Interpreter and Teaching Assistant | Mukun Sun",
      description: "Bilingual classroom support and Excel course records for Professor Sharon Lyman's SUU English writing program in Wuhan.",
    },
    campus: {
      title: 'Campus Integrated Campaign | Mukun Sun',
      description: "Led a 22-person promotion team. Top-performing event posts reached 8,000+ people, with up to 19,000 impressions.",
    },
    hotel: {
      title: 'Hotel × Jazz | Mukun Sun',
      description: 'Event concept, partner coordination, WeChat promotion, and visual identity for a hotel and jazz collaboration.',
    },
    visual: {
      title: 'Selected Visual Work | Mukun Sun',
      description: 'A selected archive of posters, print design, event visuals, and photography by Mukun Sun.',
    },
    music: {
      title: 'Music | Mukun Sun',
      description: 'Performances, music projects, and study in upright and electric bass by Mukun Sun.',
    },
    photography: {
      title: 'Photography | Mukun Sun',
      description: 'Original photography by Mukun Sun focused on light, structure, landscape, and atmosphere.',
    },
    travel: {
      title: 'Travel | Mukun Sun',
      description: 'Photo notes from New York, Seoul, Hong Kong and the American West: local atmosphere, everyday details and open country, by Mukun Sun.',
    },
  },
  navLabels: { home: 'Primary navigation', vertex: 'Project navigation', teaching: 'Internship navigation', campus: 'Project navigation', hotel: 'Project navigation', visual: 'Visual work navigation', music: 'Music navigation', photography: 'Photography navigation', travel: 'Travel navigation', xinyuyou: 'Internship navigation' },
  attributes: {
    '#nav .lang-switch': { 'aria-label': 'Language' },
    '#nav .compact-nav summary': { 'aria-label': 'Open section navigation' },
    '#nav .compact-links': { 'aria-label': 'Section navigation' },
    '#experience .experience-row--vertex .experience-media img': { alt: 'A bright shared workspace at Vertex Marketing in Shenzhen' },
    '#projects .project-row--campus img': { alt: 'A large campus gala audience facing a lit stage' },
    '#projects .project-row--hotel img': { alt: 'Jazz musicians performing at a hotel beside an upright bass' },
    '#projects .project-row--visual img': { alt: 'SUU Tutoring Center promotional poster: Stop working harder. Start working smarter' },
    '#outside-work .outside-card:nth-child(1) img': { alt: 'Mukun Sun performing upright bass at SUU Jazz Fest' },
    '#outside-work .outside-card:nth-child(2) img': { alt: 'Curved metal architecture at Walt Disney Concert Hall' },
    '#outside-work .outside-card:nth-child(3) img': { alt: 'Bryce Canyon amphitheater in warm afternoon light' },
    '#vertex-nav .lang-switch': { 'aria-label': 'Language' },
    '#vertex-nav .compact-nav summary': { 'aria-label': 'Open project navigation' },
    '#vertex-nav .compact-links': { 'aria-label': 'Project sections' },
    '#teaching-nav .lang-switch': { 'aria-label': 'Language' },
    '#teaching-nav .compact-nav summary': { 'aria-label': 'Open internship navigation' },
    '#teaching-nav .compact-links': { 'aria-label': 'Internship sections' },
    '#xinyuyou-nav .lang-switch': { 'aria-label': 'Language' },
    '#xinyuyou-nav .compact-nav summary': { 'aria-label': 'Open internship navigation' },
    '#xinyuyou-nav .compact-links': { 'aria-label': 'Internship sections' },
    '#teaching-media .detail-media:nth-child(1) img': { alt: 'An SUU instructor leading an English writing class in Wuhan' },
    '#teaching-media .detail-media:nth-child(2) img': { alt: 'Mukun Sun with the SUU instructor after the teaching period' },
    '#teaching-dialog': { 'aria-label': 'Enlarged classroom image' },
    '#teaching-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#campus-nav .lang-switch': { 'aria-label': 'Language' },
    '#campus-nav .compact-nav summary': { 'aria-label': 'Open project navigation' },
    '#campus-nav .compact-links': { 'aria-label': 'Project sections' },
    '#campus-media img': { alt: 'A large campus gala audience facing a lit stage' },
    '#campus-dialog': { 'aria-label': 'Enlarged project image' },
    '#campus-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#hotel-nav .lang-switch': { 'aria-label': 'Language' },
    '#hotel-nav .compact-nav summary': { 'aria-label': 'Open project navigation' },
    '#hotel-nav .compact-links': { 'aria-label': 'Project sections' },
    '#hotel-media .detail-media:nth-child(1) img': { alt: 'Wide Hotel × Jazz event composition showing the performance and instruments' },
    '#hotel-media .detail-media:nth-child(2) img': { alt: 'Audience and performance area at the Hotel × Jazz event' },
    '#hotel-dialog': { 'aria-label': 'Enlarged project image' },
    '#hotel-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#visual-nav .lang-switch': { 'aria-label': 'Language' },
    '#visual-nav .compact-nav summary': { 'aria-label': 'Open visual work navigation' },
    '#visual-nav .compact-links': { 'aria-label': 'Visual work sections' },
    '#visual-hotone-main img': { alt: 'HOTONE tenth-anniversary product poster for the Ampero II Stomp' },
    '#visual-hotone-pedal img': { alt: 'HOTONE Ampero II Stomp product-detail poster' },
    '#visual-jazz-night img': { alt: 'Coastline JAZZ NIGHT concert poster in magenta and deep blue' },
    '#visual-jazz-winter img': { alt: 'Winter Jazz Concert key visual poster designed for a hotel jazz event' },
    '#visual-museum img': { alt: 'International Museum Day banner for Wuhan Museum' },
    '#visual-finals img': { alt: 'Finals Fuel Week concept poster for SUU Tutoring Center' },
    '#visual-dialog': { 'aria-label': 'Enlarged visual work' },
    '#visual-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#music-nav .lang-switch': { 'aria-label': 'Language' },
    '#music-nav .compact-nav summary': { 'aria-label': 'Open music navigation' },
    '#music-nav .compact-links': { 'aria-label': 'Music sections' },
    '#music-intro .music-lead img': { alt: 'Mukun Sun performing upright bass at SUU Jazz Fest' },
    '#music-artist-finalist img': { alt: 'Mukun Sun with the band for the SUU International Student Artist performance' },
    '#music-student-center img': { alt: 'The SUU Jazz Big Band performing in the Student Center' },
    '#music-grand-ball img': { alt: 'Mukun Sun with the Grand Ball jazz ensemble in Hildale' },
    '#music-tbird img': { alt: 'Mukun Sun in a T-Bird jersey at a basketball game in the SUU arena' },
    '#music-jazz-fest img': { alt: 'Mukun Sun playing upright bass on the SUU Jazz Fest stage' },
    '#music-campus-concert img': { alt: 'Musicians gathered at the independently organized campus jazz concert' },
    '#music-welcome-gala img': { alt: 'Band members at the Wuhan Polytechnic University freshmen welcome gala' },
    '#music-ni-jazz-bar img': { alt: 'Mukun Sun playing electric bass at a jam session at NI Jazz Bar' },
    '#music-fashion-show img': { alt: 'The band performing at the Environmental Fashion Design Competition' },
    '#music-study-sun img': { alt: 'Mukun Sun with SUU professor Xun Sun' },
    '#music-study-burns img': { alt: 'Mukun Sun with jazz bassist Daren Burns in Beijing' },
    '#music-dialog': { 'aria-label': 'Enlarged music image' },
    '#music-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#photography-nav .lang-switch': { 'aria-label': 'Language' },
    '#photography-nav .compact-nav summary': { 'aria-label': 'Open photography navigation' },
    '#photography-nav .compact-links': { 'aria-label': 'Photography sections' },
    '#photography-gallery .detail-media:nth-child(1) img': { alt: 'White residential buildings against a clear blue sky' },
    '#photography-gallery .detail-media:nth-child(2) img': { alt: 'Illuminated bridge structure at night in Chongqing' },
    '#photography-gallery .detail-media:nth-child(3) img': { alt: 'Curved metal architecture at Walt Disney Concert Hall' },
    '#photography-gallery .detail-media:nth-child(4) img': { alt: 'A seabird crossing the sunset at Santa Monica Beach' },
    '#photography-gallery .detail-media:nth-child(5) img': { alt: 'Water terraces and paths surrounded by greenery in Tongren' },
    '#photography-gallery .detail-media:nth-child(6) img': { alt: 'Small boats resting on blue water' },
    '#photography-gallery .detail-media:nth-child(7) img': { alt: 'The Las Vegas Strip at night, viewed along Las Vegas Boulevard' },
    '#photography-dialog': { 'aria-label': 'Enlarged photograph' },
    '#photography-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    '#travel-nav .lang-switch': { 'aria-label': 'Language' },
    '#travel-nav .compact-nav summary': { 'aria-label': 'Open travel navigation' },
    '#travel-nav .compact-links': { 'aria-label': 'Travel sections' },
    '#travel-dialog': { 'aria-label': 'Enlarged travel image' },
    '#travel-dialog .dialog-close': { 'aria-label': 'Close image', 'title': 'Close (Esc)' },
    "#travel-places": {"aria-label": "Places in these photo notes"},
    "#travel-place-select": {"aria-label": "Choose a place"},
    "#travel-cover img": {"alt": "A person sitting on a wooden bench above the hoodoos at Bryce Canyon"},
    "#travel-photo-ny-bridge img": {"alt": "The Manhattan Bridge framed by brick buildings on a New York street at dusk"},
    "#travel-photo-ny-cart img": {"alt": "A street-food cart with bright umbrellas on a busy New York sidewalk"},
    "#travel-photo-ny-waterfront img": {"alt": "The Lower Manhattan skyline seen across blue water"},
    "#travel-photo-ny-times-square img": {"alt": "Illuminated billboards and people in Times Square at night"},
    "#travel-photo-seoul-street img": {"alt": "A Seoul street lined with shop signs and a yellow bus"},
    "#travel-photo-seoul-alley img": {"alt": "A narrow Seoul alley with plants and vertical shop signs"},
    "#travel-photo-seoul-noodles img": {"alt": "Noodles topped with egg and cucumber, with a dumpling on the side"},
    "#travel-photo-seoul-music img": {"alt": "A music-bar doorway with a guitar-shaped neon sign"},
    "#travel-photo-hk-street img": {"alt": "A Hong Kong street with double-decker buses between tall buildings"},
    "#travel-photo-hk-shopfronts img": {"alt": "Shopfronts and pedestrians outside Chungking Mansions in Hong Kong"},
    "#travel-photo-hk-wheel img": {"alt": "An observation wheel and the Hong Kong skyline at dusk"},
    "#travel-photo-hk-waterfront img": {"alt": "Hong Kong harbor and illuminated buildings beside a waterfront promenade"},
    "#travel-photo-la-shoreline img": {"alt": "People along the Santa Monica shoreline with mountains in the distance"},
    "#travel-photo-la-swings img": {"alt": "Empty beach swings with the Santa Monica Pier amusement rides in the distance"},
    "#travel-photo-la-pier img": {"alt": "People and birds by the entrance to Santa Monica Pier"},
    "#travel-photo-slc-capitol img": {"alt": "The Utah State Capitol and its approach in Salt Lake City"},
    "#travel-photo-slc-road img": {"alt": "A campus street seen through a car windshield in Salt Lake City"},
    "#travel-photo-slc-columns img": {"alt": "A classical stone building with columns and steps"},
    "#travel-photo-bryce-amphitheater img": {"alt": "Orange hoodoos filling the Bryce Canyon amphitheater under a blue sky"},
    "#travel-photo-bryce-spires img": {"alt": "Two tall Bryce Canyon rock spires against a deep blue sky"},
    "#travel-photo-bryce-trail img": {"alt": "A sunlit path beside pine trees and Bryce Canyon rock formations"},
    "#travel-photo-kanab-garden img": {"alt": "A garden courtyard with trees and red rock in the distance in Kanab"},
    "#travel-photo-kanab-window img": {"alt": "Red rock and blue sky framed by a doorway in Kanab"},
    "#travel-photo-kanab-horse img": {"alt": "A wooden rocking horse on a sunlit path beside garden plants"},
  },
  alts: {
    'work-smarter.webp': 'SUU Tutoring Center promotional poster: Stop working harder. Start working smarter',
    'drop-in-guide.webp': 'Drop-in tutoring check-in guide with three pinned notes explaining the queue, options, and tutor matching',
    'retrieval-practice.webp': 'Retrieval Practice story with illustrated cards for self-quizzing, writing questions, and flashcards',
    'study-schedule.webp': 'Study Schedule story arranging six days of preparation into an illustrated timetable',
    'heritage-cover.webp': 'Hispanic Heritage Month spotlight cover introducing Hermani Estrada from Guatemala, with flowing blue ribbons',
    'heritage-journey.webp': 'English–Spanish academic-journey text slide with blue ribbon graphics on textured paper, without a portrait',
    'heritage-quote.webp': 'English–Spanish quote from Hermani about helping students as he was helped, framed by blue ribbons',
    'portrait.jpg': 'Portrait of Mukun Sun',
    'jazz_winter.jpg': 'Winter Jazz Concert key visual poster designed for a hotel jazz event',
    'hotone_main.jpg': 'HOTONE tenth-anniversary product poster for the Ampero II Stomp',
    'hotone_guitar.jpg': 'HOTONE product poster featuring an electric guitar and effects processor',
    'hotone_pedal.jpg': 'HOTONE Ampero II Stomp product-detail poster',
    'jazz_coast_a.png': 'Coastline JAZZ NIGHT concert poster in magenta and deep blue',
    'jazz_coast_b.png': 'Coastline JAZZ NIGHT poster variation in orange and dark red',
            'banner_museum.png': 'International Museum Day banner for Wuhan Museum',
    'building.webp': 'White residential buildings against a clear blue sky',
    'chongqing.webp': 'Illuminated bridge structure at night in Chongqing',
    'santa_monica_beach.webp': 'A seabird crossing the sunset at Santa Monica Beach',
    'tongren.webp': 'Water terraces and paths surrounded by greenery in Tongren',
    'walter_disney.webp': 'Curved metal architecture at Walt Disney Concert Hall',
  },
  copy: {
    "#teaching-nav .brand": "Mukun Sun · Interpreting & Teaching",
    '#teaching-nav .links': '<a href="#teaching-context">Context</a><a href="#teaching-classroom">Classroom</a><a href="#teaching-operations">Operations</a><a href="#teaching-bridge">Bridge</a><a href="#teaching-media">Media</a>',
    '#teaching-nav .compact-nav summary': 'Sections',
    '#teaching-nav .compact-links': '<a href="#teaching-context">Context</a><a href="#teaching-classroom">Classroom</a><a href="#teaching-operations">Operations</a><a href="#teaching-bridge">Bridge</a><a href="#teaching-media">Media</a><a href="../index.html#experience">Portfolio index</a>',
    '#teaching-nav .back-link': '← Portfolio index',
    "#teaching-hero h1": "Interpreter and Teaching Assistant",
    '#teaching-hero .detail-eyebrow': 'Southern Utah University · Internship',
    "#teaching-hero .detail-deck": "Bilingual classroom support and Excel course records for an SUU English writing program serving 200+ students in Wuhan.",
    '#teaching-hero .detail-meta': 'May 2026 · Wuhan, China',
    '#teaching-context h2': 'Role & Context',
    "#teaching-context p": "I served as interpreter and teaching assistant for Professor Sharon Lyman's Southern Utah University English writing program at Wuhan Polytechnic University in May 2026. The program served 200+ students. I supported classroom communication and organized course records and scores.",
    '#teaching-classroom h2': 'Classroom Support',
    '#teaching-classroom p': 'I provided bilingual support and interpreted between the professor and the students. I helped students understand the professor, and I helped the professor understand how teaching and communication work in a Chinese classroom. Since students\' English ranged widely, I adjusted my explanations and feedback to each level.',
    '#teaching-operations h2': 'Course Operations',
    "#teaching-operations p": "I organized course records and scores for 200+ students in Excel. I managed attendance, graded assignments against the professor's rubric, gave written feedback, and prepared final-grade spreadsheets and course-completion reports.",
    '#teaching-bridge h2': 'Cultural Bridge',
    "#teaching-bridge p": "Working between English and Chinese taught me to slow down and check what each person had understood. When a literal translation missed the context, I asked another question before explaining. The role depended as much on listening as translating.",
    '#teaching-media h2': 'In the Classroom',
    '#teaching-media .detail-media:nth-child(1) figcaption': 'English writing course · Wuhan',
    '#teaching-media .detail-media:nth-child(2) figcaption': 'After the teaching period · May 2026',
    "#teaching-footer span": "Mukun Sun · Interpreting & Teaching",
    '#teaching-footer a': 'Return to internship',
    '#nav .brand': 'Mukun Sun',
    '#nav .links': '<a href="#experience">Work</a><a href="#outside-work">Outside work</a><a href="#contact">Contact</a>',
    '#nav .compact-nav summary': 'Sections',
    '#nav .compact-links': '<a href="#experience">Work</a><a href="#outside-work">Outside work</a><a href="#contact">Contact</a>',
    '.hero h1': 'Mukun Sun',
    '.hero .role': 'Marketing &amp; Communication',
    '.hero-description': 'I create social content, coordinate campaigns and turn audience research into practical recommendations.',
    '.hero-education': 'Strategic Communication at Southern Utah University · Expected graduation August 2027',
    '.hero-primary': 'Explore my work <span aria-hidden="true">→</span>',
    '#vertex-nav .brand': 'Mukun Sun<span class="en">Vertex</span>',
    '#vertex-nav .links': '<a href="#vertex-context">Context</a><a href="#vertex-scope">Work</a><a href="#vertex-approach">How</a><a href="#vertex-data">Data</a><a href="#vertex-tooling">Tools</a><a href="#vertex-evidence">Numbers</a><a href="#vertex-community">Community</a>',
    '#vertex-nav .compact-nav summary': 'Sections',
    '#vertex-nav .compact-links': '<a href="#vertex-context">Context</a><a href="#vertex-scope">Work</a><a href="#vertex-approach">How</a><a href="#vertex-data">Data</a><a href="#vertex-tooling">Tools</a><a href="#vertex-evidence">Numbers</a><a href="#vertex-community">Community</a><a href="../index.html#experience">Portfolio index</a>',
    '#vertex-nav .back-link': '← Portfolio index',
    '#campus-nav .brand': 'Mukun Sun · Campus Campaign',
    '#campus-nav .links': '<a href="#campus-context">Context</a><a href="#campus-contribution">Contribution</a><a href="#campus-media">Media</a>',
    '#campus-nav .compact-nav summary': 'Sections',
    '#campus-nav .compact-links': '<a href="#campus-context">Context</a><a href="#campus-contribution">Contribution</a><a href="#campus-media">Media</a><a href="../index.html#projects">Portfolio index</a>',
    '#campus-nav .back-link': '← Portfolio index',
    '#campus-hero h1': "Campus Welcome &amp; New Year Events",
    '#campus-hero .detail-eyebrow': 'Campus Campaign',
    '#campus-hero .detail-deck': 'Coordinated promotion for campus welcome and New Year events across online and offline channels.',
    '#campus-hero .detail-meta': "Promotion Lead · May 2024 - Jun 2025",
    '#campus-context h2': 'Context',
    '#campus-context p': 'Welcome and New Year events brought the campus together. The promotion work connected online publishing with the activity on site.',
    '#campus-contribution h2': 'Contribution',
    '#campus-contribution': "<h2 id=\"campus-contribution-title\">My contribution</h2><dl class=\"contribution-list\"><div><dt>Promotion coordination</dt><dd>Led a 22-person promotion team, coordinating content planning and publishing across social platforms.</dd></div><div><dt>Platform adaptation</dt><dd>Adapted content for each platform rather than using one version everywhere.</dd></div><div><dt>On-site &amp; online</dt><dd>Connected event activity on site with online publishing.</dd></div></dl><p class=\"campus-results\">Top-performing event posts reached <strong>8,000+ people</strong>, with up to <strong>19,000 impressions</strong>.</p>",
    '#campus-media h2': 'Event view',
    '#campus-media figcaption': 'Campus welcome gala · event view',
    '#campus-footer span': 'Mukun Sun · Campus Integrated Campaign',
    '#campus-footer a': 'Return to projects',
    '#hotel-nav .brand': 'Mukun Sun · Hotel × Jazz',
    '#hotel-nav .links': '<a href="#hotel-context">Context</a><a href="#hotel-contribution">Contribution</a><a href="#hotel-media">Media</a>',
    '#hotel-nav .compact-nav summary': 'Sections',
    '#hotel-nav .compact-links': '<a href="#hotel-context">Context</a><a href="#hotel-contribution">Contribution</a><a href="#hotel-media">Media</a><a href="../index.html#projects">Portfolio index</a>',
    '#hotel-nav .back-link': '← Portfolio index',
    '#hotel-hero h1': 'Hotel × Jazz',
    '#hotel-hero .detail-eyebrow': 'Hotel &amp; Art Event',
    '#hotel-hero .detail-deck': 'A balcony performance and visual campaign connecting a hotel with a local jazz partner.',
    '#hotel-hero .detail-meta': 'Campaign &amp; Visual Communication · 2024',
    '#hotel-context h2': 'Context',
    '#hotel-context p': 'A balcony performance connected Ni Jazz Bar with Fengmao Andi Hotel around a hotel-and-art event concept.',
    '#hotel-contribution h2': 'Contribution',
    '#hotel-contribution p': 'I developed the event concept, coordinated the partners and performance, planned WeChat promotion, and designed a consistent visual identity.',
    '#hotel-media h2': 'Event views',
    '#hotel-media .detail-media:nth-child(1) figcaption': 'Hotel × Jazz · balcony performance',
    '#hotel-media .detail-media:nth-child(2) figcaption': 'Hotel × Jazz · audience and performance area',
    '#hotel-footer span': 'Mukun Sun · Hotel × Jazz',
    '#hotel-footer a': 'Return to projects',
    '#visual-nav .brand': 'Mukun Sun · Selected Visual Work',
    '#visual-nav .links': '<a href="#visual-concerts">Jazz posters</a><a href="#visual-tutoring-work">Tutoring Center</a><a href="#visual-gallery">More work</a>',
    '#visual-nav .compact-nav summary': 'Sections',
    '#visual-nav .compact-links': '<a href="#visual-concerts">Jazz posters</a><a href="#visual-tutoring-work">Tutoring Center</a><a href="#visual-gallery">More work</a><a href="../index.html#projects">Portfolio index</a>',
    '#visual-nav .back-link': '← Portfolio index',
    '#visual-hero h1': 'Selected Visual Work',
    '#visual-hero .detail-eyebrow': 'Visual Work',
    '#visual-hero .detail-deck': 'Posters, social content, and visual stories for campus, culture, and music.',
    '#visual-tutoring-work-title': 'SUU Tutoring Center',
    '#visual-tutoring-work .tutoring-intro': 'Selected posters, a service infographic, seasonal carousels, study-skills stories, and a bilingual Hispanic Heritage Month spotlight. Click any image to see the full design.',
    '#visual-tutoring-posters h3': 'Making tutoring approachable.',
    '#visual-tutoring-posters .tutoring-series-copy p': 'A direct invitation and a visual guide to drop-in tutoring.',
    '#visual-tutoring-study h3': 'Study Skill of the Week',
    '#visual-tutoring-study .tutoring-series-copy p': 'Two story-format designs that turn study advice into small, practical steps.',
    '#visual-tutoring-heritage h3': 'Hispanic Heritage Month',
    '#visual-tutoring-heritage .tutoring-series-copy p': 'Three selected slides from an English–Spanish tutor spotlight, connected by blue ribbons and a paper-textured background.',
    '#visual-tutoring-caption-smarter': 'Start working smarter · Promotional poster',
    '#visual-tutoring-caption-checkin': 'Drop-in tutoring · Check-in guide',
    '#visual-tutoring-caption-retrieval': 'Retrieval practice · Story design',
    '#visual-tutoring-caption-schedule': 'Study schedule · Story design',
    '#visual-tutoring-caption-cover': 'Tutor spotlight · Cover',
    '#visual-tutoring-caption-journey': 'Tutor spotlight · Academic journey',
    '#visual-tutoring-caption-quote': 'Tutor spotlight · In his own words',
    '#visual-gallery h2': 'More visual work',
    '#visual-hotone-main figcaption': 'HOTONE · Tenth-Anniversary Poster',
    '#visual-hotone-pedal figcaption': 'HOTONE · Ampero II Stomp Detail',
    '#visual-jazz-night figcaption': 'JAZZ NIGHT · Coastline',
    '#visual-jazz-winter figcaption': 'Winter Jazz Concert · Hotel Event Visual',
    '#visual-museum figcaption': 'International Museum Day · Wuhan Museum',
    '#visual-finals figcaption': 'SUU Tutoring Center · Finals Fuel Week (concept mockup)',
    '#visual-footer span': 'Mukun Sun · Selected Visual Work',
    '#visual-footer a': 'Return to projects',
    '#music-nav .brand': 'Mukun Sun · Music',
    '#music-nav .links': '<a href="music.html" aria-current="page">Music</a><a href="photography.html">Photography</a><a href="travel.html">Travel</a>',
    '#music-nav .compact-nav summary': 'Sections',
    '#music-nav .compact-links': '<a href="music.html" aria-current="page">Music</a><a href="photography.html">Photography</a><a href="travel.html">Travel</a><a href="index.html#outside-work">Return home</a>',
    '#music-nav .back-link': '← Return home',
    '#music-hero h1': 'Music',
    '#music-hero .detail-eyebrow': 'Upright Bass · Electric Bass',
    '#music-hero .detail-deck': 'Performances, independent projects, and the work that happens before the stage.',
    '#music-intro h2': 'Music',
    '#music-intro .music-intro-copy': 'I play upright and electric bass, but much of my music work also happens before the stage: arranging, organizing rehearsals, coordinating venues, and building an event around a band.',
    '#music-intro .music-lead figcaption': 'SUU Jazz Fest · February 21, 2026',
    '#music-timeline-title': 'Selected performances &amp; projects',
    '#music-artist-finalist .music-event-meta': '<time datetime="2026-04-14">Apr 14, 2026</time><span>Cedar City, Utah</span>',
    '#music-artist-finalist h2': 'Finalist · SUU International Student Artist',
    '#music-artist-finalist .music-event-copy p': 'Named a finalist, then organized rehearsals and coordinated the band for a performance at the SUU Alumni Center. Upright bass.',
    '#music-artist-finalist figcaption': 'After the Alumni Center performance',
    '#music-student-center .music-event-meta': '<time datetime="2026-03-31">Mar 31, 2026</time><span>Cedar City, Utah</span>',
    '#music-student-center h2': 'SUU Jazz Big Band',
    '#music-student-center p': 'Performed on upright bass with the Jazz Big Band at the SUU Student Center.',
    '#music-student-center .music-watch': 'Watch the performance ↗',
    '#music-student-center figcaption': 'SUU Student Center',
    '#music-grand-ball .music-event-meta': '<time datetime="2026-03-28">Mar 28, 2026</time><span>Hildale, Utah</span>',
    '#music-grand-ball h2': 'Grand Ball',
    '#music-grand-ball .music-event-copy p': 'Invited to play upright bass with the jazz ensemble accompanying the Grand Ball.',
    '#music-grand-ball figcaption': 'Grand Ball · Hildale, Utah',
    '#music-tbird .music-event-meta': '<time datetime="2026-02">Feb–Mar 2026</time><span>Cedar City, Utah</span>',
    '#music-tbird h2': 'T-Bird Marching Band',
    '#music-tbird p': 'Joined as a substitute electric bassist and performed with the pep band during basketball games at the SUU arena.',
    '#music-tbird figcaption': 'T-Bird Marching Band · SUU arena',
    '#music-jazz-fest .music-event-meta': '<time datetime="2026-02-21">Feb 21, 2026</time><span>Cedar City, Utah</span>',
    '#music-jazz-fest h2': 'SUU Jazz Fest',
    '#music-jazz-fest p': 'Performed on upright bass with the SUU Jazz Big Band at the Heritage Center.',
    '#music-jazz-fest .music-watch': 'Watch the performance ↗',
    '#music-jazz-fest figcaption': 'Heritage Center · SUU Jazz Fest',
    '#music-campus-concert .music-event-meta': '<time datetime="2024-11-16">Nov 16, 2024</time><span>Wuhan, China</span>',
    '#music-campus-concert h2': 'Independent Jazz Concert',
    '#music-campus-concert .music-event-copy p': 'Produced a jazz concert at a campus café from start to finish: secured the venue, arranged music, organized rehearsals, designed and promoted the event, and led on-site execution.',
    '#music-campus-concert figcaption': 'Campus café jazz concert',
    '#music-welcome-gala .music-event-meta': '<time datetime="2024-09-15">Sep 15, 2024</time><span>Wuhan, China</span>',
    '#music-welcome-gala h2': 'Freshmen Welcome Gala',
    '#music-welcome-gala .music-event-copy p': "While serving as one of the gala's promotion leads, I also assembled the band, organized rehearsals, and performed on stage.",
    '#music-welcome-gala figcaption': 'Freshmen Welcome Gala · Wuhan Polytechnic University',
    '#music-ni-jazz-bar .music-event-meta': '<time datetime="2024-03-25">Mar 25, 2024</time><span>Wuhan, China</span>',
    '#music-ni-jazz-bar h2': 'NI Jazz Bar Jam Session',
    '#music-ni-jazz-bar p': 'Joined the jam session as a bassist.',
    '#music-ni-jazz-bar figcaption': 'NI Jazz Bar · Wuhan',
    '#music-fashion-show .music-event-meta': '<time datetime="2023-12-04">Dec 4, 2023</time><span>Wuhan, China</span>',
    '#music-fashion-show h2': 'Environmental Fashion Design Competition',
    '#music-fashion-show p': 'Rearranged "Just the Two of Us" for the warm-up performance, organized rehearsals, and designed the promotional poster.',
    '#music-fashion-show figcaption': 'Warm-up performance · Wuhan',
    '#music-study h2': 'Study',
    '#music-study-sun time': 'Sep 2025',
    '#music-study-sun p': 'Studied with SUU professor Xun Sun.',
    '#music-study-sun figcaption': 'Southern Utah University · September 2025',
    '#music-study-burns time': 'Jul 2023',
    '#music-study-burns p': 'Studied jazz bass with American bassist Daren Burns in Beijing.',
    '#music-study-burns figcaption': 'Beijing · July 2023',
    '#music-footer span': 'Mukun Sun · Music',
    '#music-footer a': 'Return home',
    '#photography-nav .brand': 'Mukun Sun · Photography',
    '#photography-nav .links': '<a href="music.html">Music</a><a href="photography.html" aria-current="page">Photography</a><a href="travel.html">Travel</a>',
    '#photography-nav .compact-nav summary': 'Sections',
    '#photography-nav .compact-links': '<a href="music.html">Music</a><a href="photography.html" aria-current="page">Photography</a><a href="travel.html">Travel</a><a href="index.html#outside-work">Return home</a>',
    '#photography-nav .back-link': '← Return home',
    '#photography-hero h1': 'Photography',
    '#photography-hero .detail-eyebrow': 'Light · Structure · Atmosphere',
    '#photography-hero .detail-deck': 'A personal sequence of architecture, landscape, and light.',
    '#photography-gallery h2': 'Selected photographs',
    '#photography-gallery .photography-intro': 'Photography is another way I study light, objects, and atmosphere.',
    '#photography-gallery .detail-media:nth-child(1) figcaption': 'Blue and concrete',
    '#photography-gallery .detail-media:nth-child(2) figcaption': 'Chongqing · Night structure',
    '#photography-gallery .detail-media:nth-child(3) figcaption': 'Walt Disney Concert Hall · Curves',
    '#photography-gallery .detail-media:nth-child(4) figcaption': 'Santa Monica · Sunset',
    '#photography-gallery .detail-media:nth-child(5) figcaption': 'Tongren · Water and paths',
    '#photography-gallery .detail-media:nth-child(6) figcaption': 'San Francisco · Boats on blue water',
    '#photography-gallery .detail-media:nth-child(7) figcaption': 'Las Vegas · The Strip',
    '#photography-footer span': 'Mukun Sun · Photography',
    '#photography-footer a': 'Return home',
    "#travel-nav .brand": "Mukun Sun · Travel",
    "#travel-nav .links": "<a href=\"music.html\">Music</a><a href=\"photography.html\">Photography</a><a href=\"travel.html\" aria-current=\"page\">Travel</a>",
    "#travel-nav .compact-nav summary": "Sections",
    "#travel-nav .compact-links": "<a href=\"music.html\">Music</a><a href=\"photography.html\">Photography</a><a href=\"travel.html\" aria-current=\"page\">Travel</a><a href=\"index.html#outside-work\">Return home</a>",
    "#travel-nav .back-link": "← Return home",
    ".travel-skip": "Skip to travel notes",
    "#travel-hero h1": "Travel",
    "#travel-hero .detail-deck": "City streets, small stops, and open country. Photo notes, one place at a time.",
    ".travel-explore-label": "Explore places",
    "#travel-cover-location": "Bryce Canyon, Utah",
    "#travel-cover-note": "A pause above the canyon.",
    ".travel-index-label": "Places",
    "#travel-place-links": "<a href=\"#travel-new-york\">New York</a><a href=\"#travel-seoul\">Seoul</a><a href=\"#travel-hong-kong\">Hong Kong</a><a href=\"#travel-los-angeles\">Los Angeles</a><a href=\"#travel-salt-lake-city\">Salt Lake City</a><a href=\"#travel-bryce-canyon\">Bryce Canyon</a><a href=\"#travel-kanab\">Kanab</a>",
    "#travel-place-select": "<option value=\"\" disabled selected>Choose a place</option><option value=\"travel-new-york\">New York</option><option value=\"travel-seoul\">Seoul</option><option value=\"travel-hong-kong\">Hong Kong</option><option value=\"travel-los-angeles\">Los Angeles</option><option value=\"travel-salt-lake-city\">Salt Lake City</option><option value=\"travel-bryce-canyon\">Bryce Canyon</option><option value=\"travel-kanab\">Kanab</option>",
    "#travel-notes-title": "More places along the way",
    "#travel-record-toggle": "View the place record",
    "#travel-notes .travel-intro": "A wider record of places visited, including the places outside these photo notes.",
    "#travel-us-title": "United States",
    "#travel-us .travel-region-copy": "<p><strong>California</strong><span>Los Angeles · San Diego · San Francisco</span></p><p><strong>Nevada</strong><span>Las Vegas</span></p><p><strong>Utah</strong><span>Cedar City · St. George · Salt Lake City · Zion N.P. · Bryce Canyon N.P. · Kanab</span></p><p><strong>New York</strong><span>New York City</span></p>",
    "#travel-china-title": "China",
    "#travel-china .travel-region-copy": "<p><strong>Municipalities &amp; regions</strong><span>Beijing · Shanghai · Hong Kong · Chongqing</span></p><p><strong>Guangdong</strong><span>Guangzhou · Shenzhen</span></p><p><strong>Hubei</strong><span>Wuhan · Xianning</span></p><p><strong>Henan</strong><span>Shangqiu · Zhengzhou · Kaifeng</span></p><p><strong>Jiangsu</strong><span>Suzhou · Lake Taihu</span></p><p><strong>Guizhou</strong><span>Guiyang · Tongren</span></p><p><strong>Sichuan</strong><span>Chengdu</span></p>",
    "#travel-korea-title": "South Korea",
    "#travel-korea .travel-region-copy": "<p><strong>Seoul</strong><span>City streets and everyday stops</span></p>",
    "#travel-footer span": "Mukun Sun · Travel",
    "#travel-footer .photography-link": "Explore Photography",
    "#travel-footer .return-home": "Return home",
    "#travel-new-york-title": "New York",
    "#travel-new-york .travel-context": "United States",
    "#travel-new-york .travel-observation": "A bridge between brick buildings, food carts on busy corners, and the skyline across the water.",
    "#travel-photo-ny-bridge figcaption": "Manhattan Bridge, at dusk",
    "#travel-photo-ny-cart figcaption": "A stop at the street corner",
    "#travel-photo-ny-waterfront figcaption": "The city across the water",
    "#travel-photo-ny-times-square figcaption": "Times Square, after dark",
    "#travel-seoul-title": "Seoul",
    "#travel-seoul .travel-context": "South Korea",
    "#travel-seoul .travel-observation": "Signs stack above the sidewalk. The small stops are at street level: an alley, a bowl of noodles, a music-bar door.",
    "#travel-photo-seoul-street figcaption": "At street level",
    "#travel-photo-seoul-alley figcaption": "A turn into the alley",
    "#travel-photo-seoul-noodles figcaption": "Noodles and a dumpling",
    "#travel-photo-seoul-music figcaption": "Music, just off the street",
    "#travel-hong-kong-title": "Hong Kong",
    "#travel-hong-kong .travel-context": "China",
    "#travel-hong-kong .travel-observation": "Buses and shopfronts fill the streets. The waterfront leaves a little more room around the skyline.",
    "#travel-photo-hk-street figcaption": "Between the towers",
    "#travel-photo-hk-shopfronts figcaption": "A street full of signs",
    "#travel-photo-hk-wheel figcaption": "By the harbor, at dusk",
    "#travel-photo-hk-waterfront figcaption": "Last light on the waterfront",
    "#travel-los-angeles-title": "Los Angeles",
    "#travel-los-angeles .travel-context": "Santa Monica, California",
    "#travel-los-angeles .travel-observation": "An open beach, an empty swing set, and the busy entrance to the pier.",
    "#travel-photo-la-shoreline figcaption": "Along the Pacific",
    "#travel-photo-la-swings figcaption": "Swings and a distant Ferris wheel",
    "#travel-photo-la-pier figcaption": "At the pier entrance",
    "#travel-salt-lake-city-title": "Salt Lake City",
    "#travel-salt-lake-city .travel-context": "Utah, United States",
    "#travel-salt-lake-city .travel-observation": "Campus streets, classical facades, and the approach to the capitol: a few frames from the road.",
    "#travel-photo-slc-capitol figcaption": "The capitol approach",
    "#travel-photo-slc-road figcaption": "From the road",
    "#travel-photo-slc-columns figcaption": "Columns and light",
    "#travel-bryce-canyon-title": "Bryce Canyon",
    "#travel-bryce-canyon .travel-context": "Utah, United States",
    "#travel-bryce-canyon .travel-observation": "The wide view breaks into individual hoodoos, pine trees, and a path along the rock.",
    "#travel-photo-bryce-amphitheater figcaption": "The amphitheater",
    "#travel-photo-bryce-spires figcaption": "Looking a little closer",
    "#travel-photo-bryce-trail figcaption": "A path along the rock",
    "#travel-kanab-title": "Kanab",
    "#travel-kanab .travel-context": "Utah, United States",
    "#travel-kanab .travel-observation": "Gardens, woodwork, and red rock beyond the window.",
    "#travel-photo-kanab-garden figcaption": "A garden in the red-rock country",
    "#travel-photo-kanab-window figcaption": "The view outside",
    "#travel-photo-kanab-horse figcaption": "Woodwork in the sun",
    '#experience .stitle': 'Work Experience',
    '#experience .experience-row--suu-tutoring .experience-company': 'SUU - Tutoring Center',
    '#experience .experience-row--suu-tutoring .experience-role': "Lead Marketing and Media",
    '#experience .experience-row--vertex .experience-company': 'Vertex Marketing',
    '#experience .experience-row--vertex .experience-role': 'Reddit Community Operations Intern',
    '#experience .experience-row--vertex .experience-dates': "Jun 2026 - Aug 2026 · Shenzhen, China",
    "#experience .experience-row--vertex .experience-responsibility": "I managed content and engagement across 5 Reddit accounts and 15+ communities, adapting posts to each subreddit's rules and audience language. I tracked impressions, engagement, and audience geography.",
    '#experience .experience-row--xinyuyou .experience-company': 'YUYO INNOVATIONS LLC',
    '#experience .experience-row--xinyuyou .experience-role': 'Influencer Marketing Intern',
    '#experience .experience-row--xinyuyou .experience-dates': 'Jun 2025 - Aug 2025 · Shenzhen, China',
    "#experience .experience-row--xinyuyou .experience-responsibility": "I ran Instagram creator outreach for Pawreto across the U.S. and Canada, managing up to 14 collaborations at once. I reviewed 20+ creator videos for paid partnerships and used reach, engagement, and cost per result to refine screening by product line.",
    '#experience .experience-row--xinyuyou .experience-proofline': "<strong>476</strong> creators contacted · <strong>45</strong> collaborations · <strong>8</strong> paid partnerships",
    '#experience .experience-row--vertex .experience-proofline': "<strong>793K</strong> views · <strong>3,548</strong> upvotes · <strong>406K</strong> top-post views",
    '#experience .experience-row--suu-tutoring .experience-link': 'View Tutoring Center work <span aria-hidden="true">→</span>',
    '#experience .experience-row--vertex .experience-link': 'Explore community operations <span aria-hidden="true">→</span>',
    '#experience .experience-row--xinyuyou .experience-link': 'Explore creator partnerships <span aria-hidden="true">→</span>',
    '#vertex-hero': `<h1>Community work for brands going global.</h1>
      <p class="hero-deck">Community research, native English content, and performance analysis across 15+ Reddit communities.</p>
      <p class="hero-meta">Vertex Marketing · Reddit Community Operations Intern<br>Jun 2026 - Aug 2026 · Shenzhen, China</p>
      <p class="hero-evidence"><strong>793K views</strong> across 15 posts with visible view data.<br><a href="#vertex-evidence">Explore the results and sample scope →</a></p>`,
    '#vertex-context': `<h2 id="vertex-context-title">Context</h2>
      <div class="section-copy">
        <p>Over the past decade, "Made in China" has been turning into "brands from China." More and more Chinese companies are building sustainable brand equity overseas, and communities are where a brand earns the trust of real users. People discuss products, share experiences, and shape each other's decisions there in ways no ad campaign can replace.</p>
        <p>I joined a full-service marketing agency serving leading Chinese consumer-technology brands expanding globally. My account-operations team was the foundation of that work: we built, ran, and kept healthy the community content assets behind every campaign. It was my first look at the whole chain, from a brand's overseas goals to community content on the ground, and user feedback flowing back into strategy.</p>
      </div>`,
    '#vertex-scope': `<h2 id="vertex-scope-title">What I did</h2>
      <div class="section-copy">
        <p>My work ran across content strategy, audience operations, and data. I ran community entry strategies for brand projects, studying each community's rules, tone, and sentiment before designing an account's positioning and content approach. At peak I managed 18 account onboarding cycles in parallel and kept every project on schedule.</p>
        <p>Beyond client projects, I maintained a content matrix spanning 15+ vertical communities, from consumer tech and smart home to gaming, finance, food &amp; drink, parenting, mental health, and careers. Each community has its own rules and preferences: finance wants precision, lifestyle wants warmth, parenting wants genuine empathy. The core skill is not writing English; it's speaking the way each audience speaks.</p>
      </div>`,
    '#vertex-approach': `<h2 id="vertex-approach-title">How I worked</h2>
      <div class="section-copy">
        <p>I treated every community as its own audience. Before writing anything, I read the subreddit's rules and the posts already doing well, so my content added to the conversation instead of cluttering it. I wrote native English for US-based audiences and kept adjusting it: reading user sentiment, following discussion trends, and managing the safety boundaries of brand mentions, staying brand-friendly without inviting negative engagement. When the platform's rules or algorithm shifted, I adapted the content and the timing.</p>
      </div>`,
    '#vertex-data': `<h2 id="vertex-data-title">Data</h2>
      <div class="section-copy">
        <p>I kept a data record for everything I published: impressions, upvotes, comments, upvote ratio, and audience geography. I also completed asset audits for 5 representative accounts, covering positioning, content structure, and top-performing posts. Those numbers became a verifiable way to evaluate my work, and they taught me to let data, not instinct, decide what to publish next.</p>
      </div>`,
    '#vertex-tooling': `<h2 id="vertex-tooling-title">Building tools</h2>
      <div class="section-copy">
        <p>Repetition pushed me to build. I built an AI-assisted content workflow covering ideation, drafting, and quality checks that cut drafting time by roughly 40%, while baking in checks for naturalness, factual grounding, and brand boundaries. I presented the workflow's design and usage to company leadership and the AI engineering team, and the optimization was approved and is now being piloted. I also put together a daily work-summary dashboard that turned real content-performance data into something measurable.</p>
      </div>`,
    '#vertex-evidence': `<h2 id="vertex-evidence-title">Numbers</h2>
      <div class="section-copy">
        <table class="evidence-table"><tbody>
          <tr><th scope="row">Accounts</th><td><strong>5</strong> accounts</td></tr>
          <tr><th scope="row">Account history</th><td><strong>15,433</strong> cumulative Karma</td></tr>
          <tr><th scope="row">Contributions</th><td><strong>472</strong> cumulative contributions</td></tr>
          <tr><th scope="row">Visible views</th><td><strong>793K</strong> views across 15 view-visible posts</td></tr>
          <tr><th scope="row">Engagement</th><td><strong>3,548</strong> upvotes and <strong>482</strong> comments across 16 posts</td></tr>
          <tr><th scope="row">Single-post peak</th><td><strong>406K</strong> views / <strong>891</strong> upvotes / <strong>90</strong> comments / <strong>100%</strong> upvote ratio</td></tr>
          <tr><th scope="row">Audience</th><td><strong>91.7%</strong> highest observed U.S. audience share</td></tr>
          <tr><th scope="row">Drafting speed</th><td>About <strong>40%</strong> faster with the AI-assisted workflow</td></tr>
          <tr><th scope="row">Community coverage</th><td>At least <strong>15</strong> communities</td></tr>
        </tbody></table>
        <p class="evidence-note">Every deliverable was on time, with zero major content violations and no account assets lost.</p>
      </div>`,
    '#vertex-community': `<h2 id="vertex-community-title">Community</h2>
      <div class="section-copy">
        <p>The work spans broad-interest and vertical communities. I adapted research, content, and interaction to each subreddit's rules and audience language, and took part in the early setup of an official brand community from zero.</p>
        <ul class="community-list" aria-label="Community themes"><li>Consumer technology</li><li>Smart home</li><li>Gaming</li><li>Programming</li><li>Finance</li><li>Food &amp; drink</li><li>Parenting</li><li>Mental health</li><li>Relationships</li><li>Careers</li></ul>
      </div>`,
    '#projects .stitle': 'Projects',
    '#projects .section-intro': "Data analysis, an AI tool in development, and selected campaign, event, and visual work.",
    '#projects .project-row--campus .project-copy strong': "Campus Welcome &amp; New Year Events",
    '#projects .project-row--campus .project-copy span': "Led a 22-person team planning and publishing social content. Top-performing event posts reached 8,000+ people, with up to 19,000 impressions.",
    '#projects .project-row--campus .project-action': 'View project <span aria-hidden="true">→</span>',
    '#projects .project-row--hotel .project-copy strong': 'Hotel × Jazz Brand Event',
    '#projects .project-row--hotel .project-copy span': 'Event concept, partner coordination, WeChat promotion, and visual identity for a hotel × jazz collaboration.',
    '#projects .project-row--hotel .project-action': 'View project <span aria-hidden="true">→</span>',
    '#projects .project-row--visual .project-copy strong': 'Selected Visual Work',
    '#projects .project-row--visual .project-copy span': 'A selected archive of posters, print design, event visuals, and photography.',
    '#projects .project-row--visual .project-action': 'View project <span aria-hidden="true">→</span>',
    '#edu .stitle': 'Education',
    '#edu .edu-entry:nth-child(1) .edu-school': 'Southern Utah University',
    '#edu .edu-entry:nth-child(1) .edu-dates': "Aug 2027",
    '#edu .edu-entry:nth-child(1) .edu-degree': 'B.S. in Strategic Communication',
    '#edu .edu-entry:nth-child(1) .edu-secondary': 'Minor · Business Analytics',
    "#edu .edu-coursework": "Relevant coursework: Social Media Strategies, Strategic Campaigns, Data Analytics, and Data Management.",
    '#outside-work .stitle': 'Outside Work',
    '#outside-work .section-intro': 'Music, photography, and travel shape how I pay attention to people and atmosphere.',
    '#outside-work .outside-card:nth-child(1) strong': 'Music',
    '#outside-work .outside-card:nth-child(1) p': 'Upright and electric bass performance, ensemble work, and the planning behind live events.',
    '#outside-work .outside-card:nth-child(2) strong': 'Photography',
    '#outside-work .outside-card:nth-child(2) p': 'Small studies in performance, objects, light, and atmosphere.',
    '#outside-work .outside-card:nth-child(3) strong': 'Travel',
    '#outside-work .outside-card:nth-child(3) p': 'Notes from cities and landscapes that sharpen how I notice culture, rhythm, and everyday detail.',
    '#contact h2': 'Get in touch.',
    '#contact .contact-intro': 'You can reach me by email or LinkedIn.',
    '#contact .contact-action:nth-child(1) .contact-label': 'Email Me',
    '#contact .contact-action:nth-child(2) .contact-label': 'LinkedIn',
    '#contact .sign': '— Mukun Sun / 孙慕坤',
    '#site-footer span:first-child': '© 2026 Mukun Sun',
    '#vertex-footer span:first-child': 'Mukun Sun · Vertex Marketing',
    '#vertex-footer span:last-child': 'Internship · Jun 2026 - Aug 2026',
    '#xinyuyou-nav .brand': 'Mukun Sun · YUYO INNOVATIONS',
    '#xinyuyou-nav .links': '<a href="#xinyuyou-context">Context</a><a href="#xinyuyou-scope">Work</a><a href="#xinyuyou-approach">Approach</a><a href="#xinyuyou-projects">Projects</a><a href="#xinyuyou-evidence">Numbers</a>',
    '#xinyuyou-nav .compact-nav summary': 'Sections',
    '#xinyuyou-nav .compact-links': '<a href="#xinyuyou-context">Context</a><a href="#xinyuyou-scope">Work</a><a href="#xinyuyou-approach">Approach</a><a href="#xinyuyou-projects">Projects</a><a href="#xinyuyou-evidence">Numbers</a><a href="../index.html#experience">Portfolio index</a>',
    '#xinyuyou-nav .back-link': '← Portfolio index',
    '#xinyuyou-hero': `<h1>Influencer marketing for a pet brand going global.</h1>
      <div class="detail-hero-copy">
        <p class="detail-eyebrow">YUYO INNOVATIONS LLC · Overseas Influencer Marketing</p>
        <p class="detail-deck">An influencer marketing internship at YUYO INNOVATIONS LLC, the company behind the pet-safety-gate brand Pawreto: finding, negotiating with, and running creator partnerships across the US and Canada, from first outreach to published content.</p>
        <p class="detail-meta">Influencer Marketing Intern · Jun–Aug 2025 · Shenzhen, China</p>
      </div>`,
    '#xinyuyou-context': `<h2 id="xinyuyou-context-title">Context</h2>
      <div class="detail-section-copy">
        <p>Chinese supply chains turned pet products into a fast-growing export category, but exporting products and building a brand are different jobs. On platforms like Instagram and TikTok, creators are the most direct bridge between a brand and its customers: they show products in real homes, in everyday language, in ways advertising cannot. That is the trust gap influencer marketing exists to close.</p>
        <p>I joined YUYO INNOVATIONS LLC, a pet-product brand going global under the name Pawreto, which makes safety gates for dogs and cats and sells through Amazon in the United States and Canada. My team ran the front end of the company's growth engine — finding the right creators, building the relationships, and making sure every partnership delivered content the brand could stand behind.</p>
      </div>`,
    '#xinyuyou-scope': `<h2 id="xinyuyou-scope-title">What I did</h2>
      <div class="detail-section-copy">
        <p>Over the summer I worked across the whole arc of influencer marketing, from sourcing to measurement. I built and ran a scaled outreach system for US and Canadian creators on Instagram, reaching 476 influencers and closing 45 collaborations across gifted, affiliate, and paid models. I managed 8 paid partnerships from rate negotiation and creator evaluation through contracts and payment.</p>
        <p>As the work scaled, I managed up to 14 collaborations in parallel and reviewed the content creators produced, checking drafts against product selling points, giving revision feedback, and managing publication. The work spanned both the dog-gate and cat-gate product lines, each with its own audience and content requirements.</p>
      </div>`,
    '#xinyuyou-approach': `<h2 id="xinyuyou-approach-title">How I worked</h2>
      <div class="detail-section-copy">
        <p>Data shaped every decision. I tracked published reach, engagement, and cost per result, and used it to evaluate creators beyond follower counts: one mid-size creator's post reached 545,000 views at a cost per thousand under one dollar, more than ten times the reach of another partnership at a fraction of the cost. Cases like that taught me to weigh content fit, audience overlap, and past performance over follower numbers alone.</p>
        <p>I also adjusted strategy product by product. The cat-gate line needed a different creator profile than the dog-gate line, so I redefined screening criteria, outreach messages, and target accounts based on what each product's content actually required.</p>
      </div>`,
    '#xinyuyou-projects': `<h2 id="xinyuyou-projects-title">Projects</h2>
      <div class="detail-section-copy">
        <p>Beyond day-to-day partnerships, I contributed to two larger initiatives. I helped run the Amazon Installation Video UGC project, consolidating shoot requirements, writing and refining creator briefs, coordinating scope and timelines with an external production partner, and aligning product, marketing, and creator teams. I also took part in the Babelio Safety Month campaign from kickoff through creator selection, content review, and results reporting, and supported a social-media giveaway for the brand.</p>
      </div>`,
    '#xinyuyou-evidence': `<h2 id="xinyuyou-evidence-title">Numbers</h2>
      <div class="detail-section-copy">
        <table class="evidence-table"><tbody>
          <tr><th scope="row">Creators reached</th><td><strong>476</strong> influencers across the US &amp; Canada, Instagram-first</td></tr>
          <tr><th scope="row">Collaborations</th><td><strong>45</strong> across gifted, affiliate, and paid models</td></tr>
          <tr><th scope="row">Paid collaborations</th><td><strong>8</strong>, managed end to end</td></tr>
          <tr><th scope="row">Creator videos</th><td><strong>20+</strong> reviewed against product selling points and publication timelines</td></tr>
          <tr><th scope="row">Peak outreach</th><td><strong>50</strong> creators in a single day</td></tr>
          <tr><th scope="row">Parallel management</th><td><strong>14</strong> collaborations at peak</td></tr>
          <tr><th scope="row">Single-post reach</th><td><strong>545K</strong> views at a <strong>$0.83</strong> CPM, mid-size creator</td></tr>
          <tr><th scope="row">Product coverage</th><td><strong>7</strong> core products across dog and cat safety gates</td></tr>
        </tbody></table>
        <p class="evidence-note">Every collaboration was tracked from first contact to payment, with no major errors and no missed deliverables.</p>
      </div>`,
    '#xinyuyou-footer span': 'Mukun Sun · YUYO INNOVATIONS',
    '#xinyuyou-footer a': 'Return to internship',
  },
};

const zh = {
  title: '孙慕坤｜传播、社群与音乐',
  description: "孙慕坤的营销传播作品集：校园推广、创作者合作、数据分析与开发中的 AI 工具。南犹他大学战略传播专业，辅修商业分析，预计 2027 年 8 月毕业。",
  metadata: {
    home: {
      title: '孙慕坤｜传播、社群与音乐',
      description: "孙慕坤的营销传播作品集：校园推广、创作者合作、数据分析与开发中的 AI 工具。南犹他大学战略传播专业，辅修商业分析，预计 2027 年 8 月毕业。",
      imageAlt: 'Mukun Sun | 传播、社群与音乐',
    },
    vertex: {
      title: 'Reddit 社群运营 | 孙慕坤',
      description: '孙慕坤在 Vertex Marketing 的 Reddit 社群运营实习：社区进入策略、原生英文内容与数据驱动迭代，覆盖 15+ 社区，服务中国品牌出海。',
    },
    xinyuyou: {
      title: '达人营销实习｜孙慕坤',
      description: '孙慕坤在新昱佑（YUYO INNOVATIONS LLC）的海外达人营销实习：面向美加市场的创作者开发、合作运营与数据评估，服务中国宠物品牌出海。',
    },
    teaching: {
      title: "口译与英语写作助教｜孙慕坤",
      description: "孙慕坤为 Sharon Lyman 教授在武汉开展的 SUU 英语写作课程提供口译与教学支持，并用 Excel 整理课程记录与成绩。",
    },
    campus: {
      title: '校园整合传播｜孙慕坤',
      description: '面向校园迎新与新年活动的线上线下宣传协调项目。',
    },
    hotel: {
      title: '酒店 × 爵士｜孙慕坤',
      description: '一场酒店与爵士合作活动的概念策划、合作方协调、微信推广与视觉识别。',
    },
    visual: {
      title: '视觉作品精选｜孙慕坤',
      description: '孙慕坤的海报、印刷设计、活动视觉与摄影作品精选。',
    },
    music: {
      title: '音乐｜孙慕坤',
      description: '孙慕坤的低音提琴与电贝斯演出、音乐项目及学习经历。',
    },
    photography: {
      title: '摄影｜孙慕坤',
      description: '孙慕坤围绕光线、结构、风景与氛围创作的原创摄影。',
    },
    travel: {
      title: '旅行｜孙慕坤',
      description: '孙慕坤的旅行照片记录：纽约、首尔、香港与美国西部的街头氛围、日常细节和开阔风景。',
    },
  },
  navLabels: { home: '主导航', vertex: '项目导航', teaching: '实习导航', campus: '项目导航', hotel: '项目导航', visual: '视觉作品导航', music: '音乐导航', photography: '摄影导航', travel: '旅行导航', xinyuyou: '实习导航' },
  attributes: {
    '#nav .lang-switch': { 'aria-label': '语言' },
    '#nav .compact-nav summary': { 'aria-label': '打开章节导航' },
    '#nav .compact-links': { 'aria-label': '章节导航' },
    '#experience .experience-row--vertex .experience-media img': { alt: 'Vertex Marketing 深圳办公空间的一角' },
    '#projects .project-row--campus img': { alt: '大型校园晚会观众面向灯光舞台' },
    '#projects .project-row--hotel img': { alt: '爵士乐手在酒店演出，旁边摆放着低音提琴' },
    '#projects .project-row--visual img': { alt: 'SUU 学习辅导中心文字海报：Stop working harder. Start working smarter，以红色突出 smarter' },
    '#outside-work .outside-card:nth-child(1) img': { alt: '孙慕坤在 SUU Jazz Fest 舞台上演奏低音提琴' },
    '#outside-work .outside-card:nth-child(2) img': { alt: '华特·迪士尼音乐厅的金属曲面建筑' },
    '#outside-work .outside-card:nth-child(3) img': { alt: '午后暖光下的布莱斯峡谷露天剧场' },
    '#vertex-nav .lang-switch': { 'aria-label': '语言' },
    '#vertex-nav .compact-nav summary': { 'aria-label': '打开项目导航' },
    '#vertex-nav .compact-links': { 'aria-label': '项目章节' },
    '#teaching-nav .lang-switch': { 'aria-label': '语言' },
    '#teaching-nav .compact-nav summary': { 'aria-label': '打开实习导航' },
    '#teaching-nav .compact-links': { 'aria-label': '实习章节' },
    '#xinyuyou-nav .lang-switch': { 'aria-label': '语言' },
    '#xinyuyou-nav .compact-nav summary': { 'aria-label': '打开实习导航' },
    '#xinyuyou-nav .compact-links': { 'aria-label': '实习章节' },
    '#teaching-media .detail-media:nth-child(1) img': { alt: 'SUU 教师在武汉讲授英语写作课程' },
    '#teaching-media .detail-media:nth-child(2) img': { alt: '孙慕坤与 SUU 教师在教学阶段结束后合影' },
    '#teaching-dialog': { 'aria-label': '放大的课堂图片' },
    '#teaching-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#campus-nav .lang-switch': { 'aria-label': '语言' },
    '#campus-nav .compact-nav summary': { 'aria-label': '打开项目导航' },
    '#campus-nav .compact-links': { 'aria-label': '项目章节' },
    '#campus-media img': { alt: '大型校园晚会观众面向灯光舞台' },
    '#campus-dialog': { 'aria-label': '放大的项目图片' },
    '#campus-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#hotel-nav .lang-switch': { 'aria-label': '语言' },
    '#hotel-nav .compact-nav summary': { 'aria-label': '打开项目导航' },
    '#hotel-nav .compact-links': { 'aria-label': '项目章节' },
    '#hotel-media .detail-media:nth-child(1) img': { alt: '酒店 × 爵士活动全景，画面包含演出与乐器' },
    '#hotel-media .detail-media:nth-child(2) img': { alt: '酒店 × 爵士活动的观众与演出区域' },
    '#hotel-dialog': { 'aria-label': '放大的项目图片' },
    '#hotel-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#visual-nav .lang-switch': { 'aria-label': '语言' },
    '#visual-nav .compact-nav summary': { 'aria-label': '打开视觉作品导航' },
    '#visual-nav .compact-links': { 'aria-label': '视觉作品章节' },
    '#visual-hotone-main img': { alt: 'HOTONE Ampero II Stomp 十周年产品海报' },
    '#visual-hotone-pedal img': { alt: 'HOTONE Ampero II Stomp 产品特写海报' },
    '#visual-jazz-night img': { alt: '洋红与深蓝配色的海岸线 JAZZ NIGHT 演出海报' },
    '#visual-jazz-winter img': { alt: '为酒店爵士演出设计的冬日爵士主视觉海报' },
    '#visual-museum img': { alt: '武汉博物馆国际博物馆日活动 Banner' },
    '#visual-finals img': { alt: 'SUU 学习辅导中心 Finals Fuel Week 概念海报' },
    '#visual-dialog': { 'aria-label': '放大的视觉作品' },
    '#visual-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#music-nav .lang-switch': { 'aria-label': '语言' },
    '#music-nav .compact-nav summary': { 'aria-label': '打开音乐导航' },
    '#music-nav .compact-links': { 'aria-label': '音乐章节' },
    '#music-intro .music-lead img': { alt: '孙慕坤在 SUU Jazz Fest 舞台上演奏低音提琴' },
    '#music-artist-finalist img': { alt: '孙慕坤与 SUU International Student Artist 演出的乐队成员' },
    '#music-student-center img': { alt: 'SUU 爵士大乐队在 Student Center 演出' },
    '#music-grand-ball img': { alt: '孙慕坤与 Hildale Grand Ball 爵士乐队成员' },
    '#music-tbird img': { alt: '孙慕坤身穿 T-Bird 队服在 SUU 体育馆篮球比赛现场' },
    '#music-jazz-fest img': { alt: '孙慕坤在 SUU Jazz Fest 舞台上演奏低音提琴' },
    '#music-campus-concert img': { alt: '在自主组织的校内爵士音乐会现场合影的乐手' },
    '#music-welcome-gala img': { alt: '武汉轻工大学迎新晚会的乐队成员' },
    '#music-ni-jazz-bar img': { alt: '孙慕坤在 NI Jazz Bar Jam Session 中演奏电贝斯' },
    '#music-fashion-show img': { alt: '乐队在环保服装设计大赛上演出' },
    '#music-study-sun img': { alt: '孙慕坤与 SUU 教授孙逊老师合影' },
    '#music-study-burns img': { alt: '孙慕坤与爵士贝斯手 Daren Burns 在北京合影' },
    '#music-dialog': { 'aria-label': '放大的音乐图片' },
    '#music-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#photography-nav .lang-switch': { 'aria-label': '语言' },
    '#photography-nav .compact-nav summary': { 'aria-label': '打开摄影导航' },
    '#photography-nav .compact-links': { 'aria-label': '摄影章节' },
    '#photography-gallery .detail-media:nth-child(1) img': { alt: '蓝天下的白色住宅建筑' },
    '#photography-gallery .detail-media:nth-child(2) img': { alt: '重庆夜色中亮起的桥梁结构' },
    '#photography-gallery .detail-media:nth-child(3) img': { alt: '华特·迪士尼音乐厅的金属曲面建筑' },
    '#photography-gallery .detail-media:nth-child(4) img': { alt: '圣莫尼卡海滩日落中飞过的海鸟' },
    '#photography-gallery .detail-media:nth-child(5) img': { alt: '铜仁绿意环绕的水景台地与步道' },
    '#photography-gallery .detail-media:nth-child(6) img': { alt: '停在蓝色水面上的小船' },
    '#photography-gallery .detail-media:nth-child(7) img': { alt: '从拉斯维加斯大道望向夜色中的拉斯维加斯大道区' },
    '#photography-dialog': { 'aria-label': '放大的摄影作品' },
    '#photography-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    '#travel-nav .lang-switch': { 'aria-label': '语言' },
    '#travel-nav .compact-nav summary': { 'aria-label': '打开旅行导航' },
    '#travel-nav .compact-links': { 'aria-label': '旅行章节' },
    '#travel-dialog': { 'aria-label': '放大的旅行图片' },
    '#travel-dialog .dialog-close': { 'aria-label': '关闭图片', 'title': '关闭（Esc）' },
    "#travel-places": {"aria-label": "照片记录中的地点"},
    "#travel-place-select": {"aria-label": "选择一个地点"},
    "#travel-cover img": {"alt": "布莱斯峡谷上方，一人背对镜头坐在木制长椅上"},
    "#travel-photo-ny-bridge img": {"alt": "傍晚的纽约街道，砖楼之间露出曼哈顿大桥"},
    "#travel-photo-ny-cart img": {"alt": "纽约繁忙人行道上，撑着鲜亮遮阳伞的餐车"},
    "#travel-photo-ny-waterfront img": {"alt": "隔着蓝色水面望向曼哈顿下城天际线"},
    "#travel-photo-ny-times-square img": {"alt": "夜晚时代广场的明亮广告牌与人群"},
    "#travel-photo-seoul-street img": {"alt": "首尔街道上的店铺招牌与黄色巴士"},
    "#travel-photo-seoul-alley img": {"alt": "首尔小巷里的绿植和竖排店铺招牌"},
    "#travel-photo-seoul-noodles img": {"alt": "铺着鸡蛋与黄瓜的面，旁边放着一只饺子"},
    "#travel-photo-seoul-music img": {"alt": "带着吉他形霓虹灯的音乐酒吧入口"},
    "#travel-photo-hk-street img": {"alt": "香港高楼之间的街道与双层巴士"},
    "#travel-photo-hk-shopfronts img": {"alt": "香港重庆大厦前的店铺招牌与行人"},
    "#travel-photo-hk-wheel img": {"alt": "黄昏里的摩天轮和香港天际线"},
    "#travel-photo-hk-waterfront img": {"alt": "香港海港、亮起的楼宇和海边步道"},
    "#travel-photo-la-shoreline img": {"alt": "圣莫尼卡海岸上的人们，远处是山脉"},
    "#travel-photo-la-swings img": {"alt": "空着的沙滩秋千，远处是圣莫尼卡码头的游乐设施"},
    "#travel-photo-la-pier img": {"alt": "圣莫尼卡码头入口旁的人群与飞鸟"},
    "#travel-photo-slc-capitol img": {"alt": "盐湖城的犹他州议会大厦与楼前步道"},
    "#travel-photo-slc-road img": {"alt": "从车窗里看到的盐湖城校园街道"},
    "#travel-photo-slc-columns img": {"alt": "带有廊柱和台阶的古典石质建筑"},
    "#travel-photo-bryce-amphitheater img": {"alt": "蓝天下，布莱斯峡谷里成片的橙色石柱"},
    "#travel-photo-bryce-spires img": {"alt": "深蓝色天空下，布莱斯峡谷的两根高耸石柱"},
    "#travel-photo-bryce-trail img": {"alt": "阳光下的步道、松树与布莱斯峡谷的岩石"},
    "#travel-photo-kanab-garden img": {"alt": "卡纳布的花园庭院、树木与远处红岩"},
    "#travel-photo-kanab-window img": {"alt": "门框里露出的卡纳布红岩与蓝天"},
    "#travel-photo-kanab-horse img": {"alt": "花园植物旁，阳光照着步道上的木马"},
  },
  alts: {
    'work-smarter.webp': 'SUU 学习辅导中心文字海报：Stop working harder. Start working smarter，以红色突出 smarter',
    'drop-in-guide.webp': '随到随学辅导签到指引，以三张便签说明排队、选择选项和等待辅导员的步骤',
    'retrieval-practice.webp': '橙色与奶油色的检索练习长图，以插画卡片介绍自测、写问题和记忆卡片',
    'study-schedule.webp': '学习计划长图，将六天备考步骤排成带手绘学习插画的时间表',
    'heritage-cover.webp': '西班牙裔传统月人物专题封面，以蓝色飘带介绍来自危地马拉的 Hermani Estrada',
    'heritage-journey.webp': '英语与西班牙语学业经历文字页，以蓝色飘带和纸张纹理排版，没有人像',
    'heritage-quote.webp': 'Hermani 关于帮助学生的英语与西班牙语寄语，四周以蓝色飘带呼应系列视觉',
    'portrait.jpg': '孙慕坤 Mukun Sun 肖像照',
    'jazz_winter.jpg': '为酒店爵士演出设计的冬日爵士主视觉海报',
    'hotone_main.jpg': 'HOTONE Ampero II Stomp 十周年产品海报',
    'hotone_guitar.jpg': '电吉他与效果器构成的 HOTONE 产品海报',
    'hotone_pedal.jpg': 'HOTONE Ampero II Stomp 产品特写海报',
    'jazz_coast_a.png': '洋红与深蓝配色的海岸线 JAZZ NIGHT 演出海报',
    'jazz_coast_b.png': '暖橙与暗红配色的海岸线 JAZZ NIGHT 海报变体',
            'banner_museum.png': '武汉博物馆国际博物馆日活动 Banner',
    'building.webp': '晴朗蓝天下的白色住宅建筑',
    'chongqing.webp': '重庆夜色中被灯光照亮的桥梁结构',
    'santa_monica_beach.webp': '圣莫尼卡海滩日落前飞过的海鸟',
    'tongren.webp': '铜仁绿意环绕的水景台地与步道',
    'walter_disney.webp': '华特·迪士尼音乐厅的金属曲面建筑',
  },
  copy: {
    "#teaching-nav .brand": "孙慕坤 · 口译与教学",
    '#teaching-nav .links': '<a href="#teaching-context">背景</a><a href="#teaching-classroom">课堂</a><a href="#teaching-operations">课程运营</a><a href="#teaching-bridge">文化桥梁</a><a href="#teaching-media">现场</a>',
    '#teaching-nav .compact-nav summary': '章节',
    '#teaching-nav .compact-links': '<a href="#teaching-context">背景</a><a href="#teaching-classroom">课堂</a><a href="#teaching-operations">课程运营</a><a href="#teaching-bridge">文化桥梁</a><a href="#teaching-media">现场</a><a href="../index.html#experience">返回作品集</a>',
    '#teaching-nav .back-link': '← 返回作品集',
    "#teaching-hero h1": "口译与英语写作助教",
    '#teaching-hero .detail-eyebrow': '南犹他大学 · 实习',
    "#teaching-hero .detail-deck": "为 SUU 在武汉开展的英语写作课程提供双语课堂支持，并用 Excel 整理 200 多名学生的课程记录。",
    '#teaching-hero .detail-meta': '2026 年 5 月 · 中国武汉',
    '#teaching-context h2': '角色与背景',
    "#teaching-context p": "2026 年 5 月，我为 Sharon Lyman 教授在武汉轻工大学开展的南犹他大学英语写作课程担任口译与助教。课程面向 200 多名学生，我负责课堂沟通支持，并整理课程记录与成绩。",
    '#teaching-classroom h2': '课堂支持',
    '#teaching-classroom p': '我提供中英双语支持，并在教授与学生之间担任口译：帮学生理解教授，也帮教授理解中国课堂的沟通方式。由于学生英语水平跨度很大，我会针对不同水平调整讲解与反馈。',
    '#teaching-operations h2': '课程运营',
    "#teaching-operations p": "我使用 Excel 整理 200 多名学生的课程记录与成绩，管理考勤，按教授的评分标准批改作业并给出书面反馈，制作期末成绩表与课程完成情况报告。",
    '#teaching-bridge h2': '文化桥梁',
    "#teaching-bridge p": "在中英文之间传递信息，让我学会放慢速度，确认双方实际理解了什么。遇到直译无法传达的语境时，我会先多问一个问题，再作解释。这份工作既需要翻译，也需要认真听取双方的意思。",
    '#teaching-media h2': '课堂现场',
    '#teaching-media .detail-media:nth-child(1) figcaption': '英语写作课程 · 武汉',
    '#teaching-media .detail-media:nth-child(2) figcaption': '教学阶段结束后 · 2026 年 5 月',
    "#teaching-footer span": "孙慕坤 · 口译与教学",
    '#teaching-footer a': "返回工作经历",
    '#nav .brand': '孙慕坤',
    '#nav .links': '<a href="#experience">工作</a><a href="#outside-work">工作之外</a><a href="#contact">联系</a>',
    '#nav .compact-nav summary': '章节',
    '#nav .compact-links': '<a href="#experience">工作</a><a href="#outside-work">工作之外</a><a href="#contact">联系</a>',
    '.hero h1': '孙慕坤',
    '.hero .role': '营销传播',
    '.hero-description': '我制作社交内容、协调传播活动，并根据受众研究提出具体建议。',
    '.hero-education': '南犹他大学战略传播专业，预计于 2027 年 8 月毕业',
    '.hero-primary': '查看我的作品 <span aria-hidden="true">→</span>',
    '#vertex-nav .brand': '孙慕坤<span class="en">Vertex</span>',
    '#vertex-nav .links': '<a href="#vertex-context">背景</a><a href="#vertex-scope">工作</a><a href="#vertex-approach">方法</a><a href="#vertex-data">数据</a><a href="#vertex-tooling">工具</a><a href="#vertex-evidence">数字</a><a href="#vertex-community">社区</a>',
    '#vertex-nav .compact-nav summary': '章节',
    '#vertex-nav .compact-links': '<a href="#vertex-context">背景</a><a href="#vertex-scope">工作</a><a href="#vertex-approach">方法</a><a href="#vertex-data">数据</a><a href="#vertex-tooling">工具</a><a href="#vertex-evidence">数字</a><a href="#vertex-community">社区</a><a href="../index.html#experience">返回作品集</a>',
    '#vertex-nav .back-link': '← 返回作品集',
    '#campus-nav .brand': '孙慕坤 · 校园整合传播',
    '#campus-nav .links': '<a href="#campus-context">背景</a><a href="#campus-contribution">负责内容</a><a href="#campus-media">现场</a>',
    '#campus-nav .compact-nav summary': '章节',
    '#campus-nav .compact-links': '<a href="#campus-context">背景</a><a href="#campus-contribution">负责内容</a><a href="#campus-media">现场</a><a href="../index.html#projects">返回作品集</a>',
    '#campus-nav .back-link': '← 返回作品集',
    '#campus-hero h1': "校园迎新与新年活动",
    '#campus-hero .detail-eyebrow': '校园活动',
    '#campus-hero .detail-deck': '面向校园迎新与新年活动的线上线下协同宣传。',
    '#campus-hero .detail-meta': "宣传负责人 · 2024.05 - 2025.06",
    '#campus-context h2': '背景',
    '#campus-context p': '迎新与新年活动让校园师生聚在一起，宣传工作需要衔接线上发布与现场活动。',
    '#campus-contribution h2': '负责内容',
    '#campus-contribution': "<h2 id=\"campus-contribution-title\">我的贡献</h2><dl class=\"contribution-list\"><div><dt>宣传协调</dt><dd>带领 22 人宣传团队，协调社交平台的内容计划与发布。</dd></div><div><dt>平台适配</dt><dd>根据不同平台调整内容表达。</dd></div><div><dt>现场与线上衔接</dt><dd>把现场活动与线上发布连接起来。</dd></div></dl><p class=\"campus-results\">表现最好的活动帖子触达 <strong>8,000 多人</strong>，最高获得 <strong>19,000 次展示</strong>。</p>",
    '#campus-media h2': '活动现场',
    '#campus-media figcaption': '校园迎新晚会 · 活动现场',
    '#campus-footer span': '孙慕坤 · 校园整合传播',
    '#campus-footer a': '返回项目列表',
    '#hotel-nav .brand': '孙慕坤 · 酒店 × 爵士',
    '#hotel-nav .links': '<a href="#hotel-context">背景</a><a href="#hotel-contribution">负责内容</a><a href="#hotel-media">现场</a>',
    '#hotel-nav .compact-nav summary': '章节',
    '#hotel-nav .compact-links': '<a href="#hotel-context">背景</a><a href="#hotel-contribution">负责内容</a><a href="#hotel-media">现场</a><a href="../index.html#projects">返回作品集</a>',
    '#hotel-nav .back-link': '← 返回作品集',
    '#hotel-hero h1': '酒店 × 爵士',
    '#hotel-hero .detail-eyebrow': '酒店与艺术活动',
    '#hotel-hero .detail-deck': '一场连接酒店与本地爵士合作方的阳台演出与视觉传播。',
    '#hotel-hero .detail-meta': '活动传播与视觉设计 · 2024',
    '#hotel-context h2': '背景',
    '#hotel-context p': '一场阳台演出以“酒店与艺术”为概念，连接了 Ni Jazz Bar 与风貌安坻酒店。',
    '#hotel-contribution h2': '负责内容',
    '#hotel-contribution p': '我构思活动概念，协调合作方与演出，策划微信推广，并设计统一的视觉识别。',
    '#hotel-media h2': '活动现场',
    '#hotel-media .detail-media:nth-child(1) figcaption': '酒店 × 爵士 · 阳台演出',
    '#hotel-media .detail-media:nth-child(2) figcaption': '酒店 × 爵士 · 观众与演出区域',
    '#hotel-footer span': '孙慕坤 · 酒店 × 爵士',
    '#hotel-footer a': '返回项目列表',
    '#visual-nav .brand': '孙慕坤 · 视觉作品精选',
    '#visual-nav .links': '<a href="#visual-concerts">爵士海报</a><a href="#visual-tutoring-work">学习辅导中心</a><a href="#visual-gallery">更多作品</a>',
    '#visual-nav .compact-nav summary': '章节',
    '#visual-nav .compact-links': '<a href="#visual-concerts">爵士海报</a><a href="#visual-tutoring-work">学习辅导中心</a><a href="#visual-gallery">更多作品</a><a href="../index.html#projects">返回作品集</a>',
    '#visual-nav .back-link': '← 返回作品集',
    '#visual-hero h1': '视觉作品精选',
    '#visual-hero .detail-eyebrow': '视觉作品',
    '#visual-hero .detail-deck': '面向校园、文化与音乐的海报、社交内容和视觉设计。',
    '#visual-tutoring-work-title': 'SUU 学习辅导中心',
    '#visual-tutoring-work .tutoring-intro': '精选宣传海报、学习技巧长图，以及西班牙裔传统月双语人物专题。点击图片可查看完整设计。',
    '#visual-tutoring-posters h3': '让学习辅导更容易走近。',
    '#visual-tutoring-posters .tutoring-series-copy p': '用直接的邀请与清晰的步骤，介绍学习辅导服务。',
    '#visual-tutoring-study h3': '每周学习技巧',
    '#visual-tutoring-study .tutoring-series-copy p': '两张适用于社交平台限时动态的长图，把学习建议拆成具体的小步骤。',
    '#visual-tutoring-heritage h3': '西班牙裔传统月',
    '#visual-tutoring-heritage .tutoring-series-copy p': '英语与西班牙语人物专题中的三张精选设计，以蓝色飘带和纸张纹理串联封面、学业经历与引语。',
    '#visual-tutoring-caption-smarter': 'Start working smarter · 宣传海报',
    '#visual-tutoring-caption-checkin': '随到随学辅导 · 签到指引',
    '#visual-tutoring-caption-retrieval': '检索练习 · 学习技巧长图',
    '#visual-tutoring-caption-schedule': '学习计划 · 学习技巧长图',
    '#visual-tutoring-caption-cover': '辅导员人物专题 · 封面',
    '#visual-tutoring-caption-journey': '辅导员人物专题 · 学业经历',
    '#visual-tutoring-caption-quote': '辅导员人物专题 · 本人寄语',
    '#visual-gallery h2': '更多视觉作品',
    '#visual-hotone-main figcaption': 'HOTONE · 十周年海报',
    '#visual-hotone-pedal figcaption': 'HOTONE · Ampero II Stomp 细节',
    '#visual-jazz-night figcaption': 'JAZZ NIGHT · 海岸线',
    '#visual-jazz-winter figcaption': '冬日爵士音乐会 · 酒店活动视觉',
    '#visual-museum figcaption': '国际博物馆日 · 武汉博物馆',
    '#visual-finals figcaption': 'SUU 学习辅导中心 · Finals Fuel Week（概念稿）',
    '#visual-footer span': '孙慕坤 · 视觉作品精选',
    '#visual-footer a': '返回项目列表',
    '#music-nav .brand': '孙慕坤 · 音乐',
    '#music-nav .links': '<a href="music.html" aria-current="page">音乐</a><a href="photography.html">摄影</a><a href="travel.html">旅行</a>',
    '#music-nav .compact-nav summary': '章节',
    '#music-nav .compact-links': '<a href="music.html" aria-current="page">音乐</a><a href="photography.html">摄影</a><a href="travel.html">旅行</a><a href="index.html#outside-work">返回首页</a>',
    '#music-nav .back-link': '← 返回首页',
    '#music-hero h1': '音乐',
    '#music-hero .detail-eyebrow': '低音提琴 · 电贝斯',
    '#music-hero .detail-deck': '演出、自主项目，以及登台之前发生的工作。',
    '#music-intro h2': '音乐',
    '#music-intro .music-intro-copy': '我演奏低音提琴和电贝斯，但很多音乐工作发生在登台之前：编曲、组织排练、协调场地，以及围绕一支乐队完成整场活动。',
    '#music-intro .music-lead figcaption': 'SUU Jazz Fest · 2026 年 2 月 21 日',
    '#music-timeline-title': '演出与项目精选',
    '#music-artist-finalist .music-event-meta': '<time datetime="2026-04-14">2026 年 4 月 14 日</time><span>美国犹他州锡达城</span>',
    '#music-artist-finalist h2': 'SUU International Student Artist · Finalist',
    '#music-artist-finalist .music-event-copy p': '入选 Finalist 后，组织排练并协调乐队，在 SUU Alumni Center 完成演出，演奏低音提琴。',
    '#music-artist-finalist figcaption': 'Alumni Center 演出结束后',
    '#music-student-center .music-event-meta': '<time datetime="2026-03-31">2026 年 3 月 31 日</time><span>美国犹他州锡达城</span>',
    '#music-student-center h2': 'SUU 爵士大乐队',
    '#music-student-center p': '随爵士大乐队在 SUU Student Center 演出，演奏低音提琴。',
    '#music-student-center .music-watch': '观看演出 ↗',
    '#music-student-center figcaption': 'SUU Student Center',
    '#music-grand-ball .music-event-meta': '<time datetime="2026-03-28">2026 年 3 月 28 日</time><span>美国犹他州 Hildale</span>',
    '#music-grand-ball h2': 'Grand Ball',
    '#music-grand-ball .music-event-copy p': '受邀加入 Grand Ball 的爵士伴奏乐队，演奏低音提琴。',
    '#music-grand-ball figcaption': 'Grand Ball · 美国犹他州 Hildale',
    '#music-tbird .music-event-meta': '<time datetime="2026-02">2026 年 2–3 月</time><span>美国犹他州锡达城</span>',
    '#music-tbird h2': 'T-Bird Marching Band',
    '#music-tbird p': '作为替补电贝斯手加入，并在 SUU 体育馆的篮球比赛中随助威乐队演出。',
    '#music-tbird figcaption': 'T-Bird Marching Band · SUU 体育馆',
    '#music-jazz-fest .music-event-meta': '<time datetime="2026-02-21">2026 年 2 月 21 日</time><span>美国犹他州锡达城</span>',
    '#music-jazz-fest h2': 'SUU Jazz Fest',
    '#music-jazz-fest p': '随 SUU 爵士大乐队在 Heritage Center 演出，演奏低音提琴。',
    '#music-jazz-fest .music-watch': '观看演出 ↗',
    '#music-jazz-fest figcaption': 'Heritage Center · SUU Jazz Fest',
    '#music-campus-concert .music-event-meta': '<time datetime="2024-11-16">2024 年 11 月 16 日</time><span>中国武汉</span>',
    '#music-campus-concert h2': '自主爵士音乐会',
    '#music-campus-concert .music-event-copy p': '在校内咖啡馆从零组织一场爵士音乐会：对接场地、完成乐队编曲与排练组织、设计并宣传活动，以及负责现场执行。',
    '#music-campus-concert figcaption': '校内咖啡馆爵士音乐会',
    '#music-welcome-gala .music-event-meta': '<time datetime="2024-09-15">2024 年 9 月 15 日</time><span>中国武汉</span>',
    '#music-welcome-gala h2': '迎新晚会',
    '#music-welcome-gala .music-event-copy p': '在担任晚会宣发负责人之一的同时，组建乐队、组织排练并登台演出。',
    '#music-welcome-gala figcaption': '武汉轻工大学迎新晚会',
    '#music-ni-jazz-bar .music-event-meta': '<time datetime="2024-03-25">2024 年 3 月 25 日</time><span>中国武汉</span>',
    '#music-ni-jazz-bar h2': 'NI Jazz Bar Jam Session',
    '#music-ni-jazz-bar p': '作为贝斯手参加 Jam Session。',
    '#music-ni-jazz-bar figcaption': 'NI Jazz Bar · 武汉',
    '#music-fashion-show .music-event-meta': '<time datetime="2023-12-04">2023 年 12 月 4 日</time><span>中国武汉</span>',
    '#music-fashion-show h2': '环保服装设计大赛',
    '#music-fashion-show p': '为暖场节目重新编排《Just the Two of Us》，组织排练，并设计宣传海报。',
    '#music-fashion-show figcaption': '暖场演出 · 武汉',
    '#music-study h2': '学习经历',
    '#music-study-sun time': '2025 年 9 月',
    '#music-study-sun p': '师从 SUU 教授 Xun Sun。',
    '#music-study-sun figcaption': 'Southern Utah University · 2025 年 9 月',
    '#music-study-burns time': '2023 年 7 月',
    '#music-study-burns p': '在北京师从美国爵士贝斯手 Daren Burns 学习爵士贝斯。',
    '#music-study-burns figcaption': '北京 · 2023 年 7 月',
    '#music-footer span': '孙慕坤 · 音乐',
    '#music-footer a': '返回首页',
    '#photography-nav .brand': '孙慕坤 · 摄影',
    '#photography-nav .links': '<a href="music.html">音乐</a><a href="photography.html" aria-current="page">摄影</a><a href="travel.html">旅行</a>',
    '#photography-nav .compact-nav summary': '章节',
    '#photography-nav .compact-links': '<a href="music.html">音乐</a><a href="photography.html" aria-current="page">摄影</a><a href="travel.html">旅行</a><a href="index.html#outside-work">返回首页</a>',
    '#photography-nav .back-link': '← 返回首页',
    '#photography-hero h1': '摄影',
    '#photography-hero .detail-eyebrow': '光线 · 结构 · 氛围',
    '#photography-hero .detail-deck': '一组关于建筑、风景与光线的个人摄影。',
    '#photography-gallery h2': '摄影精选',
    '#photography-gallery .photography-intro': '摄影是我观察光线、物体与氛围的另一种方式。',
    '#photography-gallery .detail-media:nth-child(1) figcaption': '蓝色与混凝土',
    '#photography-gallery .detail-media:nth-child(2) figcaption': '重庆 · 夜间结构',
    '#photography-gallery .detail-media:nth-child(3) figcaption': '华特·迪士尼音乐厅 · 曲线',
    '#photography-gallery .detail-media:nth-child(4) figcaption': '圣莫尼卡 · 日落',
    '#photography-gallery .detail-media:nth-child(5) figcaption': '铜仁 · 水与步道',
    '#photography-gallery .detail-media:nth-child(6) figcaption': '旧金山 · 蓝色水面上的船只',
    '#photography-gallery .detail-media:nth-child(7) figcaption': '拉斯维加斯 · 大道夜景',
    '#photography-footer span': '孙慕坤 · 摄影',
    '#photography-footer a': '返回首页',
    "#travel-nav .brand": "孙慕坤 · 旅行",
    "#travel-nav .links": "<a href=\"music.html\">音乐</a><a href=\"photography.html\">摄影</a><a href=\"travel.html\" aria-current=\"page\">旅行</a>",
    "#travel-nav .compact-nav summary": "章节",
    "#travel-nav .compact-links": "<a href=\"music.html\">音乐</a><a href=\"photography.html\">摄影</a><a href=\"travel.html\" aria-current=\"page\">旅行</a><a href=\"index.html#outside-work\">返回首页</a>",
    "#travel-nav .back-link": "← 返回首页",
    ".travel-skip": "跳到旅行记录",
    "#travel-hero h1": "旅行",
    "#travel-hero .detail-deck": "街头、日常的小停留，还有开阔的风景。按地点留下的照片记录。",
    ".travel-explore-label": "浏览地点",
    "#travel-cover-location": "布莱斯峡谷 · 犹他州",
    "#travel-cover-note": "在峡谷上方停一会儿。",
    ".travel-index-label": "地点",
    "#travel-place-links": "<a href=\"#travel-new-york\">纽约</a><a href=\"#travel-seoul\">首尔</a><a href=\"#travel-hong-kong\">香港</a><a href=\"#travel-los-angeles\">洛杉矶</a><a href=\"#travel-salt-lake-city\">盐湖城</a><a href=\"#travel-bryce-canyon\">布莱斯峡谷</a><a href=\"#travel-kanab\">卡纳布</a>",
    "#travel-place-select": "<option value=\"\" disabled selected>选择一个地点</option><option value=\"travel-new-york\">纽约</option><option value=\"travel-seoul\">首尔</option><option value=\"travel-hong-kong\">香港</option><option value=\"travel-los-angeles\">洛杉矶</option><option value=\"travel-salt-lake-city\">盐湖城</option><option value=\"travel-bryce-canyon\">布莱斯峡谷</option><option value=\"travel-kanab\">卡纳布</option>",
    "#travel-notes-title": "路上还有这些地方",
    "#travel-record-toggle": "展开地点记录",
    "#travel-notes .travel-intro": "更完整的到访记录，也包括这组照片之外的地方。",
    "#travel-us-title": "美国",
    "#travel-us .travel-region-copy": "<p><strong>加利福尼亚州</strong><span>洛杉矶 · 圣迭戈 · 旧金山</span></p><p><strong>内华达州</strong><span>拉斯维加斯</span></p><p><strong>犹他州</strong><span>锡达城 · 圣乔治 · 盐湖城 · 锡安国家公园 · 布莱斯峡谷国家公园 · 卡纳布</span></p><p><strong>纽约州</strong><span>纽约市</span></p>",
    "#travel-china-title": "中国",
    "#travel-china .travel-region-copy": "<p><strong>直辖市与地区</strong><span>北京 · 上海 · 香港 · 重庆</span></p><p><strong>广东</strong><span>广州 · 深圳</span></p><p><strong>湖北</strong><span>武汉 · 咸宁</span></p><p><strong>河南</strong><span>商丘 · 郑州 · 开封</span></p><p><strong>江苏</strong><span>苏州 · 太湖</span></p><p><strong>贵州</strong><span>贵阳 · 铜仁</span></p><p><strong>四川</strong><span>成都</span></p>",
    "#travel-korea-title": "韩国",
    "#travel-korea .travel-region-copy": "<p><strong>首尔</strong><span>街头与日常的小停留</span></p>",
    "#travel-footer span": "孙慕坤 · 旅行",
    "#travel-footer .photography-link": "浏览摄影作品",
    "#travel-footer .return-home": "返回首页",
    "#travel-new-york-title": "纽约",
    "#travel-new-york .travel-context": "美国",
    "#travel-new-york .travel-observation": "楼宇之间的桥、街角的餐车，还有隔水相望的天际线。",
    "#travel-photo-ny-bridge figcaption": "傍晚的曼哈顿大桥",
    "#travel-photo-ny-cart figcaption": "街角的餐车",
    "#travel-photo-ny-waterfront figcaption": "水面另一侧的城市",
    "#travel-photo-ny-times-square figcaption": "入夜的时代广场",
    "#travel-seoul-title": "首尔",
    "#travel-seoul .travel-context": "韩国",
    "#travel-seoul .travel-observation": "招牌层层叠叠，日常就在街面：一条小巷、一碗面、一扇音乐酒吧的门。",
    "#travel-photo-seoul-street figcaption": "街面与招牌",
    "#travel-photo-seoul-alley figcaption": "拐进一条小巷",
    "#travel-photo-seoul-noodles figcaption": "一碗面，一只饺子",
    "#travel-photo-seoul-music figcaption": "街边的音乐酒吧",
    "#travel-hong-kong-title": "香港",
    "#travel-hong-kong .travel-context": "中国",
    "#travel-hong-kong .travel-observation": "街面是巴士和密密的招牌；水边的天际线则留出了更大的空白。",
    "#travel-photo-hk-street figcaption": "楼宇之间的街道",
    "#travel-photo-hk-shopfronts figcaption": "满是招牌的街面",
    "#travel-photo-hk-wheel figcaption": "黄昏的海港边",
    "#travel-photo-hk-waterfront figcaption": "海边的最后一点天光",
    "#travel-los-angeles-title": "洛杉矶",
    "#travel-los-angeles .travel-context": "加利福尼亚州 · 圣莫尼卡",
    "#travel-los-angeles .travel-observation": "开阔的海滩、空着的秋千，还有热闹的码头入口。",
    "#travel-photo-la-shoreline figcaption": "太平洋岸边",
    "#travel-photo-la-swings figcaption": "秋千与远处的摩天轮",
    "#travel-photo-la-pier figcaption": "码头入口",
    "#travel-salt-lake-city-title": "盐湖城",
    "#travel-salt-lake-city .travel-context": "美国 · 犹他州",
    "#travel-salt-lake-city .travel-observation": "从校园街道、古典立面，到州议会大厦前的台阶，留下一些路上的片段。",
    "#travel-photo-slc-capitol figcaption": "州议会大厦前",
    "#travel-photo-slc-road figcaption": "从路上看过去",
    "#travel-photo-slc-columns figcaption": "廊柱与光线",
    "#travel-bryce-canyon-title": "布莱斯峡谷",
    "#travel-bryce-canyon .travel-context": "美国 · 犹他州",
    "#travel-bryce-canyon .travel-observation": "远景里的纹理，近看是一根根石柱、松树和沿坡延伸的步道。",
    "#travel-photo-bryce-amphitheater figcaption": "峡谷里的石柱群",
    "#travel-photo-bryce-spires figcaption": "看近一些",
    "#travel-photo-bryce-trail figcaption": "沿着岩壁的步道",
    "#travel-kanab-title": "卡纳布",
    "#travel-kanab .travel-context": "美国 · 犹他州",
    "#travel-kanab .travel-observation": "院子里的植物、木作，还有框景里的红岩。",
    "#travel-photo-kanab-garden figcaption": "红岩之间的院子",
    "#travel-photo-kanab-window figcaption": "框景里的红岩",
    "#travel-photo-kanab-horse figcaption": "阳光下的木马",
    '#experience .stitle': '工作经历',
    '#experience .experience-row--suu-tutoring .experience-company': '南犹他大学 · Tutoring Center',
    '#experience .experience-row--suu-tutoring .experience-role': "营销与媒体负责人",
    '#experience .experience-row--vertex .experience-company': 'Vertex Marketing',
    '#experience .experience-row--vertex .experience-role': 'Reddit 社群运营实习生',
    '#experience .experience-row--vertex .experience-dates': "2026.06 - 2026.08 · 中国深圳",
    "#experience .experience-row--vertex .experience-responsibility": "我运营 5 个 Reddit 账号，覆盖 15 个以上社区，根据社区规则和受众的表达习惯调整内容，并跟踪展示量、互动和受众地区分布。",
    '#experience .experience-row--xinyuyou .experience-company': '新昱佑（YUYO INNOVATIONS LLC）',
    '#experience .experience-row--xinyuyou .experience-role': '海外达人营销实习生',
    '#experience .experience-row--xinyuyou .experience-dates': '2025.06 - 2025.08 · 中国深圳',
    "#experience .experience-row--xinyuyou .experience-responsibility": "我通过 Instagram 为 Pawreto 联系美国和加拿大的创作者，最多同时跟进 14 项合作。我为付费项目审核了 20 多条创作者视频，并依据触达、互动和单次结果成本，按产品线调整筛选标准。",
    '#experience .experience-row--xinyuyou .experience-proofline': "联系 <strong>476</strong> 位创作者 · <strong>45</strong> 次合作 · <strong>8</strong> 次付费合作",
    '#experience .experience-row--vertex .experience-proofline': "<strong>793K</strong> 浏览量 · <strong>3,548</strong> 次赞同 · 单帖最高 <strong>406K</strong> 浏览",
    '#experience .experience-row--suu-tutoring .experience-link': '查看辅导中心工作 <span aria-hidden="true">→</span>',
    '#experience .experience-row--vertex .experience-link': '了解社群运营 <span aria-hidden="true">→</span>',
    '#experience .experience-row--xinyuyou .experience-link': '了解达人合作 <span aria-hidden="true">→</span>',
    '#vertex-hero': `<h1>面向出海品牌的社群运营。</h1>
      <p class="hero-deck">社区调研、原生英文内容与数据分析，覆盖 15+ 个 Reddit 社区。</p>
      <p class="hero-meta">Vertex Marketing · Reddit 社群运营实习生<br>2026 年 6-8 月 · 中国深圳</p>
      <p class="hero-evidence"><strong>79.3 万次浏览</strong>，来自 15 条可查看浏览数据的帖子。<br><a href="#vertex-evidence">查看结果与样本范围 →</a></p>`,
    '#vertex-context': `<h2 id="vertex-context-title">背景</h2>
      <div class="section-copy">
        <p>过去十年，"中国制造"正在向"中国品牌"跃迁。越来越多的中国企业在产品力之外，开始寻求在海外建立可持续的品牌资产，而海外社区正是品牌与真实用户建立信任的关键阵地：用户在这里讨论产品、分享体验、影响彼此的决策，其真实性与说服力远非传统广告投放可以替代。</p>
        <p>我加入的这家整合营销服务商，正服务于这一趋势，客户覆盖多家中国出海消费硬件品牌。我所在的账号运营团队是这条价值链的底座，负责品牌社区内容资产的构建、运营与健康管理。在这里，我第一次完整看见了一条"从品牌出海诉求，到社区内容落地，再到用户反馈回流"的营销链路。</p>
      </div>`,
    '#vertex-scope': `<h2 id="vertex-scope-title">做了什么</h2>
      <div class="section-copy">
        <p>我的工作横跨内容策略、受众运营与数据洞察三个维度。我负责为品牌项目执行社区进入策略：研究目标社区的规则、语气与情绪风向，再据此设计账号的内容定位，在 5 个工作日内完成一个账号从策略准备到可交付的全流程；高峰期同时并行管理 18 个账号的进入周期，保障项目按时交付。</p>
        <p>除项目定向运营外，我维护横跨 15+ 垂直社区的内容矩阵，从消费科技、智能家居、游戏到金融、食品饮料、母婴、心理健康与职业发展。不同社区需要不同的互动方式：金融社区要专业严谨，生活方式社区要自然亲切，母婴社区要真诚共情。核心能力不是"写英文"，而是"用目标人群的方式说话"。</p>
      </div>`,
    '#vertex-approach': `<h2 id="vertex-approach-title">怎么做的</h2>
      <div class="section-copy">
        <p>我把每个社区当成一个独立的受众来对待。动笔之前，我先研究 subreddit 的规则，以及社区里已经获得认可的话题与讨论，让我的内容成为对话的加分项而不是噪音。我面向以美国为主的海外用户创作原生英文内容，并持续依据社区实时风向调优：判断用户情绪、跟随讨论趋势、管理内容安全边界，在保持品牌友好的前提下避免引发负面互动。平台规则与算法变化时，我相应调整内容与发布节奏。</p>
      </div>`,
    '#vertex-data': `<h2 id="vertex-data-title">数据</h2>
      <div class="section-copy">
        <p>我坚持为工作建立数据记录与评估体系：追踪内容的曝光、点赞、评论、好评率与受众地区分布，并完成 5 个代表性账号的资产盘点，包括账号定位、内容贡献结构与代表内容表现。这些数据沉淀为一套可验证的量化评估体系，也让我养成了"用数据说话"的习惯：内容创作不是凭感觉，而是基于受众反馈的持续迭代。</p>
      </div>`,
    '#vertex-tooling': `<h2 id="vertex-tooling-title">自建工具</h2>
      <div class="section-copy">
        <p>重复性工作推动我动手做工具。我基于 AI 工具自研了一套内容创作工作流，覆盖"构思—起草—质量检查"全环节，将单条内容从构思到成稿的时间压缩约 40%，同时内置内容自然度、事实依据与品牌边界检查，兼顾效率与质量。实习后期，我把这套工具的设计思路与使用流程向公司负责人与 AI 工程团队做了完整展示，优化方案获得批准并进入试点。我也搭建了每日工作总结看板，把真实的内容表现数据沉淀为可量化素材。</p>
      </div>`,
    '#vertex-evidence': `<h2 id="vertex-evidence-title">数字</h2>
      <div class="section-copy">
        <table class="evidence-table"><tbody>
          <tr><th scope="row">账号</th><td><strong>5</strong> 个账号</td></tr>
          <tr><th scope="row">账号历史</th><td><strong>15,433</strong> 累计 Karma</td></tr>
          <tr><th scope="row">内容贡献</th><td><strong>472</strong> 条累计 Contributions</td></tr>
          <tr><th scope="row">可见浏览量</th><td>15 条可见浏览量的内容累计 <strong>793K</strong> 浏览</td></tr>
          <tr><th scope="row">互动</th><td>16 条内容累计 <strong>3,548</strong> 点赞与 <strong>482</strong> 评论</td></tr>
          <tr><th scope="row">单帖峰值</th><td><strong>406K</strong> 浏览 / <strong>891</strong> 点赞 / <strong>90</strong> 评论 / <strong>100%</strong> Upvote Ratio</td></tr>
          <tr><th scope="row">受众</th><td>单帖美国受众占比最高 <strong>91.7%</strong></td></tr>
          <tr><th scope="row">内容效率</th><td>AI 工作流让单条内容创作提速约 <strong>40%</strong></td></tr>
          <tr><th scope="row">社区覆盖</th><td>至少 <strong>15</strong> 个社区</td></tr>
        </tbody></table>
        <p class="evidence-note">所有任务按时交付并留痕，全程零重大内容违规，未造成任何账号资产损失。</p>
      </div>`,
    '#vertex-community': `<h2 id="vertex-community-title">社区语境</h2>
      <div class="section-copy">
        <p>这些工作覆盖泛兴趣与垂直社区。我根据不同 Subreddit 的规则与受众语言调整调研、内容和互动方式，也参与一个品牌官方社区从 0 到 1 的早期搭建与管理。</p>
        <ul class="community-list" aria-label="社区主题"><li>消费科技</li><li>智能家居</li><li>游戏</li><li>编程</li><li>金融</li><li>食品饮料</li><li>母婴</li><li>心理健康</li><li>家庭关系</li><li>职业发展</li></ul>
      </div>`,
    '#projects .stitle': '项目',
    '#projects .section-intro': "数据分析、开发中的 AI 工具，以及推广、活动与视觉作品精选。",
    '#projects .project-row--campus .project-copy strong': "校园迎新与新年活动",
    '#projects .project-row--campus .project-copy span': "带领 22 人宣传团队，统筹社交平台内容策划与发布。表现最好的活动帖子触达 8,000 多人，最高获得 19,000 次展示。",
    '#projects .project-row--campus .project-action': '查看项目 <span aria-hidden="true">→</span>',
    '#projects .project-row--hotel .project-copy strong': '酒店 × 爵士品牌活动',
    '#projects .project-row--hotel .project-copy span': '为酒店 × 爵士合作完成活动概念、合作方协调、微信推广与视觉识别。',
    '#projects .project-row--hotel .project-action': '查看项目 <span aria-hidden="true">→</span>',
    '#projects .project-row--visual .project-copy strong': '精选视觉作品',
    '#projects .project-row--visual .project-copy span': '海报、印刷设计、活动视觉与摄影作品精选。',
    '#projects .project-row--visual .project-action': '查看项目 <span aria-hidden="true">→</span>',
    '#edu .stitle': '教育经历',
    '#edu .edu-entry:nth-child(1) .edu-school': '南犹他大学',
    '#edu .edu-entry:nth-child(1) .edu-dates': "2027 年 8 月毕业",
    '#edu .edu-entry:nth-child(1) .edu-degree': '战略传播理学学士（在读）',
    '#edu .edu-entry:nth-child(1) .edu-secondary': '辅修 · 商业分析',
    "#edu .edu-coursework": "相关课程：社交媒体策略、战略传播活动、数据分析、数据管理。",
    '#outside-work .stitle': '工作之外',
    '#outside-work .section-intro': '音乐、摄影与旅行经历，塑造了我观察人与氛围的方式。',
    '#outside-work .outside-card:nth-child(1) strong': '音乐',
    '#outside-work .outside-card:nth-child(1) p': '低音提琴与电贝斯演奏、乐团合作，以及现场活动背后的策划。',
    '#outside-work .outside-card:nth-child(2) strong': '摄影',
    '#outside-work .outside-card:nth-child(2) p': '对演出、物件、光线与氛围的小型观察。',
    '#outside-work .outside-card:nth-child(3) strong': '旅行',
    '#outside-work .outside-card:nth-child(3) p': '来自城市与风景的记录，让我更敏锐地观察文化、节奏与日常细节。',
    '#contact h2': '联系我。',
    '#contact .contact-intro': '你可以通过电子邮件或 LinkedIn 联系我。',
    '#contact .contact-action:nth-child(1) .contact-label': '给我发邮件',
    '#contact .contact-action:nth-child(2) .contact-label': 'LinkedIn',
    '#contact .sign': '— 孙慕坤 / Mukun Sun',
    '#site-footer span:first-child': '© 2026 孙慕坤',
    '#vertex-footer span:first-child': '孙慕坤 · Vertex Marketing',
    '#vertex-footer span:last-child': '实习 · 2026.06 - 2026.08',
    '#xinyuyou-nav .brand': '孙慕坤 · 新昱佑',
    '#xinyuyou-nav .links': '<a href="#xinyuyou-context">背景</a><a href="#xinyuyou-scope">工作</a><a href="#xinyuyou-approach">方法</a><a href="#xinyuyou-projects">项目</a><a href="#xinyuyou-evidence">数字</a>',
    '#xinyuyou-nav .compact-nav summary': '章节',
    '#xinyuyou-nav .compact-links': '<a href="#xinyuyou-context">背景</a><a href="#xinyuyou-scope">工作</a><a href="#xinyuyou-approach">方法</a><a href="#xinyuyou-projects">项目</a><a href="#xinyuyou-evidence">数字</a><a href="../index.html#experience">返回作品集</a>',
    '#xinyuyou-nav .back-link': '← 返回作品集',
    '#xinyuyou-hero': `<h1>面向出海宠物品牌的达人营销。</h1>
      <div class="detail-hero-copy">
        <p class="detail-eyebrow">新昱佑（YUYO INNOVATIONS LLC）· 海外达人营销</p>
        <p class="detail-deck">我在新昱佑（YUYO INNOVATIONS）的达人营销实习——这家公司以 Pawreto 品牌出海，主营宠物安全门栏：从首次触达到内容发布，我负责面向美加市场的创作者开发、商务推进与合作运营。</p>
        <p class="detail-meta">海外达人营销实习生 · 2025.06–2025.08 · 中国深圳</p>
      </div>`,
    '#xinyuyou-context': `<h2 id="xinyuyou-context-title">背景</h2>
      <div class="detail-section-copy">
        <p>过去十年，宠物经济随全球化升温，中国供应链优势让越来越多宠物用品企业走向海外——但产品出海和品牌出海是两件事。在 Instagram、TikTok 等主流平台上，达人是品牌与真实用户之间最直接的信任桥梁：他们用真实的家居场景和日常语言展示产品，其说服力远非传统广告投放可以替代——这正是达人营销要弥合的那道信任落差。</p>
        <p>我实习的新昱佑（YUYO INNOVATIONS LLC）是一家宠物用品出海品牌公司，自主品牌 Pawreto，主营犬猫安全门栏，通过 Amazon 在美加市场销售。我所在的达人运营团队是公司增长引擎的前端：找到对的创作者、经营合作关系，并确保每一场合作都交付品牌可以放心的内容。</p>
      </div>`,
    '#xinyuyou-scope': `<h2 id="xinyuyou-scope-title">做了什么</h2>
      <div class="detail-section-copy">
        <p>那个夏天，我的工作覆盖了达人营销的完整链路，从开发到衡量。我为美国、加拿大市场的创作者建立并运行了一套可规模化的触达体系，以 Instagram 为主要平台，累计触达 476 位达人、达成 45 个合作，覆盖置换、佣金与付费三种模式。我全程负责 8 项付费合作，包括报价谈判、达人评估、签约和付款。</p>
        <p>随着业务推进，我高峰时期并行管理 14 个合作项目，并审核创作者交付的内容——对照产品卖点检查成片、给出修改反馈、跟进发布节点。工作横跨犬门与猫门两条产品线，每一条都有不同的受众与内容要求。</p>
      </div>`,
    '#xinyuyou-approach': `<h2 id="xinyuyou-approach-title">怎么做的</h2>
      <div class="detail-section-copy">
        <p>数据是我做每个决策的依据。我持续跟踪已发布内容的曝光、互动与单位成本，并用它来评估达人，而不只参考粉丝量：一位中腰部创作者的单条内容获得 54.5 万曝光，千次成本不到 1 美元，是另一场合作的十倍曝光、几分之一的价格。这样的案例让我学会把内容匹配度、受众重合与历史表现放在粉丝数之前。</p>
        <p>我也会按产品线调整策略。比如猫门产品需要的达人画像与犬门不同，于是我从筛选标准、触达话术到目标账号都重新定义，让内容需求决定开发方向。</p>
      </div>`,
    '#xinyuyou-projects': `<h2 id="xinyuyou-projects-title">项目</h2>
      <div class="detail-section-copy">
        <p>除了日常合作，我还参与了两项更大的项目。在 Amazon 安装视频（UGC）项目中，我负责整理拍摄需求、撰写并完善创作者 Brief、与外部制作方协调拍摄范围与交付周期，并推动产品、市场与创作团队的信息对齐。我也全程参与了 Babelio Safety Month 活动，从 Kickoff、达人筛选到内容审核与数据汇总，并协助品牌组织了社媒 Giveaway 活动。</p>
      </div>`,
    '#xinyuyou-evidence': `<h2 id="xinyuyou-evidence-title">数字</h2>
      <div class="detail-section-copy">
        <table class="evidence-table"><tbody>
          <tr><th scope="row">达人触达</th><td><strong>476</strong> 位，覆盖美加市场，Instagram 为主</td></tr>
          <tr><th scope="row">达成合作</th><td><strong>45</strong> 个，置换/佣金/付费多模式</td></tr>
          <tr><th scope="row">付费合作</th><td><strong>8</strong> 个，全流程跟进</td></tr>
          <tr><th scope="row">创作者视频</th><td>根据产品卖点和发布时间审核了 <strong>20+</strong> 条</td></tr>
          <tr><th scope="row">单日峰值</th><td><strong>50</strong> 位达人开发</td></tr>
          <tr><th scope="row">并行管理</th><td>高峰 <strong>14</strong> 个合作项目</td></tr>
          <tr><th scope="row">单条曝光</th><td><strong>54.5 万</strong> 次，CPM <strong>0.83 美元</strong>（中腰部达人）</td></tr>
          <tr><th scope="row">产品覆盖</th><td><strong>7</strong> 款核心产品，犬猫安全门栏</td></tr>
        </tbody></table>
        <p class="evidence-note">所有合作从建联到付款全程留痕，无重大失误、无遗漏交付。</p>
      </div>`,
    '#xinyuyou-footer span': '孙慕坤 · 新昱佑',
    '#xinyuyou-footer a': "返回工作经历",
  },
};


en.metadata.tutoring = {"title": "Lead Marketing and Media · SUU Tutoring Center | Mukun Sun", "description": "Content production, campus campaign coordination, and student survey analysis for the Southern Utah University Tutoring Center."};
en.navLabels.tutoring = "Internship navigation";
Object.assign(en.copy, {
  "#tutoring-hero": "<h1>Lead Marketing and Media</h1><div class=\"detail-hero-copy\"><p class=\"tutoring-organization\">Southern Utah University<br>Tutoring Center</p><p class=\"detail-deck\">Social content, campus campaigns, and student research for SUU's academic support services.</p><p class=\"detail-meta\">Sep 2026 - Present · Cedar City, Utah</p><ul class=\"tutoring-skills\"><li>Content planning</li><li>Campaign coordination</li><li>Graphic design</li><li>Short-form video</li><li>Survey analysis</li></ul></div>",
  "#tutoring-overview": "<h2 id=\"tutoring-overview-title\">Overview</h2><div class=\"detail-section-copy\"><p>I plan and produce Instagram and Facebook content for the Southern Utah University Tutoring Center. I take content from topic selection through design, copy, scheduling, and publishing, with center staff approving each piece before it goes live.</p><p>I also designed and analyzed a student survey on tutoring awareness and barriers, then presented the findings and outreach recommendations to center leadership.</p></div>",
  "#tutoring-responsibilities": "<h2 id=\"tutoring-responsibilities-title\">What I do</h2><dl class=\"tutoring-list\"><div><dt>Content calendar</dt><dd>Plan weekly topics and a publishing schedule for Instagram and Facebook around tutoring services, study skills, and tutor spotlights.</dd></div><div><dt>Graphic design</dt><dd>Design posts and Stories in Canva, making service information and study advice easy to scan.</dd></div><div><dt>Short-form video</dt><dd>Edit Reels in CapCut and adapt the pacing and format for social viewing.</dd></div><div><dt>Copy & publishing</dt><dd>Write captions, prepare platform-specific content, and schedule and publish approved posts in Meta Business Suite.</dd></div><div><dt>Review collaboration</dt><dd>Send content to center staff for review, incorporate their feedback, and publish only after approval.</dd></div><div><dt>Performance review</dt><dd>Use Meta Insights to track views, reach, interactions, and follows, then use those signals to inform the next content calendar.</dd></div><div><dt>Campus promotions</dt><dd>Coordinate midterm outreach and Halloween event planning with center staff, from campaign design to material distribution.</dd></div><div><dt>Student research</dt><dd>Design and analyze a survey on tutoring awareness and barriers; present findings and outreach recommendations to center leadership.</dd></div></dl>",
  "#tutoring-results": "<div class=\"tutoring-section-head\"><h2 id=\"tutoring-results-title\">Since September 2026</h2><p class=\"tutoring-period\">Cumulative account snapshot</p></div><div class=\"tutoring-metrics\"><article class=\"tutoring-metric\"><p class=\"metric-number\">103.8K</p><h3>Views</h3><p>Cumulative account-level content views since September 2026.</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">38K</p><h3>Reach</h3><p>Reported audience reach over the same cumulative period.</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">4.3K</p><h3>Content interactions</h3><p>Recorded interactions with account content.</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">~80%</p><h3>Views from non-followers</h3><p>Approximately four in five views came from outside the existing follower base.</p></article></div><p class=\"tutoring-source\">Account-level totals from my November 2026 résumé.</p><details class=\"tutoring-history\"><summary>Earlier account snapshots</summary><p><strong>Snapshot checked November 11, 2026:</strong> 76.8K views, 26K reach, and 2.8K interactions.</p><p><strong>September-October 2026:</strong> 55K views, 21K reach, 2.1K interactions, and approximately 80% of views from non-followers.</p><p><strong>September 1-28, 2026:</strong> 20.3K views, 9K reach, 772 interactions, 77.4% of views from non-followers, and 39 new follows. The original views total was Instagram 19,411 + Facebook 870 = 20,281. Meta Insights reported 77.3% interaction growth and 69.6% new-follow growth compared with the previous month. These figures belong to their earlier reporting windows.</p></details>",
  "#tutoring-tools": "<h2 id=\"tutoring-tools-title\">Tools</h2><dl class=\"tutoring-list tutoring-tools\"><div><dt>Canva</dt><dd>Graphic design · Posts and Stories</dd></div><div><dt>CapCut</dt><dd>Video editing · Reels</dd></div><div><dt>Meta Business Suite / Meta Insights</dt><dd>Scheduling, publishing & performance analysis</dd></div></dl>",
  "#tutoring-gallery": "<div class=\"tutoring-section-head\"><h2 id=\"tutoring-gallery-title\">Selected designs</h2><p>Service promotion and practical guidance for students, shown as original designs.</p></div><div class=\"tutoring-designs\"><figure class=\"detail-media\"><a class=\"media-button\" href=\"../assets/visual_work/tutoring/work-smarter.webp\" data-enlarge><img src=\"../assets/visual_work/tutoring/work-smarter.webp\" width=\"1080\" height=\"1350\" alt=\"Tutoring Center promotional poster: Stop working harder. Start working smarter\" loading=\"lazy\" decoding=\"async\"></a><figcaption>Service promotion · Design original</figcaption></figure><figure class=\"detail-media\"><a class=\"media-button\" href=\"../assets/visual_work/tutoring/drop-in-guide.webp\" data-enlarge><img src=\"../assets/visual_work/tutoring/drop-in-guide.webp\" width=\"1080\" height=\"1350\" alt=\"Drop-in tutoring check-in guide with three steps and practical tips\" loading=\"lazy\" decoding=\"async\"></a><figcaption>Check-in guide · Design original</figcaption></figure></div><a class=\"tutoring-design-link\" href=\"visual-work.html#visual-tutoring-work\">Explore the full Tutoring Center collection →</a><details class=\"screenshot-reserve\"><summary>Post & Insights screenshots</summary><p>Published-post and Meta Insights screenshots will be added here.</p><div class=\"tutoring-screenshots\"><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>Published post</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>Reel or Story</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>Views & reach · Meta Insights</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>Interactions & follows · Meta Insights</figcaption></figure></div></details>",
  "#tutoring-learnings": "<h2 id=\"tutoring-learnings-title\">Key learnings</h2><div class=\"tutoring-learnings\"><article><h3>Read the metrics together.</h3><p>Views, interactions, and service use measure different things. I use the content metrics to plan the next round without treating exposure as evidence of completed tutoring appointments.</p></article><article><h3>Write for students who are new to the center.</h3><p>With roughly 80% of views coming from non-followers, each post needs to explain what the service offers, who it helps, and what a student can do next.</p></article><article><h3>Listen beyond the feed.</h3><p>The survey on tutoring awareness and barriers helps explain what students know about the service and what may keep them from using it. I presented the findings with outreach recommendations.</p></article></div>",
  "#tutoring-nav .brand": "Mukun Sun · Tutoring Center",
  "#tutoring-nav .links": "<a href=\"#tutoring-overview\">Overview</a><a href=\"#tutoring-responsibilities\">What I do</a><a href=\"#tutoring-results\">Results</a><a href=\"#tutoring-tools\">Tools</a><a href=\"#tutoring-gallery\">Gallery</a><a href=\"#tutoring-learnings\">Learnings</a>",
  "#tutoring-nav .compact-nav summary": "Sections",
  "#tutoring-nav .compact-links": "<a href=\"#tutoring-overview\">Overview</a><a href=\"#tutoring-responsibilities\">What I do</a><a href=\"#tutoring-results\">Results</a><a href=\"#tutoring-tools\">Tools</a><a href=\"#tutoring-gallery\">Gallery</a><a href=\"#tutoring-learnings\">Learnings</a><a href=\"../index.html#experience\">Return to internships</a>",
  "#tutoring-nav .back-link": "← Portfolio index",
  "#tutoring-footer span": "Mukun Sun · Tutoring Center",
  "#tutoring-footer a": "Return to experience",
  "#experience .experience-row--suu-tutoring .experience-company": "Southern Utah University · Tutoring Center",
  "#experience .experience-row--suu-tutoring .experience-dates": "Sep 2026 - Present · Cedar City, Utah",
  "#experience .experience-row--suu-tutoring .experience-responsibility": "I produce graphics and short videos and coordinate campus promotions with center staff. I designed and analyzed a student survey on tutoring awareness and barriers, then presented findings and outreach recommendations to center leadership.",
  "#experience .experience-row--suu-tutoring .experience-proofline": "<strong>103.8K</strong> views · <strong>38K</strong> reach · <strong>4.3K</strong> interactions",
  "#experience .experience-row--suu-tutoring .experience-report-period": "Account totals since Sep 2026 · About 80% of views from non-followers",
});
Object.assign(en.attributes, {
  "#tutoring-nav .lang-switch": {
    "aria-label": "Language"
  },
  "#tutoring-nav .compact-nav summary": {
    "aria-label": "Open internship navigation"
  },
  "#tutoring-nav .compact-links": {
    "aria-label": "Internship sections"
  }
});

zh.metadata.tutoring = {"title": "营销与媒体 · SUU Tutoring Center | 孙慕坤", "description": "南犹他大学 Tutoring Center 营销与媒体工作：内容制作、校园推广、学生问卷分析与账号表现。"};
zh.navLabels.tutoring = "实习详情导航";
Object.assign(zh.copy, {
  "#tutoring-hero": "<h1>营销与媒体负责人</h1><div class=\"detail-hero-copy\"><p class=\"tutoring-organization\">南犹他大学<br>Tutoring Center（学业辅导中心）</p><p class=\"detail-deck\">为 SUU 学业支持服务制作社交内容、协调校园推广并开展学生调研。</p><p class=\"detail-meta\">2026.09 至今 · 美国犹他州锡达城</p><ul class=\"tutoring-skills\"><li>内容策划</li><li>活动推广</li><li>平面设计</li><li>短视频剪辑</li><li>问卷分析</li></ul></div>",
  "#tutoring-overview": "<h2 id=\"tutoring-overview-title\">岗位概览</h2><div class=\"detail-section-copy\"><p>我负责南犹他大学 Tutoring Center 的 Instagram 与 Facebook 内容，从选题、设计、文案到排期与发布，在上线前由中心工作人员审核。</p><p>我还设计并分析了有关学生对辅导服务认知及使用障碍的调查，向中心管理团队汇报结果与推广建议。</p></div>",
  "#tutoring-responsibilities": "<h2 id=\"tutoring-responsibilities-title\">工作职责</h2><dl class=\"tutoring-list\"><div><dt>内容日历</dt><dd>围绕辅导服务、学习技巧与辅导员介绍，制定 Instagram 和 Facebook 每周选题与发布计划。</dd></div><div><dt>平面设计</dt><dd>使用 Canva 制作图文与 Stories，让服务信息和学习建议便于快速阅读。</dd></div><div><dt>短视频</dt><dd>使用 CapCut 剪辑 Reels，根据社交媒体观看场景调整节奏与内容形式。</dd></div><div><dt>文案与发布</dt><dd>撰写文案，根据平台整理内容，在 Meta Business Suite 中排期并发布已获批的帖子。</dd></div><div><dt>审核协作</dt><dd>发布前将内容提交中心工作人员审核，根据反馈修改，获批后才发布。</dd></div><div><dt>数据复盘</dt><dd>通过 Meta Insights 跟踪浏览量、触达、互动与新增关注，用这些数据指导下一轮内容计划。</dd></div><div><dt>校园推广</dt><dd>与中心工作人员协调期中推广和万圣节活动筹备，从活动设计推进到物料分发。</dd></div><div><dt>学生调研</dt><dd>设计并分析有关辅导服务认知与使用障碍的调查，向中心管理团队汇报发现与推广建议。</dd></div></dl>",
  "#tutoring-results": "<div class=\"tutoring-section-head\"><h2 id=\"tutoring-results-title\">2026 年 9 月起的累计数据</h2><p class=\"tutoring-period\">账号累计数据快照</p></div><div class=\"tutoring-metrics\"><article class=\"tutoring-metric\"><p class=\"metric-number\">103.8K</p><h3>浏览量</h3><p>2026 年 9 月起的账号内容累计浏览量。</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">38K</p><h3>触达</h3><p>同一累计统计范围内报告的受众触达。</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">4.3K</p><h3>内容互动</h3><p>账号内容获得的累计互动。</p></article><article class=\"tutoring-metric\"><p class=\"metric-number\">~80%</p><h3>非粉丝浏览占比</h3><p>约五分之四的浏览来自现有粉丝之外。</p></article></div><p class=\"tutoring-source\">账号累计数据来自 2026 年 11 月版简历。</p><details class=\"tutoring-history\"><summary>较早的账号数据快照</summary><p><strong>2026 年 11 月 11 日核对的快照：</strong>76.8K 浏览量、26K 触达、2.8K 次互动。</p><p><strong>2026 年 9-10 月：</strong>55K 浏览量、21K 触达、2.1K 次互动，约 80% 的浏览来自非粉丝。</p><p><strong>2026 年 9 月 1-28 日：</strong>20.3K 浏览量、9K 触达、772 次互动、77.4% 非粉丝浏览占比和 39 位新增关注。原始浏览量为 Instagram 19,411 + Facebook 870 = 20,281。Meta Insights 显示互动较上月增长 77.3%，新增关注增长 69.6%。这些数字属于各自较早的统计窗口。</p></details>",
  "#tutoring-tools": "<h2 id=\"tutoring-tools-title\">工具</h2><dl class=\"tutoring-list tutoring-tools\"><div><dt>Canva</dt><dd>平面设计 · 图文与 Stories</dd></div><div><dt>CapCut</dt><dd>短视频剪辑 · Reels</dd></div><div><dt>Meta Business Suite / Meta Insights</dt><dd>排期、发布与数据分析</dd></div></dl>",
  "#tutoring-gallery": "<div class=\"tutoring-section-head\"><h2 id=\"tutoring-gallery-title\">设计作品</h2><p>面向学生的服务宣传与操作指引，以下展示设计原稿。</p></div><div class=\"tutoring-designs\"><figure class=\"detail-media\"><a class=\"media-button\" href=\"../assets/visual_work/tutoring/work-smarter.webp\" data-enlarge><img src=\"../assets/visual_work/tutoring/work-smarter.webp\" width=\"1080\" height=\"1350\" alt=\"辅导中心宣传海报：别再只是更努力，开始更聪明地学习\" loading=\"lazy\" decoding=\"async\"></a><figcaption>服务宣传 · 设计原稿</figcaption></figure><figure class=\"detail-media\"><a class=\"media-button\" href=\"../assets/visual_work/tutoring/drop-in-guide.webp\" data-enlarge><img src=\"../assets/visual_work/tutoring/drop-in-guide.webp\" width=\"1080\" height=\"1350\" alt=\"Drop-in tutoring 签到流程与实用提示海报\" loading=\"lazy\" decoding=\"async\"></a><figcaption>签到指引 · 设计原稿</figcaption></figure></div><a class=\"tutoring-design-link\" href=\"visual-work.html#visual-tutoring-work\">查看完整 Tutoring Center 系列 →</a><details class=\"screenshot-reserve\"><summary>帖子与 Insights 截图</summary><p>实际发布的帖子与数据截图将在这里补充。</p><div class=\"tutoring-screenshots\"><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>已发布图文</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>Reel 或 Story</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>浏览与触达 · Meta Insights</figcaption></figure><figure><div class=\"screenshot-placeholder\"><span>TODO: replace with screenshot</span></div><figcaption>互动与新增关注 · Meta Insights</figcaption></figure></div></details>",
  "#tutoring-learnings": "<h2 id=\"tutoring-learnings-title\">工作中的体会</h2><div class=\"tutoring-learnings\"><article><h3>把不同指标放在一起看。</h3><p>浏览、互动与服务使用是不同的指标。我用内容数据安排下一轮传播，不把曝光直接当成已完成的辅导预约。</p></article><article><h3>为第一次接触中心的学生写内容。</h3><p>约 80% 的浏览来自非粉丝，因此每条帖子都需要说清服务提供什么、适合谁，以及学生下一步可以怎么做。</p></article><article><h3>也听取信息流之外的反馈。</h3><p>有关辅导服务认知与使用障碍的调查，帮助我了解学生知道什么，以及哪些因素可能影响他们使用服务。我将调查发现与推广建议一并汇报。</p></article></div>",
  "#tutoring-nav .brand": "孙慕坤 · Tutoring Center",
  "#tutoring-nav .links": "<a href=\"#tutoring-overview\">概览</a><a href=\"#tutoring-responsibilities\">职责</a><a href=\"#tutoring-results\">成果</a><a href=\"#tutoring-tools\">工具</a><a href=\"#tutoring-gallery\">作品</a><a href=\"#tutoring-learnings\">体会</a>",
  "#tutoring-nav .compact-nav summary": "目录",
  "#tutoring-nav .compact-links": "<a href=\"#tutoring-overview\">概览</a><a href=\"#tutoring-responsibilities\">职责</a><a href=\"#tutoring-results\">成果</a><a href=\"#tutoring-tools\">工具</a><a href=\"#tutoring-gallery\">作品</a><a href=\"#tutoring-learnings\">体会</a><a href=\"../index.html#experience\">返回实习经历</a>",
  "#tutoring-nav .back-link": "← 返回作品集",
  "#tutoring-footer span": "孙慕坤 · Tutoring Center",
  "#tutoring-footer a": "返回实习经历",
  "#experience .experience-row--suu-tutoring .experience-company": "南犹他大学 · Tutoring Center",
  "#experience .experience-row--suu-tutoring .experience-dates": "2026.09 至今 · 美国犹他州锡达城",
  "#experience .experience-row--suu-tutoring .experience-responsibility": "我制作平面宣传素材和短视频，并与中心工作人员协调校园推广。我设计并分析了学生问卷，了解他们对辅导服务的认知和使用障碍，并向中心管理团队汇报结果与推广建议。",
  "#experience .experience-row--suu-tutoring .experience-proofline": "<strong>103.8K</strong> 浏览量 · <strong>38K</strong> 触达 · <strong>4.3K</strong> 次互动",
  "#experience .experience-row--suu-tutoring .experience-report-period": "2026 年 9 月起的账号累计数据 · 约 80% 的浏览来自非粉丝",
});
Object.assign(zh.attributes, {
  "#tutoring-nav .lang-switch": {
    "aria-label": "语言"
  },
  "#tutoring-nav .compact-nav summary": {
    "aria-label": "打开实习详情目录"
  },
  "#tutoring-nav .compact-links": {
    "aria-label": "实习详情章节"
  }
});


Object.assign(en.copy, {
  "#visual-tutoring-october h3": "Officially October",
  "#visual-tutoring-october .tutoring-series-copy p": "A three-slide seasonal carousel: autumn photography, a playful collage, and an invitation to the Tutoring Center.",
  "#visual-tutoring-caption-october-cover": "Officially October · Cover",
  "#visual-tutoring-caption-october-mood": "Autumn mood · Collage",
  "#visual-tutoring-caption-october-invitation": "Tutoring Center · Invitation"
});
Object.assign(en.attributes, {
  "#visual-tutoring-october .detail-media:nth-child(1) img": {
    "alt": "Officially October carousel cover with red autumn leaves, paper texture, and handwritten October lettering"
  },
  "#visual-tutoring-october .detail-media:nth-child(2) img": {
    "alt": "Autumn collage with a mug, candle, pumpkin, cupcake, scarf, and leaf stickers over red foliage"
  },
  "#visual-tutoring-october .detail-media:nth-child(3) img": {
    "alt": "October carousel closing slide inviting students to the Tutoring Center in ELC 204, framed by red autumn leaves"
  }
});

Object.assign(zh.copy, {
  "#visual-tutoring-october h3": "Officially October · 十月开场",
  "#visual-tutoring-october .tutoring-series-copy p": "三张秋日主题轮播图，以红叶摄影、趣味拼贴与辅导中心邀请串联完整内容。",
  "#visual-tutoring-caption-october-cover": "Officially October · 封面",
  "#visual-tutoring-caption-october-mood": "秋日氛围 · 拼贴",
  "#visual-tutoring-caption-october-invitation": "Tutoring Center · 到访邀请",
  "#visual-tutoring-work .tutoring-intro": "精选宣传海报、服务信息图、季节主题轮播、学习技巧长图与西班牙裔传统月双语人物专题。点击图片可查看完整设计。"
});
Object.assign(zh.attributes, {
  "#visual-tutoring-october .detail-media:nth-child(1) img": {
    "alt": "Officially October 轮播封面：红色秋叶、纸张纹理与手写十月标题"
  },
  "#visual-tutoring-october .detail-media:nth-child(2) img": {
    "alt": "秋日拼贴：红叶背景上叠加马克杯、蜡烛、南瓜、纸杯蛋糕、围巾和叶片贴纸"
  },
  "#visual-tutoring-october .detail-media:nth-child(3) img": {
    "alt": "十月轮播收尾图：红叶照片围绕到访 Tutoring Center 的邀请，标注 ELC 204"
  }
});

Object.assign(en.attributes, {
  "#top .hero-portrait img": {
    "alt": "Portrait of Mukun Sun"
  },
  ".experience-row--suu-tutoring .experience-media a": {
    "aria-label": "View selected Tutoring Center designs"
  },
  ".experience-row--suu-tutoring .experience-media img": {
    "alt": "Tutoring Center poster inviting students to stop working harder and start working smarter"
  },
  "#tutoring-dialog": {
    "aria-label": "Enlarged Tutoring Center design"
  },
  "#tutoring-dialog .dialog-close": {
    "aria-label": "Close image",
    "title": "Close (Esc)"
  }
});
Object.assign(zh.attributes, {
  "#top .hero-portrait img": {
    "alt": "孙慕坤肖像"
  },
  ".experience-row--suu-tutoring .experience-media a": {
    "aria-label": "查看辅导中心设计精选"
  },
  ".experience-row--suu-tutoring .experience-media img": {
    "alt": "辅导中心宣传海报：别再只是更努力，开始更聪明地学习"
  },
  "#tutoring-dialog": {
    "aria-label": "辅导中心设计大图"
  },
  "#tutoring-dialog .dialog-close": {
    "aria-label": "关闭图片",
    "title": "关闭（Esc）"
  }
});

Object.assign(en.copy, {
  '#visual-concerts-title': 'Jazz concert posters',
  '#visual-tutoring-infographic h3': 'Midterms are coming.',
  '#visual-tutoring-infographic .tutoring-series-copy p': 'A service infographic bringing drop-in tutoring, PAL groups, study squads, and recurring one-on-one support into one guide.',
  '#visual-tutoring-caption-infographic': 'Midterms are coming · Service infographic'
});
Object.assign(zh.copy, {
  '#visual-concerts-title': '爵士音乐会海报',
  '#visual-tutoring-infographic h3': '期中考试将至。',
  '#visual-tutoring-infographic .tutoring-series-copy p': '一张服务信息图，将随到随学辅导、PAL 学习小组、Study Squads 与定期一对一辅导整理成清晰的指南。',
  '#visual-tutoring-caption-infographic': '期中考试将至 · 辅导服务信息图'
});
Object.assign(en.attributes, {
  '#visual-tutoring-infographic img': { alt: 'Red and white Midterms are coming infographic explaining four SUU Tutoring Center services' }
});
Object.assign(zh.attributes, {
  '#visual-tutoring-infographic img': { alt: '红白配色的期中考试服务信息图，介绍 SUU 学习辅导中心的四种学习支持服务' }
});


// Current resume sync: October 26, 2026. New selectors are stable across row ordering.
Object.assign(en.copy, {
  "#edu .edu-skills summary": "Additional skills",
  "#edu .edu-skills .edu-content-tools": "Content and design: Canva, CapCut, Adobe Premiere Pro, Adobe Photoshop, and CorelDRAW.",
  "#edu .edu-skills .edu-social-tools": "Campaign operations: Meta Business Suite, content calendars, and audience research across Instagram, Facebook, LinkedIn, and Reddit.",
  "#edu .edu-skills .edu-languages": "Languages: Mandarin (native), English (professional working proficiency).",
  "#edu .edu-tools": "I use Python to clean, aggregate, and visualize data, R for linear regression and visualization, and Excel PivotTables and VLOOKUP for reporting. I also use Google Analytics and track campaign KPIs.",
  "#edu .edu-record": "SUU GPA: 3.66/4.0 · Dean's List, Spring 2026",
  "#projects .project-row--microloud .project-copy strong": "Microloud",
  "#projects .project-row--microloud .project-copy span": "Developing an AI-powered marketing tool to help artists with limited budgets attract potential clients. I developed the brand positioning, cross-channel content plans, and a measurement framework.",
  "#projects .project-row--microloud .project-status": "In development · Jul 2026 - Present",
  "#projects .project-row--microloud .project-action": "Explore the project <span aria-hidden=\"true\">→</span>",
  "#contact .contact-intro": "Open to 2027 graduate opportunities across the U.S. Reach me by email or LinkedIn.",
  "#microloud-nav .brand": "Mukun Sun · Microloud",
  "#microloud-nav .links": "<a href=\"#microloud-overview\">Overview</a><a href=\"#microloud-work\">Work to date</a><a href=\"#microloud-measurement\">Measurement plan</a>",
  "#microloud-nav .compact-nav summary": "Sections",
  "#microloud-nav .compact-links": "<a href=\"#microloud-overview\">Overview</a><a href=\"#microloud-work\">Work to date</a><a href=\"#microloud-measurement\">Measurement plan</a><a href=\"../index.html#projects\">Portfolio index</a>",
  "#microloud-nav .back-link": "← Portfolio index",
  "#microloud-hero h1": "Microloud",
  "#microloud-hero .detail-deck": "Developing an AI-powered marketing tool to help artists with limited budgets attract potential clients.",
  "#microloud-hero .detail-meta": "Artist marketing tool · Jul 2026 - Present",
  "#microloud-hero .project-state": "In development",
  "#microloud-overview h2": "The problem",
  "#microloud-overview .detail-section-copy": "<p>Artists with limited marketing budgets need a practical way to reach potential clients. Microloud explores how AI can support that work while keeping the artist's voice and goals at the center.</p>",
  "#microloud-work h2": "Work to date",
  "#microloud-work .detail-section-copy": "<p>I defined the target audiences and channel roles, developed the brand positioning and cross-channel content plans, and built a measurement framework to guide product development and evaluate marketing performance.</p><p>The project is still in development. The material presented here is the current strategy and measurement plan.</p>",
  "#microloud-measurement h2": "Measurement plan",
  "#microloud-measurement .detail-section-copy": "<p>The plan tracks content engagement and visits from campaign links to understand which messages and channels bring interest. As the tool develops, actual inquiries and client acquisition will need to be measured separately.</p><p>The next step is to test the product's usefulness and use the feedback to refine it.</p>",
  "#microloud-footer span": "Mukun Sun · Microloud",
  "#microloud-footer a": "Return to projects"
});
Object.assign(en.metadata, {
  "microloud": {
    "title": "Microloud | AI-Powered Artist Marketing | Mukun Sun",
    "description": "An AI-powered marketing tool in development to help artists with limited budgets attract potential clients."
  }
});
Object.assign(en.navLabels, {"microloud":"Project navigation","tutoring":"Experience navigation"});
Object.assign(zh.copy, {
  "#edu .edu-skills summary": "更多技能",
  "#edu .edu-skills .edu-content-tools": "内容与设计：Canva、CapCut、Adobe Premiere Pro、Adobe Photoshop 和 CorelDRAW。",
  "#edu .edu-skills .edu-social-tools": "社交运营：使用 Meta Business Suite，制定内容日历，并在 Instagram、Facebook、LinkedIn 和 Reddit 上开展受众研究。",
  "#edu .edu-skills .edu-languages": "语言：普通话（母语）、英语（可用于专业工作）。",
  "#edu .edu-tools": "我用 Python 清理、汇总和可视化数据，用 R 做线性回归和可视化，用 Excel 数据透视表和 VLOOKUP 制作报告。我也使用 Google Analytics，并跟踪营销活动的关键指标。",
  "#edu .edu-record": "SUU GPA：3.66/4.0 · 2026 年春季院长名单",
  "#projects .project-row--microloud .project-copy strong": "Microloud",
  "#projects .project-row--microloud .project-copy span": "正在开发一款 AI 营销工具，帮助预算有限的艺术家吸引潜在客户。我负责品牌定位、跨渠道内容规划和效果评估框架。",
  "#projects .project-row--microloud .project-status": "开发中 · 2026 年 7 月至今",
  "#projects .project-row--microloud .project-action": "了解项目 <span aria-hidden=\"true\">→</span>",
  "#contact .contact-intro": "关注全美 2027 届毕业生机会，欢迎通过邮件或 LinkedIn 联系我。",
  "#microloud-nav .brand": "孙慕坤 · Microloud",
  "#microloud-nav .links": "<a href=\"#microloud-overview\">问题</a><a href=\"#microloud-work\">当前工作</a><a href=\"#microloud-measurement\">衡量计划</a>",
  "#microloud-nav .compact-nav summary": "目录",
  "#microloud-nav .compact-links": "<a href=\"#microloud-overview\">问题</a><a href=\"#microloud-work\">当前工作</a><a href=\"#microloud-measurement\">衡量计划</a><a href=\"../index.html#projects\">返回作品集</a>",
  "#microloud-nav .back-link": "← 返回作品集",
  "#microloud-hero h1": "Microloud",
  "#microloud-hero .detail-deck": "正在开发以 AI 为基础的营销工具，帮助预算有限的艺术家吸引潜在客户。",
  "#microloud-hero .detail-meta": "艺术家营销工具 · 2026 年 7 月至今",
  "#microloud-hero .project-state": "开发中",
  "#microloud-overview h2": "要解决的问题",
  "#microloud-overview .detail-section-copy": "<p>营销预算有限的艺术家，需要更实用的方式接触潜在客户。Microloud 探索如何用 AI 支持这项工作，同时保留艺术家自己的表达与目标。</p>",
  "#microloud-work h2": "当前工作",
  "#microloud-work .detail-section-copy": "<p>我明确了目标受众与各渠道的分工，完成品牌定位和跨渠道内容规划，并建立衡量框架，用于指导产品开发和评估营销效果。</p><p>项目仍在开发中，这里展示的是当前策略与衡量方案。</p>",
  "#microloud-measurement h2": "衡量计划",
  "#microloud-measurement .detail-section-copy": "<p>计划通过内容互动与带来源标记的链接访问，了解哪些信息和渠道带来兴趣。随着工具推进，实际咨询与获客结果需要分别记录。</p><p>下一步是测试产品是否有用，并根据反馈继续调整。</p>",
  "#microloud-footer span": "孙慕坤 · Microloud",
  "#microloud-footer a": "返回项目列表"
});
Object.assign(zh.metadata, {
  "microloud": {
    "title": "Microloud | AI 艺术家营销工具 | 孙慕坤",
    "description": "开发中的 AI 营销工具，帮助预算有限的艺术家吸引潜在客户。"
  }
});
Object.assign(zh.navLabels, {"microloud":"项目导航","tutoring":"工作经历导航"});

Object.assign(en.attributes, {
  '#microloud-nav .lang-switch': { 'aria-label': 'Language' },
  '#microloud-nav .compact-nav summary': { 'aria-label': 'Open project navigation' },
  '#microloud-nav .compact-links': { 'aria-label': 'Project sections' }
});
Object.assign(zh.attributes, {
  '#microloud-nav .lang-switch': { 'aria-label': '语言' },
  '#microloud-nav .compact-nav summary': { 'aria-label': '打开项目导航' },
  '#microloud-nav .compact-links': { 'aria-label': '项目目录' }
});

// LinkedIn and supplied resume checked November 11, 2026. Disclosure roots stay intact on language changes.
Object.assign(en.copy, {
  "#experience .experience-previous summary": "Earlier experience",
  "#earlier-teaching .previous-title": "Interpreter and Teaching Assistant",
  "#earlier-teaching .previous-meta": "Southern Utah University · May 2026 · Wuhan, China",
  "#earlier-teaching .previous-description": "Interpreted for Professor Sharon Lyman's English writing program at Wuhan Polytechnic University and organized course records and scores for 200+ students in Excel.",
  "#earlier-dominos .previous-title": "Team Member · Domino's",
  "#earlier-dominos .previous-meta": "Part-time · Feb 2025 - May 2025 · Wuhan, China",
  "#earlier-dominos .previous-description": "Worked across front-of-house service, kitchen, and delivery, handling orders during busy shifts alongside full-time study.",
  "#edu .edu-credentials summary": "SUU competency credentials",
  "#edu .credential-context": "Issued by Southern Utah University, September-November 2026. Select a credential to view its public record.",
  "#credential-engaged-influencer": "Engaged Influencer",
  "#credential-task-prioritization": "Task Prioritization",
  "#credential-versatile-communicator": "Versatile Communicator",
  "#credential-dedication": "Dedication",
  "#credential-appropriate-inquiry": "Appropriate Inquiry",
  "#credential-attention-to-detail": "Attention to Detail",
  "#credential-organized-communicator": "Organized Communicator",
  "#credential-present-prepared": "Present &amp; Prepared",
  "#edu .credential-list .credential-issued--sep": "Sep 2026",
  "#edu .credential-list .credential-issued--oct": "Oct 2026",
  "#edu .credential-list .credential-issued--nov": "Nov 2026"
});
Object.assign(zh.copy, {
  "#experience .experience-previous summary": "更早的工作经历",
  "#earlier-teaching .previous-title": "口译与英语写作助教",
  "#earlier-teaching .previous-meta": "南犹他大学 · 2026 年 5 月 · 中国武汉",
  "#earlier-teaching .previous-description": "为 Sharon Lyman 教授在武汉轻工大学开展的英语写作课程提供口译支持，并使用 Excel 整理 200 多名学生的课程记录与成绩。",
  "#earlier-dominos .previous-title": "门店团队成员 · Domino's",
  "#earlier-dominos .previous-meta": "兼职 · 2025 年 2-5 月 · 中国武汉",
  "#earlier-dominos .previous-description": "在全日制学习期间兼顾门店工作，轮岗前台、后厨与配送，处理订单并应对繁忙班次。",
  "#edu .edu-credentials summary": "SUU 能力认证",
  "#edu .credential-context": "由南犹他大学于 2026 年 9-11 月颁发。点击名称可查看公开认证记录。",
  "#credential-engaged-influencer": "Engaged Influencer<span class=\"credential-translation\">积极参与与影响力</span>",
  "#credential-task-prioritization": "Task Prioritization<span class=\"credential-translation\">任务优先级管理</span>",
  "#credential-versatile-communicator": "Versatile Communicator<span class=\"credential-translation\">多场景沟通</span>",
  "#credential-dedication": "Dedication<span class=\"credential-translation\">投入与坚持</span>",
  "#credential-appropriate-inquiry": "Appropriate Inquiry<span class=\"credential-translation\">有效提问</span>",
  "#credential-attention-to-detail": "Attention to Detail<span class=\"credential-translation\">注重细节</span>",
  "#credential-organized-communicator": "Organized Communicator<span class=\"credential-translation\">条理化沟通</span>",
  "#credential-present-prepared": "Present &amp; Prepared<span class=\"credential-translation\">专注与准备</span>",
  "#edu .credential-list .credential-issued--sep": "2026 年 9 月",
  "#edu .credential-list .credential-issued--oct": "2026 年 10 月",
  "#edu .credential-list .credential-issued--nov": "2026 年 11 月"
});

Object.assign(en.copy, {
  '#projects .project-row--airbnb .project-copy strong': 'NYC Airbnb Pricing',
  '#projects .project-row--airbnb .project-copy span': 'Analyzed 3,542 entire-home listings in R to see how nightly asking prices vary with bathroom count, guest capacity, and borough.',
  '#projects .project-row--airbnb .project-action': 'View case study <span aria-hidden="true">→</span>',
  '#airbnb-nav .brand': 'Mukun Sun',
  "#airbnb-nav .links": "<a href=\"#airbnb-method\">Data</a><a href=\"#airbnb-model\">Model</a><a href=\"#airbnb-checks\">Model checks</a><a href=\"#airbnb-tableau\">Tableau</a>",
  '#airbnb-nav .compact-nav summary': 'Sections',
  "#airbnb-nav .compact-links": "<a href=\"#airbnb-method\">Data</a><a href=\"#airbnb-model\">Model</a><a href=\"#airbnb-checks\">Model checks</a><a href=\"#airbnb-tableau\">Tableau</a><a href=\"../index.html#projects\">Projects</a>",
  '#airbnb-nav .back-link': '← Projects',
  '#airbnb-hero .detail-eyebrow': 'Southern Utah University · Fall 2026',
  '#airbnb-hero h1': 'NYC Airbnb Pricing',
  '#airbnb-hero .detail-deck': 'How does the nightly asking price vary with an extra bathroom when two entire homes sleep the same number of guests and are in the same borough?',
  '#airbnb-hero .airbnb-estimate p': 'Higher fitted geometric mean nightly asking price per additional bathroom. The 95% bootstrap confidence interval was +36.0% to +49.7%.',
  '#airbnb-chart-title': 'A four-guest stay in Brooklyn',
  '#airbnb-hero .airbnb-chart-unit': 'Fitted nightly asking prices in USD',
  '#airbnb-hero .airbnb-one-bath': '1 bath',
  '#airbnb-hero .airbnb-two-baths': '2 baths',
  '#airbnb-hero .airbnb-one-interval': '95% confidence interval $136.53–$142.06. Approximate 95% individual prediction interval $65–$299.',
  '#airbnb-hero .airbnb-two-interval': '95% confidence interval $189.51–$207.85. Approximate 95% individual prediction interval $92–$427.',
  '#airbnb-hero .airbnb-legend-fit span': 'Estimate and 95% confidence interval',
  '#airbnb-hero .airbnb-legend-prediction span': 'Approximate 95% individual prediction interval',
  "#airbnb-hero .airbnb-chart-note": "The fitted prices differ by $59.29 per night. The individual intervals overlap substantially and assume constant log-error variance.",
  "#airbnb-checks .airbnb-checks-summary": "All checks gave a positive association. The estimate barely shifted when I removed unusual listings. It moved more when I changed the comparison or accounted for more listing features.",
  "#airbnb-checks .airbnb-checks-models": "The quadratic model allows the price gap to change with bathroom count. Its 54.5% estimate is for the Brooklyn example at the top of the page. The model with neighborhood and listing features explained 59.9% of log-price variation on the same rows. Separate interaction checks suggested the gap may vary by borough and capacity, though uneven residual spread makes those tests exploratory.",
  "#airbnb-checks .airbnb-checks-limits": "The dataset gives asking prices, with no collection date, floor area, property condition, or booking outcomes. These estimates describe associations within the sample.",
  "#airbnb-checks thead th:nth-child(1)": "Comparison",
  "#airbnb-checks thead th:nth-child(2)": "Estimated difference",
  "#airbnb-checks tbody tr:nth-child(1) th": "Baseline <span>Same borough and guest capacity</span>",
  "#airbnb-checks tbody tr:nth-child(2) th": "One- and two-bath listings only <span>3,359 listings</span>",
  "#airbnb-checks tbody tr:nth-child(3) th": "Quadratic model <span>One to two baths, Brooklyn, four guests</span>",
  "#airbnb-checks tbody tr:nth-child(4) th": "Neighborhood and listing features <span>Amenities, property type, cleaning fee, and cancellation policy</span>",
  '#airbnb-tableau h2': 'From analysis to Tableau',
  '#airbnb-tableau .detail-section-copy': '<p>In the related ANLY 2500 team project, I documented the dataset, checked reported cleaning counts and data types, and analyzed how prices varied by guest capacity. I led the Tableau dashboard layout and shared filters, and built the worksheet that examined the relationship between review scores and price.</p><p>The dashboard helped users find comparable listings by location, room type, and guest capacity.</p>',
  '#airbnb-footer span': 'Mukun Sun · NYC Airbnb Pricing',
  '#airbnb-footer a': 'Return to projects',
  "#airbnb-method .airbnb-lead": "<p>I started with the NYC subset of the Kaggle Airbnb Price Dataset for my MATH 3150 final project. I focused on entire homes and apartments because private or shared rooms can share bathrooms. I kept half baths, the two zero-bath records, and all positive asking prices for the baseline, then checked whether those choices mattered.</p>",
  "#airbnb-sample h3": "From raw rows to the model sample",
  "#airbnb-sample li:nth-child(1) span": "Raw NYC rows",
  "#airbnb-sample li:nth-child(2) span": "After removing 100 exact duplicates",
  "#airbnb-sample li:nth-child(3) span": "Entire homes after excluding 3,421 private or shared rooms",
  "#airbnb-sample li:nth-child(4) span": "After excluding 36 missing guest counts and one negative price",
  "#airbnb-method-title": "Which listings made the cut?",
  "#airbnb-eda-price h3": "Distribution of nightly prices",
  "#airbnb-eda-price .airbnb-units": "Nightly asking price (USD) · Number of listings",
  "#airbnb-eda-price figcaption": "The median was $165, marked by the dashed line. The middle half ranged from $122 to $225, while the most expensive listing reached $1,975.",
  "#airbnb-eda-baths h3": "Raw prices by bathroom count",
  "#airbnb-eda-baths .airbnb-units": "Bathroom count and group size · Nightly price on a log scale",
  "#airbnb-eda-baths figcaption": "The raw medians were $150 for one bath and $300 for two. Prices overlap, and the two groups contain 3,079 and 280 listings respectively. Each box spans the middle half of its group.",
  "#airbnb-eda-capacity h3": "Bathrooms and guest capacity",
  "#airbnb-eda-capacity .airbnb-units": "Bathroom count · Maximum guests · Color indicates listing count",
  "#airbnb-eda-capacity figcaption": "Bathroom count and capacity were positively correlated (r = 0.53). Brighter cells contain more listings. The color scale is logarithmic.",
  "#airbnb-eda-borough h3": "Median price by borough",
  "#airbnb-eda-borough .airbnb-units": "Unadjusted nightly medians (USD) and sample sizes",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(1) .airbnb-borough": "Manhattan",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(2) .airbnb-borough": "Brooklyn",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(3) .airbnb-borough": "Queens",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(4) .airbnb-borough": "Staten Island",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(5) .airbnb-borough": "Bronx",
  "#airbnb-eda-borough figcaption": "Manhattan and Brooklyn account for about 90% of this sample. Both have higher raw median prices than the other three boroughs.",
  "#airbnb-explore .airbnb-lead": "<p>The one- and two-bath medians were far apart. Homes with more bathrooms also tended to sleep more people, and typical prices differed by borough. That led me to compare listings at the same guest capacity and within the same borough.</p>",
  "#airbnb-explore-title": "What the raw data showed",
  "#airbnb-model-dollar h3": "Residuals from the dollar model",
  "#airbnb-model-dollar .airbnb-units": "Fitted price (USD) · Actual minus fitted price (USD)",
  "#airbnb-model-dollar figcaption": "The errors fanned out as fitted prices rose. The lowest fitted price was about −$22.",
  "#airbnb-model-log h3": "Residuals from the log model",
  "#airbnb-model-log .airbnb-units": "Fitted log price · Actual minus fitted log price",
  "#airbnb-model-log figcaption": "On the log scale the fan shape eased. Exponentiating the fitted values gives positive dollar prices. This panel uses log units on both axes.",
  "#airbnb-model-qq h3": "Normal Q–Q plot",
  "#airbnb-model-qq .airbnb-units": "Theoretical normal quantiles · Standardized residuals",
  "#airbnb-model-qq figcaption": "The middle follows the reference line, but both tails bend away. Some listings have unusually large errors.",
  "#airbnb-model-spread h3": "Residual spread after logging",
  "#airbnb-model-spread .airbnb-units": "Fitted log price · Square root of absolute standardized residual",
  "#airbnb-model-spread figcaption": "The smoothed line still trends upward. The log model reduced uneven spread, and some heteroskedasticity remained.",
  "#airbnb-model .airbnb-lead": "<p>I first fit a regression in dollars with bathroom count, maximum guest capacity, and borough. The residuals were more spread out for higher fitted prices. I kept those predictors and refit the model with the natural log of nightly price.</p><p class=\"airbnb-equation\"><strong>ln(price)</strong> = β₀ + β₁ × bathrooms + β₂ × capacity + borough adjustment</p><p>Brooklyn was the reference borough. The baseline estimates one bathroom coefficient for the full sample and explains 44.1% of the variation in log price.</p>",
  "#airbnb-model-title": "Why I modeled log price",
  "#airbnb-bootstrap-draws h3": "Bathroom estimates across 5,000 refits",
  "#airbnb-bootstrap-draws .airbnb-units": "Estimated price difference per extra bathroom · Number of refits",
  "#airbnb-bootstrap-draws figcaption": "The solid line marks +42.6%. The dashed bounds enclose the middle 95% of the bootstrap estimates, from +36.0% to +49.7%.",
  "#airbnb-bootstrap .airbnb-lead": "<p>The bathroom coefficient was about 0.355 on the log scale. Converting with <strong>100 × (exp(β₁) − 1)</strong> gives the estimated percentage difference in fitted geometric mean asking price.</p><p>I sampled whole listing rows with replacement and refit the model 5,000 times. The 2.5th and 97.5th percentiles of those estimates gave the interval. This treats listings as independent, and the dataset has no host ID to account for clustering.</p>",
  "#airbnb-bootstrap-title": "How I estimated uncertainty",
  "#airbnb-sensitivity h3": "Estimated bathroom price difference across checks",
  "#airbnb-sensitivity .airbnb-units": "Percent change in fitted geometric mean price",
  "#airbnb-checks tbody tr:nth-child(5) th": "Omit the most influential listing",
  "#airbnb-checks tbody tr:nth-child(6) th": "Omit zero baths or asking prices of $20 or less",
  "#airbnb-checks-title": "How sensitive was the result?",
});
Object.assign(zh.copy, {
  '#projects .project-row--airbnb .project-copy strong': '纽约 Airbnb 房源定价分析',
  '#projects .project-row--airbnb .project-copy span': '用 R 分析 3,542 套整租房源，了解每晚挂牌价与浴室数量、可住人数及所在行政区的关系。',
  '#projects .project-row--airbnb .project-action': '查看案例 <span aria-hidden="true">→</span>',
  '#airbnb-nav .brand': '孙慕坤',
  "#airbnb-nav .links": "<a href=\"#airbnb-method\">数据</a><a href=\"#airbnb-model\">模型</a><a href=\"#airbnb-checks\">模型检验</a><a href=\"#airbnb-tableau\">Tableau</a>",
  '#airbnb-nav .compact-nav summary': '目录',
  "#airbnb-nav .compact-links": "<a href=\"#airbnb-method\">数据</a><a href=\"#airbnb-model\">模型</a><a href=\"#airbnb-checks\">模型检验</a><a href=\"#airbnb-tableau\">Tableau</a><a href=\"../index.html#projects\">项目列表</a>",
  '#airbnb-nav .back-link': '← 项目列表',
  '#airbnb-hero .detail-eyebrow': '南犹他大学 · 2026 年秋季',
  '#airbnb-hero h1': '纽约 Airbnb 房源定价分析',
  '#airbnb-hero .detail-deck': '同一行政区内、可住人数相同的两套整租房源，多一间浴室，每晚挂牌价相差多少？',
  '#airbnb-hero .airbnb-estimate p': '每多一间浴室，模型拟合的每晚挂牌价几何均值高出 42.6%。95% 自助法置信区间为 +36.0% 至 +49.7%。',
  '#airbnb-chart-title': '布鲁克林可住四人的房源',
  '#airbnb-hero .airbnb-chart-unit': '模型拟合的每晚挂牌价（美元）',
  '#airbnb-hero .airbnb-one-bath': '1 间浴室',
  '#airbnb-hero .airbnb-two-baths': '2 间浴室',
  '#airbnb-hero .airbnb-one-interval': '95% 置信区间为 136.53 至 142.06 美元。单套房源的近似 95% 预测区间为 65 至 299 美元。',
  '#airbnb-hero .airbnb-two-interval': '95% 置信区间为 189.51 至 207.85 美元。单套房源的近似 95% 预测区间为 92 至 427 美元。',
  '#airbnb-hero .airbnb-legend-fit span': '拟合估计及 95% 置信区间',
  '#airbnb-hero .airbnb-legend-prediction span': '单套房源的近似 95% 预测区间',
  "#airbnb-hero .airbnb-chart-note": "两组拟合价格每晚相差 59.29 美元。单套房源的预测区间大幅重叠，并假设对数误差的方差恒定。",
  "#airbnb-checks .airbnb-checks-summary": "各项检验的估计均为正。剔除异常房源后结果几乎没变，更换比较范围或加入房源特征时，价差变化更大。",
  "#airbnb-checks .airbnb-checks-models": "二次项模型允许价差随浴室数量变化。54.5% 对应页面开头的布鲁克林情景。加入街区和房源特征的模型，在同样的样本中解释了 59.9% 的对数价格差异。交互项检验也提示，价差可能因行政区和可住人数而异。由于残差散布不均，这些检验属于探索性分析。",
  "#airbnb-checks .airbnb-checks-limits": "数据记录的是挂牌价，缺少采集日期、房屋面积、房况和实际订房结果。这些估计描述的是样本内的关联。",
  "#airbnb-checks thead th:nth-child(1)": "比较方式",
  "#airbnb-checks thead th:nth-child(2)": "估计价差",
  "#airbnb-checks tbody tr:nth-child(1) th": "基准模型 <span>同一行政区，可住人数相同</span>",
  "#airbnb-checks tbody tr:nth-child(2) th": "仅比较一间和两间浴室 <span>3,359 套房源</span>",
  "#airbnb-checks tbody tr:nth-child(3) th": "二次项模型 <span>布鲁克林，可住四人，从一间到两间浴室</span>",
  "#airbnb-checks tbody tr:nth-child(4) th": "街区和房源特征 <span>设施数量、房产类型、是否收清洁费和取消政策</span>",
  '#airbnb-tableau h2': '从数据分析到 Tableau',
  '#airbnb-tableau .detail-section-copy': '<p>在相关的 ANLY 2500 团队项目中，我编写了数据字典，核对清洗结果中的记录数和数据类型，并分析可住人数与价格的关系。我主导了 Tableau 仪表板的布局和共享筛选器，并制作了分析评分与价格关系的工作表。</p><p>仪表板帮助用户按地段、房源类型和可住人数筛选可比房源。</p>',
  '#airbnb-footer span': '孙慕坤 · 纽约 Airbnb 房源定价分析',
  '#airbnb-footer a': '返回项目列表',
  "#airbnb-method .airbnb-lead": "<p>MATH 3150 期末项目使用了 Kaggle Airbnb Price Dataset 的纽约子集。独立房间和合住房间可能共用浴室，所以我只分析整租房源。基准模型保留了半卫、两条零浴室记录和所有正价格，随后检验这些处理是否影响结果。</p>",
  "#airbnb-sample h3": "从原始数据到建模样本",
  "#airbnb-sample li:nth-child(1) span": "纽约原始记录",
  "#airbnb-sample li:nth-child(2) span": "去除 100 条完全重复的记录",
  "#airbnb-sample li:nth-child(3) span": "排除 3,421 条独立房间或合住记录",
  "#airbnb-sample li:nth-child(4) span": "排除 36 条可住人数缺失记录和 1 条负价格记录",
  "#airbnb-method-title": "哪些房源进入了分析？",
  "#airbnb-eda-price h3": "每晚挂牌价分布",
  "#airbnb-eda-price .airbnb-units": "每晚挂牌价（美元）· 房源数",
  "#airbnb-eda-price figcaption": "虚线标出 165 美元的中位数。中间一半的价格在 122 至 225 美元之间，最高挂牌价为 1,975 美元。",
  "#airbnb-eda-baths h3": "不同浴室数量的原始挂牌价",
  "#airbnb-eda-baths .airbnb-units": "浴室数量与各组样本数 · 每晚挂牌价（对数刻度）",
  "#airbnb-eda-baths figcaption": "一间浴室的原始价格中位数为 150 美元，两间为 300 美元。两组价格有重叠，样本分别为 3,079 和 280 套。箱体表示各组中间一半的价格。",
  "#airbnb-eda-capacity h3": "浴室数量与可住人数",
  "#airbnb-eda-capacity .airbnb-units": "浴室数量 · 最多可住人数 · 颜色表示房源数",
  "#airbnb-eda-capacity figcaption": "浴室数量和可住人数呈正相关（r = 0.53）。颜色越亮，房源越多。色阶为对数刻度。",
  "#airbnb-eda-borough h3": "各行政区挂牌价中位数",
  "#airbnb-eda-borough .airbnb-units": "未调整的每晚挂牌价中位数（美元）和样本数",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(1) .airbnb-borough": "曼哈顿",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(2) .airbnb-borough": "布鲁克林",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(3) .airbnb-borough": "皇后区",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(4) .airbnb-borough": "史泰登岛",
  "#airbnb-eda-borough .airbnb-borough-bars div:nth-child(5) .airbnb-borough": "布朗克斯",
  "#airbnb-eda-borough figcaption": "曼哈顿和布鲁克林合计约占样本的 90%。两地的原始挂牌价中位数均高于另外三个行政区。",
  "#airbnb-explore .airbnb-lead": "<p>一间和两间浴室的房源，价格中位数相差很大。但浴室多的房源通常也能住更多人，各行政区的价格也不同。因此，下一步要比较同一行政区、可住人数相同的房源。</p>",
  "#airbnb-explore-title": "先看价格、房型与地段",
  "#airbnb-model-dollar h3": "原价模型的残差",
  "#airbnb-model-dollar .airbnb-units": "拟合价（美元）· 实际价减拟合价（美元）",
  "#airbnb-model-dollar figcaption": "拟合价越高，残差散布越宽。最低拟合价约为负 22 美元。",
  "#airbnb-model-log h3": "对数模型的残差",
  "#airbnb-model-log .airbnb-units": "拟合对数价格 · 实际与拟合对数价格之差",
  "#airbnb-model-log figcaption": "取对数后，扇形有所收窄。对拟合值取指数可还原为正的美元价格。图中两轴都用对数单位。",
  "#airbnb-model-qq h3": "正态 Q–Q 图",
  "#airbnb-model-qq .airbnb-units": "理论正态分位数 · 标准化残差",
  "#airbnb-model-qq figcaption": "中段接近参考线，两端则偏离，说明少数房源的拟合误差较大。",
  "#airbnb-model-spread h3": "取对数后残差仍有多分散",
  "#airbnb-model-spread .airbnb-units": "拟合对数价格 · 标准化残差绝对值的平方根",
  "#airbnb-model-spread figcaption": "平滑线仍然上升。对数转换缓解了残差散布不均，但模型仍有异方差。",
  "#airbnb-model .airbnb-lead": "<p>我先用浴室数量、最多可住人数和行政区对美元价格做回归。拟合价格越高，残差越分散。于是保留原来的解释变量，把响应变量换成每晚挂牌价的自然对数，再拟合一次。</p><p class=\"airbnb-equation\"><strong>ln（价格）</strong> = β₀ + β₁ × 浴室数量 + β₂ × 可住人数 + 行政区调整项</p><p>布鲁克林是基准行政区。基准模型为全样本估计一个共同的浴室系数，对数价格的样本内解释度为 44.1%。</p>",
  "#airbnb-model-title": "为什么对价格取对数？",
  "#airbnb-bootstrap-draws h3": "5,000 次重拟合得到的浴室价差",
  "#airbnb-bootstrap-draws .airbnb-units": "每多一间浴室的估计价差 · 重拟合次数",
  "#airbnb-bootstrap-draws figcaption": "实线标出 +42.6%。虚线之间为重抽样结果中间的 95%，范围为 +36.0% 至 +49.7%。",
  "#airbnb-bootstrap .airbnb-lead": "<p>浴室的回归系数在对数尺度上约为 0.355。用 <strong>100 × (exp(β₁) − 1)</strong> 换算，就能得到拟合挂牌价几何均值的百分比差异。</p><p>我以整条房源记录为单位做有放回重抽样，并重拟合 5,000 次。取估计值的第 2.5 和 97.5 百分位得到区间。这个做法把房源视为彼此独立，数据也没有房东 ID 来识别同一房东名下的房源。</p>",
  "#airbnb-bootstrap-title": "如何估计不确定性？",
  "#airbnb-sensitivity h3": "不同检验下的浴室价差估计",
  "#airbnb-sensitivity .airbnb-units": "拟合挂牌价几何均值的百分比差异",
  "#airbnb-checks tbody tr:nth-child(5) th": "剔除对模型影响最大的房源",
  "#airbnb-checks tbody tr:nth-child(6) th": "剔除零浴室或挂牌价不超过 20 美元的房源",
  "#airbnb-checks-title": "换一种比较方法，结果差多少？",
});
en.metadata.airbnb = {
  title: 'NYC Airbnb Pricing | Mukun Sun',
  description: 'An R analysis of 3,542 NYC Airbnb listings compares nightly asking prices by bathroom count, guest capacity, and borough.',
  imageAlt: 'NYC Airbnb pricing case study, with model estimates of $139.26 for one bath and $198.55 for two in Brooklyn.',
};
zh.metadata.airbnb = {
  title: '纽约 Airbnb 房源定价分析 | 孙慕坤',
  description: '用 R 分析 3,542 套纽约 Airbnb 整租房源的挂牌价，比较浴室数量、可住人数和行政区与价格的关系。',
  imageAlt: '纽约 Airbnb 房源定价案例。布鲁克林房源的每晚拟合价格为一间浴室 139.26 美元，两间浴室 198.55 美元。',
};
en.navLabels.airbnb = 'Project navigation';
zh.navLabels.airbnb = '项目导航';
Object.assign(en.attributes, {
  '#airbnb-nav .lang-switch': { 'aria-label': 'Language' },
  '#airbnb-nav .compact-nav summary': { 'aria-label': 'Open project navigation' },
  '#airbnb-nav .compact-links': { 'aria-label': 'Project sections' },
});
Object.assign(zh.attributes, {
  '#airbnb-nav .lang-switch': { 'aria-label': '语言' },
  '#airbnb-nav .compact-nav summary': { 'aria-label': '打开项目导航' },
  '#airbnb-nav .compact-links': { 'aria-label': '项目目录' },
});

Object.assign(en.attributes, {
  "#airbnb-eda-price img": {
    "alt": "Histogram of 3,542 prices in $50 bins, heavily concentrated below $300, with a long tail approaching $2,000."
  },
  "#airbnb-eda-baths img": {
    "alt": "Box plots for six bathroom groups. The one- and two-bath boxes overlap. Sample sizes from left to right are 3, 3,079, 85, 280, 48, and 47."
  },
  "#airbnb-eda-capacity img": {
    "alt": "Heatmap of bathroom count and guest capacity. The three largest cells are one-bath listings that sleep two, four, or three guests."
  },
  "#airbnb-model-dollar img": {
    "alt": "Scatter plot of dollar residuals that spreads out as fitted price increases. A dashed horizontal line marks zero and a solid line shows the smoothed trend."
  },
  "#airbnb-model-log img": {
    "alt": "Scatter plot of log-price residuals against fitted log price. The smoothed line lies near zero for most observations."
  },
  "#airbnb-model-qq img": {
    "alt": "The lower tail bends below the normal reference line and the upper tail bends above it."
  },
  "#airbnb-model-spread img": {
    "alt": "Scale-location scatter plot. The orange smooth rises as fitted log price increases."
  },
  "#airbnb-bootstrap-draws img": {
    "alt": "Bootstrap histogram centered near 43%. The highlighted interval spans 36.0% to 49.7%, with the original estimate at 42.6%."
  },
  "#airbnb-dialog": {
    "aria-label": "Enlarged chart"
  },
  "#airbnb-dialog .dialog-close": {
    "aria-label": "Close chart"
  }
});
Object.assign(zh.attributes, {
  "#airbnb-eda-price img": {
    "alt": "3,542 套房源的价格直方图，每组间隔 50 美元。大部分房源低于 300 美元，右侧长尾接近 2,000 美元。"
  },
  "#airbnb-eda-baths img": {
    "alt": "六组浴室数量的箱线图。一间和两间浴室的箱体有重叠。从左至右的样本数分别为 3、3,079、85、280、48 和 47。"
  },
  "#airbnb-eda-capacity img": {
    "alt": "浴室数量和可住人数的热力图。房源最多的三个组合都是一间浴室，分别可住两人、四人和三人。"
  },
  "#airbnb-model-dollar img": {
    "alt": "原价残差散点图。拟合价升高时散点呈扇形散开。虚线表示零，实线表示平滑趋势。"
  },
  "#airbnb-model-log img": {
    "alt": "对数价格残差与拟合对数价格的散点图。多数观测范围内，平滑趋势线接近零。"
  },
  "#airbnb-model-qq img": {
    "alt": "低端残差向下偏离正态参考线，高端残差向上偏离。"
  },
  "#airbnb-model-spread img": {
    "alt": "尺度位置散点图。随着拟合对数价格升高，橙色平滑线逐渐上升。"
  },
  "#airbnb-bootstrap-draws img": {
    "alt": "重抽样直方图的中心在约 43%。高亮区间为 36.0% 至 49.7%，原模型估计值为 42.6%。"
  },
  "#airbnb-dialog": {
    "aria-label": "放大的图表"
  },
  "#airbnb-dialog .dialog-close": {
    "aria-label": "关闭图表"
  }
});

export const LANGUAGES = { en, zh };

function getPageKey(doc) {
  const key = doc?.documentElement?.dataset?.page;
  return PAGE_KEYS.includes(key) ? key : 'home';
}

export function normalizeLanguage(value) {
  return value === 'zh' ? 'zh' : DEFAULT_LANGUAGE;
}

export function getInitialLanguage(storage = globalThis.localStorage) {
  try { return normalizeLanguage(storage?.getItem(STORAGE_KEY)); }
  catch { return DEFAULT_LANGUAGE; }
}

export function applyLanguage(value, doc = globalThis.document, storage = globalThis.localStorage, persist = false) {
  const language = normalizeLanguage(value);
  const config = LANGUAGES[language];
  const pageKey = getPageKey(doc);
  const metadata = config.metadata[pageKey] ?? config.metadata.home;
  doc.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  doc.documentElement.dataset.language = language;
  doc.title = metadata.title;
  const meta = doc.querySelector('meta[name="description"]');
  if (meta) meta.content = metadata.description;
  const socialMetadata = [
    ['meta[property="og:title"]', metadata.title],
    ['meta[property="og:description"]', metadata.description],
    ['meta[name="twitter:title"]', metadata.title],
    ['meta[name="twitter:description"]', metadata.description],
  ];
  for (const [selector, content] of socialMetadata) {
    const socialMeta = doc.querySelector(selector);
    if (socialMeta) socialMeta.content = content;
  }
  if (metadata.imageAlt) {
    const openGraphImageAlt = doc.querySelector('meta[property="og:image:alt"]');
    const twitterImageAlt = doc.querySelector('meta[name="twitter:image:alt"]');
    if (openGraphImageAlt) openGraphImageAlt.content = metadata.imageAlt;
    if (twitterImageAlt) twitterImageAlt.content = metadata.imageAlt;
  }
  const nav = doc.querySelector('.nav, .detail-nav');
  if (nav) nav.setAttribute('aria-label', config.navLabels[pageKey] ?? config.navLabels.home);
  for (const [selector, html] of Object.entries(config.copy)) {
    const elements = doc.querySelectorAll?.(selector) ?? [];
    elements.forEach((element) => { element.innerHTML = html; });
  }
  for (const [file, alt] of Object.entries(config.alts)) {
    const image = doc.querySelector(`img[src$="${file}"]`);
    if (image) image.setAttribute('alt', alt);
  }
  for (const [selector, attributes] of Object.entries(config.attributes)) {
    const element = doc.querySelector(selector);
    if (!element) continue;
    for (const [name, text] of Object.entries(attributes)) element.setAttribute(name, text);
  }
  doc.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (persist) {
    try { storage?.setItem(STORAGE_KEY, language); } catch { /* Storage may be unavailable. */ }
  }
  return language;
}

function boot() {
  const language = getInitialLanguage(localStorage);
  applyLanguage(language);
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang, document, localStorage, true));
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}
