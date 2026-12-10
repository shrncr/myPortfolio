// Content for the homepage. Edit here; the sections read from these lists.

export const links = {
  linkedin: "https://www.linkedin.com/in/sara-hrnciar-681568271/",
  github: "https://github.com/shrncr",
};

export const views = [
  { id: "professional", label: "Professional" },
  { id: "academic", label: "Academic" },
  { id: "all", label: "Everything" },
];

export const intro = {
  lead:
    "I graduated magna cum laude from The University of Tampa with a B.S. in Computer Science and a minor in mathematics. In Spring 2027, I'm starting my M.S. in Computer Science at Georgia Tech through OMSCS, specializing in artificial intelligence.",
  professional:
    "I have a strong foundation in the core principles of computer science, and I'm confident in my ability to quickly learn new tools when they're needed. I'm particularly focused on theory, data structures, and algorithms, but I'm also comfortable building interfaces when necessary.",
  academic:
    "My research interests include theory of computation as well as human centered computing. I admire that my skills can truly impact the world around me, from academia to humanity! Through my research in usability testing, personal projects, and experience as a tutor and teacher, I aspire to make as many peoples' lives as easy as possible.",
  all:
    "I have a strong foundation in the core principles of computer science, and I'm confident in my ability to quickly learn new tools when they're needed. I'm particularly focused on theory, data structures, and algorithms, but I'm also comfortable building interfaces when necessary. Through my research in usability testing, personal projects, and experience as a tutor and teacher, I aspire to make as many peoples' lives as easy as possible.",
};

export const stack = [
  "React", "Next.js", "Node.js", "Tailwind CSS", "JavaScript", "TypeScript",
  "Python", "MongoDB", "PostgreSQL", "MySQL", "Vercel", "Trello", "Figma",
  "Git", "Flask", "Express.js", "Postman", "AWS Gateway", "AWS Lambda",
  "AWS S3", "Java", "C", "HTML/CSS", "Scala", "Lua", "PHP", "R",
];

export const education = [
  {
    degree: "M.S. Computer Science",
    school: "Georgia Institute of Technology",
    date: "Starting Spring 2027",
    details: "Online Master of Science in Computer Science (OMSCS), specializing in artificial intelligence.",
  },
  {
    degree: "B.S. Computer Science, minor in mathematics",
    school: "The University of Tampa",
    date: "",
    details: "Graduated magna cum laude.",
  },
];

export const experiences = [
  {
    academic: false,
    professional: true,
    title: "Solutions Architect II, IBM watsonx",
    company: "TD SYNNEX",
    date: "Mar. 2026 - Present",
    description:
      "Promoted to Solutions Architect II. Subject matter expert for IBM watsonx Orchestrate and IBM Bob, speaking and giving live demos at industry events, and earning IBM certifications in watsonx Orchestrate and Bob.",
  },
  {
    academic: true,
    professional: false,
    title: "Publication",
    company: "The Routledge Handbook of User Experience in Technical Communication",
    date: "Nov. 2024 - In progress",
    description:
      "Co-authoring (with Dr. Lorraine Jacques), “Creating UX Partnerships with Industry Stakeholders: A Case Study in Community Driven Educational Apps”",
  },
  {
    academic: false,
    professional: true,
    title: "Solutions Architect I, IBM watsonx",
    company: "TD SYNNEX",
    date: "May 2024 - Mar. 2026",
    description:
      "Acting as Subject Matter Expert (SME) for IBM watsonx Orchestrate, data, and AI in cross-functional meetings with clients and business partners. Leading partner enablement sessions, providing hands-on guidance and training to BPs.",
  },
  {
    academic: false,
    professional: true,
    title: "Tech Scholar",
    company: "TD SYNNEX",
    date: "Sept. 2024 - May 2025",
    description:
      "Providing presales design consultation to TD SYNNEX partners. Collaborated with IBM team to create interactive AI client demonstration.",
  },
  {
    academic: true,
    professional: true,
    title: "Coding Instructor",
    company: "The Coder School",
    date: "Sept. 2022 - Feb. 2025",
    description:
      "Mentoring an average of 10 students ages 8-15 per week in long term projects which utilize technologies such as Java, JavaScript, Python, and Lua/Roblox Studio.",
  },
  {
    academic: false,
    professional: true,
    title: "Full Stack Developer",
    company: "University of Tampa / Glazer Children's Museum",
    date: "Jan. 2024 - Aug. 2024",
    description:
      "Developed a web application for the Glazer Children's Museum with a team of undergraduates. Independently deployed, maintained, tested, and improved the application May-August.",
  },
  {
    academic: true,
    professional: false,
    title: "Summer Undergraduate Research Fellow",
    company: "The University of Tampa",
    date: "June 2024 - Aug. 2024",
    description: "Defined and evaluated a model for end user software testing.",
  },
  {
    academic: true,
    professional: true,
    title: "Teaching Assistant",
    company: "Lane Technical High School",
    date: "Aug. 2021 - May 2022",
    description:
      "Led peers in lessons for data science libraries: Pandas, NumPy, and Matplotlib. Assisted groups in development of data science projects exploring citywide social patterns.",
  },
];

