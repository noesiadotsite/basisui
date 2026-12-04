import { Alert, Button, Card, CheckCard, Field, Label, Segmented, TextInput } from "@basis-ui/react";
import { Send } from "lucide-react";
import { useState } from "react";

export function Specimen() {
  const [pace, setPace] = useState<"year" | "term">("year");
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 520 }}>
      <Card label="About you">
        <Field label="Your email" help="We write only about your application.">
          <TextInput type="email" placeholder="you@example.org" />
        </Field>
        <div style={{ display: "grid", gap: 8, gridTemplateColumns: "1fr 1fr" }}>
          <CheckCard label="Mathematics" defaultChecked />
          <CheckCard label="Philosophy" />
        </div>
        <Segmented
          label="How you would join"
          value={pace}
          onValueChange={setPace}
          options={[
            { value: "year", label: "The full year" },
            { value: "term", label: "One term" },
          ]}
        />
      </Card>
      <Alert tone="todo">One answer is still to write.</Alert>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", alignItems: "center" }}>
        <Label tone="quiet">Draft</Label>
        <Button variant="main" icon={<Send />} tooltip="Send your application">
          Send
        </Button>
      </div>
    </div>
  );
}
