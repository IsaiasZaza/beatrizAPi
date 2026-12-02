"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import type { Confirmado } from "@/components/RsvpForm";

const SESSAO = "rsvp-admin-token";

type Acesso = "fechado" | "carregando" | "aberto" | "negado" | "falha";

function quando(valor: string) {
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return "";
  return data.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

export default function ConfirmadosPage() {
  const [codigo, setCodigo] = useState("");
  const [acesso, setAcesso] = useState<Acesso>("fechado");
  const [rows, setRows] = useState<Confirmado[]>([]);
  const [pendente, setPendente] = useState<string | null>(null);
  const [apagando, setApagando] = useState<string | null>(null);
  const [erroId, setErroId] = useState<string | null>(null);
  const pedido = useRef(0);

  const carregar = useCallback(async (valor: string) => {
    const atual = ++pedido.current;
    setAcesso("carregando");
    setRows([]);
    setPendente(null);
    setErroId(null);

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

  function sair() {
    sessionStorage.removeItem(SESSAO);
    setCodigo("");
    setRows([]);
    setPendente(null);
    setErroId(null);
    setAcesso("fechado");
  }

  async function tirar(row: Confirmado) {
    const valor = sessionStorage.getItem(SESSAO);
    if (!valor || apagando) return;
    setApagando(row.id);
    setErroId(null);

    try {
      const resposta = await fetch(`/api/confirmacoes/${row.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${valor}` },
      });

      if (resposta.status === 401) {
        sessionStorage.removeItem(SESSAO);
        setRows([]);
        setPendente(null);
        setAcesso("negado");
        return;
      }

      if (resposta.status === 204 || resposta.status === 404) {
        setRows((atual) => atual.filter((item) => item.id !== row.id));
        setPendente(null);
        return;
      }

      setErroId(row.id);
    } catch {
      setErroId(row.id);
    } finally {
      setApagando(null);
    }
  }

  const aberto = acesso === "aberto";
  const total = rows.length;

  return (
    <main className="lista">
      <article className="lista-folha">
        <p className="lista-script">Beatriz</p>
        <h1>Quem vem ao jantar</h1>
        <p className="lista-quando">21h, 10 de dezembro de 2026.</p>

        {aberto ? (
          <p className="lista-total">
            <strong>{total}</strong>
            <span>
              {total === 1 ? "presença confirmada" : "presenças confirmadas"}
            </span>
          </p>
        ) : (
          <p className="lista-aviso">
            {acesso === "carregando"
              ? "Buscando a lista."
              : acesso === "negado"
                ? "O código não confere. Informe o código de acesso para ver os nomes."
                : acesso === "falha"
                  ? "Não foi possível carregar a lista agora. Tente de novo."
                  : "A lista é restrita à anfitriã. O código fica só nesta sessão do navegador."}
          </p>
        )}

        {aberto ? (
          total === 0 ? (
            <p className="lista-vazio">Ninguém confirmou a ida ainda.</p>
          ) : (
            <ol className="lista-nomes">
              {rows.map((row) => {
                const abertoPergunta = pendente === row.id;
                const ocupado = apagando === row.id;
                return (
                  <li className="lista-nome" key={row.id}>
                    <div>
                      <h2>
                        {row.nome} {row.sobrenome}
                      </h2>
                      <time dateTime={row.createdAt}>{quando(row.createdAt)}</time>
                    </div>
                    {abertoPergunta ? (
                      <div className="lista-confirma">
                        <p>Tirar {row.nome} da lista?</p>
                        <button
                          type="button"
                          className="lista-tirar-sim"
                          disabled={ocupado}
                          onClick={() => void tirar(row)}
                        >
                          {ocupado ? "Tirando…" : "Tirar"}
                        </button>
                        <button
                          type="button"
                          className="lista-manter"
                          disabled={ocupado}
                          onClick={() => setPendente(null)}
                        >
                          Manter
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="lista-tirar"
                        onClick={() => {
                          setErroId(null);
                          setPendente(row.id);
                        }}
                      >
                        Tirar da lista
                      </button>
                    )}
                    {erroId === row.id ? (
                      <p className="lista-erro">Não foi possível tirar agora. Tente de novo.</p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          )
        ) : (
          <form className="rsvp-form lista-acesso" onSubmit={onSubmit}>
            <label className="ruled-field">
              <span>Código de acesso</span>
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
              {acesso === "carregando" ? "Buscando…" : "Ver a lista"}
            </button>
          </form>
        )}

        <p className="lista-rodape">
          <Link className="ink-button-link" href="/#confirmacao">
            Voltar ao convite
          </Link>
          {aberto ? (
            <button type="button" className="lista-sair" onClick={sair}>
              Sair
            </button>
          ) : null}
        </p>
      </article>
    </main>
  );
}
