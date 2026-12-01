import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Off the clock", description: "Motorbike, video games, photography, travel and cinema. Plus the map of a 26-day trip across Japan." };

export default function Layout({ children }: { children: ReactNode }) { return children; }
