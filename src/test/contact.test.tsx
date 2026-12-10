import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { invokeMock } = vi.hoisted(() => ({ invokeMock: vi.fn() }));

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

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: invokeMock } },
  supabaseConfigError: null,
}));

import ContactSection from "@/components/ContactSection";

describe("contact form", () => {
  beforeEach(() => {
    invokeMock.mockReset();
  });

  it("sends the entered message through the contact function and confirms success", async () => {
    invokeMock.mockResolvedValue({ data: { ok: "Message sent." }, error: null });
    render(<ContactSection />);

    fireEvent.change(screen.getByRole("textbox", { name: "First name" }), { target: { value: "Krishna" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Last name" }), { target: { value: "Shonka" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Your email" }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Reason for contacting" }), { target: { value: "Project Collaboration" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), { target: { value: "I'd like to discuss a project." } });
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    await screen.findByRole("status");
    await waitFor(() => {
      expect(invokeMock).toHaveBeenCalledWith("contact", {
        body: {
          name: "Krishna Shonka",
          email: "hello@example.com",
          subject: "Project Collaboration",
          message: "I'd like to discuss a project.",
        },
      });
    });
  });

  it("shows a clear error when the contact API rejects the message", async () => {
    invokeMock.mockResolvedValue({ data: null, error: new Error("Contact service unavailable.") });
    render(<ContactSection />);

    fireEvent.change(screen.getByRole("textbox", { name: "First name" }), { target: { value: "Krishna" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Your email" }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Reason for contacting" }), { target: { value: "General Inquiry" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Message" }), { target: { value: "A test message." } });
    fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Contact service unavailable.");
  });
});
