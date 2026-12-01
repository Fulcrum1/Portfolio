import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Portfolio", description: "Guillaume Trapet's full path: work experience, internships, education and tech stack." };

export default function Layout({ children }: { children: ReactNode }) { return children; }
