(() => {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const adminMode = params.get("admin") === "1";
  const id = params.get("id");
  const typeParam = params.get("type");
  const memories = window.MEMORIES || [];
  const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const typeNames = {memory:"Memória",challenge:"Desafio",music:"Música",video:"Vídeo",clue:"Pista"};

  function home() {
    app.innerHTML = `
      <section class="card center">
        <div class="hero-mark">♡</div>
        <span class="eyebrow">O NOSSO PRIMEIRO ANO</span>
        <h1>365 dias<br><em>de nós</em></h1>
        <p class="lead">10 conjuntos. Uma história. Nós dois.</p>
        <div class="heart-line">— ♥ —</div>
        <p class="note">${esc(window.INTRO_MESSAGE)}</p>
        <div class="btn-row">
          <a class="btn" href="?regras=1">Começar a viagem <span>→</span></a>
        </div>
        <div class="progress">${memories.map(()=>'<span></span>').join('')}</div>
      </section>`;
  }

  function rules() {
    app.innerHTML = `
      <section class="card center">
        <span class="eyebrow">ANTES DE COMEÇAR</span>
        <h2>As pequenas regras</h2>
        <p class="note">1. Escolha um envelope sem tentar adivinhar o que tem dentro.<br><br>2. Leia a mensagem com calma e aproveite a memória.<br><br>3. Alguns códigos escondem desafios ou pistas. Siga as instruções para descobrir o próximo envelope.<br><br>4. Guarde o último código para o final. Tem uma surpresa esperando por você.</p>
        <div class="heart-line">♡</div>
        <div class="btn-row"><a class="btn" href="./">Estou pronta</a></div>
      </section>`;
  }

  function renderMemory(m) {
    const label = m.dateLabel ? `<p class="small-note">${esc(m.dateLabel)}</p>` : "";
    return `${label}<p class="note">${esc(m.message)}</p>
      ${m.question ? `<div class="question-box"><label>Uma pergunta para você</label><p>${esc(m.question)}</p><input type="text" placeholder="Sua resposta (se quiser)…"></div>` : ""}`;
  }

  function renderChallenge(m) {
    return `<div class="hero-mark">✧</div><h2>Uma pequena missão</h2><p class="lead">${esc(m.challenge)}</p>
      <div class="question-box"><label>Conseguiu?</label><p>Quando terminar, toque no botão para continuar.</p></div>`;
  }

  function renderMusic(m) {
    return `<div class="hero-mark">♫</div><h2>${esc(m.musicTitle || "Uma música nossa")}</h2>
      <p class="note">${esc(m.message)}</p>
      ${m.musicUrl ? `<a class="music-link" href="${esc(m.musicUrl)}" target="_blank" rel="noopener"><span class="music-disc">♫</span><span>Ouvir a nossa música ↗</span></a>` : `<p class="small-note">Adicione o link da música em memories.js.</p>`}`;
  }

  function renderVideo(m) {
    let media = "";
    if (m.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(m.videoUrl)) {
      media = `<div class="media-box"><video controls playsinline src="${esc(m.videoUrl)}"></video></div>`;
    } else if (m.videoUrl) {
      media = `<div class="media-box"><a class="btn secondary" href="${esc(m.videoUrl)}" target="_blank" rel="noopener">Ver o nosso vídeo ↗</a></div>`;
    } else {
      media = `<p class="small-note">Adicione o link do vídeo em memories.js.</p>`;
    }
    return `<div class="hero-mark">▶</div><h2>Um momento para rever</h2>${media}<p class="note">${esc(m.message)}</p>`;
  }

  function renderClue(m) {
    return `<div class="hero-mark">✦</div><h2>Uma pista especial</h2><p class="lead">${esc(m.clue)}</p><p class="note">${esc(m.message)}</p>`;
  }

  function renderEnvelopeGuidance(m) {
    const photoHint = m.photoHint || "Ainda falta escrever a dica das fotos deste envelope.";
    const nextClue = m.nextClue || "";
    const nextEnvelope = m.nextEnvelope || "O próximo envelope";
    return `
      <div class="question-box guidance-box">
        <label>✧ Uma dica sobre estas fotos</label>
        <p>${esc(photoHint)}</p>
      </div>
      ${nextClue ? `<div class="question-box guidance-box">
        <label>♡ Para continuar a nossa história</label>
        <p>${esc(nextClue)}</p>
        <p class="small-note">A pista leva você até: ${esc(nextEnvelope)}</p>
      </div>` : `<div class="question-box guidance-box">
        <label>♡ Você chegou ao fim desta viagem</label>
        <p>Agora só falta ouvir a pergunta que o seu bombonzinho preparou para você. ❤️</p>
      </div>`}`;
  }

  function memoryPage(m) {
    const type = typeParam || m.type;
    const body = type === "challenge" ? renderChallenge(m) :
                 type === "music" ? renderMusic(m) :
                 type === "video" ? renderVideo(m) :
                 type === "clue" ? renderClue(m) : renderMemory(m);
    app.innerHTML = `<section class="card center">
      <span class="eyebrow">${esc(typeNames[type] || "Uma memória")} · ${esc(m.id)} / ${memories.length}</span>
      <h2>${esc(m.title)}</h2>
      ${body}
      ${renderEnvelopeGuidance(m)}
      <div class="heart-line">♥</div>
      <p class="small-note">${esc(window.SIGNATURE)}</p>
      <div class="btn-row"><a class="btn secondary" href="./">Voltar ao início</a></div>
    </section>`;
  }

  function finalPage() {
    app.innerHTML = `<section class="card center">
      <div class="hero-mark">♡</div><span class="eyebrow">A ÚLTIMA MEMÓRIA</span>
      <h1>O melhor<br><em>ainda está por vir</em></h1>
      <p class="lead note">${esc(window.FINAL_MESSAGE)}</p>
      <div class="heart-line">— ♥ —</div>
      <h3>${esc(window.SIGNATURE)}</h3>
    </section>`;
  }

  function admin() {
    const base = location.href.split("?")[0];
    document.body.classList.add("admin-mode");
    const pageStyle = document.createElement("style");
    pageStyle.textContent = "@page { size: 60mm 50mm; margin: 0; }";
    document.head.appendChild(pageStyle);
    app.innerHTML = `<section class="card admin">
      <span class="eyebrow">ÁREA DE PREPARAÇÃO</span><h2>Gerar os QR Codes</h2>
      <p>Esta página cria um código para o início e 10 códigos, um para cada conjunto de fotos. Publique o site primeiro e depois imprima os códigos.</p>
      <div class="admin-tools">
        <button class="btn" id="printBtn">Imprimir QR Codes</button>
        <a class="btn secondary" href="./">Ver página inicial</a>
      </div>
      <div class="admin-grid" id="qrGrid"></div>
      <p class="small-note">Impressão em etiquetas de 60 × 50 mm: cada QR Code sai em uma etiqueta. Na janela de impressão, escolha o papel de 60 × 50 mm, margens em "Nenhuma" e escala em 100%.</p>
      <p class="small-note">Os QR Codes são gerados no navegador pela biblioteca QRCode.js. É necessária conexão com a internet para carregar essa biblioteca.</p>
    </section>`;
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    script.onload = () => {
      const grid = document.getElementById("qrGrid");
      const entries = [{label:"Início",url:base+"?home=1"}];
      memories.forEach(m => entries.push({label:`Envelope ${m.id} · ${typeNames[m.type]}`,url:base+`?id=${m.id}`}));
      entries.forEach(entry => {
        const card = document.createElement("div");
        card.className = "qr-card";
        card.innerHTML = `<strong>${esc(entry.label)}</strong><div class="qr"></div>`;
        grid.appendChild(card);
        new QRCode(card.querySelector(".qr"), {text:entry.url,width:300,height:300,colorDark:"#332a28",colorLight:"#fffdfa",correctLevel:QRCode.CorrectLevel.H});
      });
      document.getElementById("printBtn").onclick = () => window.print();
    };
    document.body.appendChild(script);
  }

  document.getElementById("soundToggle").addEventListener("click", e => {
    e.currentTarget.textContent = e.currentTarget.textContent === "♫" ? "♪" : "♫";
    // Não inicia música automaticamente: respeita as configurações do celular.
  });

  if (adminMode) admin();
  else if (params.get("final") === "1") finalPage();
  else if (params.get("regras") === "1") rules();
  else if (id) {
    const m = memories.find(x => x.id === id.padStart(2,"0"));
    m ? memoryPage(m) : home();
  } else home();
})();
