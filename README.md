# 365 dias de nós

Pequeno site estático para o presente de aniversário de namoro: página inicial, 10 páginas individuais (uma por conjunto de fotos), página de regras, página final e gerador de QR Codes.

As páginas do site não mostram fotos: as fotos ficam fisicamente dentro de cada envelope, e o site traz a mensagem, a pergunta, a dica sobre as fotos e a pista para o próximo envelope.

## 1. Ver o site no computador

Abra `index.html` no navegador. A página inicial e as memórias funcionam localmente. Para gerar os QR Codes, use a página depois de publicar o site, porque os códigos precisam do endereço público.

## 2. Personalizar os 10 conjuntos

Abra `memories.js`. Cada memória tem:
- `title`: título que aparece na página;
- `dateLabel`: frase curta que aparece logo abaixo do título;
- `message`: mensagem escrita por você;
- `question`: pergunta para ela;
- `photoHint`: dica sobre as fotos que estão fisicamente dentro deste envelope;
- `nextClue`: charada/pista que indica qual é o próximo envelope a procurar;
- `nextEnvelope`: identificação do envelope seguinte (por exemplo, "o envelope com o laço azul"). No conjunto 10, pode indicar "Surpresa final";
- `musicTitle` e `musicUrl`: título e link da música;
- `videoUrl`: link de vídeo ou endereço direto de arquivo MP4;
- `challenge`: texto de desafio;
- `clue`: pista para outro envelope.

## 3. Músicas e vídeos (opcional)

Para vídeos, você pode usar um link compartilhável de um serviço de hospedagem. Se usar um link direto terminado em `.mp4`, o site mostra um player de vídeo. Para música, use um link compartilhável do Spotify, YouTube ou outro serviço; o site abre a música em uma nova página.

**Privacidade:** não coloque vídeos ou fotos pessoais em pastas públicas sem pensar em quem pode acessar. QR Codes não são senhas. Para maior privacidade, use hospedagem com acesso restrito ou uma solução protegida por senha.

## 4. Gerar os QR Codes

Depois de publicar o site:
1. Abra o endereço do site seguido de `?admin=1`.
2. A página mostra o QR Code inicial e os 10 QR Codes dos conjuntos.
3. Clique em **Imprimir QR Codes**.
4. Recorte e cole cada código no envelope correspondente.

Exemplos:
- `https://SEU-ENDERECO/?id=01`
- `https://SEU-ENDERECO/?id=02`
- `https://SEU-ENDERECO/?final=1`

## 5. Publicar de graça com o GitHub Pages

1. Crie uma conta ou entre em https://github.com
2. Crie um repositório público, por exemplo `365-dias-de-nos`.
3. Envie `index.html`, `style.css`, `app.js` e `memories.js`.
4. No repositório, abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione `main` e `/ (root)`, depois salve.
7. Aguarde a publicação. O GitHub mostra o endereço público do site.
8. Abra `https://SEU-ENDERECO/?admin=1` para gerar os códigos finais.

## 6. Observações

- É um site estático: não guarda as respostas dos desafios nem registra quais envelopes já foram abertos.
- Não há login nem proteção por senha nesta primeira versão.
- Os links de música/vídeo são fornecidos por você; não envie arquivos grandes diretamente para o repositório.
- A biblioteca de QR Codes é carregada de um CDN apenas na página `?admin=1`.
