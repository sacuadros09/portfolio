import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Downloaded at build time and self-hosted; visitors never contact Google.
const heading = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const body = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

export const fontVariables = `${heading.variable} ${body.variable} ${mono.variable}`;
