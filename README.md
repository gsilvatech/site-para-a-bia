# Site para a Bia 💛

Uma carta fechada com selo de coração → fotos em formato de stories → quiz de 7 perguntas → carta completa.
Feito com Next.js, Tailwind CSS e Framer Motion. Pensado primeiro para o celular.

## 1. Rodar no seu Windows

Precisa do [Node.js](https://nodejs.org) (versão 20 ou mais nova).

```powershell
cd site-para-a-bia
npm install
npm run dev
```

Abra http://localhost:3000. A senha de teste é **07/01/2024**.

Para ver no celular (na mesma rede Wi-Fi): `npm run dev -- -H 0.0.0.0` e abra `http://IP-DO-SEU-PC:3000`.
O som só toca depois do toque no selo da carta (regra dos navegadores).

## 2. O que você edita

Todo o texto fica em **`src/lib/content.ts`**:

- `FOTOS`: legenda e data de cada foto. **As legendas são provisórias**, troque pelas suas.
  As datas vêm do arquivo da câmera: confira, ou ponha `SHOW_DATES = false`.
- `QUIZ`: perguntas, alternativas, trecho da carta de cada pergunta e a frase de quando erra.
  `correta` é a posição da resposta certa em `opcoes` (começa em 0).
- `SAUDACAO`, `ABERTURA`, `FECHAMENTO`, `DESPEDIDA`, `ASSINATURA`: o começo e o fim da carta.

Quando tiver o texto final da carta, é só trocar os parágrafos nesse arquivo.

## 3. Fotos e músicas

Ficam em **`private-media/`** (e não em `public/`), e só são entregues a quem já digitou a senha.

- `foto-01.webp` … `foto-15.webp`: fotos em ordem de data, já sem EXIF (sem localização).
- `photograph.mp3` toca nas fotos e `perfect.mp3` na carta final (128 kbps).

Para trocar ou acrescentar fotos, junte as originais e rode
`npm run media -- "C:\caminho\da\pasta"` (precisa do ffmpeg para as músicas). Depois ajuste a lista `FOTOS`.

## 4. Publicar na Vercel (só no começo de janeiro)

1. Crie um repositório **PRIVADO** no GitHub (o seu GitHub é público: as fotos não podem ir para um repositório público).
2. Suba o projeto. O arquivo `.env.local` **não** vai junto (está no `.gitignore`); confira isso.
3. Na Vercel, importe o repositório e, em *Environment Variables*, cadastre:
   - `SITE_PASSWORD` = `07012024`
   - `AUTH_SECRET` = um texto longo e aleatório **novo** (não use o do `.env.local`)
4. Faça o deploy. Teste a URL de ponta a ponta no seu celular e no dela, se possível, em outro aparelho.
5. Em *Settings > Deployment Protection*, deixe como está; a proteção é a senha do próprio site.

## 5. Como a proteção funciona

- A senha é conferida **no servidor** (`/api/entrar`), nunca no navegador. Só os dígitos contam.
- Se estiver certa, o servidor cria um cookie assinado (HttpOnly, 30 dias). Sem ele, as fotos e músicas retornam erro 401.
- Há limite de tentativas por IP e uma pequena espera a cada erro.
- Os cabeçalhos e o `robots.txt` pedem ao Google para não indexar a página.
- É uma proteção boa para um presente pessoal, mas uma senha de data tem poucas combinações: mantenha o endereço da Vercel só entre vocês.

## 6. Estrutura

```
src/app/page.tsx                 senha ou experiência, conforme o cookie
src/app/api/entrar/route.ts      confere a senha e cria o cookie
src/app/api/media/[name]/route.ts entrega fotos e músicas só com o cookie
src/components/                  Gate, Envelope, Stories, Quiz, Final, Experience
src/lib/content.ts               TODO o texto e a lista de fotos
private-media/                   fotos e músicas
```
