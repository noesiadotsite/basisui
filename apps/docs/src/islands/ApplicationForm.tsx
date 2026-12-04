import {
  Alert,
  Button,
  Card,
  Checkbox,
  CheckCard,
  Dialog,
  Editable,
  Field,
  Fieldset,
  FileUpload,
  Label,
  Segmented,
  Select,
  Text,
  TextArea,
  TextInput,
  type UploadItem,
} from "@basis-ui/react";
import { Send } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

// The application form: sections with bracketed legends on the squared ground,
// fields with help and errors, check cards and a segmented choice, a file upload with each file's progress, long
// answers, a name edited in place, an alert, and a dialog that confirms sending. Nothing leaves the page.

const subjects = ["Mathematics", "Philosophy", "Physics", "Literature", "History", "Music"];
type Join = "year" | "term" | "summer";

interface Answers {
  name: string;
  email: string;
  country: string;
  subjects: string[];
  join: Join;
  question: string;
  made: string;
  agreed: boolean;
}

type Errors = Partial<Record<keyof Answers | "files", string>>;

function check(answers: Answers, files: UploadItem[]): Errors {
  const errors: Errors = {};
  if (!answers.name.trim()) errors.name = "Write your name as you would like it on your letters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email))
    errors.email = "Write an email address, such as you@example.org.";
  if (!answers.country) errors.country = "Choose where you live, or Elsewhere.";
  if (answers.subjects.length === 0) errors.subjects = "Choose at least one subject.";
  if (answers.question.trim().split(/\s+/).filter(Boolean).length < 10)
    errors.question = "Write at least ten words, so your reader can begin.";
  if (files.some((file) => file.state === "uploading" || file.state === "waiting"))
    errors.files = "Wait until your files have finished uploading.";
  if (!answers.agreed) errors.agreed = "Tick this to say the work is your own.";
  return errors;
}

/** A stand-in for a real upload: each file moves a little every 200 ms. */
function useUploads() {
  const [files, setFiles] = useState<UploadItem[]>([]);
  useEffect(() => {
    if (!files.some((file) => file.state === "uploading" || file.state === "waiting")) return;
    const timer = setTimeout(() => {
      setFiles((all) =>
        all.map((file) => {
          if (file.state === "waiting") return { ...file, state: "uploading", progress: 0 };
          if (file.state !== "uploading") return file;
          const progress = Math.min(1, (file.progress ?? 0) + 0.05 + Math.random() * 0.08);
          return progress >= 1 ? { ...file, state: "done", progress: 1 } : { ...file, progress };
        }),
      );
    }, 200);
    return () => clearTimeout(timer);
  }, [files]);
  return {
    files,
    add: (chosen: File[]) =>
      setFiles((all) => [
        ...all,
        ...chosen.map((file) => ({
          id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
          name: file.name,
          bytes: file.size,
          state: "waiting" as const,
        })),
      ]),
    remove: (id: string) => setFiles((all) => all.filter((file) => file.id !== id)),
  };
}

