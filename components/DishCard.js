// Photo wala dish card (home page aur menu page dono par)
export default function DishCard({ dish, label }) {
  return (
    <article className="group h-full flex flex-col bg-white border border-outline-variant rounded overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden bg-sand-beige">
        <img
          src={dish.image.src}
          alt={dish.image.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-2">
          <header className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-headline-sm">{dish.name}</h3>
            <span className="font-mono text-body-md text-primary whitespace-nowrap">{dish.price}</span>
          </header>
          <p className="text-body-sm text-muted">{dish.description}</p>
        </div>
        {label && <span className="text-label-md font-bold uppercase tracking-widest text-olive-green">{label}</span>}
      </div>
    </article>
  );
}
