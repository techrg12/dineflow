"use client";

import { useState } from "react";
import Field from "@/components/Field";
import Button from "@/components/Button";
import SaveMessage from "./SaveMessage";
import PhotoField from "./PhotoField";
import { saveDish, deleteDish } from "@/app/admin/actions";
import { dishTags } from "@/lib/menu";

// Ek dish ka form. "dish" diya to edit hoga, nahi diya to nayi dish banegi.
export default function DishForm({ dish, categoryId, categories }) {
  const startForm = {
    id: dish?.id || "",
    categoryId,
    name: dish?.name || "",
    price: dish?.price || "",
    description: dish?.description || "",
    photo: dish?.image?.src || "",
    tags: dish?.tags || [],
    signature: dish?.signature || false,
  };
  const [form, setForm] = useState(startForm);
  const [result, setResult] = useState(null); // server ka jawab
  const [busy, setBusy] = useState(false);
  const errors = result?.errors || {};

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setResult(null);
  }

  function toggleTag(tag) {
    const tags = form.tags.includes(tag) ? form.tags.filter((t) => t !== tag) : [...form.tags, tag];
    setForm({ ...form, tags });
    setResult(null);
  }

  // Save aur delete dono ke liye: server ko bhejo, phir jawab dikhao
  async function send(action) {
    setBusy(true);
    try {
      const answer = await action();
      setResult(answer);
      if (answer.ok && !dish) setForm(startForm); // nayi dish jud gayi, form khaali karo
    } catch {
      setResult({ ok: false, message: "Something went wrong. Please try again." });
    }
    setBusy(false);
  }

  function onSubmit(e) {
    e.preventDefault();
    send(() => saveDish(form));
  }

  function onDelete() {
    if (window.confirm(`Delete "${dish.name}"? This cannot be undone.`)) send(() => deleteDish(dish.id));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Name" name="name" value={form.name} onChange={update} error={errors.name} />
        <Field label="Price" name="price" value={form.price} onChange={update} error={errors.price} placeholder="€24" />
      </div>
      <Field label="Description" name="description" as="textarea" rows={2} value={form.description} onChange={update} error={errors.description} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Category" name="categoryId" as="select" value={form.categoryId} onChange={update}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </Field>
        <PhotoField
          value={form.photo}
          error={errors.photo}
          onBusy={setBusy}
          onChange={(photo) => {
            // f = us waqt ka taaza form (upload ke dauran kuch aur type kiya ho to wo bacha rahe)
            setForm((f) => ({ ...f, photo }));
            setResult(null);
          }}
        />
      </div>

      <div className="flex flex-wrap gap-x-6 text-body-md">
        {dishTags.map((tag) => (
          <label key={tag} className="flex items-center gap-2 h-11">
            <input type="checkbox" checked={form.tags.includes(tag)} onChange={() => toggleTag(tag)} className="w-5 h-5 accent-primary" />
            {tag}
          </label>
        ))}
        <label className="flex items-center gap-2 h-11">
          <input
            type="checkbox"
            checked={form.signature}
            onChange={(e) => {
              setForm({ ...form, signature: e.target.checked });
              setResult(null);
            }}
            className="w-5 h-5 accent-primary"
          />
          Show on home page
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy} className="disabled:opacity-60">
          {busy ? "Saving…" : dish ? "Save dish" : "Add dish"}
        </Button>
        {dish && (
          <button type="button" onClick={onDelete} disabled={busy} className="px-3 h-11 text-label-lg font-bold uppercase tracking-widest text-error hover:text-charcoal disabled:opacity-60">
            Delete
          </button>
        )}
        <SaveMessage result={result} />
      </div>
    </form>
  );
}
