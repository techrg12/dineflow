// Bina photo wali dish: naam, price, description aur tags (jaise Vegetarian)
// Tags ko chhote code mein dikhate hain, jaise asli menu card par: V, PB, 0%
const tagCodes = { Vegetarian: "V", "Plant-Based": "PB", "Non-Alcoholic": "0%" };

export default function MenuItem({ dish }) {
  return (
    <div className="flex flex-col gap-1.5 py-5 border-b border-outline-variant last:border-b-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-headline-sm">
          {dish.name}
          {dish.tags.map((tag) => (
            <abbr key={tag} title={tag} className="ml-2 no-underline font-body text-label-md font-bold text-secondary align-middle">
              {tagCodes[tag] || tag}
            </abbr>
          ))}
        </h3>
        {/* dotted line naam aur price ke beech */}
        <span className="flex-1 border-b border-dotted border-outline-variant translate-y-[-4px]" aria-hidden="true" />
        <span className="font-mono text-body-md text-primary whitespace-nowrap">{dish.price}</span>
      </div>
      <p className="text-body-sm text-muted">{dish.description}</p>
    </div>
  );
}
