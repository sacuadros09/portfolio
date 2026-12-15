import { describe, expect, it } from "vitest";
import { experience } from "@/content/experience";
import { techIconPath } from "./tech-icon";

describe("technology icons", () => {
  it("reuses the Tech Stack icons, ignoring case", () => {
    expect(techIconPath("React")).toBeTruthy();
    expect(techIconPath("tailwind css")).toBe(techIconPath("Tailwind CSS"));
    expect(techIconPath("Claude Code")).toBeTruthy();
  });

  it("returns nothing for tools without a logo, so they stay as text", () => {
    expect(techIconPath("Adobe Premiere Pro")).toBeUndefined();
    expect(techIconPath("Something invented")).toBeUndefined();
  });

  it("covers every technology listed in the Anyone AI and development roles", () => {
    for (const entry of experience.filter((item) => item.kind !== "internship")) {
      for (const name of entry.technologies) expect(techIconPath(name), name).toBeTruthy();
    }
  });
});
