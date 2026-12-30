import { Award, Compass, type LucideIcon, Smile, UsersRound } from "lucide-react";

export interface Stat {
  icon: LucideIcon;
  value: number;
  /** Shown straight after the number */
  suffix?: string;
  label: string;
}

// Placeholder numbers. Replace with the company's real ones before launch.
export const stats: Stat[] = [
  { icon: UsersRound, value: 500, label: "Happy clients" },
  { icon: Award, value: 15, label: "Years of experience" },
  { icon: Compass, value: 50, label: "Expert staff" },
  { icon: Smile, value: 100, suffix: "%", label: "Satisfaction rate" },
];
