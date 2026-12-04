// @vitest-environment node
// T10: every component renders to a string in Node, with no DOM.
import { renderToString } from "react-dom/server";
import * as kit from "../src/index.js";

const {
  Alert,
  Avatar,
  Badge,
  BasisProvider,
  Button,
  Card,
  CheckCard,
  Checkbox,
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
} = kit;

const none = () => {};

describe("server rendering (T10)", () => {
  it("has no window", () => {
    expect(typeof window).toBe("undefined");
  });

  it("renders every 0.1.0 component", () => {
    const html = renderToString(
      <BasisProvider>
        <Ground>
          <Heading level="title">Title</Heading>
          <Text>Body</Text>
          <Prose>
            <p>Prose</p>
          </Prose>
          <WorkTitle>A work</WorkTitle>
          <Label>Label</Label>
          <Link href="#">Link</Link>
          <Kbd>K</Kbd>
          <Code>c</Code>
          <Button tooltip="Full words">Button</Button>
          <IconButton label="Sign">
            <svg />
          </IconButton>
          <Tooltip content="Tip">
            <button type="button">Tipped</button>
          </Tooltip>
          <Fieldset legend="Section">
            <Field label="Field" help="Help" error="Error">
              <TextInput />
            </Field>
            <Field label="Long">
              <TextArea />
            </Field>
            <Field label="Pick">
              <Select>
                <option>One</option>
              </Select>
            </Field>
            <Checkbox label="Check" />
            <CheckCard label="Card" />
            <RadioGroup label="Radio" value="a" onValueChange={none} options={[{ value: "a", label: "A" }]} />
            <Switch label="Switch" checked={false} onCheckedChange={none} />
            <Segmented label="Seg" value="a" onValueChange={none} options={[{ value: "a", label: "A" }]} />
            <Editable label="name" value="Name" onValueChange={none} />
            <FileUpload
              files={[{ id: "1", name: "a.pdf", bytes: 10, state: "uploading", progress: 0.5 }]}
              onFiles={none}
              onRemove={none}
              browse="browse"
            >
              Drop or
            </FileUpload>
          </Fieldset>
          <Alert tone="todo" onDismiss={none}>
            Alert
          </Alert>
          <Progress label="Progress" />
          <Badge>Badge</Badge>
          <Mark kind="unequal" label="Unequal" />
          <StateSign kind="right" label="Right" />
          <Dialog open onOpenChange={none} title="Dialog" />
          <Image src="/a.jpg" alt="Alt" ratio={1} caption="Caption" />
          <Avatar name="Ada Lovelace" />
          <Card label="Card">Inside</Card>
          <Divider />
        </Ground>
      </BasisProvider>,
    );
    expect(html).toContain("basis-ground");
    expect(html).toContain("basis-upload-row");
    expect(html).toContain("AL");
  });

  it("puts only element attributes on a control in a Field", () => {
    const html = renderToString(
      <>
        <Field label="Name" help="Help">
          <TextInput />
        </Field>
        <Field label="Note">
          <TextArea />
        </Field>
        <Field label="Way" error="Choose one">
          <Select>
            <option value="a">A</option>
          </Select>
        </Field>
        <Field label="Pages">
          <FileUpload files={[]} onFiles={none} browse="choose">
            Drop
          </FileUpload>
        </Field>
      </>,
    );
    expect(html.toLowerCase()).not.toContain("labelid");
    expect(html).not.toMatch(/\sinvalid=/);
    expect(html).toContain('aria-describedby="');
  });
});
