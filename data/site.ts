export type ProjectControl = {
  keys: string[];
  action: string;
};

export type ProjectInfo = {
  about: string;
  highlights: string[];
  tech: string[];
  controls?: ProjectControl[];
};

export type Project = {
  name: string;
  blurb: string;
  url: string;
  github?: string;
  action: string;
  category: string;
  icon: string;
  info: ProjectInfo;
};

export type TimelineEntry = {
  name: string;
  date?: string;
  location?: string;
  description?: string;
};

export type Certificate = {
  name: string;
  date?: string;
  issuer?: string;
  url?: string;
  image?: string;
};

export type PayItForwardEntry = {
  name: string;
  description?: string;
  helped?: string;
  url?: string;
};

export type Testimonial = {
  quote: string;
  name?: string;
  role?: string;
};

export const projects: Project[] = [
  {
    "name": "Voter",
    "blurb": "Loved it? Liked it? Tried it? Cast your vote.",
    "url": "https://ayushkpai.github.io/voter",
    "github": "https://github.com/ayushkpai/voter",
    "action": "Visit Voter",
    "category": "tool",
    "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\" /><path d=\"M9 11l2 2 4-4\" />",
    "info": {
      "about": "A small voting app with two ways to weigh in. Item Voting lets you add items and gather feedback on each one, while Just Vote is a quick check-in: Good, OK, or Needs Improvement. It has one build on Ruby on Rails and another in HTML, CSS, and JavaScript.",
      "highlights": [
        "Two ways to vote: Item Voting and Just Vote",
        "Three feedback options: Good, OK, and Needs Improvement",
        "Add items and see community results in one place"
      ],
      "tech": [
        "Ruby on Rails",
        "HTML",
        "CSS",
        "JavaScript"
      ]
    }
  },
  {
    "name": "Listrei",
    "blurb": "Map your family, branch by branch.",
    "url": "https://ayushkpai.github.io/listrei",
    "github": "https://github.com/ayushkpai/listrei",
    "action": "Visit Listrei",
    "category": "tool",
    "icon": "<circle cx=\"12\" cy=\"5\" r=\"2.5\" /><circle cx=\"6\" cy=\"18\" r=\"2.5\" /><circle cx=\"18\" cy=\"18\" r=\"2.5\" /><path d=\"M12 7.5V11m0 0L7.5 15.5M12 11l4.5 4.5\" />",
    "info": {
      "about": "A family tree builder for mapping the people and connections that make up your family. Add members, link generations, and watch the whole tree take shape.",
      "highlights": [
        "Build and grow a family tree visually",
        "Add people and connect generations",
        "Search family members as the tree grows",
        "Share your tree with others"
      ],
      "tech": [
        "Next.js",
        "TypeScript",
        "HTML",
        "CSS",
        "JavaScript"
      ]
    }
  },
  {
    "name": "Encyclopedia",
    "blurb": "Coding jokes, filed from A to Z.",
    "url": "https://ayushkpai.github.io/encyclopedia",
    "github": "https://github.com/ayushkpai/encyclopedia",
    "action": "Read Encyclopedia",
    "category": "fun",
    "icon": "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\" /><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z\" /><path d=\"M8 7h8M8 10h6\" />",
    "info": {
      "about": "An A-to-Z encyclopedia of coding humor — bugs, bytes, merge conflicts, and the developers who survive them. A curated collection of classics, one-liners, and programmer wisdom.",
      "highlights": [
        "Alphabetized entries from Arrays to Wi-Fi",
        "Search, random entry, and category filters",
        "Covers puns, classics, debugging, and dev wisdom",
        "Dark mode for late-night reading"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ]
    }
  },
  {
    "name": "Speed Racer X",
    "blurb": "Floor it and chase the finish line.",
    "url": "https://ayushkpai.github.io/speed-racer-x",
    "github": "https://github.com/ayushkpai/speed-racer-x",
    "action": "Play Speed Racer X",
    "category": "game",
    "icon": "<path d=\"M3 17h18M5 17l2-8h10l2 8M7 9V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3M9 13h.01M15 13h.01\" />",
    "info": {
      "about": "A neon highway arcade racer built for quick 60-second runs. Pick your machine, weave through traffic, bank near misses, and burn nitro to chase a new best score.",
      "highlights": [
        "60-second runs with three lives",
        "Combo multiplier up to ×5",
        "Nitro boosts and near-miss tracking",
        "A garage of machines to choose from"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "←",
            "→",
            "A",
            "D"
          ],
          "action": "Steer"
        },
        {
          "keys": [
            "Space"
          ],
          "action": "Nitro"
        },
        {
          "keys": [
            "P"
          ],
          "action": "Pause"
        },
        {
          "keys": [
            "Drag"
          ],
          "action": "Steer on touch"
        }
      ]
    }
  },
  {
    "name": "Treasure Rush",
    "blurb": "Grab the loot, dash out of the temple.",
    "url": "https://ayushkpai.github.io/treasure-rush",
    "github": "https://github.com/ayushkpai/treasure-rush",
    "action": "Play Treasure Rush",
    "category": "game",
    "icon": "<path d=\"M6 3h12l4 6-10 12L2 9l4-6Z\" /><path d=\"M2 9h20M10 3l-2 6 4 12M14 3l2 6-4 12\" />",
    "info": {
      "about": "A 60-second temple run with treasure on the line. Collect what you can, find every chest to open the exit gate, and get out before the temple seals you in.",
      "highlights": [
        "60-second run with three lives",
        "Coins +10, gems +30, chests +100",
        "Keys open locked gates — find every chest, then reach the gate",
        "Sunken Halls leads on to Serpent Vaults"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "W",
            "A",
            "S",
            "D",
            "↑",
            "←",
            "↓",
            "→"
          ],
          "action": "Move"
        },
        {
          "keys": [
            "Swipe"
          ],
          "action": "Move on touch"
        }
      ]
    }
  },
  {
    "name": "Neon Ninja",
    "blurb": "Sprint through a neon city, one leap ahead.",
    "url": "https://ayushkpai.github.io/neon-ninja",
    "github": "https://github.com/ayushkpai/neon-ninja",
    "action": "Play Neon Ninja",
    "category": "game",
    "icon": "<path d=\"M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6Z\" />",
    "info": {
      "about": "A neon-drenched survival run through the city grid. Jump, slide, and air-slash drones to stay alive for sixty seconds and leave with a higher score.",
      "highlights": [
        "Survive 60 seconds with three lives",
        "Jump, slide, and air-slash drones",
        "Chain moves for a higher score",
        "Tracks score, coins, drones, and distance"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "Space",
            "↑"
          ],
          "action": "Jump"
        },
        {
          "keys": [
            "↓"
          ],
          "action": "Slide"
        },
        {
          "keys": [
            "Tap"
          ],
          "action": "On-screen controls on touch"
        }
      ]
    }
  },
  {
    "name": "Cosmic Survivor",
    "blurb": "Outlast the cosmos in your rocket for 45 seconds.",
    "url": "https://ayushkpai.github.io/cosmic-survivor",
    "github": "https://github.com/ayushkpai/cosmic-survivor",
    "action": "Play Cosmic Survivor",
    "category": "game",
    "icon": "<path d=\"M12 2l1.5 4.5H18l-3.7 2.7 1.4 4.3L12 10.8 8.3 13.5l1.4-4.3L6 6.5h4.5Z\" /><path d=\"M4 20h16M6 20l2-4M18 20l-2-4\" />",
    "info": {
      "about": "A 45-second dash through a debris-filled asteroid field. Fly your rocket, harvest crystals, and stay alive in Sector 7 for as long as you can.",
      "highlights": [
        "Survive 45 seconds with three lives",
        "Crystals add +20 to your score",
        "Tracks your best score and survival time",
        "Set in Sector 7's asteroid field"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "W",
            "A",
            "S",
            "D",
            "↑",
            "←",
            "↓",
            "→"
          ],
          "action": "Fly"
        },
        {
          "keys": [
            "Drag"
          ],
          "action": "Fly on touch"
        },
        {
          "keys": [
            "P"
          ],
          "action": "Pause"
        },
        {
          "keys": [
            "M"
          ],
          "action": "Sound"
        }
      ]
    }
  },
  {
    "name": "Robot Factory",
    "blurb": "Keep the line moving — sort every robot.",
    "url": "https://ayushkpai.github.io/robot-factory",
    "github": "https://github.com/ayushkpai/robot-factory",
    "action": "Play Robot Factory",
    "category": "game",
    "icon": "<rect x=\"5\" y=\"8\" width=\"14\" height=\"10\" rx=\"2\" /><path d=\"M9 8V6a3 3 0 0 1 6 0v2M9 13h.01M15 13h.01M12 18v3M8 21h8\" /><circle cx=\"12\" cy=\"4\" r=\"1.5\" />",
    "info": {
      "about": "A fast-paced sorting-shift arcade game. Read the order, spot the robot that matches, and send it to the right machine before it drops off the line.",
      "highlights": [
        "45-second sorting shift with +10 / −5 scoring",
        "Order rule flips every 10 seconds: color, shape, or type",
        "Four sorting machines, mapped to keys 1–4",
        "Chain three sorts for a multiplier; six clean sorts trigger double points"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "1",
            "2",
            "3",
            "4"
          ],
          "action": "Pick a sorting machine"
        },
        {
          "keys": [
            "Tap"
          ],
          "action": "Pick a machine on touch"
        }
      ]
    }
  },
  {
    "name": "Retro Grand Prix",
    "blurb": "Old-school Formula 1 thrills, lap after lap.",
    "url": "https://ayushkpai.github.io/retro-grand-prix",
    "github": "https://github.com/ayushkpai/retro-grand-prix",
    "action": "Play Retro Grand Prix",
    "category": "game",
    "icon": "<path d=\"M3 17h18M5 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm14 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM7 13l2-6h6l2 6M10 7h4\" />",
    "info": {
      "about": "A retro Formula 1 racer set at Abu Dhabi's Yas Marina Circuit. Set a qualifying lap, pick your tyres, make a mid-race pit stop, and chase the flag over three laps.",
      "highlights": [
        "3 laps at Yas Marina Circuit, Abu Dhabi",
        "20 drivers, 10 teams, and 16 turns",
        "Qualifying hot lap sets your grid position",
        "Soft, medium, and hard tyres with a mid-race pit stop",
        "Slipstream to charge boost"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "↑",
            "↓",
            "←",
            "→"
          ],
          "action": "Drive"
        },
        {
          "keys": [
            "Space"
          ],
          "action": "Boost"
        },
        {
          "keys": [
            "GAS",
            "BRK",
            "DRS"
          ],
          "action": "On-screen controls on touch"
        }
      ]
    }
  },
  {
    "name": "Palm Tree",
    "blurb": "Catch the coconuts before they hit the sand.",
    "url": "https://ayushkpai.github.io/palm-tree",
    "github": "https://github.com/ayushkpai/palm-tree",
    "action": "Play Palm Tree",
    "category": "game",
    "icon": "<path d=\"M12 21v-7\" /><path d=\"M12 14c-1.5-2-4-3-7-3 1-2.5 3.5-4 7-4-2-1.5-3-3.5-3-6 2.5.5 4.5 2 6 4.5 1.5-2.5 3.5-4 6-4.5 0 2.5-1 4.5-3 6 3.5 0 6 1.5 7 4-3 0-5.5 1-7 3Z\" /><circle cx=\"9\" cy=\"18\" r=\"1.5\" /><circle cx=\"15\" cy=\"19\" r=\"1.5\" />",
    "info": {
      "about": "A breezy coconut-catching arcade game. Slide your basket under the falling coconuts, protect your three lives, and hang on as the drops speed up.",
      "highlights": [
        "Catch the coconuts before they hit the sand",
        "Three lives; the pace speeds up the longer you last",
        "Tracks your score and personal best",
        "Beat your best score to unlock a 2-minute glass-boat ride"
      ],
      "tech": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "controls": [
        {
          "keys": [
            "←",
            "→",
            "A",
            "D"
          ],
          "action": "Move the basket"
        },
        {
          "keys": [
            "Mouse",
            "Touch"
          ],
          "action": "Drag to move"
        }
      ]
    }
  }
];

