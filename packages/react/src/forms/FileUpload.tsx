"use client";
import { type DragEvent, type ReactNode, useId, useRef, useState } from "react";
import { IconButton } from "../actions/IconButton.js";
import { Progress } from "../feedback/Progress.js";
import { cx } from "../internal/cx.js";
import { SignCheck, SignClose, SignFile, SignUpload } from "../internal/signs.js";
import { useBasis } from "../provider/BasisProvider.js";
import { useField, useFieldLabelId } from "./Field.js";

export interface UploadItem {
  id: string;
  name: string;
  bytes: number;
  /** 0 to 1 while uploading. */
  progress?: number;
  state: "waiting" | "uploading" | "done" | "failed";
  /** Why it failed, in the host's words. */
  error?: ReactNode;
}

export type UploadRejection = "type" | "count" | "size";

export interface FileUploadProps {
  /** The files and their state. The host uploads; the kit draws the drop area and the list. */
  files: UploadItem[];
  /** The files dropped or chosen that pass `accept`, `maxBytes` and `maxFiles`. The host adds them to `files`. */
  onFiles(files: File[]): void;
  /** Shows the remove sign on each row. */
  onRemove?(id: string): void;
  /** As the input's accept: ".pdf,image/*". */
  accept?: string;
  /** More than one file at a time. */
  multiple?: boolean;
  /** How many files `files` may hold in all; the rest are refused. */
  maxFiles?: number;
  /** The largest file accepted, in bytes. */
  maxBytes?: number;
  /** Called for each file refused, with the reason: `type`, `size` or `count`. */
  onReject?(reason: UploadRejection, file: File): void;
  /** The words of the link that opens the picker. */
  browse: string;
  /** The sentence around it; `{browse}` is where the link stands, or the link follows the sentence. */
  children: ReactNode;
  /** Takes no files. */
  disabled?: boolean;
  /** Added to the root element. */
  className?: string;
}

/** Whether a file matches an accept list such as ".pdf,image/*,text/plain". */
export function accepts(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const kind = file.type.toLowerCase();
  return accept
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule);
      if (rule.endsWith("/*")) return kind.startsWith(rule.slice(0, -1));
      return kind === rule;
    });
}

/** 1.2 MB, 340 KB, 12 B. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Drop or browse, then a row for each file with its line of progress. */
export function FileUpload({
  files,
  onFiles,
  onRemove,
  accept,
  multiple = true,
  maxFiles,
  maxBytes,
  onReject,
  browse,
  children,
  disabled,
  className,
}: FileUploadProps) {
  const { labels } = useBasis();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const field = useField({});
  const labelId = useFieldLabelId();
  const browseId = useId();

  const take = (list: FileList | null) => {
    if (!list || disabled) return;
    const chosen: File[] = [];
    let room = maxFiles === undefined ? Number.POSITIVE_INFINITY : maxFiles - files.length;
    for (const file of Array.from(list)) {
      if (!accepts(file, accept)) onReject?.("type", file);
      else if (maxBytes !== undefined && file.size > maxBytes) onReject?.("size", file);
      else if (room <= 0) onReject?.("count", file);
      else {
        chosen.push(file);
        room -= 1;
      }
      if (!multiple && chosen.length === 1) break;
    }
    if (chosen.length) onFiles(chosen);
  };
  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    take(event.dataTransfer.files);
  };

  return (
    <div className={cx("basis-upload", className)} data-disabled={disabled || undefined}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: the drop area only receives drops; the browse button is the keyboard's way in */}
      <div
        className="basis-upload-drop"
        data-over={over || undefined}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
      >
        <SignUpload className="basis-upload-sign" size={20} />
        <p className="basis-upload-words">
          {children} {/* The keyboard's way in. In a Field it is named by its own words, then the Field's label. */}
          <button
            type="button"
            id={browseId}
            className="basis-upload-browse"
            disabled={disabled}
            aria-labelledby={labelId ? `${browseId} ${labelId}` : undefined}
            aria-describedby={field["aria-describedby"]}
            onClick={() => input.current?.click()}
          >
            {browse}
          </button>
        </p>
        {/* Out of sight and out of the accessibility tree: the browse button and the Field's label open it. */}
        <input
          ref={input}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          id={field.id}
          onChange={(event) => {
            take(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
        />
      </div>
      {files.length > 0 && (
        <ul className="basis-upload-list">
          {files.map((file) => {
            const percent = Math.round((file.progress ?? 0) * 100);
            return (
              <li key={file.id} className="basis-upload-row" data-state={file.state}>
                <SignFile className="basis-upload-file" size={16} />
                <span className="basis-upload-name">{file.name}</span>
                <span className="basis-upload-bytes">{formatBytes(file.bytes)}</span>
                <span className="basis-upload-status" aria-live="polite">
                  {file.state === "uploading" && (
                    <Progress value={file.progress ?? 0} label={labels.uploading(file.name, percent)} />
                  )}
                  {file.state === "waiting" && <Progress label={labels.uploading(file.name, 0)} />}
                  {file.state === "done" && (
                    <>
                      <SignCheck className="basis-upload-done" size={16} />
                      <span className="basis-hidden">{labels.uploaded(file.name)}</span>
                    </>
                  )}
                  {file.state === "failed" && (
                    <span className="basis-upload-error" role="alert">
                      <span className="basis-hidden">{labels.failed(file.name)}. </span>
                      {file.error}
                    </span>
                  )}
                </span>
                {onRemove && (
                  <IconButton size="bar" label={labels.remove(file.name)} onClick={() => onRemove(file.id)}>
                    <SignClose size={16} />
                  </IconButton>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
