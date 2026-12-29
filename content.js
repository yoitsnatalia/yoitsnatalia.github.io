// Everything the site says. Edit the words here.

const LINKS = {
  linkedin: "https://www.linkedin.com/in/natalia-linn/",
  github: "https://github.com/yoitsnatalia",
  email: "natalial@stanford.edu",
  instagram: "https://www.instagram.com/natalialinn/",
  resume: "https://drive.google.com/file/d/1uYDAN9r7sdRg-fsi5cmEoV56pbsvHqCu/view?usp=sharing",
};

// The section that peeks up under the butterflies
// Profile photo: to switch back to the earlier one, change image to "natalia.webp"
const ME = { name: "Natalia Linn", line: "Software Engineer and Creative", image: "profile-hills.webp", alt: "Natalia smiling outdoors in front of green hills and a bright blue sky" };

const ABOUT = {
  image: "friends-photo.webp",
  alt: "Three friends smiling with their arms around each other in front of a domed stone building at a theme park",
  title: "I love building projects that bring people together.",
  // "to" is the part of the page it jumps to
  jumps: [{ name: "See Imagineering", to: "imagineering" }, { name: "See Hidden Gems", to: "projects", project: 0 }],
  place: "Based in Los Angeles, CA",
  facts: {
    School: "Stanford University | Class of 2027",
    Degree: "B.S. Computer Science",
    Languages: "Python, C++, TypeScript, JavaScript, C, SQL, MATLAB",
    Tools: "Claude Code, Codex, Unreal Engine 5, Git/GitHub, PostgreSQL, Supabase, REST APIs, Figma",
    Frameworks: "React, React Native, Node.js, Express, Tailwind CSS",
    Interests: "Tech, Music, Travel, Yoga",
    Speaking: "English & Spanish",
  },
  // shown beside Resume, from images/tools
  icons: [["Claude Code", "claude-code.svg"], ["OpenAI Codex", "openai.svg"], ["VS Code", "vs-code.svg"], ["Unreal Engine", "unreal.svg"]],
  fun: "I went to a Spanish dual immersion school from 1st to 8th grade, then to Orange County School of the Arts for high school as a vocalist and ballroom dancer.",
};

// **Two stars** make words bold. Pictures live in the images folder.
// Any picture can be a video instead (.mp4, .mov or .webm), with a "poster" picture to show first. Videos always start silent.
const EXPERIENCE = [
  {
    id: "imagineering",
    title: "Walt Disney Imagineering",
    lead: "I built an Unreal Engine 5 pipeline that turns industry-standard light fixture specs into virtual fixtures for Imagineering’s light spectacular simulator.",
    facts: { "My role": "Software Developer Intern", Location: "Glendale, CA", Timeline: "June – September 2026" },
    text: ["WDI virtual designers use it to cut fixture creation time from **8 hours → 1 hour**."],
    info: "This work lives inside proprietary software, so I can’t share images of it here.",
    fun: "I worked to the sounds of BDX droids and Olaf robots every day in the office!",
    quote: { text: "We have loved working with you on the Technology Studio Visualization team this summer. Our customers are already talking about how much time your work is going to save them, and how much more accurate our lights will behave in our live entertainment simulations.", by: "Rob, my mentor" },
    image: "world-of-color.webp", alt: "World of Color at night: rainbow fountains in front of a lit-up Ferris wheel and roller coaster", credit: "World of Color, via ParkSavers",
    // The badge sits on the corner of the big picture. The album is the little carousel.
    corner: { image: "badge-close.webp", alt: "Name badge that reads Natalia, Stanford University, Walt Disney Imagineer" },
    album: [
      { image: "imagineers.webp", alt: "Natalia and two fellow interns in Cars paper glasses, fists out under a START banner", focus: "50% 40%" },
      { image: "certificate.webp", alt: "Natalia’s Disney Internships certificate of achievement, held up in front of a wall of Mickey ears", focus: "50% 100%" },
    ],
  },
  {
    id: "calnetix",
    title: "Testing magnetic bearings at Calnetix",
    lead: "I programmed a MATLAB analysis toolkit for a NASA blower drop-test program.",
    facts: { "My role": "Software Engineering Intern", Company: "Calnetix Technologies", Timeline: "June – August 2025" },
    text: ["I also developed data review and compensator design tools that **engineers kept using** after my internship."],
    fun: "I came into the internship knowing nothing about magnetic bearings but came out an expert!",
    image: "calnetix-talk.webp", alt: "Natalia presenting a data review tool on a large screen",
    prints: [{ image: "calnetix-lab.webp", alt: "A large round machine on a yellow stand in the lab" }, { image: "calnetix-building.webp", alt: "The Calnetix Technologies building with palm trees outside", focus: "60% 40%" }],
    note: { title: "On the world stage", text: "Figures from the toolkit were featured at the 19th International Symposium on Magnetic Bearings." },
    quote: { text: "Natalia is a gifted programmer, who was able to develop several useful tools for the magnetic bearings team at Calnetix in a very short period of time.", by: "Rasish, my manager", link: ["See my LinkedIn", LINKS.linkedin] },
  },
  {
    id: "run-the-future",
    title: "Run the Future",
    lead: "I led the gamification of Cambiar Education’s online entrepreneurship course for **2,000+ youth** worldwide.",
    facts: { "My role": "Product Design Intern", Company: "Cambiar Education", Timeline: "June 2024 – June 2025" },
    text: [],
    links: { "Visit Run the Future": "https://www.cambiareducation.org/cambiar-initiatives/real-world-youth-learning/run-the-future/about" },
    fun: "I got to take what I learned at the Stanford d.school and share it with younger students all over the world!",
    image: "cambiar.webp", alt: "A teacher introducing the Run the Future course to a classroom of students with laptops", credit: "Photo: Cambiar Education",
    note: { title: "What I made", text: "5 educational games, 15 animated videos, and 20+ branded graphics." },
    quote: { text: "The most helpful to me in this lesson was the game ‘little bets’ because it was a good example of how to keep improving a prototype so that it becomes more effective to consumers by using feedback to make positive changes to the idea.", by: "Anonymous student who played my game" },
  },
];