export const events: TimelineEntry[] = [
  {
    "name": "Anandi Mixtape",
    "date": "2026",
    "location": "Anandi School, Bangalore",
    "description": "Ran Pai Arcade Games, a stall with five original games for visitors to play."
  },
  {
    "name": "Aurinko Shristikata",
    "date": "2026",
    "location": "Aurinko Academy, Bangalore",
    "description": "Hosted a playable game stall where visitors could jump in and try the games."
  },
  {
    "name": "Aurinko Science Fair",
    "date": "2026",
    "location": "Aurinko Academy, Bangalore",
    "description": "Built a solar tracking system that follows the sun to keep a panel pointed at the light."
  },
  {
    "name": "Aurinko Science Fair",
    "date": "2025",
    "location": "Aurinko Academy, Bangalore",
    "description": "Built a detection system that spots fire, car crashes, and other hazards."
  },
  {
    "name": "Aurinko Science Fair",
    "date": "2023",
    "location": "Aurinko Academy, Bangalore",
    "description": "Explained how car pistons work with a working model."
  },
  {
    "name": "Aurinko Science Fair",
    "date": "2022",
    "location": "Aurinko Academy, Bangalore",
    "description": "Showed how 2WD and 4WD cars work with a model that traces power to the wheels."
  }
];

