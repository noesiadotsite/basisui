import { Alert, Badge, Button, Mark, Progress, StateSign, Text } from "@basis-ui/react";
import { useState } from "react";

export function Tones() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Alert title="Kept on this device">Your answers stay here until you send them.</Alert>
      <Alert tone="fault" title="Two answers need you">
        Write the year in four figures, and choose at least one subject.
      </Alert>
      <Alert tone="todo">Your reader asked for a second page. It is not written yet.</Alert>
      <Alert tone="plain">Applications close on 31 March.</Alert>
    </div>
  );
}

export function Actions() {
  const [shown, setShown] = useState(true);
  if (!shown) return <Button onClick={() => setShown(true)}>Show the alert again</Button>;
  return (
    <Alert
      tone="todo"
      title="A page is missing"
      action={<Button size="bar">Add the page</Button>}
      onDismiss={() => setShown(false)}
    >
      Your reader marked line 4 as carried from page 2, which was not sent.
    </Alert>
  );
}

export function Lines() {
  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 360 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <Text variant="small" tone="quiet">
          Reading your sheet, 64 %
        </Text>
        <Progress value={0.64} label="Reading your sheet" />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <Text variant="small" tone="quiet">
          Waiting for a reader
        </Text>
        <Progress label="Waiting for a reader" />
      </div>
    </div>
  );
}

export function Badges() {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Badge>Draft</Badge>
      <Badge tone="accent">New</Badge>
      <Badge tone="ochre">3 left</Badge>
      <Badge tone="fault">2 wrong</Badge>
    </div>
  );
}

export function Marks() {
  const marks = [
    ["open", "Not marked yet"],
    ["right", "Right"],
    ["wrong", "Wrong"],
    ["carried", "Carried from an earlier mistake"],
    ["unequal", "The two sides are not equal"],
  ] as const;
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {marks.map(([kind, words]) => (
        <div key={kind} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Mark kind={kind} label={words} />
          <Text variant="small">{words}</Text>
        </div>
      ))}
    </div>
  );
}

export function States() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <StateSign kind="right" label="All lines right" />
      <StateSign kind="wrong" label="Line 3 is wrong" />
      <StateSign kind="todo" label="Your reader is waiting for page 2" />
    </div>
  );
}
