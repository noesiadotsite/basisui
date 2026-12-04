import { Button, IconButton, Tooltip } from "@basis-ui/react";
import { Camera, Download, MoreHorizontal, PanelLeft, Send, Trash2, X } from "lucide-react";
import { useState } from "react";

export function Variants() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button variant="main">Send</Button>
      <Button>Save draft</Button>
      <Button variant="quiet">Cancel</Button>
      <Button variant="fault">Delete</Button>
    </div>
  );
}

export function WithIcons() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button variant="main" icon={<Camera />} tooltip="Take a photograph of your sheet">
        Photograph
      </Button>
      <Button icon={<Download />} tooltip="Download the marked sheet as a PDF">
        Download
      </Button>
      <Button variant="fault" icon={<Trash2 />} tooltip="Delete this sheet and its marks">
        Delete
      </Button>
    </div>
  );
}

export function States() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button icon={<PanelLeft />} pressed={open} onClick={() => setOpen(!open)}>
        Panel
      </Button>
      <Button variant="main" icon={<Send />} busy>
        Sending
      </Button>
      <Button disabled>Not yet</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <Button>Regular, 40 px</Button>
      <Button size="bar">Bar, 36 px</Button>
    </div>
  );
}

export function Icons() {
  const [pressed, setPressed] = useState(true);
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <IconButton label="Close">
        <X />
      </IconButton>
      <IconButton label="More about this sheet" variant="line">
        <MoreHorizontal />
      </IconButton>
      <IconButton label="Show the panel" pressed={pressed} onClick={() => setPressed(!pressed)}>
        <PanelLeft />
      </IconButton>
    </div>
  );
}

export function Tooltips() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Tooltip content="Send your application to the readers">
        <Button>Send</Button>
      </Tooltip>
      <IconButton label="Delete this answer" variant="fault">
        <Trash2 />
      </IconButton>
    </div>
  );
}