// Each project is a folder. "steps" or "more" open in a glass sheet.
const PROJECTS = [
  {
    name: "Hidden Gems", color: "#c9a2f5", thumb: "gem-pink.webp",
    phones: [["gems-discover.webp", "A map of Palo Alto with friends’ gems on it", "Discover"], ["gems-collect.webp", "A blurred post that unlocks because you are close enough", "Collect"], ["gems-share.webp", "A preview of a new gem before publishing", "Share"]],
    title: "Unearth your next move",
    lead: "Hidden Gems is a map-based app for finding and sharing special spots with friends. Recommendations unlock only when you physically visit them.",
    facts: { "My role": "Developer and designer", Award: "Best Pitch Award", Tools: "React Native, TypeScript, Expo, Supabase, Figma, Claude Code", Team: "Jacob B., Natalia L., Kenny R., Esha T.", Context: "Stanford CS 147, September – December 2026" },
    extra: { name: "Watch the video", step: "Concept" }, // opens the case study at the step with this name
    links: { "Project site": "https://web.stanford.edu/class/cs147/projects/DesignforOfflineExperiences/HiddenGems/" },
    steps: [
      { name: "Final app", title: "How the app works", jump: ["Watch our concept video", "Concept"], text: [
        "Hidden Gems is a map of places your friends recommend. Each recommendation is called a **gem**.",
        "**Discover:** Open the map to see gems near you. Tags like #quiet or #food tell you what kind of place it is.",
        "**Collect:** Go there in person to unlock the gem. Its photo stays blurred until you arrive.",
        "**Share:** Leave a gem at a place you love, with a photo, a note, or a song, for your friends to find.",
      ], phones: [["gems-discover.webp", "The map screen", "Discover"], ["gems-collect.webp", "The collect screen", "Collect"], ["gems-share.webp", "The share screen", "Share"]], thumb: "gem-pink.webp" },
      { name: "Research", title: "Design for Offline Experiences", text: ["Our challenge was to build an app that facilitates interactions in real life. We interviewed people in their 20s and 30s about their social hobbies, including a runner, a gamer, a saxophone player, and a skater.", "The same problems kept coming up: **time, cost, and commitment**."], image: "gems-notes.webp", alt: "Four color-coded boards of sticky notes from the interviews", fit: "contain" },
      { name: "Problem", title: "There’s a high barrier to spontaneity", text: ["People wish there was more adventure and discovery in their everyday lives, yet lack of time and risk of dissatisfaction prevent them from breaking out of their routines."], image: "gems-logo.webp", alt: "Hidden Gems logo: unearth your next move", fit: "contain" },
      { name: "Insight", title: "We trust places our friends love", text: ["We showed people reviews from Google, Yelp, and a friend. **Knowing who it came from** clearly shaped how credible a recommendation felt.", "That led us to a friend-vetted scavenger hunt."], image: "gems-trust.webp", alt: "Two online reviews and a text from a friend recommending Pigeon Point", fit: "contain" },
      { name: "Concept", title: "Our Concept Video", wide: true, image: "gems-concept.mp4", poster: "gems-concept.webp", alt: "Hidden Gems concept video" },
      { name: "Teamwork", title: "Many whiteboards later", text: ["We worked many late nights at Green Library."], image: "team-work.mp4", poster: "team-work.webp", alt: "Time-lapse of the Hidden Gems team working around a table" },
      { name: "Prototypes", title: "From sketch to working app", text: ["We tested a **Low-Fi paper prototype** and a **Med-Fi Figma prototype**.", "Our classmates conducted a heuristic evaluation of our designs and gave us feedback, which we used to improve the final app."], image: "gems-maps.webp", labels: ["Low-Fi paper", "Med-Fi Figma", "Final app"], alt: "The map screen as a paper sketch, a Figma mockup, and the finished app", fit: "contain" },
    ],
  },
  {
    name: "Eye Mech", color: "#9fc3f5", image: "eye-mech.mp4", poster: "eye-mech.webp", alt: "Demo of two mechanical eyes blinking and looking around",
    title: "Expressive Mechanics",
    lead: "3D-printed eyes with lifelike gaze shifts, blinks, side-eyes, and eye rolls.",
    facts: { Tools: "Raspberry Pi Pico, MicroPython, 3D printing", Timeline: "August – December 2025" },
    more: ["Printed and assembled from Will Cogley’s ε-Series design, then programmed and tuned against video of real eye movement."],
    steps: [
      { name: "Demo", image: "eye-mech.mp4", poster: "eye-mech.webp", alt: "Demo of two mechanical eyes blinking and looking around" },
      { name: "Close-up", image: "eyes.webp", alt: "Two green mechanical eyes in a black 3D-printed frame with orange servo wires", focus: "50% 60%" },
    ],
    links: { "Watch the tutorial": "https://youtu.be/uzPisRAmo2s" },
  },
  {
    name: "Ukulele", color: "#f8cf8a", image: "ukulele.webp", alt: "Two people holding the wired-up wooden ukulele, painted with a raspberry and flames", focus: "70% 50%",
    title: "A ukulele with no strings",
    lead: "A bare-metal ukulele powered by a computer programmed from scratch on a Raspberry Pi.",
    facts: { Tools: "C, Raspberry Pi", Context: "CS107E final project", Team: "Natalia Linn, Esha Gupta" },
    about: { title: "What is CS107E?", text: "Computer Systems from the Ground Up teaches **bare-metal programming**: no operating system and few libraries. You work up from assembly to C to coding a simple computer. It’s **one of the most difficult and time-consuming CS classes at Stanford**." },
    more: ["Button circuits act as frets, an accelerometer senses strumming, and a speaker plays each note.", "It mixes .wav files to form different notes and chords."],
    steps: [
      { name: "The build", image: "ukulele.webp", alt: "Two people holding the wired-up wooden ukulele, painted with a raspberry and flames", focus: "70% 50%" },
      { name: "Playing it", image: "ukulele-play.webp", alt: "Someone in a dark red dress sitting on a lab table and playing the wired-up ukulele", focus: "50% 28%" },
      { name: "In the lab", image: "cs107e-lab.webp", alt: "Natalia taking a selfie at a lab table covered in laptops, wires, and a Raspberry Pi", focus: "50% 75%" },
      { name: "The class", image: "cs107e-class.webp", alt: "Natalia taking a selfie with the whole CS107E class in the lab", focus: "50% 38%" },
    ],
  },
  {
    name: "Croptails", color: "#bfe0a0", image: "croptails.webp", alt: "Croptails title screen: a pixel-art farm on an island",
    title: "A tiny farm game",
    lead: "A complete 2D farming simulation inspired by Stardew Valley.",
    facts: { Tools: "Godot, GDScript", Context: "Tutorial project" },
    more: ["Tilemaps, character and NPC movement, day/night cycles, inventory, and save/load systems.", "Built by following a 25-episode Godot series by Rapid Vectors."],
    links: { Play: "https://yoitsnatalia.itch.io/croptails", Tutorial: "https://youtu.be/it0lsREGdmc" },
  },
  {
    name: "Attention Span", color: "#f5a3a0", image: "attention-span.mp4", poster: "attention-span.webp", shape: "9 / 8", alt: "The Mona Lisa projected onto a red frame outdoors at dusk, with bright game footage flashing over it as people watch",
    title: "Keeping the viewer engaged",
    lead: "An art installation about how short-form content is shrinking our attention spans.",
    facts: { Tools: "TouchDesigner, MediaPipe, projection mapping", Class: "ARTSTUDI 114, World Building: Sound, Video, Space", Team: "Natalia Linn, Daniel Rashes", Timeline: "May 2026" },
    more: [
      "This installation is a commentary on how short-form content is shortening our attention spans. People joke that one day humans won’t be able to focus on a task without fast, flashy visuals like Subway Surfers.",
      "In **TouchDesigner**, we use **MediaPipe** to track the viewer’s eyes and assess whether they are watching. If they are, we overlay a Subway Surfers clip on the Mona Lisa to “keep the viewer engaged.” Otherwise, the Mona Lisa is still.",
      "The piece juxtaposes how entertainment has evolved over time and is meant to provoke a comedic and unsettling feeling.",
    ],
  },
];

