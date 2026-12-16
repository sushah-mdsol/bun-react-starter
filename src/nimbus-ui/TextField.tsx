import { useId } from "react";

export type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  name?: string;
  type?: "text" | "number" | "email";
  placeholder?: string;
  error?: string;
};

export function TextField({
  label,
  value,
  onChange,
  name,
  type = "text",
  placeholder,
  error,
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="nb-field">
      <label className="nb-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="nb-input"
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value.replace(/^\s+/, ""))}
      />
      {error ? <p className="nb-error">{error}</p> : null}
    </div>
  );
}
