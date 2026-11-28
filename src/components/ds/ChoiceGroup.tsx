"use client";

export interface Choice {
  value: string;
  label: string;
  detail?: string;
}

export interface ChoiceGroupProps {
  label: string;
  name: string;
  options: Choice[];
  value: string;
  onChange: (value: string) => void;
}

/** Single choice shown as chips. Native radios underneath for keyboard and screen readers. */
export function ChoiceGroup({ label, name, options, value, onChange }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const id = `${name}-${o.value}`;
          return (
            <div key={o.value}>
              <input
                id={id}
                type="radio"
                name={name}
                value={o.value}
                checked={value === o.value}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className="flex min-h-control cursor-pointer flex-col justify-center rounded-control border border-ink/20 bg-sheet px-4 py-1.5 text-sm leading-tight transition-colors hover:border-ink peer-checked:border-berry peer-checked:bg-berry peer-checked:text-sheet peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-berry"
              >
                <span className="font-medium">{o.label}</span>
                {o.detail && <span className="text-xs opacity-75">{o.detail}</span>}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