export const talks = [
  {
    role: "Panelist",
    title: "Partner Day: AI in Action - What's Working and What's Next",
    venue: "IBM TechXchange 2026, main stage",
    date: "Oct. 2026",
    description:
      "How and where AI is delivering value in the enterprise.",
  },
  {
    role: "Speaker & live demos",
    title: "The Intersection of Technical Debt and Artificial Intelligence: Navigating Modernization and Documentation",
    venue: "ElevateIT: Kansas City Technology Summit, with ASB Resources",
    date: "Sept. 2026",
    description:
      "Live demos of IBM Bob documenting legacy RPG IV code in seconds, then helping with sprint work in Node.js and React.",
  },
  {
    role: "Speaker",
    title: "New Student Convocation",
    venue: "The University of Tampa, College of Social Sciences, Mathematics, and Education",
    date: "Aug. 2026",
    description:
      "What I wish I'd heard before starting college, for the incoming class.",
  },
  {
    role: "Speaker & live demo",
    title: "From Documentation to Modernization: Navigating SDLC with IBM Bob",
    venue: "TechFest Louisville, with ASB Resources",
    date: "Aug. 20, 2026",
    description:
      "A live demo of IBM Bob for code modernization, with Evan Marsh of ASB Resources.",
  },
  {
    role: "Booth demos & interview",
    title: "TD Insights",
    venue: "IBM Think 2026, Boston",
    date: "May 2026",
    description:
      "Dozens of demos of TD SYNNEX's new sales intelligence tool, plus an on-camera interview.",
  },
  {
    role: "Workshop",
    title: "Teaching kids to prompt AI",
    venue: "TD SYNNEX Bring Your Kid to Work Day",
    date: "Apr. 2026",
    description:
      "Taught K-8 students to write better AI prompts with an app I built for our hologram device.",
  },
  {
    role: "Research poster",
    title: "Natural Interaction, Real Feedback: A Qualitative Assessment of Minimally Invasive Model for End-User Testing in Recreational Environments",
    venue: "National Conference on Undergraduate Research (NCUR)",
    date: "Apr. 7-9, 2025",
    description:
      "Presented my undergraduate research on end-user software testing.",
  },
  {
    role: "Research poster",
    title: "Natural Interaction, Real Feedback: A Qualitative Assessment of Minimally Invasive Model for End-User Testing in Recreational Environments",
    venue: "Florida Undergraduate Research Conference (FURC)",
    date: "Feb. 14-15, 2025",
    description:
      "Presented my undergraduate research on end-user software testing.",
  },
  {
    role: "Research poster",
    title: "A Qualitative Assessment of a New End-User Testing Model for Software Quality",
    venue: "SURF Symposium",
    date: "Aug. 2024",
    description:
      "Presented my undergraduate research on end-user software testing.",
  },
];

export const projectCategories = ["Featured", "Web", "OS-Inspired", "DSA", "Hardware", "All"];

