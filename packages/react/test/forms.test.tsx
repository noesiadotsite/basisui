import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import {
  Checkbox,
  CheckCard,
  Field,
  Fieldset,
  RadioGroup,
  Segmented,
  Select,
  Switch,
  TextArea,
  TextInput,
} from "../src/index.js";

function Radios() {
  const [value, setValue] = useState("a");
  return (
    <RadioGroup
      label="Level"
      value={value}
      onValueChange={setValue}
      options={[
        { value: "a", label: "First" },
        { value: "b", label: "Second" },
      ]}
    />
  );
}

function Toggle() {
  const [on, setOn] = useState(false);
  return <Switch label="Dark paper" checked={on} onCheckedChange={setOn} />;
}

function Choice() {
  const [value, setValue] = useState<"day" | "week" | "month">("day");
  return (
    <Segmented
      label="Span"
      value={value}
      onValueChange={setValue}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}

describe("Field (T4)", () => {
  it("connects its label, help and error to the control", () => {
    render(
      <Field label="Your email" help="We write only about your account." error="This is not an email address.">
        <TextInput type="email" />
      </Field>,
    );
    const input = screen.getByLabelText("Your email");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const described = (input.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent);
    expect(described).toEqual(["This is not an email address.", "We write only about your account."]);
  });

  it("leaves a valid control unmarked", () => {
    render(
      <Field label="Name">
        <TextArea />
      </Field>,
    );
    const area = screen.getByLabelText("Name");
    expect(area.tagName).toBe("TEXTAREA");
    expect(area.getAttribute("aria-invalid")).toBeNull();
    expect(area.getAttribute("rows")).toBe("4");
  });

  it("gives a select the same connection", () => {
    render(
      <Field label="Country" help="Where you live.">
        <Select defaultValue="pt">
          <option value="pt">Portugal</option>
        </Select>
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "Country" }).getAttribute("aria-describedby")).toBeTruthy();
  });
});

describe("choices (T4)", () => {
  it("shows an indeterminate checkbox as such", () => {
    render(<Checkbox label="All" indeterminate readOnly />);
    expect((screen.getByRole("checkbox", { name: "All" }) as HTMLInputElement).indeterminate).toBe(true);
  });

  it("checks a check card by clicking anywhere on it", async () => {
    render(<CheckCard label="Mathematics" data-testid="x" />);
    await userEvent.click(screen.getByText("Mathematics"));
    expect((screen.getByRole("checkbox", { name: "Mathematics" }) as HTMLInputElement).checked).toBe(true);
  });

  it("moves a radio group with the arrow keys", async () => {
    render(<Radios />);
    expect(screen.getByRole("group", { name: "Level" })).toBeTruthy();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "First" }));
    await userEvent.keyboard("{ArrowDown}");
    expect((screen.getByRole("radio", { name: "Second" }) as HTMLInputElement).checked).toBe(true);
  });

  it("turns a switch on and off", async () => {
    render(<Toggle />);
    const control = screen.getByRole("switch", { name: "Dark paper" });
    expect(control.getAttribute("aria-checked")).toBe("false");
    await userEvent.click(control);
    expect(control.getAttribute("aria-checked")).toBe("true");
    await userEvent.click(screen.getByText("Dark paper"));
    expect(control.getAttribute("aria-checked")).toBe("false");
  });

  it("moves a segmented choice with arrow keys, Home and End, focus following", async () => {
    render(<Choice />);
    expect(screen.getByRole("radiogroup", { name: "Span" })).toBeTruthy();
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Day" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Week" }).getAttribute("aria-checked")).toBe("true");
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Week" }));
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("radio", { name: "Month" }).getAttribute("aria-checked")).toBe("true");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Day" }).getAttribute("aria-checked")).toBe("true");
    await userEvent.keyboard("{ArrowLeft}{Home}");
    expect(screen.getByRole("radio", { name: "Day" }).getAttribute("tabindex")).toBe("0");
    expect(screen.getByRole("radio", { name: "Week" }).getAttribute("tabindex")).toBe("-1");
  });

  it("names a fieldset by its bracketed legend", () => {
    render(
      <Fieldset legend="About you">
        <TextInput aria-label="x" />
      </Fieldset>,
    );
    expect(screen.getByRole("group", { name: "About you" })).toBeTruthy();
  });
});
