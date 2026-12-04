import { Code, Heading, Kbd, Label, Link, Prose, Text, WorkTitle } from "@basis-ui/react";

export function Headings() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Heading level="title">Your sheets</Heading>
      <Heading level="section">This week</Heading>
    </div>
  );
}

export function Variants() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <Text>The interface speaks in Inter at 15 px.</Text>
      <Text variant="strong">Strong words carry a decision.</Text>
      <Text variant="small" tone="faint">
        Small words help under a field.
      </Text>
    </div>
  );
}

export function Tones() {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <Text tone="ink">Ink, for what is said</Text>
      <Text tone="quiet">Quiet, for what is secondary</Text>
      <Text tone="faint">Faint, for help and asides</Text>
      <Text tone="accent">Accent, for what you can act on</Text>
      <Text tone="fault">Fault, for a mistake</Text>
      <Text tone="ochre">Ochre, for what is asked and not yet done</Text>
    </div>
  );
}

export function Reading() {
  return (
    <div style={{ background: "var(--basis-color-sheet)", border: "1px solid var(--basis-color-line)", padding: 32 }}>
      <Prose>
        <p>
          A square on the hypotenuse is equal to the squares on the other two sides together. The proof asks only that
          we move pieces of one figure until they cover another.
        </p>
        <p>Read it slowly, then draw it.</p>
      </Prose>
    </div>
  );
}

export function Work() {
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <WorkTitle>The Elements, Book I</WorkTitle>
      <Text variant="small" tone="quiet">
        Euclid, about 300 BC
      </Text>
    </div>
  );
}

export function Labels() {
  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      <Label>Your sheet</Label>
      <Label tone="quiet">Earlier work</Label>
    </div>
  );
}

export function Links() {
  return (
    <Text>
      Before you start, <Link href="#principles">read the principles</Link>. They are{" "}
      <Link href="#short" tone="ink">
        short
      </Link>
      .
    </Text>
  );
}

export function Keys() {
  return (
    <Text>
      Press <Kbd>⌘</Kbd> <Kbd>Enter</Kbd> to keep several lines, or <Kbd>Esc</Kbd> to leave them as they were.
    </Text>
  );
}

export function InlineCode() {
  return (
    <Text>
      Import <Code>@basis-ui/react/styles.css</Code> once, after the tokens.
    </Text>
  );
}
