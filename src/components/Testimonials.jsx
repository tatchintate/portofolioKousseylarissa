import { useRef } from "react";
import { FaTimes } from "react-icons/fa";
import { usePreferences } from "../context/preferences.js";
import { mailUrl, testimonials, whatsappUrl } from "../data/index.js";

function TestimonialForm({ onClose }) {
  const { t } = usePreferences();
  const text = t.testimonials;

  // Le site n'a pas de serveur : l'avis part par la messagerie de la personne.
  const send = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const author = [data.get("name"), data.get("role")]
      .map((value) => value.trim())
      .filter(Boolean)
      .join(", ");
    const body = `${text.intro}\n\n« ${data.get("message").trim()} »\n${author}\n\n${text.agreed}`;

    if (event.nativeEvent.submitter?.value === "email") {
      window.location.href = mailUrl(text.subject, body);
    } else {
      window.open(whatsappUrl(body), "_blank", "noopener");
    }
    onClose();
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
        <input name="name" required autoComplete="name" className="field" />
      </label>
      <label className="mt-4 block">
        {text.role}
        <input name="role" className="field" />
      </label>
      <label className="mt-4 block">
        {text.message}
        <textarea
          name="message"
          required
          rows="5"
          maxLength="900"
          className="field"
        />
      </label>
      <label className="mt-4 flex gap-3">
        <input
          type="checkbox"
          required
          className="mt-1 size-5 shrink-0 accent-accent"
        />
        {text.consent}
      </label>

      <p className="mt-4 text-ink/85">{text.how}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button value="whatsapp" className="button button-full cursor-pointer">
          {text.byWhatsapp}
        </button>
        <button value="email" className="button button-line cursor-pointer">
          {text.byEmail}
        </button>
      </div>
    </form>
  );
}

export default function Testimonials() {
  const { t } = usePreferences();
  const text = t.testimonials;
  const dialog = useRef(null);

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

      {testimonials.length > 0 && (
        <ul className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4">
          {testimonials.map((item) => (
            <li
              key={item.name}
              className="w-[min(26rem,85%)] shrink-0 snap-start rounded-[1.75rem] border border-ink/25 bg-ground p-7"
            >
              <figure className="flex h-full flex-col">
                <blockquote lang={item.lang} className="text-lg">
                  {item.lang === "en" ? `“${item.quote}”` : `« ${item.quote} »`}
                </blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-ink/85">{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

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
        <TestimonialForm onClose={() => dialog.current.close()} />
      </dialog>
    </section>
  );
}
