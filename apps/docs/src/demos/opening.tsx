import { Alert, Button, Dialog, Field, TextArea } from "@basis-ui/react";
import { useState } from "react";

export function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Write to your reader</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Write to your reader"
        description="Your reader answers within two days."
        actions={
          <>
            <Button variant="quiet" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="main" onClick={() => setOpen(false)}>
              Send
            </Button>
          </>
        }
      >
        <Field label="Your question">
          <TextArea rows={5} />
        </Field>
      </Dialog>
    </>
  );
}

export function Confirm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <Button variant="main" onClick={() => setOpen(true)} disabled={sent}>
        Send the application
      </Button>
      {sent && <Alert title="Sent">We will write to you by 15 April.</Alert>}
      <Dialog
        alert
        open={open}
        onOpenChange={setOpen}
        title="Send your application?"
        description="Once it is sent, you cannot change your answers."
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Not yet</Button>
            <Button
              variant="main"
              onClick={() => {
                setOpen(false);
                setSent(true);
              }}
            >
              Send
            </Button>
          </>
        }
      />
    </div>
  );
}
