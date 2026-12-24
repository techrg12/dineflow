// Save ke baad ka message: hara = ho gaya, laal = kuch gadbad.
// result wahi hai jo app/admin/actions.js se wapas aata hai: { ok, message, errors }
export default function SaveMessage({ result }) {
  let message = result?.message;
  if (result?.errors) message = "Please fix the fields marked in red.";
  return (
    <p role="status" className={`text-body-sm ${result?.ok ? "text-secondary" : "text-error"}`}>
      {message}
    </p>
  );
}
