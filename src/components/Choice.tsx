/** A row of buttons or color swatches where one is always chosen. */
export function Choice<T extends string>({ legend, name, options, value, onChange, swatches }: {
  legend: string; name: string; options: readonly T[]; value: T | ""; onChange: (v: T) => void;
  /** Color for each option. Shows swatches instead of words. */
  swatches?: Record<string, string>;
}) {
  return (
    <fieldset className={swatches ? "swatches" : "chips"}>
      <legend>{legend}{swatches && <span> {value}</span>}</legend>
      {options.map((o) => (
        <label key={o} title={o}>
          <input type="radio" name={name} checked={o === value} onChange={() => onChange(o)} aria-label={o} />
          <span style={swatches ? { background: swatches[o] } : undefined}>{swatches ? "" : o}</span>
        </label>
      ))}
    </fieldset>
  );
}
