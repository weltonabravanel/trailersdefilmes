import React, { useState } from 'react';
import { X, KeyRound, CheckCircle2, ExternalLink } from 'lucide-react';
import { getStoredCredentials } from '../services/tmdb';

export default function ApiKeyModal({ open, onClose, onSaved }) {
  const existing = getStoredCredentials();
  const [apiKey, setApiKey] = useState(existing.apiKey);
  const [bearerToken, setBearerToken] = useState(existing.bearerToken);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('cineplay_tmdb_key', apiKey.trim());
    localStorage.setItem('cineplay_tmdb_token', bearerToken.trim());
    onSaved();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
            <KeyRound className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Conectar API do TMDB</h3>
            <p className="text-xs text-zinc-400">
              Preencha uma das opções abaixo para carregar filmes e trailers reais.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Chave da API (v3)
            </label>
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Ex: a1b2c3d4e5f6..."
              className="w-full bg-zinc-900 border border-white/10 focus:border-red-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div className="text-center text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
            — ou —
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Token de Acesso de Leitura (v4 Bearer) — Recomendado
            </label>
            <textarea
              rows={2}
              value={bearerToken}
              onChange={(e) => setBearerToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiJ9..."
              className="w-full bg-zinc-900 border border-white/10 focus:border-red-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none resize-none"
            />
          </div>

          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-medium"
          >
            Gerar minha chave gratuita no TMDB
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/5 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-500 text-white transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Salvar e Conectar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
