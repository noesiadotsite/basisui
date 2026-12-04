import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Button, IconButton } from "../src/index.js";

describe("Button (T4)", () => {
  it("is a plain button by default and forwards its ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Send</Button>);
    const button = screen.getByRole("button", { name: "Send" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.dataset.variant).toBe("line");
    expect(ref.current).toBe(button);
  });

  it("says when it is pressed", () => {
    render(<Button pressed>Panel</Button>);
    expect(screen.getByRole("button", { name: "Panel" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("ignores presses while busy", async () => {
    const onClick = vi.fn();
    render(
      <Button busy onClick={onClick}>
        Sending
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Sending" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("is reached and pressed by keyboard", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Go" }));
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});

describe("IconButton (T4)", () => {
  it("is named by its label", () => {
    render(
      <IconButton label="Close the panel">
        <svg />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Close the panel" });
    expect(button.classList.contains("basis-icon-button")).toBe(true);
    expect(button.dataset.variant).toBe("quiet");
  });

  it("cannot be written without a label", () => {
    // @ts-expect-error label is required
    const element = <IconButton>{null}</IconButton>;
    expect(element).toBeTruthy();
  });
});
