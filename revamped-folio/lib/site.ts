import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export const SITE = "https://www.gaurav.social"; // the bare domain redirects here
export const EMAIL = "gauravpatilk11@gmail.com";
export const GITHUB = "https://github.com/Gatt101";

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export type Icon = IconType | string; // a react-icon, or the path of an SVG in /public

export const socials: { name: string; handle: string; href: string; icon: Icon }[] = [
  { name: "GitHub", handle: "Gatt101", href: GITHUB, icon: FaGithub },
  { name: "LinkedIn", handle: "Gaurav Patil", href: "https://www.linkedin.com/in/gaurav-patil-2724a8264", icon: FaLinkedin },
  { name: "X", handle: "@Gaurav72256287", href: "https://x.com/Gaurav72256287", icon: FaXTwitter },
  { name: "OpenDual", handle: "opendual.app", href: "https://opendual.app", icon: "/icons/opendual.svg" },
];
