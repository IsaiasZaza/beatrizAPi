"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import type { Confirmado } from "@/components/RsvpForm";

const SESSAO = "rsvp-admin-token";

type Acesso = "fechado" | "carregando" | "aberto" | "negado" | "falha";

export default function ConfirmadosPage() {
  const [codigo, setCodigo] = useState("");
  const [acesso, setAcesso] = useState<Acesso>("fechado");
  const [rows, setRows] = useState<Confirmado[]>([]);
  const pedido = useRef(0);

  const carregar = useCallback(async (valor: string) => {
    const atual = ++pedido.current;
    setAcesso("carregando");
    setRows([]);

    try {
      const resposta = await fetch("/api/confirmacoes", {
        headers: { Authorization: `Bearer ${valor}` },
        cache: "no-store",
      });
      if (pedido.current !== atual) return;

      if (resposta.status === 401) {
        setAcesso("negado");
        return;
      }

      if (!resposta.ok) {
        setAcesso("falha");
        return;
      }

      const dados = await resposta.json();
      if (pedido.current !== atual) return;
      setRows(Array.isArray(dados.confirmados) ? dados.confirmados : []);
      setAcesso("aberto");
    } catch {
      if (pedido.current !== atual) return;
      setRows([]);
      setAcesso("falha");
    }
  }, []);

  useEffect(() => {
    const salvo = sessionStorage.getItem(SESSAO);
    if (!salvo) return;
    setCodigo(salvo);
    void carregar(salvo);
  }, [carregar]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valor = codigo.trim();
    if (!valor) {
      sessionStorage.removeItem(SESSAO);
      setRows([]);
      setAcesso("negado");
      return;
    }
    sessionStorage.setItem(SESSAO, valor);
    void carregar(valor);
  }

  const lead =
    acesso === "aberto"
      ? rows.length === 0
        ? "Ainda não há presenças confirmadas."
        : `${rows.length} presença${rows.length === 1 ? "" : "s"} confirmada${rows.length === 1 ? "" : "s"}.`
      : acesso === "carregando"
        ? "Carregando a lista…"
        : acesso === "falha"
          ? "A lista não carregou."
          : "A lista é restrita à anfitriã.";

  const nota =
    acesso === "negado"
      ? "O código não confere. Informe o código de acesso para ver os nomes."
      : acesso === "falha"
        ? "Não foi possível carregar a lista agora. Tente de novo."
        : acesso === "aberto"
          ? "Presenças do jantar, 21h, 10 de dezembro de 2026."
          : acesso === "carregando"
            ? "Buscando as presenças confirmadas."
            : "Informe o código de acesso. Ele fica só nesta sessão do navegador.";

  return (
    <main className="page-shell">
      <section className="section">
        <div className="section-inner">
          <h2>Confirmados do jantar · 21h</h2>
          <p className="lead">{lead}</p>
          <p className="note">{nota}</p>

          <form className="rsvp-form" onSubmit={onSubmit} style={{ marginTop: "1.5rem" }}>
            <label className="ruled-field">
              <span>Acesso da anfitriã</span>
              <input
                name="acesso"
                type="password"
                value={codigo}
                onChange={(event) => setCodigo(event.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                disabled={acesso === "carregando"}
              />
            </label>
            <button type="submit" className="ink-button" disabled={acesso === "carregando"}>
              Ver confirmados
            </button>
          </form>

          {acesso === "aberto" ? (
            <ol className="day-grid" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {rows.map((row, index) => (
                <li className="day-row" key={row.id}>
                  <time>{String(index + 1).padStart(2, "0")}</time>
                  <div>
                    <h3>
                      {row.nome} {row.sobrenome}
                    </h3>
                    <p>
                      {new Date(row.createdAt).toLocaleString("pt-BR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}

          <p style={{ marginTop: "2rem" }}>
            <Link className="ink-button-link" href="/#confirmacao">
              Voltar ao convite
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
