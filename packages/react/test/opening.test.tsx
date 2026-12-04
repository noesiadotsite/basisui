import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Button, Dialog } from "../src/index.js";

function Confirm({ alert = false }: { alert?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Send the application</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        alert={alert}
        title="Send it now?"
        description="You cannot change it once it is sent."
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Not yet</Button>
            <Button variant="main" onClick={() => setOpen(false)}>
              Send
            </Button>
          </>
        }
      />
    </>
  );
}

describe("Dialog (T4)", () => {
  it("opens named by its title, closes by its sign, and gives focus back", async () => {
    render(<Confirm />);
    const opener = screen.getByRole("button", { name: "Send the application" });
    await userEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Send it now?" });
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    // The first answer, not the close sign, takes focus.
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Not yet" }));
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(opener));
  });

  it("closes on Escape", async () => {
    render(<Confirm />);
    await userEvent.click(screen.getByRole("button", { name: "Send the application" }));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("as an alert, asks for a choice and has no close sign", async () => {
    render(<Confirm alert />);
    await userEvent.click(screen.getByRole("button", { name: "Send the application" }));
    expect(screen.getByRole("alertdialog", { name: "Send it now?" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("keeps its width between 480 and 560", async () => {
    render(<Dialog open onOpenChange={() => {}} title="Wide" width={900} />);
    expect(screen.getByRole("dialog").style.getPropertyValue("--basis-dialog-width")).toBe("560px");
  });
});
