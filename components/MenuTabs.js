"use client";

import { useState } from "react";
import DishCard from "./DishCard";
import MenuItem from "./MenuItem";

// Menu ke tabs: Starters, Main Courses, Desserts, Beverages.
// Ek time par ek category dikhti hai. Keyboard par left/right arrow se bhi tab badal sakte hain.
export default function MenuTabs({ menu }) {
  const [activeId, setActiveId] = useState(menu[0].id);
  const active = menu.find((c) => c.id === activeId);

  // Photo wali dishes upar cards mein, baaki neeche list mein
  const withPhoto = active.dishes.filter((d) => d.image);
  const withoutPhoto = active.dishes.filter((d) => !d.image);

  // Tab chuno, aur mobile par use patti ke beech mein le aao taaki poora dikhe
  function chooseTab(id) {
    setActiveId(id);
    document.getElementById(`tab-${id}`)?.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function onKeyDown(e) {
    const index = menu.findIndex((c) => c.id === activeId);
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % menu.length;
    if (e.key === "ArrowLeft") next = (index - 1 + menu.length) % menu.length;
    if (next === null) return;
    e.preventDefault();
    chooseTab(menu[next].id);
    document.getElementById(`tab-${menu[next].id}`)?.focus();
  }

  return (
    <div>
      {/* Tabs (mobile par side mein scroll hote hain, screen ke kinare tak, taaki pata chale ki aage aur hai) */}
      <div role="tablist" aria-label="Menu categories" onKeyDown={onKeyDown} className="flex gap-6 md:gap-8 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 border-b border-outline-variant">
        {menu.map((category) => {
          const selected = category.id === activeId;
          return (
            <button
              key={category.id}
              id={`tab-${category.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="menu-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => chooseTab(category.id)}
              className={`shrink-0 py-4 border-b-2 text-label-lg font-bold uppercase tracking-widest transition-colors ${
                selected ? "border-primary text-primary" : "border-transparent text-muted hover:text-charcoal"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`} tabIndex={0} className="pt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className={`grid gap-6 ${withPhoto.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {withPhoto.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
        <div className="flex flex-col">
          {withoutPhoto.map((dish) => (
            <MenuItem key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </div>
  );
}
