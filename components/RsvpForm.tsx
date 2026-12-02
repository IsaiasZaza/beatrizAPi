"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

export type Confirmado = {
  id: string;
  nome: string;
  sobrenome: string;
  createdAt: string;
};

type Status = "idle" | "loading" | "success" | "error";

const MSG_CURTO = "Informe o nome completo com pelo menos nome e sobrenome.";
const MSG_REDE = "Não foi possível registrar agora. Tente de novo.";
const MSG_DESFAZER = "Não foi possível desfazer agora. Tente de novo.";

type Assinatura = {
  id: string;
  nomeCompleto: string;
  desfazer: string;
};

function partirNome(completo: string) {
  const limpo = completo.trim().replace(/\s+/g, " ");
  const partes = limpo.split(" ").filter(Boolean);
  if (partes.length < 2) return null;

  const nome = partes[0];
  const sobrenome = partes.slice(1).join(" ");
  if (
    nome.length < 2 ||
    sobrenome.length < 2 ||
    nome.length > 80 ||
    sobrenome.length > 220
  ) {
    return null;
  }

  return { nome, sobrenome, completo: limpo };
}

export default function RsvpForm() {
  const [nomeCompleto, setNomeCompleto] = useState("");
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

    const partes = partirNome(nomeCompleto);
    if (!partes) {
      setStatus("error");
      setMessage(MSG_CURTO);
      return;
    }

    try {
      const resposta = await fetch("/api/confirmacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: partes.nome, sobrenome: partes.sobrenome }),
      });
      const dados = await resposta.json().catch(() => null);

      if (resposta.status === 201 && dados?.nome && dados?.sobrenome && dados?.id && dados?.desfazer) {
        setStatus("success");
        setMessage("");
        setAviso("");
        setNomeCompleto("");
        setAssinatura({
          id: String(dados.id),
          nomeCompleto: `${dados.nome} ${dados.sobrenome}`.trim(),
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
        setNomeCompleto(assinatura.nomeCompleto);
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
        <span>Nome Completo</span>
        <input
          name="nomeCompleto"
          autoComplete="name"
          value={nomeCompleto}
          onChange={(e) => {
            setNomeCompleto(e.target.value);
            limparErro();
          }}
          required
          minLength={5}
          maxLength={300}
          disabled={status === "loading"}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "rsvp-obs rsvp-erro" : "rsvp-obs"}
        />
      </label>
      <p id="rsvp-obs" className="rsvp-obs">
        Obs: informe o nome dos acompanhantes que irão com você.
      </p>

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
            <p className="sign-name">{assinatura.nomeCompleto}</p>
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
