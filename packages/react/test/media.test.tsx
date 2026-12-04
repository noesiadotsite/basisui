import { fireEvent, render, screen } from "@testing-library/react";
import { Avatar, Card, Divider, Image } from "../src/index.js";
import { initialsOf } from "../src/media/Image.js";

describe("Image (T4)", () => {
  it("shows the picture with its words, holding its ratio", () => {
    const { container } = render(<Image src="/a.jpg" alt="A squared page" ratio={4 / 3} caption="Page one" />);
    expect(screen.getByRole("img", { name: "A squared page" })).toBeTruthy();
    expect(container.querySelector("figure")?.dataset.state).toBe("loading");
    expect(container.querySelector("figcaption")?.textContent).toBe("Page one");
    expect((container.querySelector(".basis-image-box") as HTMLElement).style.aspectRatio).toBe(String(4 / 3));
  });

  it("says plainly when the picture cannot be shown", () => {
    const { container } = render(<Image src="/missing.jpg" alt="A squared page" />);
    fireEvent.error(screen.getByRole("img"));
    expect(container.querySelector(".basis-image")?.getAttribute("data-state")).toBe("failed");
    expect(screen.getByRole("img", { name: "A squared page. The image could not be shown" })).toBeTruthy();
  });
});

describe("Avatar (T4)", () => {
  it("takes initials from a name", () => {
    expect(initialsOf("Ada Lovelace")).toBe("AL");
    expect(initialsOf("  plato ")).toBe("P");
    expect(initialsOf("Maria da Graça Silva")).toBe("MS");
  });

  it("is named by the person, picture or not", () => {
    render(
      <>
        <Avatar name="Ada Lovelace" />
        <Avatar name="Plato" src="/p.jpg" size={24} />
      </>,
    );
    expect(screen.getByRole("img", { name: "Ada Lovelace" }).textContent).toBe("AL");
    const plato = screen.getByRole("img", { name: "Plato" });
    expect(plato.dataset.size).toBe("24");
    fireEvent.error(plato.querySelector("img") as HTMLImageElement);
    expect(plato.textContent).toBe("P");
  });
});

describe("layout (T4)", () => {
  it("names a labelled card as a region", () => {
    render(<Card label="Your sheet">Lines</Card>);
    expect(screen.getByRole("region", { name: "Your sheet" })).toBeTruthy();
  });

  it("separates either way", () => {
    render(
      <>
        <Divider />
        <Divider orientation="vertical" />
      </>,
    );
    const [across, down] = screen.getAllByRole("separator");
    expect(across?.tagName).toBe("HR");
    expect(down?.getAttribute("aria-orientation")).toBe("vertical");
  });
});
