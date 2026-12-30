/* Active businesses shown in "What I'm building", above the project carousel. */

import type { TagColor } from "./projects";

export type Venture = {
  id: string;
  name: string;
  role: string;
  icon: string; // Font Awesome class for the role label
  blurb: string;
  tags: [label: string, color: TagColor][];
  logo: string;
  display: string;
  status: "Live product" | "In development";
  dark?: boolean;
  url?: string; // leave out until the product is ready to introduce: the card then has no button
};

export const ventures: Venture[] = [
  {
    id: "learnoix",
    name: "Learnoix",
    role: "Founder · EdTech",
    icon: "fas fa-graduation-cap",
    dark: true,
    status: "Live product",
    blurb: "An AI-powered learning platform built to help students study more effectively.",
    tags: [["Flutter", "blue"], ["Dart", "navy"], ["Firebase", "yellow"], ["Cloud Functions", "lilac"]],
    logo: "/Assets/cards/learnoix-logo.webp",
    display: "/Assets/cards/learnoix-display.webp",
    url: "https://learnoix.com",
  },
  {
    id: "dosescan",
    name: "DoseScan",
    role: "Founder · HealthTech",
    icon: "fas fa-capsules",
    status: "In development",
    blurb: "Digital medication management for adult social care.",
    tags: [["Flutter", "blue"], ["Next.js", "dark"], ["Supabase", "green"], ["OCR", "lilac"]],
    logo: "/Assets/cards/dosescan-logo.webp",
    display: "/Assets/cards/dosescan-display.webp",
  },
];
