"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { uploadPhoto } from "@/app/admin/actions";

// Phone ki photo 5-10 MB ki hoti hai. Browser mein hi chhoti JPEG bana do, taaki site fast rahe.
async function shrink(file) {
  const photo = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(photo.width, photo.height)); // lambi side max 1600px
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white"; // transparent PNG ka background kaala na ho jaye
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
}

// Photo upload karo, ya link paste karo. onBusy = upload ke dauran Save button band rakhne ke liye.
export default function PhotoField({ value, error, onChange, onBusy }) {
  const [message, setMessage] = useState("");

  async function onFile(e) {
    const file = e.target.files[0];
    e.target.value = ""; // wahi photo dobara chun sakein
    if (!file) return;

    onBusy(true);
    setMessage("Uploading…");
    try {
      const formData = new FormData();
      formData.append("photo", await shrink(file), "photo.jpg");
      const answer = await uploadPhoto(formData);
      if (answer.ok) onChange(answer.url);
      setMessage(answer.ok ? "Photo ready. Now save the dish." : answer.message);
    } catch {
      setMessage("This photo could not be used. Please try a JPG or PNG.");
    }
    onBusy(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <Field label="Photo (optional)" name="photo" value={value} onChange={(e) => onChange(e.target.value)} error={error} placeholder="Upload below, or paste a link" />
      <div className="flex items-center gap-4">
        {value && <img src={value} alt="" className="w-16 h-16 rounded object-cover bg-sand-beige" />}
        <label className="inline-flex items-center px-4 h-11 rounded border border-charcoal text-label-lg font-bold cursor-pointer hover:bg-charcoal hover:text-warm-ivory focus-within:outline-2 focus-within:outline-primary">
          {value ? "Change photo" : "Upload photo"}
          <input type="file" accept="image/*" onChange={onFile} className="sr-only" />
        </label>
        <p role="status" className="text-body-sm text-muted">{message}</p>
      </div>
    </div>
  );
}
