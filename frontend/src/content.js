// Everything shown on the page lives here. Newest entries go first.

export const links = [
  { label: "GitHub", url: "https://github.com/RBuddhineni" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/raghav-buddhineni/" },
  { label: "Instagram", url: "https://www.instagram.com/raghavb_/" },
];

export const experience = [
  {
    role: "Software Developer Intern",
    company: "Volkswagen Group",
    location: "Remote",
    dates: "Aug 2026 - Present",
    logo: "/images/logos/volkswagen.png",
  },
  {
    role: "ML Research Intern @ HEIT Lab",
    company: "U-M Transportation Research Institute (UMTRI)",
    location: "Ann Arbor, MI",
    dates: "May 2026 - Present",
    logo: "/images/logos/umtri.png",
    description:
      "Using NLP and topic modeling on social media and complaint data to find real-world driver distraction patterns with ADAS/ADS. PI: Dr. Shan Bao. SURE '26 Cohort.",
  },
  {
    role: "Software Developer Intern",
    company: "Aurus Inc",
    location: "Norwood, MA",
    dates: "May 2025 - Aug 2025",
    logo: "/images/logos/aurus.png",
    description: "Testing, configuration, and security protocol setup",
  },
  {
    role: "Co-Founder",
    company: "WonderBox",
    location: "Nashua, NH",
    dates: "Dec 2023 - Aug 2025",
    logo: "/images/logos/wonderbox.png",
    description: "Helped senior citizens tackle loneliness",
    feature: {
      title: "WonderBox Featured in the Nashua Telegraph",
      image: "/images/wonderbox-article.png",
      url: "https://www.nashuatelegraph.com/news/2024/09/15/nashua-south-seniors-launch-wonderbox/",
    },
  },
];

export const hobbies = [
  "Pickleball",
  "Chipotle",
  "Brawl Stars",
  "NBA (Celtics fan)",
  "College football (Go Blue!)",
  "Matcha (non-performatively)",
];

// area is the spot in the collage grid (see .eats in index.css).
// position picks which part of the photo stays visible after cropping.
export const eats = [
  { name: "spicy-ramen", alt: "Spicy ramen with fried chicken", area: "a", position: "50% 75%" },
  { name: "lattes", alt: "Two lattes with latte art", area: "b", position: "50% 55%" },
  { name: "sushi", alt: "Sushi rolls with wasabi and ginger", area: "c", position: "50% 25%" },
  { name: "cauliflower", alt: "Glazed cauliflower bites with scallions", area: "d", position: "50% 58%" },
  { name: "tacos", alt: "Four tacos with lime", area: "e", position: "50% 92%" },
  { name: "shoyu-ramen", alt: "Shoyu ramen with egg and nori", area: "f", position: "50% 50%" },
  { name: "mango-drinks", alt: "Mango drinks, one in a parrot cup", area: "g", position: "50% 70%" },
];
