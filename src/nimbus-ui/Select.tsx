import { useId } from "react";

export type SelectOption = { value: string; label: string };

export type SelectProps = {
  label: string;
  options: SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  placeholder?: string;
};

export function Select({ label, options, value, onValueChange, name, placeholder }: SelectProps) {
  const id = useId();
  return (
    <div className="nb-field">
      <label className="nb-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="nb-input"
        name={name}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
