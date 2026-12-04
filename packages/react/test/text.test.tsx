import { render, screen } from "@testing-library/react";
import { Code, Ground, Heading, Kbd, Label, Link, Prose, Text } from "../src/index.js";

describe("text (T4)", () => {
  it("draws a label in brackets that are not read aloud", () => {
    const { container } = render(<Label>Your sheet</Label>);
    const label = container.querySelector(".basis-label");
    expect(label?.textContent).toBe("[ Your sheet ]");
    const hidden = label?.querySelectorAll('[aria-hidden="true"]');
    expect(hidden).toHaveLength(2);
    expect(label?.getAttribute("data-tone")).toBe("accent");
  });

  it("chooses the heading element from its level, and lets `as` change it", () => {
    render(
      <>
        <Heading level="title">Place</Heading>
        <Heading level="section">Section</Heading>
        <Heading level="section" as="h3">
          Lower
        </Heading>
      </>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Place" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Section" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Lower" })).toBeTruthy();
  });

  it("passes variant and tone as data attributes, and className through", () => {
    const { container } = render(
      <Text variant="small" tone="quiet" className="mine">
        Words
      </Text>,
    );
    const p = container.querySelector("p");
    expect(p?.className).toBe("basis-text mine");
    expect(p?.dataset.variant).toBe("small");
    expect(p?.dataset.tone).toBe("quiet");
  });

  it("renders the rest", () => {
    render(
      <Ground data-testid="ground" pattern="plain">
        <Prose>
          <p>An author.</p>
        </Prose>
        <Link href="#x">A link</Link>
        <Kbd>⌘</Kbd>
        <Code>x</Code>
      </Ground>,
    );
    expect(screen.getByTestId("ground").dataset.pattern).toBe("plain");
    expect(screen.getByRole("link", { name: "A link" }).dataset.tone).toBe("accent");
  });
});
