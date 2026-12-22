
import { coffee, laptop, pic, paper, phone, minecraft } from "../assets";
import { navLinks } from "./index";

export const deskItems = [
  {
    id: "projects",
    image: laptop,
    label: "Projects",
    href: navLinks.find(link => link.id === "projects").path,
    position: { top: "0%", left: "0%" },
    width: "clamp(200px, 24cqw, 300px)",
  },
  {
    id: "resume",
    image: paper,
    label: "Resume",
    href: navLinks.find(link => link.id === "resume").path,
    position: { top: "40%", left: "65%" },
    width: "clamp(85px, 10cqw, 140px)",
    rotation: "-6deg",
  },
  {
    id: "linkedin",
    image: phone,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zoha-qamar/",
    position: { top: "28%", left: "48%" },
    width: "clamp(75px, 10cqw, 150px)",
    rotation: "12deg",
  },
  {
    id: "about",
    image: pic,
    label: "About",
    action: "about",
    position: { top: "40%", left: "30%" },
    width: "clamp(55px, 7cqw, 110px)",
    rotation: "-12deg",
  },
  {
    id: "contact",
    image: coffee,
    label: "Contact",
    action: "contact",
    position: { top: "0%", left: "75%" },
    width: "clamp(75px, 8cqw, 130px)",
  },
  {
    id: "mine",
    image: minecraft,
    label: "MineDev",
    action: "inventory",
    position: { top: "5%", left: "55%" },
    width: "clamp(45px, 5cqw, 80px)",
  },
];
