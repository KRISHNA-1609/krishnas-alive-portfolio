import { render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", async () => {
  const { createElement } = await import("react");
  return {
    motion: new Proxy({}, {
      get: (_target, tag: string) => ({ children, ...props }: { children?: ReactNode; [key: string]: unknown }) => {
        const motionProps = new Set([
          "animate",
          "initial",
          "layout",
          "layoutId",
          "transition",
          "variants",
          "viewport",
          "whileHover",
          "whileInView",
          "whileTap",
        ]);
        const domProps = Object.fromEntries(
          Object.entries(props).filter(([key]) => !motionProps.has(key)),
        );
        return createElement(tag, domProps, children);
      },
    }),
  };
});

import ProjectsSection from "@/components/ProjectsSection";

describe("featured projects", () => {
  it("shows only NeuroX and FraudGuard with their source repositories", () => {
    render(<ProjectsSection />);

    const projectHeadings = screen.getAllByRole("heading", { level: 3 });
    expect(projectHeadings.map((heading) => heading.textContent)).toEqual(["NeuroX", "FraudGuard"]);

    const neuroX = screen.getByRole("article", { name: /NeuroX/ });
    const fraudGuard = screen.getByRole("article", { name: /FraudGuard/ });
    expect(within(neuroX).getByText("95.68%")).toBeInTheDocument();
    expect(within(neuroX).getByText("0.956")).toBeInTheDocument();
    expect(within(neuroX).getByRole("link", { name: "View NeuroX source on GitHub" }))
      .toHaveAttribute("href", "https://github.com/KRISHNA-1609/NeuroX-Brain-tumor-detection");
    expect(within(neuroX).getByRole("link", { name: /Open live project/ }))
      .toHaveAttribute("href", "https://neuro-x-brain-tumor-detection.vercel.app/");
    expect(within(fraudGuard).getByRole("link", { name: "View FraudGuard source on GitHub" }))
      .toHaveAttribute("href", "https://github.com/KRISHNA-1609/FraudGuard-Detection-Ai");
    expect(within(fraudGuard).queryByRole("link", { name: /Open live project/ })).not.toBeInTheDocument();
  });
});
