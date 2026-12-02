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
const MSG_DESFAZER = "Não foi possível desfazer agora. Tente de novo.";

type Assinatura = {
  id: string;
  nome: string;
  sobrenome: string;
  desfazer: string;
};

export default function RsvpForm() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [assinatura, setAssinatura] = useState<Assinatura | null>(null);
  const [desfazendo, setDesfazendo] = useState(false);
  const [aviso, setAviso] = useState("");
  const fecharRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!assinatura) return;
    const voltar = document.activeElement as HTMLElement | null;
    fecharRef.current?.focus();
    timerRef.current = window.setTimeout(() => setAssinatura(null), 8000);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAssinatura(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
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

      if (resposta.status === 201 && dados?.nome && dados?.sobrenome && dados?.id && dados?.desfazer) {
        setStatus("success");
        setMessage("");
        setAviso("");
        setNome("");
        setSobrenome("");
        setAssinatura({
          id: String(dados.id),
          nome: dados.nome,
          sobrenome: dados.sobrenome,
          desfazer: String(dados.desfazer),
        });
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

  async function desfazer() {
    if (!assinatura || desfazendo) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setDesfazendo(true);
    setAviso("");
    try {
      const resposta = await fetch(`/api/confirmacoes/${assinatura.id}`, {
        method: "DELETE",
        headers: { "X-Desfazer": assinatura.desfazer },
      });
      if (resposta.status === 204) {
        setNome(assinatura.nome);
        setSobrenome(assinatura.sobrenome);
        setStatus("idle");
        setAssinatura(null);
        return;
      }
      setAviso(MSG_DESFAZER);
    } catch {
      setAviso(MSG_DESFAZER);
    } finally {
      setDesfazendo(false);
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
        {status === "loading" ? "Confirmando…" : "Confirmar a ida para o jantar"}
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
        <div className="sign-layer" onClick={() => { if (!desfazendo) setAssinatura(null); }}>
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
            <h2 id="sign-titulo">Ida confirmada</h2>
            <p className="sign-name">{assinatura.nome} {assinatura.sobrenome}</p>
            <p className="sign-note">Sua presença no jantar das 21h foi anotada.</p>
            <button type="button" className="sign-undo" onClick={desfazer} disabled={desfazendo}>
              {desfazendo ? "Desfazendo…" : "Desfazer confirmação"}
            </button>
            <p className="sign-alert" role="status">
              {aviso}
            </p>
          </div>
        </div>
      ) : null}
    </form>
  );
}
