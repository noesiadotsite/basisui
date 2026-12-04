import {
  Checkbox,
  CheckCard,
  Editable,
  Field,
  Fieldset,
  FileUpload,
  RadioGroup,
  Segmented,
  Select,
  Switch,
  TextArea,
  TextInput,
  type UploadItem,
} from "@basis-ui/react";
import { List, Rows3, Table2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Help() {
  return (
    <Field label="Your email" help="We write only about your application.">
      <TextInput type="email" autoComplete="email" placeholder="you@example.org" />
    </Field>
  );
}

export function WithError() {
  return (
    <Field label="Year you finished school" error="Write the year in four figures, such as 2024.">
      <TextInput inputMode="numeric" defaultValue="24" />
    </Field>
  );
}

export function Inputs() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <Field label="Name">
        <TextInput autoComplete="name" />
      </Field>
      <Field label="Website" help="Optional.">
        <TextInput type="url" placeholder="https://" />
      </Field>
      <Field label="Not open yet">
        <TextInput disabled defaultValue="Opens on 1 March" />
      </Field>
    </div>
  );
}

export function LongAnswer() {
  return (
    <Field label="What would you like to understand better?" help="A few sentences are enough.">
      <TextArea />
    </Field>
  );
}

export function Choose() {
  return (
    <Field label="Where you live" help="We use it only to find a reader in your time zone.">
      <Select defaultValue="">
        <option value="" disabled>
          Choose a country
        </option>
        <option>Angola</option>
        <option>Brazil</option>
        <option>Portugal</option>
        <option>United Kingdom</option>
        <option>Elsewhere</option>
      </Select>
    </Field>
  );
}

export function Checks() {
  const [all, setAll] = useState([true, false]);
  const some = all.some(Boolean) && !all.every(Boolean);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <Checkbox
        label="Both terms"
        checked={all.every(Boolean)}
        indeterminate={some}
        onChange={(event) => setAll([event.currentTarget.checked, event.currentTarget.checked])}
      />
      <div style={{ display: "grid", gap: 8, paddingInlineStart: 26 }}>
        <Checkbox label="Autumn" checked={all[0]} onChange={() => setAll([!all[0], Boolean(all[1])])} />
        <Checkbox label="Spring" checked={all[1]} onChange={() => setAll([Boolean(all[0]), !all[1]])} />
      </div>
      <Checkbox label="Summer (not offered this year)" disabled />
    </div>
  );
}

export function Cards() {
  return (
    <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))" }}>
      {["Mathematics", "Philosophy", "Physics", "Literature", "History", "Music"].map((subject, index) => (
        <CheckCard key={subject} label={subject} defaultChecked={index === 0} />
      ))}
    </div>
  );
}

export function Radios() {
  const [pace, setPace] = useState("steady");
  const [term, setTerm] = useState("autumn");
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <RadioGroup
        label="Your pace"
        value={pace}
        onValueChange={setPace}
        options={[
          { value: "steady", label: "Steady: an hour a day" },
          { value: "deep", label: "Deep: a long morning a week" },
          { value: "free", label: "As it comes" },
        ]}
      />
      <RadioGroup
        label="Start"
        orientation="horizontal"
        value={term}
        onValueChange={setTerm}
        options={[
          { value: "autumn", label: "Autumn" },
          { value: "spring", label: "Spring" },
          { value: "summer", label: "Summer", disabled: true },
        ]}
      />
    </div>
  );
}

export function Switches() {
  const [notes, setNotes] = useState(false);
  const [paper, setPaper] = useState(true);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Switch label="Show the reader's notes" checked={notes} onCheckedChange={setNotes} />
      <Switch label="Squared paper" checked={paper} onCheckedChange={setPaper} />
    </div>
  );
}

