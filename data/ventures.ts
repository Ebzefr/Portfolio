/* Active businesses shown in "What I'm building", above the project carousel. */

export type Venture = {
  id: string;
  name: string;
  role: string;
  blurb: string;
  logo: string;
  display: string;
  status: "Live product" | "In development";
  url?: string; // leave out until the product is ready to introduce: the card then has no button
};

export const ventures: Venture[] = [
  {
    id: "learnoix",
    name: "Learnoix",
    role: "Founder · EdTech",
    status: "Live product",
    blurb: "An AI-powered learning platform built to help students study more effectively.",
    logo: "/Assets/cards/learnoix-logo.webp",
    display: "/Assets/cards/learnoix-display.webp",
    url: "https://learnoix.com",
  },
  {
    id: "dosescan",
    name: "DoseScan",
    role: "Founder · HealthTech",
    status: "In development",
    blurb: "Digital medication management for adult social care.",
    logo: "/Assets/cards/dosescan-logo.webp",
    display: "/Assets/cards/dosescan-display.webp",
  },
];
