import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { usePreferences } from "../context/preferences.js";

const control =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-ink text-ground";

/** Captures d'un projet. Un clic agrandit l'image, les flèches passent à la suivante. */
export default function Gallery({ project, captions }) {
  const { t } = usePreferences();
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);

  const images = [
    ...captions.map((caption, i) => ({
      src: `/img/projets/${project.id}-d${i + 1}.webp`,
      alt: `${caption}, ${t.projects.onDesktop}`,
      caption,
      place: `gallery-${i + 1}`,
      width: 1440,
      height: 900,
    })),
    ...[1, 2].map((n) => ({
      src: `/img/projets/${project.id}-m${n}.webp`,
      alt: `${project.title}, ${t.projects.onPhone}`,
      place: `gallery-phone gallery-phone-${n}`,
      width: 600,
      height: 1298,
    })),
  ];
  const shown = images[index];
  const move = (step) =>
    setIndex((i) => (i + step + images.length) % images.length);

  return (
    <>
      <div className="gallery">
        {images.map((image, i) => (
          <figure key={image.src} className={image.place}>
            <button
              type="button"
              aria-label={`${t.project.enlarge} : ${image.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current.showModal();
              }}
              className="block w-full cursor-zoom-in"
            >
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                loading="lazy"
                alt=""
              />
            </button>
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={shown.alt}
        onClick={(event) =>
          event.target === dialog.current && dialog.current.close()
        }
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        className="dialog max-h-none max-w-none p-4"
      >
        <img
          src={shown.src}
          width={shown.width}
          height={shown.height}
          alt={shown.alt}
          className="h-auto max-h-[78svh] w-auto max-w-[min(88vw,80rem)] rounded-lg"
        />
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t.project.previousImage}
            className={control}
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t.project.nextImage}
            className={control}
          >
            <FaChevronRight />
          </button>
          <button
            type="button"
            onClick={() => dialog.current.close()}
            aria-label={t.project.close}
            className={control}
          >
            <FaTimes />
          </button>
        </div>
      </dialog>
    </>
  );
}
