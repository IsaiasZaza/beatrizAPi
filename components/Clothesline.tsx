import Image from "next/image";

const PHOTOS = [
  {
    src: "/fotos/infancia-vestido.jpg",
    alt: "Beatriz criança, de vestido rosa e coroa",
    caption: "Pequena",
    position: "center 32%",
  },
  {
    src: "/fotos/infancia-formatura.jpg",
    alt: "Beatriz criança, de beca e capelo vermelhos",
    caption: "Primeira formatura",
    position: "center 14%",
  },
  {
    src: "/fotos/infancia-escola.jpg",
    alt: "Beatriz criança de uniforme escolar, com mochila",
    caption: "Colégio",
    position: "center 22%",
  },
  {
    src: "/fotos/infancia-ballet.png",
    alt: "Beatriz criança de collant azul",
    caption: "Ballet",
    position: "center 18%",
  },
  {
    src: "/fotos/infancia-familia.png",
    alt: "Beatriz criança com a família, segurando o diploma",
    caption: "Família",
    position: "center 36%",
  },
  {
    src: "/fotos/infancia-diploma.png",
    alt: "Beatriz criança mostrando o diploma",
    caption: "Diploma",
    position: "center 30%",
  },
  {
    src: "/fotos/infancia-beca.jpg",
    alt: "Foto de formatura infantil da Beatriz no diploma",
    caption: "A beca",
    position: "center 42%",
  },
];

function Strip({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {PHOTOS.map((photo) => (
        <li key={photo.caption}>
          <svg className="pin" viewBox="0 0 36 64" aria-hidden="true">
            <path d="M10 6c0 8-2 14-1 24l3 30 6-30c1-10-1-16-1-24 0-3-2-4-3.5-4S10 3 10 6Z" fill="#e2c48a" />
            <path d="M26 6c0 8 2 14 1 24l-3 30-6-30c-1-10 1-16 1-24 0-3 2-4 3.5-4S26 3 26 6Z" fill="#c49658" />
            <rect x="9" y="18" width="18" height="9" rx="2" fill="#c5ced2" />
            <path d="M11 20.5h14M11 24h14" stroke="#7e888c" strokeWidth="1" />
          </svg>
          <figure>
            <Image
              src={photo.src}
              alt={hidden ? "" : photo.alt}
              width={640}
              height={800}
              style={{
                objectPosition: photo.position,
                height: 250,
                objectFit: "cover",
              }}
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export default function Clothesline() {
  return (
    <section className="line" aria-label="Beatriz criança">
      <svg className="line-rope" aria-hidden="true">
        <defs>
          <pattern id="rope-twist" width="24" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M0 10 C6 2 8 2 12 10 S18 18 24 10"
              fill="none"
              stroke="#6b4e32"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M0 10 C6 18 8 18 12 10 S18 2 24 10"
              fill="none"
              stroke="#d7bc8c"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="20" fill="url(#rope-twist)" />
      </svg>
      <div className="line-viewport">
        <div className="line-track">
          <Strip />
          <Strip hidden />
        </div>
      </div>
      <div className="line-bar">
        <label className="line-control">
          <input className="line-pause" type="checkbox" />
          <span className="when-play">Pausar</span>
          <span className="when-paused">Continuar</span>
        </label>
      </div>
    </section>
  );
}
