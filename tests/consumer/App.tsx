// T8: every 0.1.0 component, rendered with the documented imports only.
import "@basis-ui/tokens/fonts.css";
import "@basis-ui/tokens/tokens.css";
import "@basis-ui/react/styles.css";
import {
  Alert,
  Avatar,
  Badge,
  BasisProvider,
  Button,
  Card,
  Checkbox,
  CheckCard,
  Code,
  Dialog,
  Divider,
  Editable,
  Field,
  Fieldset,
  FileUpload,
  Ground,
  Heading,
  IconButton,
  Image,
  Kbd,
  Label,
  Link,
  Mark,
  Progress,
  Prose,
  RadioGroup,
  Segmented,
  Select,
  StateSign,
  Switch,
  Text,
  TextArea,
  TextInput,
  Tooltip,
  WorkTitle,
} from "@basis-ui/react";
import { breakpoints, color } from "@basis-ui/tokens";
import { useState } from "react";

export function App() {
  const [name, setName] = useState("Consumer");
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<"a" | "b">("a");
  return (
    <BasisProvider>
      <Ground as="main" data-testid="ready">
        <Heading level="title">Basis UI in a consumer</Heading>
        <Text tone="quiet">
          Accent {color.accent.light}, computer from {breakpoints.computer} px.
        </Text>
        <Prose>
          <p>Prose.</p>
        </Prose>
        <WorkTitle>A work</WorkTitle>
        <Label>Label</Label>
        <Link href="#x">Link</Link> <Kbd>K</Kbd> <Code>code</Code>
        <Button variant="main" tooltip="Open the dialog" onClick={() => setOpen(true)}>
          Open
        </Button>
        <IconButton label="Sign">
          <svg viewBox="0 0 24 24" />
        </IconButton>
        <Tooltip content="Tip">
          <Button>Tipped</Button>
        </Tooltip>
        <Fieldset legend="Section">
          <Field label="Field" help="Help">
            <TextInput />
          </Field>
          <Field label="Long" error="Wrong">
            <TextArea />
          </Field>
          <Field label="Pick">
            <Select>
              <option>One</option>
            </Select>
          </Field>
          <Checkbox label="Check" />
          <CheckCard label="Card" />
          <RadioGroup
            label="Radio"
            value={pick}
            onValueChange={(v) => setPick(v as "a" | "b")}
            options={[
              { value: "a", label: "A" },
              { value: "b", label: "B" },
            ]}
          />
          <Switch label="Switch" checked={on} onCheckedChange={setOn} />
          <Segmented
            label="Seg"
            value={pick}
            onValueChange={setPick}
            options={[
              { value: "a", label: "A" },
              { value: "b", label: "B" },
            ]}
          />
          <Editable label="name" value={name} onValueChange={setName} />
          <FileUpload
            files={[{ id: "1", name: "a.pdf", bytes: 10, state: "uploading", progress: 0.5 }]}
            onFiles={() => {}}
            browse="browse"
          >
            Drop or
          </FileUpload>
        </Fieldset>
        <Alert tone="fault">Alert</Alert>
        <Progress value={0.3} label="Progress" />
        <Badge>Badge</Badge>
        <Mark kind="right" label="Right" />
        <StateSign kind="todo" label="To do" />
        <Image src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="A dot" ratio={1} />
        <Avatar name="Ada Lovelace" />
        <Card label="Card">Inside</Card>
        <Divider />
        <Dialog open={open} onOpenChange={setOpen} title="Dialog" />
      </Ground>
    </BasisProvider>
  );
}
