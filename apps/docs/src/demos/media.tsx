import { Avatar, Image } from "@basis-ui/react";
import { url } from "../lib/url";

export function Pictures() {
  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
      <Image
        src={url("/specimens/sheet.svg")}
        alt="A squared sheet with a worked equation"
        ratio={4 / 3}
        caption="Page one, as sent"
        framed
      />
      <Image
        src={url("/specimens/figure.svg")}
        alt="A right triangle with a square on each side"
        ratio={4 / 3}
        fit="contain"
        caption="The figure"
      />
    </div>
  );
}

export function Failed() {
  return (
    <div style={{ maxWidth: 320 }}>
      <Image src={url("/specimens/missing.jpg")} alt="Page two of the sheet" ratio={4 / 3} framed />
    </div>
  );
}

export function People() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Avatar name="Ada Lovelace" size={56} src={url("/specimens/person.svg")} />
      <Avatar name="Ada Lovelace" size={40} />
      <Avatar name="Plato" size={32} />
      <Avatar name="Emmy Noether" size={24} />
    </div>
  );
}
