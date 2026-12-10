# 365 dias de nós

Pequeno site estático para o presente de aniversário: página inicial, 37 páginas individuais (uma por envelope), página de regras, página final e gerador de QR Codes.

## 1. Ver o site no computador

Abre `index.html` no navegador. A página inicial e as memórias funcionam localmente. Para gerar os QR Codes, usa a página depois de publicar o site, porque os códigos precisam do endereço público.

## 2. Personalizar as 37 memórias

Abre `memories.js`. Cada memória tem:
- `title`: título que aparece na página;
- `dateLabel`: legenda da fotografia;
- `message`: mensagem escrita por ti;
- `question`: pergunta para ela;
- `photoHint`: dica sobre as fotografias que estão fisicamente dentro deste envelope;
- `nextClue`: charada/pista que indica qual é o próximo envelope a procurar;
- `nextEnvelope`: identificação do envelope seguinte (por exemplo, "o envelope com o laço azul"). No envelope 37, pode indicar "Surpresa final";
- `image`: caminho da fotografia;
- `musicTitle` e `musicUrl`: título e link da música;
- `videoUrl`: link de vídeo ou endereço direto de ficheiro MP4;
- `challenge`: texto de desafio;
- `clue`: pista para outro envelope.

A distribuição inicial é:
- 01–20: memórias;
- 21–28: desafios;
- 29–32: músicas;
- 33–36: vídeos;
- 37: pista especial.

Podes alterar o tipo de qualquer envelope mudando `type` para `memory`, `challenge`, `music`, `video` ou `clue`.

**Novo nesta versão:** todos os QR Codes dos envelopes mostram duas secções adicionais: uma dica sobre as fotografias daquele envelope e uma pista para encontrar o seguinte. Edita `photoHint`, `nextClue` e `nextEnvelope` em cada objeto de `memories.js`. Os textos atuais são apenas exemplos/avisos para personalização — substitui-os pelas pistas reais antes de imprimir os QR Codes.

## 3. Adicionar fotografias e vídeos

Cria uma pasta `assets` e coloca lá as imagens, por exemplo `foto-01.jpg`. Depois escreve no campo `image`:

`image: "assets/foto-01.jpg"`

Para vídeos, podes usar um link partilhável de um serviço de alojamento. Se usares um link direto terminado em `.mp4`, o site apresenta um leitor de vídeo. Para música, usa um link partilhável de Spotify, YouTube ou outro serviço; o site abre a música numa nova página.

**Privacidade:** não coloques vídeos ou fotografias pessoais em pastas públicas sem ponderar quem poderá aceder. QR Codes não são palavras-passe. Para maior privacidade, usa alojamento com acesso restrito ou uma solução protegida por palavra-passe.

## 4. Gerar os QR Codes

Depois de publicar o site:
1. Abre o endereço do site seguido de `?admin=1`.
2. A página apresenta o QR Code inicial, os 37 QR Codes dos envelopes e o QR Code final.
3. Clica em **Imprimir QR Codes**.
4. Recorta e coloca cada código no envelope correspondente.

Exemplos:
- `https://TEU-ENDERECO/?id=01`
- `https://TEU-ENDERECO/?id=02`
- `https://TEU-ENDERECO/?final=1`

## 5. Publicar gratuitamente com GitHub Pages

1. Cria ou inicia sessão em https://github.com
2. Cria um repositório público, por exemplo `365-dias-de-nos`.
3. Carrega `index.html`, `style.css`, `app.js`, `memories.js` e a pasta `assets` (se existir).
4. No repositório, abre **Settings → Pages**.
5. Em **Build and deployment**, escolhe **Deploy from a branch**.
6. Seleciona `main` e `/ (root)`, depois guarda.
7. Aguarda a publicação. O GitHub mostra o endereço público do site.
8. Abre `https://TEU-ENDERECO/?admin=1` para gerar os códigos finais.

## 6. Notas

- É um site estático: não guarda respostas dos desafios nem regista quais os envelopes já abertos.
- Não existe início de sessão nem proteção por palavra-passe nesta primeira versão.
- Os links de música/vídeo são fornecidos por ti; não carregues ficheiros grandes diretamente no repositório.
- A biblioteca de QR Codes é carregada de um CDN apenas na página `?admin=1`.