export function Segments() {
  const [join, setJoin] = useState<"year" | "term" | "summer">("year");
  const [view, setView] = useState<"list" | "rows" | "table">("list");
  return (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <Segmented
        label="How you would join"
        value={join}
        onValueChange={setJoin}
        options={[
          { value: "year", label: "The full year" },
          { value: "term", label: "One term" },
          { value: "summer", label: "Summer" },
        ]}
      />
      <Segmented
        label="View"
        size="bar"
        value={view}
        onValueChange={setView}
        options={[
          { value: "list", label: "List", icon: <List /> },
          { value: "rows", label: "Rows", icon: <Rows3 /> },
          { value: "table", label: "Table", icon: <Table2 /> },
        ]}
      />
    </div>
  );
}

export function InPlace() {
  const [name, setName] = useState("My application");
  return <Editable label="the application's name" value={name} onValueChange={setName} />;
}

export function InPlaceLines() {
  const [note, setNote] = useState("Read chapter two again.\nDraw the figure before the proof.");
  return <Editable label="your note" multiline value={note} onValueChange={setNote} placeholder="Write a note" />;
}

/** Pretends to upload: each file moves a little every 200 ms. A real host sends the file and reports its progress. */
function useFakeUpload() {
  const [files, setFiles] = useState<UploadItem[]>([
    { id: "a", name: "essay-on-proof.pdf", bytes: 1_240_000, state: "done" },
    { id: "b", name: "sketchbook.jpg", bytes: 3_400_000, state: "uploading", progress: 0.35 },
    {
      id: "c",
      name: "scan.heic",
      bytes: 820_000,
      state: "failed",
      error: "This kind of picture cannot be read. Send a JPEG or PNG.",
    },
  ]);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  useEffect(() => {
    timer.current = setInterval(() => {
      setFiles((all) =>
        all.map((file) => {
          if (file.state === "waiting") return { ...file, state: "uploading", progress: 0 };
          if (file.state !== "uploading") return file;
          const progress = Math.min(1, (file.progress ?? 0) + 0.04 + Math.random() * 0.06);
          return progress >= 1 ? { ...file, state: "done", progress: 1 } : { ...file, progress };
        }),
      );
    }, 200);
    return () => clearInterval(timer.current);
  }, []);
  const add = (chosen: File[]) =>
    setFiles((all) => [
      ...all,
      ...chosen.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        bytes: file.size,
        state: "waiting" as const,
      })),
    ]);
  const remove = (id: string) => setFiles((all) => all.filter((file) => file.id !== id));
  return { files, add, remove };
}

export function Upload() {
  const { files, add, remove } = useFakeUpload();
  return (
    <FileUpload files={files} onFiles={add} onRemove={remove} accept=".pdf,image/*" browse="choose files">
      Drop your work here, PDF or pictures, or
    </FileUpload>
  );
}

export function UploadRules() {
  const [files, setFiles] = useState<UploadItem[]>([]);
  const [refused, setRefused] = useState<string>("");
  const reasons = { type: "is not a PDF", size: "is larger than 2 MB", count: "is one file too many" };
  return (
    <Field label="Your portfolio" help={refused || "One or two PDFs, up to 2 MB each."}>
      <FileUpload
        files={files}
        accept=".pdf"
        maxFiles={2}
        maxBytes={2 * 1024 * 1024}
        onFiles={(chosen) => {
          setRefused("");
          setFiles((all) => [
            ...all,
            ...chosen.map((file) => ({
              id: crypto.randomUUID(),
              name: file.name,
              bytes: file.size,
              state: "done" as const,
            })),
          ]);
        }}
        onReject={(reason, file) => setRefused(`${file.name} ${reasons[reason]}.`)}
        onRemove={(id) => setFiles((all) => all.filter((file) => file.id !== id))}
        browse="choose PDFs"
      >
        Drop them here, or
      </FileUpload>
    </Field>
  );
}

export function Section() {
  return (
    <Fieldset legend="About you">
      <Field label="Name">
        <TextInput autoComplete="name" />
      </Field>
      <Field label="Your email" help="We write only about your application.">
        <TextInput type="email" autoComplete="email" />
      </Field>
    </Fieldset>
  );
}
