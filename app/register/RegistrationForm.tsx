"use client";

import { FormEvent, useState } from "react";

export function RegistrationForm({ initialName }: { initialName: string }) {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const data = new FormData(event.currentTarget);
    const payload = { displayName: String(data.get("displayName") ?? ""), city: String(data.get("city") ?? ""), role: String(data.get("role") ?? "") };
    const response = await fetch("/api/register", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json() as { error?: string };
    setMessage(response.ok ? "Профиль создан. Добро пожаловать в GIA." : result.error ?? "Не удалось сохранить профиль");
    setSaving(false);
  }

  return <form className="registration-form" onSubmit={submit}>
    <label>Ваше имя<input name="displayName" defaultValue={initialName} required maxLength={80} /></label>
    <label>Город<input name="city" maxLength={80} placeholder="Например, Берлин" /></label>
    <fieldset><legend>Как вы будете использовать GIA?</legend>
      <label><input type="radio" name="role" value="client" defaultChecked /> Клиент — ищу студию и товары</label>
      <label><input type="radio" name="role" value="artist" /> Мастер — ищу студию, заказы и товары</label>
      <label><input type="radio" name="role" value="studio" /> Студия — размещаю услуги и принимаю записи</label>
    </fieldset>
    <button className="button button--primary" disabled={saving}>{saving ? "Сохраняем..." : "Создать профиль"}</button>
    {message && <p className="form-message" role="status">{message}</p>}
  </form>;
}
