import { useEffect, useRef, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { usePreferences } from "../context/preferences.js";

const API = "/api/testimonials";

// Adresse du site suivie de ?moderation : affiche un bouton pour supprimer chaque avis.
const moderating = new URLSearchParams(window.location.search).has("moderation");

function TestimonialForm({ onClose, onPublished }) {
  const { t, lang } = usePreferences();
  const text = t.testimonials;
  const [status, setStatus] = useState("idle");

  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          role: data.get("role"),
          quote: data.get("quote"),
          website: data.get("website"),
          consent: data.get("consent") === "on",
          lang,
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.status !== 201 || !result?.id) {
        if (response.status === 429) setStatus("tooMany");
        else setStatus(result?.error === "link" ? "link" : "failed");
        return;
      }
      form.reset();
      setStatus("idle");
      onPublished(result);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={send} className="p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 id="avis-titre" className="block-title">
          {text.leave}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label={text.close}
          className="-mt-2 -mr-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-ink/15"
        >
          <FaTimes />
        </button>
      </div>

      <label className="mt-5 block">
        {text.name}
        <input
          name="name"
          required
          maxLength="80"
          autoComplete="name"
          className="field"
        />
      </label>
      <label className="mt-4 block">
        {text.role}
        <input name="role" maxLength="120" className="field" />
      </label>
      <label className="mt-4 block">
        {text.message}
        <textarea
          name="quote"
          required
          rows="5"
          maxLength="900"
          className="field"
        />
      </label>
      {/* Piège à robots, invisible pour les visiteurs. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label className="mt-4 flex gap-3">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 size-5 shrink-0 accent-accent"
        />
        {text.consent}
      </label>

      <p role="alert" className="mt-4 font-semibold text-accent empty:hidden">
        {text.errors[status]}
      </p>
      <button
        disabled={status === "sending"}
        className="button button-full mt-5 cursor-pointer disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? text.publishing : text.publish}
      </button>
    </form>
  );
}

export default function Testimonials() {
  const { t } = usePreferences();
  const text = t.testimonials;
  const dialog = useRef(null);
  const list = useRef(null);
  const [items, setItems] = useState([]);
  const [published, setPublished] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(API, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((saved) =>
        // Garde un avis publié pendant le chargement.
        setItems((current) => [
          ...current.filter(({ id }) => !saved.some((item) => item.id === id)),
          ...saved,
        ]),
      )
      .catch(() => {}); // Sans réponse, la section invite simplement à laisser un avis.
    return () => controller.abort();
  }, []);

  const addItem = (item) => {
    setItems((current) => [item, ...current]);
    setPublished(true);
    dialog.current.close();
    list.current?.scrollTo({ left: 0 });
  };

  const removeItem = async (id) => {
    const key = window.prompt(text.askKey);
    if (!key) return;
    const response = await fetch(`${API}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "X-Key": encodeURIComponent(key) },
    }).catch(() => null);
    if (response?.ok)
      setItems((current) => current.filter((item) => item.id !== id));
    else window.alert(text.removeFailed);
  };

  return (
    <section
      id="temoignages"
      data-stage="temoignages"
      aria-labelledby="temoignages-titre"
      className="page pt-24 pb-10"
    >
      <h2 id="temoignages-titre" className="section-title">
        {text.title}
      </h2>

      {items.length > 0 && (
        <ul
          ref={list}
          className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4"
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="w-[min(26rem,85%)] shrink-0 snap-start rounded-[1.75rem] border border-ink/25 bg-ground p-7"
            >
              <figure className="flex h-full flex-col">
                <blockquote
                  lang={item.lang}
                  className="text-lg break-words whitespace-pre-line"
                >
                  {item.lang === "en"
                    ? `“${item.quote}”`
                    : `«\u00a0${item.quote}\u00a0»`}
                </blockquote>
                <figcaption className="mt-auto pt-6 break-words">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-ink/85">{item.role}</span>
                </figcaption>
                {moderating && (
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="button button-small button-line mt-4 w-fit cursor-pointer"
                  >
                    {text.remove}
                  </button>
                )}
              </figure>
            </li>
          ))}
        </ul>
      )}

      <p role="status" className="mt-6 text-lg font-semibold empty:hidden">
        {published && text.thanks}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-[1.75rem] border border-ink/30 bg-ground/90 p-7 md:p-10">
        <div>
          <h3 className="block-title">{text.invite}</h3>
          <p className="mt-3 max-w-[34rem] text-lg">{text.inviteText}</p>
        </div>
        <button
          type="button"
          onClick={() => dialog.current.showModal()}
          className="button button-full cursor-pointer"
        >
          {text.leave}
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="avis-titre"
        className="dialog w-[min(34rem,calc(100%-1.5rem))]"
      >
        <TestimonialForm
          onClose={() => dialog.current.close()}
          onPublished={addItem}
        />
      </dialog>
    </section>
  );
}
