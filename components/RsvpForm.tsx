"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

export type Confirmado = {
  id: string;
  nome: string;
  sobrenome: string;
  createdAt: string;
};

type Status = "idle" | "loading" | "success" | "error";

const MSG_CURTO = "Informe nome e sobrenome com pelo menos 2 letras.";
const MSG_REDE = "Não foi possível registrar agora. Tente de novo.";

export default function RsvpForm() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!assinatura) return;
    const voltar = document.activeElement as HTMLElement | null;
    fecharRef.current?.focus();
    const timer = window.setTimeout(() => setAssinatura(null), 4000);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAssinatura(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      voltar?.focus();
    };
  }, [assinatura]);

  function limparErro() {
    if (status !== "error") return;
    setStatus("idle");
    setMessage("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const nomeLimpo = nome.trim().replace(/\s+/g, " ");
    const sobrenomeLimpo = sobrenome.trim().replace(/\s+/g, " ");

    if (
      nomeLimpo.length < 2 ||
      sobrenomeLimpo.length < 2 ||
      nomeLimpo.length > 80 ||
      sobrenomeLimpo.length > 80
    ) {
      setStatus("error");
      setMessage(MSG_CURTO);
      return;
    }

    try {
      const resposta = await fetch("/api/confirmacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: nomeLimpo, sobrenome: sobrenomeLimpo }),
      });
      const dados = await resposta.json().catch(() => null);

      if (resposta.status === 201 && dados?.nome && dados?.sobrenome) {
        setStatus("idle");
        setMessage("");
        setNome("");
        setSobrenome("");
        setAssinatura(`${dados.nome} ${dados.sobrenome}`);
        return;
      }

      if (resposta.status === 409) {
        setStatus("error");
        setMessage(
          typeof dados?.message === "string" ? dados.message : "Esta presença já está confirmada.",
        );
        return;
      }

      if (resposta.status === 400) {
        setStatus("error");
        setMessage(typeof dados?.message === "string" ? dados.message : MSG_CURTO);
        return;
      }

      setStatus("error");
      setMessage(MSG_REDE);
    } catch {
      setStatus("error");
      setMessage(MSG_REDE);
    }
  }

  return (
    <form className="rsvp-form" onSubmit={onSubmit} noValidate>
      <label className="ruled-field">
        <span>Nome</span>
        <input
          name="nome"
          autoComplete="given-name"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            limparErro();
          }}
          required
          minLength={2}
          maxLength={80}
          disabled={status === "loading"}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "rsvp-erro" : undefined}
        />
      </label>
      <label className="ruled-field">
        <span>Sobrenome</span>
        <input
          name="sobrenome"
          autoComplete="family-name"
          value={sobrenome}
          onChange={(e) => {
            setSobrenome(e.target.value);
            limparErro();
          }}
          required
          minLength={2}
          maxLength={80}
          disabled={status === "loading"}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "rsvp-erro" : undefined}
        />
      </label>

      <button type="submit" className="ink-button" disabled={status === "loading"}>
        {status === "loading" ? "Assinando…" : "Assinar confirmação do jantar"}
      </button>

      <p
        id="rsvp-erro"
        className={`rsvp-status ${status}`}
        role="status"
        aria-live="polite"
        data-visible={status === "error"}
      >
        {status === "error" ? message : ""}
      </p>

      {assinatura ? (
        <div className="sign-layer" onClick={() => setAssinatura(null)}>
          <div
            className="sign-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-titulo"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={fecharRef}
              type="button"
              className="sign-close"
              aria-label="Fechar"
              onClick={() => setAssinatura(null)}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <h2 id="sign-titulo">Assinatura confirmada</h2>
            <p className="sign-name">{assinatura}</p>
            <p>Sua presença no jantar das 21h foi anotada.</p>
          </div>
        </div>
      ) : null}
    </form>
  );
}
