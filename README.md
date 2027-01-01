# 🎬 CinePlay Trailers v2 (Configuração Interna no Código-Fonte)

Plataforma moderna em **React.jsx** com **Tailwind CSS v4** e **Lucide Icons** para assistir trailers oficiais de filmes usando a API do **The Movie Database (TMDB)**.

Nesta versão, o botão e o modal de API foram **removidos da interface do site**: a chave e o token ficam configurados diretamente no código-fonte, dentro do arquivo `src/services/tmdb.js`.

## 🔑 Onde colocar sua Chave e Token no código

Abra o arquivo **`src/services/tmdb.js`** e edite as linhas **6** e **9**:

```js
// Linha 6: Cole sua Chave da API (v3) entre as aspas:
export const TMDB_API_KEY = 'COLE_SUA_CHAVE_API_V3_AQUI';

// Linha 9: OU cole seu Token de Acesso de Leitura (v4 Bearer) entre as aspas:
export const TMDB_BEARER_TOKEN = 'COLE_SEU_TOKEN_V4_BEARER_AQUI';
```

## 🚀 Como rodar o projeto

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor local:**
   ```bash
   npm run dev
   ```

3. **Gerar versão para produção:**
   ```bash
   npm run build
   ```
