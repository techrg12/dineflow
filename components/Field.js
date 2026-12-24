// Form ka ek field: label + input + error message.
// "as" se decide hota hai kaunsa tag banega: "input" (default), "select" ya "textarea"
export default function Field({ label, name, error, as = "input", children, ...props }) {
  const Tag = as;
  const errorId = `${name}-error`;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-lg font-bold uppercase tracking-wider text-charcoal">{label}</span>
      <Tag
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full bg-surface-low border rounded px-4 py-3 text-body-md text-charcoal placeholder:text-outline focus:outline-none focus:border-primary transition-colors ${
          error ? "border-error" : "border-outline-variant"
        }`}
        {...props}
      >
        {children}
      </Tag>
      {error && (
        <span id={errorId} className="text-body-sm text-error">
          {error}
        </span>
      )}
    </label>
  );
}
