import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert, Badge, Mark, Progress, StateSign } from "../src/index.js";

describe("Alert (T4)", () => {
  it("announces a fault at once and the rest politely", () => {
    render(
      <>
        <Alert tone="fault" title="Not sent">
          Try again.
        </Alert>
        <Alert>Saved.</Alert>
      </>,
    );
    expect(screen.getByRole("alert").textContent).toContain("Not sent");
    expect(screen.getByRole("status").textContent).toBe("Saved.");
  });

  it("closes by its named sign", async () => {
    const onDismiss = vi.fn();
    render(<Alert onDismiss={onDismiss}>Saved.</Alert>);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("Progress (T4)", () => {
  it("reports a known amount in whole percent", () => {
    render(<Progress value={0.256} label="Reading" />);
    const bar = screen.getByRole("progressbar", { name: "Reading" });
    expect(bar.getAttribute("aria-valuenow")).toBe("26");
    expect(bar.dataset.state).toBe("loading");
  });

  it("has no amount when the end is unknown", () => {
    render(<Progress label="Waiting" />);
    const bar = screen.getByRole("progressbar", { name: "Waiting" });
    expect(bar.getAttribute("aria-valuenow")).toBeNull();
    expect(bar.dataset.state).toBe("indeterminate");
  });
});

describe("marks (T4)", () => {
  it("names a mark only when given words", () => {
    const { container } = render(
      <>
        <Mark kind="right" label="Right" />
        <Mark kind="wrong" />
      </>,
    );
    expect(screen.getByRole("img", { name: "Right" })).toBeTruthy();
    expect(container.querySelector('[data-kind="wrong"]')?.getAttribute("aria-hidden")).toBe("true");
  });

  it("names a state sign", () => {
    render(<StateSign kind="todo" label="Still to do" />);
    expect(screen.getByRole("img", { name: "Still to do" }).dataset.kind).toBe("todo");
  });

  it("draws a badge with its tone", () => {
    render(<Badge tone="ochre">Draft</Badge>);
    expect(screen.getByText("Draft").dataset.tone).toBe("ochre");
  });
});
