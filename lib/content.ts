import type { Clip } from "@/lib/clip";

export type Media =
  | { kind: "image"; src: string; alt: string; width: number; height: number; credit?: string }
  // One clip, or several the visitor can switch between.
  | { kind: "video"; clips: Clip[] }
  // An inline logo drawn in the page's text color (see components/entry.tsx).
  | { kind: "graphic"; graphic: "ollama"; label: string };

export type TextPart = string | { text: string; href: string };

export type Entry = {
  title: string;
  org: string;
  // Shown as written, e.g. "Oct 2025 – Present".
  dates?: string;
  tags?: string[];
  media?: Media;
  // Each inner array is one paragraph; link parts render as inline links.
  body: TextPart[][];
  repo?: string;
};

// URL slug for an entry, e.g. /projects/<slug>/.
export function entryId(entry: Entry) {
  return entry.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// The lab's Go2 running my basic locomotion policy, filmed from the floor. It
// uses no perception, so the copy must not suggest it does. Phones get the
// 960px file, wider screens the 1280px one. The poster is the loop's first frame.
const go2Locomotion: Clip = {
  name: "Locomotion",
  sources: [
    { src: "/go2-960.mp4", type: "video/mp4", media: "(max-width: 767px)" },
    { src: "/go2-1280.mp4", type: "video/mp4" },
  ],
  poster: "/go2-poster.webp",
  posterSmaller: { src: "/go2-poster-960.webp", width: 960 },
  label:
    "A Unitree Go2 quadruped running my locomotion policy, walking across the lab floor toward the camera, filmed from ground level",
  caption: "My locomotion policy running on our Unitree Go2 in the Optimal Robotics Lab. This one doesn’t use vision.",
  width: 1600,
  height: 900,
};

// The first deployment (v1) of my vision policy on the Go2, cropped in from the
// 4K original so the robot reads larger.
const go2VisionV1: Clip = {
  name: "Vision v1",
  sources: [
    { src: "/go2-vision-960.mp4", type: "video/mp4", media: "(max-width: 767px)" },
    { src: "/go2-vision-1280.mp4", type: "video/mp4" },
  ],
  poster: "/go2-vision-poster.webp",
  posterSmaller: { src: "/go2-vision-poster-960.webp", width: 960 },
  label: "A Unitree Go2 quadruped running the first deployment of my vision policy, walking around the lab floor",
  caption: "Version 1 of my vision policy, deployed on our Unitree Go2.",
  width: 1280,
  height: 720,
};

// A vision policy on real stairs, cropped to widescreen from a vertical phone
// video. The end dissolves into the first frame so the loop has no jump.
const go2Stairs: Clip = {
  name: "Stairs",
  sources: [{ src: "/go2-stairs.mp4", type: "video/mp4" }],
  poster: "/go2-stairs-poster.webp",
  label: "A Unitree Go2 quadruped running my vision policy, climbing a flight of indoor steps and walking back down",
  caption: "My vision policy taking our Unitree Go2 up and down a flight of steps.",
  width: 960,
  height: 540,
};

const mjlabTeacher: Clip = {
  name: "Simulation",
  sources: [{ src: "/vision.mp4", type: "video/mp4" }],
  poster: "/vision-poster.webp",
  label: "Simulated quadruped walking over rough terrain using ray casts as its vision input",
  caption: "Teacher policy walking rough terrain with ray-cast vision, simulated in mjlab.",
  width: 960,
  height: 548,
};

export const experience: Entry[] = [
  {
    title: "Robotics Research Intern",
    org: "Aeropropulsion, Mechatronics & Energy Center, Optimal Robotics Lab",
    dates: "Oct 2025 – Present",
    tags: ["MuJoCo Warp / mjlab", "ROS 2", "C++", "Python"],
    // Different policies in one frame: the perception teacher in simulation, the
    // basic locomotion policy on hardware, the first vision deployment, and stairs.
    media: { kind: "video", clips: [mjlabTeacher, go2Locomotion, go2VisionV1, go2Stairs] },
    body: [
      [
        "I use reinforcement learning to build a perception pipeline for our legged robots.",
      ],
      [
        "The clip above starts in simulation: a trained policy walking with ray casts as its vision source. If you know the teacher–student paradigm, this is a teacher policy. Locomotion shows a basic policy without vision running on our Go2, and Vision v1 is the first deployment of my vision policy on it. In Stairs, my vision policy takes it up a flight of steps and back down.",
      ],
      ["Current work lives in the go2_mjlab repo."],
    ],
    repo: "https://github.com/matthewgomezm/go2_mjlab",
  },
  {
    title: "Full-Stack Engineer Intern",
    org: "Synthforce AI, remote",
    dates: "May 2026 – Aug 2026",
    tags: ["Next.js", "Agile"],
    body: [
      [
        "I architected the technical roadmap for an HR AI SaaS startup, working alongside students at Cornell University.",
      ],
      [
        "I worked in a small team of developers through the initial design phase, using Agile methods to define product requirements and sprint goals. I also deployed the company's landing page in Next.js, its first front-end presence.",
      ],
    ],
  },
  {
    title: "Web Developer",
    org: "MGStack",
    dates: "Oct 2025 – Present",
    tags: ["Next.js", "React", "Tailwind CSS"],
    media: {
      kind: "image",
      src: "/webdesign.webp",
      alt: "Illustration of a browser window with code and design symbols",
      width: 616,
      height: 440,
    },
    body: [
      [
        "I turn a hobby for code into websites for clients and friends, pairing an engineering mindset with an eye for current web design.",
      ],
      [
        "Recent work: ",
        { text: "Persse Media", href: "https://persse-media.vercel.app/" },
        " and ",
        { text: "Janet Zhang Media", href: "https://janetzhangmedia.com" },
        ".",
      ],
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Detecting AI-generated images",
    org: "Computer Vision (EEL 4930) final project",
    tags: ["Python", "PyTorch", "Diffusion models", "Claude Code"],
    body: [
      [
        "I reproduced ",
        { text: "DID", href: "https://arxiv.org/abs/2602.23732" },
        ", a CVPR 2026 method that spots AI-generated images by rebuilding each one twice with a diffusion model and classifying the reconstruction errors. Fakes come back closer to the original than real photos do.",
      ],
      [
        "I set up the reconstruction stage with an AI-native workflow in Claude Code. I directed it to turn the paper's official code into a reproducible pipeline on a remote GPU, with configs, seeded runs, experiment logging, and tests that check it still matches the original. I reviewed each step and the results. That got me from paper to 30,000 reconstructed images (about 26 GPU-hours) fast, and left my time for the part I designed myself: the classifier.",
      ],
      [
        "My classifier, HF-ResNet, feeds fixed Laplacian and Sobel edge filters into the network, keeps early layers at full resolution, and drops the deepest stage, so it looks at fine pixel detail instead of objects. On real and ADM-generated LSUN bedrooms, it matched the paper's ResNet-50, both above 99% accuracy, with roughly a third of the parameters.",
      ],
      [
        "I also found that both models partly learned file format (real photos were JPEGs, fakes were PNGs), retrained to remove that shortcut, and tested both against compression, blur, noise and resizing.",
      ],
    ],
    repo: "https://github.com/matthewgomezm/ComputerVision_CourseProject",
  },
  {
    title: "Electric uncrewed boat for ASNE PEP",
    org: "Senior design capstone, Florida State University",
    media: {
      kind: "image",
      src: "/pep.webp",
      alt: "A student steadies an orange uncrewed electric race boat beside a Navy support boat on the water",
      width: 1200,
      height: 798,
      credit: "A PEP 2024 entry from another school. Photo: Office of Naval Research, via DVIDS.",
    },
    body: [
      [
        "My capstone team is building an electric uncrewed surface vessel for the American Society of Naval Engineers' ",
        {
          text: "Promoting Electric Propulsion (PEP)",
          href: "https://www.navalengineers.org/Education/Promoting-Electric-Propulsion-PEP",
        },
        " competition, funded by the Office of Naval Research.",
      ],
      [
        "We're entered in the Uncrewed Open division: the boat has to carry a 60 pound payload through a two-mile course on 55.5 volts or less, with no pre-built kits. Teams also write a white paper and present the design.",
      ],
      ["We're in the early design stages now. I'll post our own photos as the boat comes together."],
    ],
  },
  {
    title: "Sky Arcade",
    org: "Cloud9 x JetBrains Hackathon 2026, in progress",
    tags: ["TypeScript", "Phaser", "Vite", "Playwright"],
    media: {
      kind: "image",
      src: "/sky-arcade-landing.webp",
      alt: "The Sky Arcade landing screen: the name in gold letters on a starry night sky above clouds, with the prompt 'Tap or press spacebar to play'",
      width: 1280,
      height: 714,
      credit: "The landing screen so far.",
    },
    body: [
      [
        "I'm building a browser arcade of quick reaction and aim games for the Cloud9 x JetBrains Hackathon. It's still a work in progress, with two games playable so far.",
      ],
      [
        "Lightning Strike times how fast you can click a lightning bolt, averaged over five rounds. The wait before each strike changes so you can't learn the rhythm, and clicking early doesn't count. Storm Drones gives you 30 seconds to shoot down moving drones. The longer your streak, the more each hit is worth, but the drones get smaller and leave sooner.",
      ],
      [
        "Players can save a score with their initials and see the day's top 10. I kept the game rules separate from the drawing code so they can be tested on their own, and every push to GitHub runs those tests plus browser tests that click through the game.",
      ],
    ],
    repo: "https://github.com/matthewgomezm/Cloud9xJetBrains_Hackathon",
  },
  {
    title: "TI-RSLK MAX line‑following robot",
    org: "Advanced Microprocessor System Design",
    tags: ["Embedded C", "PWM motor control"],
    media: {
      kind: "image",
      src: "/rslk.webp",
      alt: "TI-RSLK MAX robot chassis with line sensors and motors",
      width: 1000,
      height: 800,
    },
    body: [
      [
        "An autonomous robot that follows a line using its infrared sensors. I worked on real-time sensor processing, PWM motor control, bumper stops and recovering when the line is lost.",
      ],
    ],
    repo: "https://github.com/matthewgomezm/TI-RSLK-Max",
  },
  {
    title: "Single-cycle ARM processor",
    org: "Computer Architecture (EEL 4713) project",
    dates: "Spring 2026",
    tags: ["Logisim", "Computer architecture", "ARM / LEGv8"],
    media: {
      kind: "image",
      src: "/legv8-datapath.webp",
      alt: "Block diagram of the processor: program counter, instruction memory, control unit, registers, ALU and data memory, with results written back to the registers",
      width: 1200,
      height: 720,
      credit: "Simplified view of the datapath I built in Logisim.",
    },
    // The control unit decodes CBZ, but Branch and Zero are not wired to the PC,
    // so the copy must not say it handles branches.
    body: [
      [
        "I designed a 64-bit processor in Logisim, based on LEGv8, a teaching subset of the ARMv8 instruction set. It loads, stores, adds and subtracts, finishing each instruction in one clock cycle.",
      ],
      [
        "I built each part as its own circuit: a file of 32 registers, the ALU and its control, sign extension, and the instruction and data memories. The control unit is a lookup table: the instruction's opcode picks a row, and that row sets the signals that steer the rest of the processor.",
      ],
    ],
  },
  {
    title: "Telling metal from plastic by sound",
    org: "Signals and Systems (EEL 3135) project",
    dates: "Summer 2026",
    tags: ["MATLAB", "FFT", "Signal processing"],
    media: {
      kind: "image",
      src: "/tap-spectra.webp",
      alt: "Two frequency plots. The metal bottle shows a few narrow spikes and a total power of 36. The plastic cutting board shows a broad cluster of peaks below 0.5 kHz and a total power of 768.",
      width: 1200,
      height: 720,
      credit: "One test recording of each material. The cutoff between them is 300.",
    },
    body: [
      [
        "A MATLAB program that listens to a pen tap and says whether the object is metal or plastic. It got all 20 test recordings right, using a metal water bottle and a plastic cutting board.",
      ],
      [
        "My first idea was to compare the loudest frequency of each tap, but the two materials overlapped. Metal rings at a few sharp frequencies while plastic spreads its energy out, so I switched to adding up the power across the whole normalized spectrum. Ten training recordings gave me a clear gap to put the cutoff in.",
      ],
      [
        "It's a small test: one object per material, recorded on a laptop in a quiet room. Next I'd try more materials and a fixed striker, so every tap lands with the same force.",
      ],
    ],
    repo: "https://github.com/matthewgomezm/tap-material-classifier",
  },
  {
    title: "README generator with local LLMs",
    org: "Personal project",
    tags: ["Python", "Ollama", "Shell"],
    media: { kind: "graphic", graphic: "ollama", label: "Ollama logo" },
    body: [
      ["I'm bad at writing documentation, so I wrote a program to do it for me."],
      [
        "It uses Ollama to read a codebase and generate a README.md on your own machine, so no code leaves it.",
      ],
    ],
    repo: "https://github.com/matthewgomezm/ReadMeGen",
  },
];

// Open source projects with merged contributions: listed under "Open Source" on
// the Portfolio and home pages. One entry per project, its changes newest first.
export type Contribution = {
  project: string;
  href: string;
  // What the project is, and how the contributions were received.
  about: string;
  changes: {
    // What the change did, as a short label.
    title: string;
    // Shown as written, e.g. "Dec 2026".
    date: string;
    body: TextPart[];
  }[];
};

export const contributions: Contribution[] = [
  {
    project: "PennyGate",
    href: "https://github.com/JacksonHoran/pennygate",
    about:
      "An open-source LLM gateway in early development, designed to control AI costs and let apps switch providers without code changes. The maintainer reviewed and merged both of my contributions.",
    changes: [
      {
        title: "Script for common development commands",
        date: "Dec 2026",
        body: [
          "I wrote a Bash script that gives contributors one short command each for setup, Docker, database migrations, tests and the full set of code checks. I also wrote 29 tests for it and updated the setup docs to use it (",
          { text: "pull request 70", href: "https://github.com/JacksonHoran/pennygate/pull/70" },
          ").",
        ],
      },
      {
        title: "API health check for Docker",
        date: "Dec 2026",
        body: [
          "I added a health check to the Docker setup, so Docker now reports whether the API is answering requests, not only that its container started (",
          { text: "pull request 67", href: "https://github.com/JacksonHoran/pennygate/pull/67" },
          ").",
        ],
      },
    ],
  },
];

// Conferences, competitions, demos: listed under "Other Experiences" on the
// Experience page. Newest first.
export type OtherExperience = {
  title: string;
  href?: string;
  // Shown as written, e.g. "Sep 2026".
  date: string;
  place: string;
  body: TextPart[];
  // `src` is the largest file; `smaller` lists extra widths so the browser can
  // pick a lighter file where the photo renders small.
  photo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    smaller?: { src: string; width: number }[];
    credit?: string;
  };
};

export const otherExperiences: OtherExperience[] = [
  {
    title: "Viam Robot Hackathon: Sim to Real",
    href: "https://luma.com/tsywusfm",
    date: "Upcoming, Jan 22–23, 2027",
    place: "New York, NY",
    body: [
      "I'm going to Viam's two-day hackathon, where small teams build a complete robotics application on a real robot arm, with a simulator to practice in first.",
    ],
  },
  {
    title: "IROS 2026",
    href: "https://2026.ieee-iros.org/",
    date: "Sep 2026",
    place: "Pittsburgh, PA",
    body: [
      "Went with the Optimal Robotics Lab to the IEEE/RSJ International Conference on Intelligent Robots and Systems, one of the largest robotics research conferences. Saw lots of awesome projects from around the world.",
    ],
    photo: {
      src: "/iros.webp",
      alt: "Members of the Optimal Robotics Lab standing behind the IROS 2026 Pittsburgh sign",
      width: 900,
      height: 1200,
      smaller: [{ src: "/iros-600.webp", width: 600 }],
    },
  },
  {
    title: "Spectrum Sizzle workshop",
    href: "https://www.nyit.edu/news/articles/students-learn-about-spectrum-technology-from-industry-experts/",
    date: "Jun 2025",
    place: "New York Tech, Old Westbury, NY",
    body: [
      "Attended a four-day undergraduate workshop on wireless spectrum, led by the National Science Foundation-funded SMART Hub. I was one of 39 students from 15 universities. Lectures covered wireless communications, radar, circuit design and spectrum policy, and the labs included finding signals with spectrum analyzers, analyzing radar data and soldering filter circuits.",
    ],
    photo: {
      src: "/spectrum-sizzle.webp",
      alt: "Students, faculty and industry experts from the Spectrum Sizzle workshop posing together outdoors on campus",
      width: 1280,
      height: 720,
      smaller: [{ src: "/spectrum-sizzle-720.webp", width: 720 }],
      credit: "Photo: New York Tech.",
    },
  },
];
