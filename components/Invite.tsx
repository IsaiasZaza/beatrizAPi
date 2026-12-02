"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Clothesline from "@/components/Clothesline";
import MapPin from "@/components/MapPin";
import RsvpForm from "@/components/RsvpForm";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINKS = {
  culto: "https://share.google/91E6NCeo8Rjz46qrt",
  pos: "https://share.google/q0Ar1nFm5wNKgVg0W",
  solenidade:
    "https://www.google.com/maps/search/?api=1&query=Gin%C3%A1sio%20de%20Esportes%20do%20Clube%20ASBAC%20Setor%20de%20Clubes%20Esportivos%20Sul%20Trecho%202%20conjunto%2031%20Bras%C3%ADlia%20DF",
};

export default function Invite() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (motion.matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        gsap.from(".hero-photo", { scale: 1.14, duration: 1.8, ease: "power2.out" });
        gsap.to(".hero-photo", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(
          ".hero-copy-inner > :not(.ink-button)",
          { y: 36, autoAlpha: 0, duration: 0.85, stagger: 0.1 },
          0.25,
        )
        .from(".hero-copy-inner > .ink-button", { autoAlpha: 0, duration: 0.6 }, 0.7);

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => {
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <main ref={root}>
      <section className="hero" aria-label="Convite">
        <div className="hero-stage">
          <div className="hero-copy">
            <div className="hero-copy-inner">

              <h1>Solenidade militar de formatura</h1>
              <p className="hero-message">
                Com alegria e orgulho, convido você a participar da minha solenidade de formatura e ao jantar de comemoração.
              </p>
              <dl className="hero-facts">
                <div>
                  <dt>Data</dt>
                  <dd>10 de dezembro de 2026</dd>
                </div>
                <div>
                  <dt>Solenidade</dt>
                  <dd>19h</dd>
                </div>
                <div>
                  <dt>Jantar</dt>
                  <dd>21h</dd>
                </div>
              </dl>
              <a className="ink-button" href="#dia">
                Mais informações
              </a>
            </div>
          </div>
          <div className="hero-frame">
            <Image
              className="hero-photo"
              src="/fotos/hero.jpg"
              alt="Beatriz de uniforme branco, sorrindo, em frente ao pátio da formatura"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <Clothesline />

      <section className="sheet day" id="dia" aria-labelledby="dia-titulo">
        <div className="sheet-inner">
          <h2 id="dia-titulo">O dia</h2>
          <p className="day-date">10 de dezembro de 2026</p>
          <ol className="program">
            <li>
              <time dateTime="2026-12-10T19:00">19h</time>
              <div>
                <h3>Solenidade</h3>
                <p>
                  Ginásio de Esportes do Clube ASBAC, Setor de Clubes Esportivos
                  Sul, Trecho 2, conjunto 31, Brasília–DF, para formandos e
                  convidados.
                </p>
                <a href={LINKS.solenidade} target="_blank" rel="noopener noreferrer">
                  <MapPin />
                  Localização da solenidade
                </a>
              </div>
            </li>
            <li>
              <time dateTime="2026-12-10T21:00">21h</time>
              <div>
                <h3>Jantar</h3>
                <p>A localização está no mapa.</p>
                <a href={LINKS.pos} target="_blank" rel="noopener noreferrer">
                  <MapPin />
                  Localização do jantar
                </a>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="portraits" aria-label="Fotografias da formatura">
        <div className="gallery">
          <figure className="shot-sorriso">
            <Image
              fill
              src="/fotos/sorriso.jpg"
              alt="Beatriz sorrindo, de perfil, com as bandeiras ao fundo"
              sizes="(max-width: 900px) 100vw, 34vw"
            />
          </figure>
          <figure className="shot-perfil">
            <Image
              fill
              src="/fotos/perfil.jpg"
              alt="Beatriz olhando por cima do ombro, de boina e farda branca"
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </figure>
          <figure className="shot-catedral">
            <Image
              fill
              src="/fotos/catedral.jpg"
              alt="Beatriz em continência sob a cobertura da Catedral de Brasília"
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </figure>
          <figure className="gallery-wide shot-turma">
            <Image
              fill
              src="/fotos/turma.jpg"
              alt="Turma de formandos diante da Catedral de Brasília"
              sizes="100vw"
            />
          </figure>
        </div>
      </section>

      <section className="sheet rsvp" id="confirmacao" aria-labelledby="rsvp-titulo">
        <div className="sheet-inner rsvp-layout">
          <div className="rsvp-copy">
            <p className="rsvp-script">O jantar</p>
            <h2 id="rsvp-titulo">Confirme seu nome</h2>
            <p className="lead">
              21h. Escreva nome e sobrenome. A confirmação é somente para o
              jantar.
            </p>
            <a href={LINKS.pos} target="_blank" rel="noopener noreferrer">
              <MapPin />
              Localização do jantar
            </a>
          </div>
          <RsvpForm />
        </div>
      </section>
    </main>
  );
}
