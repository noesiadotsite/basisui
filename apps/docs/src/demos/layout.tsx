import { Button, Card, Divider, Text } from "@basis-ui/react";

export function Cards() {
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
      <Card label="Your sheet">
        <Text>Three lines marked, one waiting.</Text>
        <Button size="bar">Open</Button>
      </Card>
      <Card>
        <Text tone="quiet">A card without a label.</Text>
      </Card>
    </div>
  );
}

export function Dividers() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Text>Above</Text>
      <Divider />
      <div style={{ display: "flex", gap: 16, alignItems: "center", height: 24 }}>
        <Text>Left</Text>
        <Divider orientation="vertical" />
        <Text>Right</Text>
      </div>
    </div>
  );
}
