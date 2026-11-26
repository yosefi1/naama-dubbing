export type DemoCategory = "disney" | "song" | "character" | "all";

export type Demo = {
  id: string;
  title: string;
  character: string;
  project: string;
  studio: string;
  category: Exclude<DemoCategory, "all">;
  duration: string;
  description: string;
  videoSrc: string;
  /** Frame captured from the actual clip */
  clipPoster: string;
  posterSrc: string;
  portraitSrc: string;
  bgSrc: string;
  accent: string;
  mood: string;
  world: string;
};

export const categoryLabels: Record<DemoCategory, string> = {
  all: "הכל",
  disney: "דיסני",
  song: "שירים",
  character: "דמויות",
};

export const demos: Demo[] = [
  {
    id: "elsa",
    title: "אלזה",
    character: "אלזה",
    project: "לשבור את הקרח",
    studio: "Disney",
    category: "disney",
    duration: "קטע",
    description: "דיבוב לעברית של אלזה — נוכחות מלכותית, רגש וכוח שקטים.",
    videoSrc: "/demos/elsa.mp4",
    clipPoster: "/demos/elsa-poster.jpg?v=3",
    posterSrc: "/art/mood-ice.png",
    portraitSrc: "/art/portrait-ice.png",
    bgSrc: "/art/bg-ice.png",
    accent: "#9ec9e8",
    mood: "מלכותי · קר · רגשי",
    world: "ארמון הקרח",
  },
  {
    id: "vanellope",
    title: "ונלופי",
    character: "ונלופי פון שוויץ",
    project: "ראלף ההורס",
    studio: "Disney",
    category: "character",
    duration: "קטע",
    description: "שובבות מתוקה ומלאת אנרגיה — הקול של ונלופי בעברית.",
    videoSrc: "/demos/vanellope.mp4",
    clipPoster: "/demos/vanellope-poster.jpg?v=2",
    posterSrc: "/art/mood-candy.png",
    portraitSrc: "/art/portrait-candy.png",
    bgSrc: "/art/bg-candy.png",
    accent: "#ff7a9c",
    mood: "שובב · מתוק · מהיר",
    world: "סוכר רייסרס",
  },
  {
    id: "ariel-song",
    title: "בת הים הקטנה",
    character: "אריאל",
    project: "בת הים הקטנה",
    studio: "Disney",
    category: "song",
    duration: "שיר",
    description: "ביצוע שיר בדיבוב — חלום, ים, וקול שנפתח למרחב.",
    videoSrc: "/demos/ariel-song.mp4",
    clipPoster: "/demos/ariel-song-poster.jpg?v=2",
    posterSrc: "/art/mood-ocean.png",
    portraitSrc: "/art/portrait-ocean.png",
    bgSrc: "/art/bg-ocean.png",
    accent: "#5eb3a8",
    mood: "שיר · חלומי · ימי",
    world: "ממלכת הגלים",
  },
  {
    id: "rapunzel",
    title: "רפונזל",
    character: "רפונזל",
    project: "פלונטר",
    studio: "Disney",
    category: "disney",
    duration: "קטע",
    description: "דיבוב לרפונזל — חום, סקרנות ואור של הרפתקה ראשונה.",
    videoSrc: "/demos/rapunzel.mp4",
    clipPoster: "/demos/rapunzel-poster.jpg?v=2",
    posterSrc: "/art/mood-lantern.png",
    portraitSrc: "/art/portrait-lantern.png",
    bgSrc: "/art/bg-lantern.png",
    accent: "#f0d078",
    mood: "חם · הרפתקני · זוהר",
    world: "מגדל הפנסים",
  },
];

export type Credit = {
  id: string;
  title: string;
  role: string;
  year: string;
  studio: string;
  tone: "gold" | "coral" | "seafoam" | "mist";
  art: string;
};

export const credits: Credit[] = [
  {
    id: "c1",
    title: "לשבור את הקרח",
    role: "אלזה — דיבוב",
    year: "דמו",
    studio: "Disney",
    tone: "mist",
    art: "/art/mood-ice.png",
  },
  {
    id: "c2",
    title: "ראלף ההורס",
    role: "ונלופי — דיבוב",
    year: "דמו",
    studio: "Disney",
    tone: "coral",
    art: "/art/mood-candy.png",
  },
  {
    id: "c3",
    title: "בת הים הקטנה",
    role: "אריאל — שיר",
    year: "דמו",
    studio: "Disney",
    tone: "seafoam",
    art: "/art/mood-ocean.png",
  },
  {
    id: "c4",
    title: "פלונטר",
    role: "רפונזל — דיבוב",
    year: "דמו",
    studio: "Disney",
    tone: "gold",
    art: "/art/mood-lantern.png",
  },
];