export const projects = [
  { title: "Glazer Children's Museum", category: ["Web", "Featured"], skills: ["MongoDB", "Express.js", "React", "Node.js", "AWS"], desc: "Web app built with a few other undergrads for a collaboration between UTampa's Psychology department and a local children's museum.", source: "https://github.com/shrncr/GCM", live: "https://thelearningproject.vercel.app/" },
  { title: "CritterChat", category: ["Hardware", "Featured"], skills: ["Raspberry Pi", "Circuits", "Python", "Tkinter", "Flask"], desc: "Software and hardware that let two Raspberry Pis send videos, drawings, and audio messages to each other. Messages disappear once opened.", source: "https://github.com/shrncr/CritterChat" },
  { title: "PinTheBay", category: ["Web"], skills: ["MongoDB", "Express.js", "React", "Node.js"], desc: "GeoGuessr for residents of Tampa Bay. One photo per day, refreshed daily at 6pm EST.", source: "https://github.com/shrncr", live: "https://www.pinthebay.com/" },
  { title: "NightlyReel", category: ["Web"], skills: ["MongoDB", "Express.js", "React", "Node.js"], desc: "Recommends movies and TV shows similar to the one you're looking for. Filter by streaming service.", source: "https://github.com/shrncr", live: "https://www.nightlyreel.com/" },
  { title: "Sudoku Solver", category: ["DSA", "Featured"], skills: ["Java", "Graph Theory"], desc: "BFS and DLS implemented from a scholarly paper, plus a preprocessing step for boards of any size that runs 3x faster than either.", source: "https://github.com/shrncr/GraphSodoku" },
  { title: "Program Profiler", category: ["DSA", "Featured"], skills: ["Python", "SciPy", "NumPy", "Linear Algebra"], desc: "Estimates how likely a student's work was influenced by an outside source such as GenAI or another student.", source: "https://github.com/shrncr/ProgramProfiler" },
  { title: "Sephora Chrome Extension", category: ["Web"], skills: ["JavaScript"], desc: "A Chrome extension for Sephora's website that flags irritating ingredients.", source: "https://github.com/shrncr/IrritantChrome", live: "https://chromewebstore.google.com/detail/skin-irritant-scanner/dfjalffpecaoggbgcjcfpggjkgabjdkj" },
  { title: "The ButcherShop", category: ["DSA"], skills: ["MongoDB", "MySQL", "Python", "Tkinter"], desc: "Interactive butcher shop checkout screen that connects to MongoDB.", source: "https://github.com/shrncr/Butchershop-Database-Checkout-Screen" },
  { title: "Linked List Sorter", category: ["DSA"], skills: ["Python"], desc: "Quick, merge, bubble, and insertion sort for linked lists.", source: "https://github.com/shrncr/LinkedListSorts" },
  { title: "Cache MME Emulator", category: ["OS-Inspired", "Featured"], skills: ["Java"], desc: "Emulates a computer's cache-CPU system.", source: "https://github.com/shrncr/CacheMMEmulator" },
  { title: "Ziv Encoder", category: ["OS-Inspired"], skills: ["Java"], desc: "Encodes strings to binary with Ziv encoding.", source: "https://github.com/shrncr/encoder" },
  { title: "Trees!", category: ["DSA", "Featured"], skills: ["Java"], desc: "Red-black, binary, and AVL trees.", source: "https://github.com/shrncr/Trees" },
  { title: "Pattern Matching", category: ["DSA"], skills: ["Java"], desc: "Brute force, KMP, and Boyer-Moore pattern matching on a custom linked list class.", source: "https://github.com/shrncr/PatternMatching" },
  { title: "Process Tracing", category: ["OS-Inspired"], skills: ["C"], desc: "Replicates process tracing in an OS.", source: "https://github.com/shrncr/ProcessTracing" },
  { title: "Semaphores!", category: ["OS-Inspired"], skills: ["C"], desc: "Threads and semaphores, visualized as Mario Bros characters opening valves one at a time.", source: "https://github.com/shrncr/SemaphoricValves" },
  { title: "Simon Game", category: ["Hardware"], skills: ["Python", "Raspberry Pi", "Circuits"], desc: "The children's game Simon, built on a Raspberry Pi.", source: "https://github.com/shrncr/raspPiSimon" },
  { title: "Calculator", category: ["DSA"], skills: ["Python"], desc: "Converts infix equations to postfix, then solves them.", source: "https://github.com/shrncr/Calculator" },
];

export const honors = [
  { title: "IBM Certified Bob v2 Developer - Associate", year: "2026", description: "My third IBM certification, earned at IBM TechXchange 2026." },
  { title: "IBM Influencer 2026", year: "2026", description: "Recognized by IBM as someone who can teach and give trusted guidance on the IBM technology I cover." },
  { title: "IBM Certified watsonx Orchestrate AI Engineer v1 - Associate", year: "2026", description: "" },
  { title: "Member, Pi Mu Epsilon", year: "April 2025 - Present", description: "National mathematics honor society that promotes scholarly activity in mathematics." },
  { title: "Member, IEEE", year: "October 2024 - Present", description: "" },
  { title: "IBM watsonx Technical Sales Intermediate Badge", year: "2024", description: "Earned for proficiency in IBM watsonx AI sales and solutions." },
  { title: "IBM watsonx Sales Foundation Badge", year: "2024", description: "Certification in foundational IBM watsonx sales skills." },
  { title: "SURF Grant", year: "2024", description: "Undergraduate research grant, used to study a new model for end user testing under the mentorship of Dr. Lorraine Jacques." },
];
