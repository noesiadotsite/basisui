import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { BasisProvider, Editable, Field, FileUpload, type UploadItem } from "../src/index.js";

function Name({ onChange = () => {}, multiline = false }: { onChange?: (v: string) => void; multiline?: boolean }) {
  const [value, setValue] = useState("Algebra");
  return (
    <Editable
      label="the course's name"
      value={value}
      multiline={multiline}
      onValueChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

describe("Editable (T4)", () => {
  it("opens in place, keeps on Enter, and gives focus back to the text", async () => {
    const onChange = vi.fn();
    render(<Name onChange={onChange} />);
    const view = screen.getByRole("button", { name: "Algebra" });
    expect(view.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("Edit the course's name")).toBeTruthy();
    await userEvent.click(view);
    const field = screen.getByRole("textbox", { name: "the course's name" });
    expect(document.activeElement).toBe(field);
    await userEvent.clear(field);
    await userEvent.type(field, "Geometry{Enter}");
    expect(onChange).toHaveBeenCalledWith("Geometry");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Geometry" }));
  });

  it("restores on Escape", async () => {
    const onChange = vi.fn();
    render(<Name onChange={onChange} />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.type(screen.getByRole("textbox"), " II{Escape}");
    expect(onChange).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Algebra" }));
  });

  it("needs Ctrl or ⌘ with Enter when it has several lines", async () => {
    const onChange = vi.fn();
    render(<Name onChange={onChange} multiline />);
    await userEvent.click(screen.getByRole("button", { name: "Algebra" }));
    const field = screen.getByRole("textbox");
    expect(field.tagName).toBe("TEXTAREA");
    await userEvent.type(field, "{Enter}more");
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(onChange).toHaveBeenCalledWith("Algebra\nmore");
  });

  it("keeps what was typed when focus leaves", async () => {
    const onChange = vi.fn();
    render(
      <>
        <Name onChange={onChange} />
        <button type="button">Elsewhere</button>
      </>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Algebra" }));
    await userEvent.type(screen.getByRole("textbox"), "!");
    await userEvent.click(screen.getByRole("button", { name: "Elsewhere" }));
    expect(onChange).toHaveBeenCalledWith("Algebra!");
  });
});

const file = (name: string, type: string, bytes = 10) => new File(["x".repeat(bytes)], name, { type });

describe("FileUpload (T4)", () => {
  it("opens the picker from its browse button, by keyboard", async () => {
    const { container } = render(
      <FileUpload files={[]} onFiles={() => {}} browse="choose files">
        Drop your work here, or
      </FileUpload>,
    );
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const click = vi.spyOn(input, "click");
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "choose files" }));
    await userEvent.keyboard("{Enter}");
    expect(click).toHaveBeenCalled();
  });

  it("names its browse button by its words and the Field's label, and describes it by the help", () => {
    const { container } = render(
      <Field label="Your portfolio" help="One or two PDFs.">
        <FileUpload files={[]} onFiles={() => {}} browse="choose PDFs">
          Drop them here, or
        </FileUpload>
      </Field>,
    );
    const browse = screen.getByRole("button", { name: "choose PDFs Your portfolio" });
    const described = (browse.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent);
    expect(described).toEqual(["One or two PDFs."]);
    expect((container.querySelector('input[type="file"]') as HTMLInputElement).hidden).toBe(true);
  });

  it("takes what fits and reports what it refuses", async () => {
    const onFiles = vi.fn();
    const onReject = vi.fn();
    const { container } = render(
      <FileUpload
        files={[]}
        onFiles={onFiles}
        onReject={onReject}
        accept=".pdf,image/*"
        maxBytes={100}
        maxFiles={2}
        browse="choose files"
      >
        Drop your work here, or
      </FileUpload>,
    );
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const a = file("a.pdf", "application/pdf");
    const b = file("b.png", "image/png");
    const big = file("big.pdf", "application/pdf", 200);
    const text = file("notes.txt", "text/plain");
    const third = file("c.pdf", "application/pdf");
    await userEvent.upload(input, [a, text, big, b, third], { applyAccept: false });
    expect(onFiles).toHaveBeenCalledWith([a, b]);
    expect(onReject.mock.calls.map(([reason, f]) => [reason, f.name])).toEqual([
      ["type", "notes.txt"],
      ["size", "big.pdf"],
      ["count", "c.pdf"],
    ]);
  });

  it("takes dropped files", () => {
    const onFiles = vi.fn();
    const { container } = render(
      <FileUpload files={[]} onFiles={onFiles} browse="choose files">
        Drop here, or
      </FileUpload>,
    );
    const drop = container.querySelector(".basis-upload-drop") as HTMLElement;
    const a = file("a.pdf", "application/pdf");
    fireEvent.dragOver(drop, { dataTransfer: { files: [a] } });
    expect(drop.hasAttribute("data-over")).toBe(true);
    fireEvent.drop(drop, { dataTransfer: { files: [a] } });
    expect(onFiles).toHaveBeenCalledWith([a]);
    expect(drop.hasAttribute("data-over")).toBe(false);
  });

  it("draws a row per file with its progress, and removes by name", async () => {
    const onRemove = vi.fn();
    const files: UploadItem[] = [
      { id: "1", name: "essay.pdf", bytes: 1200000, state: "uploading", progress: 0.4 },
      { id: "2", name: "photo.jpg", bytes: 340000, state: "done" },
      { id: "3", name: "scan.png", bytes: 12, state: "failed", error: "The connection was lost." },
    ];
    render(
      <BasisProvider labels={{ remove: (item) => `Take away ${item}` }}>
        <FileUpload files={files} onFiles={() => {}} onRemove={onRemove} browse="choose files">
          Drop here, or
        </FileUpload>
      </BasisProvider>,
    );
    const bar = screen.getByRole("progressbar", { name: "Uploading essay.pdf, 40%" });
    expect(bar.getAttribute("aria-valuenow")).toBe("40");
    expect(screen.getByText("1.1 MB")).toBeTruthy();
    expect(screen.getByText("photo.jpg uploaded")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toContain("The connection was lost.");
    await userEvent.click(screen.getByRole("button", { name: "Take away scan.png" }));
    expect(onRemove).toHaveBeenCalledWith("3");
  });
});