const LEADERSHIP = [
  {
    name: "Monarch", role: "Band Leader, Lead Vocalist", when: "October 2025 – Present", color: "#f8c39a",
    image: "monarch-fence.webp", alt: "Five members of Monarch in front of a tall black fence, with a green bass and a sticker-covered guitar", focus: "50% 55%",
    title: "Leading a Pop‑Rock Band",
    text: ["I started a band called Monarch and led us through **25+ gigs**, managing bookings, finances, rehearsals, and social media."],
    links: { Instagram: "https://www.instagram.com/monarchonstage/" },
    shape: "6 / 5",
    slides: [
      { image: "monarch-fence.webp", alt: "Five members of Monarch in front of a tall black fence, with a green bass and a sticker-covered guitar", focus: "50% 72%" },
      { image: "monarch-show.webp", alt: "Monarch playing to a packed room under pink and purple lights" },
      { image: "monarch-setlist.webp", alt: "Two handwritten Monarch setlists decorated with a smiley face, a star, and a guitar" },
    ],
  },
  {
    name: "Stanford Concert Network", role: "Student Band Coordinator", when: "September 2026 – Present", color: "#a9d8ea",
    image: "battle.webp", alt: "Hand-drawn Battle of the Bands poster: a guitarist on a blue horse defeats a knight", focus: "50% 0%", fit: "contain",
    title: "Organizing Live Music Across Campus",
    text: ["I produce a quarterly student band showcase on a **$2,000+ budget**, managing venue, programming, audio and tech, marketing, and logistics.", "I also mentor students starting their own bands."],
    slides: [
      { image: "battle.webp", alt: "Hand-drawn Battle of the Bands poster: a guitarist on a blue horse defeats a knight" },
      { image: "homecoming.webp", alt: "Homecoming concert poster: two vintage football players face off in blue and red, November 20 at Xanadu" },
      { image: "lovers-rock.webp", alt: "Lovers Rock concert poster in red and black, Friday February 13 at 680 Lomita" },
    ],
    links: { Instagram: "https://www.instagram.com/stanford.concert.network/" },
  },
];

// The big framed carousel at the very end
const THANKS = "Thank you to the best college friend group ever <3";
const GRADUATION = [
  { image: "grad-quad.webp", alt: "Friends in white with red Stanford stoles posing on the steps in front of Memorial Church", focus: "40% 50%" },
  { image: "grad-statues.webp", alt: "Friends in white with red Stanford stoles laughing and climbing on statues in the Main Quad", focus: "50% 82%" },
];
