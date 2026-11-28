import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldBase {
  label: string;
  name: string;
  hint?: string;
  error?: string;
}

type InputField = FieldBase & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>;
type TextareaField = FieldBase & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>;
export type FieldProps = InputField | TextareaField;

const control =
  "w-full rounded-field border bg-sheet px-4 text-base text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-0";

/** Label, control, hint and error wired together. All form inputs go through this. */
export function Field(props: FieldProps) {
  const { label, name, hint, error, className } = props;
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  const border = error ? "border-bad" : "border-ink/20 hover:border-ink/50";

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {props.multiline ? (
        <textarea
          {...omitFieldProps(props)}
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${control} ${border} min-h-28 py-3`}
        />
      ) : (
        <input
          {...omitFieldProps(props)}
          id={name}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${control} ${border} min-h-control`}
        />
      )}
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-bad">
          {error}
        </p>
      )}
    </div>
  );
}

function omitFieldProps<T extends FieldProps>(props: T) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { label, hint, error, multiline, className, ...rest } = props;
  return rest as Omit<T, "label" | "hint" | "error" | "multiline" | "className"> & Record<string, unknown>;
}