export default function ApplicationForm() {
  const [title, setTitle] = useState("My application to the reading year");
  const [answers, setAnswers] = useState<Answers>({
    name: "",
    email: "",
    country: "",
    subjects: [],
    join: "year",
    question: "",
    made: "",
    agreed: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  // Each refused send moves focus to the first answer that needs fixing.
  const [refusals, setRefusals] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const [refused, setRefused] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [sent, setSent] = useState(false);
  const { files, add, remove } = useUploads();

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => setAnswers((now) => ({ ...now, [key]: value }));
  // Once a send has been tried, what is wrong follows every change.
  useEffect(() => {
    if (tried) setErrors(check(answers, files));
  }, [files, tried, answers]);
  useEffect(() => {
    if (refusals > 0)
      form.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"], .pattern-subjects[aria-describedby] input')
        ?.focus();
  }, [refusals]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const found = check(answers, files);
    setErrors(found);
    if (Object.keys(found).length === 0) setConfirming(true);
    else setRefusals((n) => n + 1);
  };
  const count = Object.keys(errors).length;

  if (sent)
    return (
      <Card label="Sent" className="pattern-form">
        <Text variant="strong">Thank you, {answers.name.split(" ")[0]}.</Text>
        <Text>
          “{title}” is with the readers. We will write to {answers.email} by 15 April. Nothing was sent anywhere: this
          is a pattern page.
        </Text>
        <div>
          <Button onClick={() => window.location.reload()}>Start again</Button>
        </div>
      </Card>
    );

  return (
    <form ref={form} className="pattern-form" onSubmit={submit} noValidate>
      <header className="pattern-form-head">
        <Label>Application</Label>
        <div className="pattern-form-title">
          <Editable label="the application's name" value={title} onValueChange={setTitle} />
        </div>
        <Text tone="quiet">
          A year of reading with a reader of your own. Answer in your own words; there are no right answers here.
        </Text>
      </header>

      <Alert title="Kept on this page">Your answers stay on this page until you send them. Nothing is stored.</Alert>

      {tried && count > 0 && (
        <Alert tone="fault" title={count === 1 ? "One answer needs you" : `${count} answers need you`}>
          Each one says what to change, under its field.
        </Alert>
      )}

      <Card>
        <Fieldset legend="About you">
          <Field label="Your name" error={errors.name}>
            <TextInput autoComplete="name" value={answers.name} onChange={(e) => set("name", e.currentTarget.value)} />
          </Field>
          <Field label="Your email" help="We write only about your application." error={errors.email}>
            <TextInput
              type="email"
              autoComplete="email"
              value={answers.email}
              onChange={(e) => set("email", e.currentTarget.value)}
            />
          </Field>
          <Field label="Where you live" help="We use it to find a reader in your time zone." error={errors.country}>
            <Select value={answers.country} onChange={(e) => set("country", e.currentTarget.value)}>
              <option value="" disabled>
                Choose a country
              </option>
              {["Angola", "Brazil", "Cape Verde", "Mozambique", "Portugal", "United Kingdom", "Elsewhere"].map(
                (name) => (
                  <option key={name}>{name}</option>
                ),
              )}
            </Select>
          </Field>
        </Fieldset>
      </Card>

      <Card>
        <Fieldset legend="What you would read">
          <fieldset className="pattern-subjects" aria-describedby={errors.subjects ? "subjects-error" : undefined}>
            <legend className="basis-field-label">Subjects</legend>
            <div className="pattern-subject-grid">
              {subjects.map((subject) => (
                <CheckCard
                  key={subject}
                  label={subject}
                  checked={answers.subjects.includes(subject)}
                  onChange={(e) =>
                    set(
                      "subjects",
                      e.currentTarget.checked
                        ? [...answers.subjects, subject]
                        : answers.subjects.filter((one) => one !== subject),
                    )
                  }
                />
              ))}
            </div>
            {errors.subjects && (
              <p className="basis-field-error" id="subjects-error">
                {errors.subjects}
              </p>
            )}
          </fieldset>
          <div className="pattern-join">
            <span className="basis-field-label" aria-hidden="true">
              How you would join
            </span>
            <Segmented<Join>
              label="How you would join"
              value={answers.join}
              onValueChange={(value) => set("join", value)}
              options={[
                { value: "year", label: "The full year" },
                { value: "term", label: "One term" },
                { value: "summer", label: "Summer" },
              ]}
            />
          </div>
        </Fieldset>
      </Card>

      <Card>
        <Fieldset legend="In your words">
          <Field
            label="What would you like to understand better?"
            help="Ten words or more. A question is a good answer."
            error={errors.question}
          >
            <TextArea value={answers.question} onChange={(e) => set("question", e.currentTarget.value)} />
          </Field>
          <Field label="Something you made or wrote (optional)" help="A paragraph is enough.">
            <TextArea rows={6} value={answers.made} onChange={(e) => set("made", e.currentTarget.value)} />
          </Field>
        </Fieldset>
      </Card>

      <Card>
        <Fieldset legend="Your work">
          <Field
            label="Pages you are proud of"
            help={refused || "PDFs or pictures, up to 10 MB each, five at most."}
            error={errors.files}
          >
            <FileUpload
              files={files}
              onFiles={(chosen) => {
                setRefused("");
                add(chosen);
              }}
              onRemove={remove}
              onReject={(reason, file) =>
                setRefused(
                  `${file.name} ${reason === "type" ? "is not a PDF or a picture" : reason === "size" ? "is larger than 10 MB" : "is more than five files"}.`,
                )
              }
              accept=".pdf,image/*"
              maxFiles={5}
              maxBytes={10 * 1024 * 1024}
              browse="choose files"
            >
              Drop your pages here, or
            </FileUpload>
          </Field>
        </Fieldset>
      </Card>

      <Card>
        <Fieldset legend="Before you send">
          <div className="pattern-agree">
            <Checkbox
              label="The work I send is my own."
              checked={answers.agreed}
              onChange={(e) => set("agreed", e.currentTarget.checked)}
              aria-invalid={errors.agreed ? true : undefined}
              aria-describedby={errors.agreed ? "agree-error" : undefined}
            />
            {errors.agreed && (
              <p className="basis-field-error" id="agree-error">
                {errors.agreed}
              </p>
            )}
          </div>
        </Fieldset>
      </Card>

      <div className="pattern-form-foot">
        <Button type="submit" variant="main" icon={<Send />} tooltip="Check your answers and send the application">
          Send
        </Button>
      </div>

      <Dialog
        alert
        open={confirming}
        onOpenChange={setConfirming}
        title="Send your application?"
        description="Once it is sent, you cannot change your answers."
        actions={
          <>
            <Button onClick={() => setConfirming(false)}>Not yet</Button>
            <Button
              variant="main"
              onClick={() => {
                setConfirming(false);
                setSent(true);
              }}
            >
              Send
            </Button>
          </>
        }
      />
    </form>
  );
}
