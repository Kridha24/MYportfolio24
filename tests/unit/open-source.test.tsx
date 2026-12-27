import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { OpenSourceSection } from "@/components/sections/OpenSourceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

describe("OpenSourceSection Component", () => {
  it("renders Open Source heading and all 5 upstream pull requests", () => {
    render(<OpenSourceSection />);

    expect(
      screen.getByRole("heading", { name: /Open Source Contributions/i, level: 2 })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/refresh recent changes after table edits/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/preserve schedule values after validation errors/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/show checkmark for late-submitted activities/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Skip persisted chat sessions with invalid UTF-8 during startup/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Add a LangGraph background task example for FastAPI/i)
    ).toBeInTheDocument();
  });

  it("filters between Merged and Open pull requests", () => {
    render(<OpenSourceSection />);

    fireEvent.click(screen.getByRole("tab", { name: /Merged \(3\)/i }));
    expect(
      screen.getByText(/refresh recent changes after table edits/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Skip persisted chat sessions with invalid UTF-8 during startup/i)
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Open \(2\)/i }));
    expect(
      screen.getByText(/Skip persisted chat sessions with invalid UTF-8 during startup/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/refresh recent changes after table edits/i)
    ).not.toBeInTheDocument();
  });
});

describe("Airbnb Project Removal", () => {
  it("does not render Airbnb Price Prediction in ProjectsSection", () => {
    render(<ProjectsSection />);
    expect(screen.queryByText(/Airbnb Price Prediction/i)).not.toBeInTheDocument();
  });
});