export const competitions: TimelineEntry[] = [
  {
    "name": "Master Spellers",
    "date": "2024, 2025, 2026",
    "location": "Online",
    "description": "Competed in a spell bee (spelling bee) event, spelling words correctly under time pressure to advance through rounds."
  },
  {
    "name": "Logiqids",
    "date": "2024, 2025",
    "location": "Aurinko Academy, Bangalore",
    "description": "Solved logic-based puzzles and pattern-matching challenges that test deductive reasoning, sequence recognition, and problem-solving speed."
  },
  {
    "name": "SOF Olympiad",
    "date": "2024, 2025",
    "location": "Aurinko Academy, Bangalore",
    "description": "Participated in a subject Olympiad quiz competition covering science, maths, and general knowledge, with multiple-choice questions testing knowledge and problem-solving ability."
  },
  {
    "name": "Chess Tournament",
    "date": "2024",
    "location": "Bishop Cotton, Bangalore",
    "description": "Competed at the national level in a chess tournament, playing several rounds of strategic games against skilled opponents."
  }
];

export const certificates: Certificate[] = [
  {
    "name": "Learn Object Oriented Programming in Python",
    "date": "Dec 30, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/b1150a42-5317-4022-b3e1-a80886d7afba",
    "image": "/images/certificates/b1150a42-5317-4022-b3e1-a80886d7afba.jpg"
  },
  {
    "name": "Learn Python for Beginners",
    "date": "Dec 27, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/45f2bcfa-1853-461f-a90b-a95491d94837",
    "image": "/images/certificates/45f2bcfa-1853-461f-a90b-a95491d94837.jpg"
  },
  {
    "name": "Learn Git 2",
    "date": "Dec 25, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/b3c69a84-e60f-46d0-be55-601353b68abc",
    "image": "/images/certificates/b3c69a84-e60f-46d0-be55-601353b68abc.jpg"
  },
  {
    "name": "First Personal Project",
    "date": "Dec 22, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/dec570e6-71f5-40e1-83c9-a62e84c9346f",
    "image": "/images/certificates/dec570e6-71f5-40e1-83c9-a62e84c9346f.jpg"
  },
  {
    "name": "Build Asteroids using Python and Pygame",
    "date": "Dec 22, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/f6c29afe-3766-4477-b915-e6a987dae8f9",
    "image": "/images/certificates/f6c29afe-3766-4477-b915-e6a987dae8f9.jpg"
  },
  {
    "name": "Build a BookBot in Python",
    "date": "Dec 21, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/4745832e-992c-4537-94a4-9751e8df51f0",
    "image": "/images/certificates/4745832e-992c-4537-94a4-9751e8df51f0.jpg"
  },
  {
    "name": "Learn Git",
    "date": "Nov 24, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/e3b2a49f-c2e2-4812-9824-7706d47c6f97",
    "image": "/images/certificates/e3b2a49f-c2e2-4812-9824-7706d47c6f97.jpg"
  },
  {
    "name": "Learn Linux",
    "date": "Nov 22, 2026",
    "issuer": "Boot.dev",
    "url": "https://www.boot.dev/certificates/2b0ce925-8d4f-4fc4-9aee-fe75668141d2",
    "image": "/images/certificates/2b0ce925-8d4f-4fc4-9aee-fe75668141d2.jpg"
  }
];

export const payItForward: PayItForwardEntry[] = [
  {
    "name": "Voting System",
    "description": "Built a voting system to take students' votes.",
    "helped": "Anandi School"
  }
];

export const testimonials: Testimonial[] = [
  {
    "quote": "Ayush is a pataka, I just gotta tell him the idea in my mind,he'll go and execute it. Very enthusiatic to do things differently.",
    "name": "Navya",
    "role": "Founder, Tamanna"
  }
];

export const categoryLabels: Record<string, string> = {
  all: "All",
  game: "Games",
  tool: "Tools",
  fun: "Fun",
  book: "Book",
};

export const projectRevealVariants = ["left", "right", "up", "zoom", "tilt", "pop"];
