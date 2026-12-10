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
        <p class="note">1. Escolhe um envelope sem tentar adivinhar o que está dentro.<br><br>2. Lê a mensagem com calma e aproveita a memória.<br><br>3. Alguns códigos escondem desafios ou pistas. Segue as instruções para descobrires o próximo envelope.<br><br>4. Guarda o último código para o fim. Há uma surpresa à tua espera.</p>
        <div class="heart-line">♡</div>
        <div class="btn-row"><a class="btn" href="./">Estou pronta</a></div>
      </section>`;
  }

  function renderMemory(m) {
    const image = m.image
      ? `<div class="photo-frame"><img src="${esc(m.image)}" alt="Uma memória nossa"><div class="caption">${esc(m.dateLabel)}</div></div>`
      : `<div class="photo-frame"><div class="photo-placeholder">Coloca aqui a fotografia<br>do envelope ${esc(m.id)}</div><div class="caption">${esc(m.dateLabel)}</div></div>`;
    return `${image}<p class="note">${esc(m.message)}</p>
      ${m.question ? `<div class="question-box"><label>Uma pergunta para ti</label><p>${esc(m.question)}</p><input type="text" placeholder="A tua resposta (se quiseres)…"></div>` : ""}`;
  }

  function renderChallenge(m) {
    return `<div class="hero-mark">✧</div><h2>Uma pequena missão</h2><p class="lead">${esc(m.challenge)}</p>
      <div class="question-box"><label>Conseguiste?</label><p>Quando terminares, toca no botão para continuar.</p></div>`;
  }

  function renderMusic(m) {
    return `<div class="hero-mark">♫</div><h2>${esc(m.musicTitle || "Uma música nossa")}</h2>
      <p class="note">${esc(m.message)}</p>
      ${m.musicUrl ? `<a class="music-link" href="${esc(m.musicUrl)}" target="_blank" rel="noopener"><span class="music-disc">♫</span><span>Ouvir a nossa música ↗</span></a>` : `<p class="small-note">Adiciona o link da música em memories.js.</p>`}`;
  }

  function renderVideo(m) {
    let media = "";
    if (m.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(m.videoUrl)) {
      media = `<div class="media-box"><video controls playsinline src="${esc(m.videoUrl)}"></video></div>`;
    } else if (m.videoUrl) {
      media = `<div class="media-box"><a class="btn secondary" href="${esc(m.videoUrl)}" target="_blank" rel="noopener">Ver o nosso vídeo ↗</a></div>`;
    } else {
      media = `<p class="small-note">Adiciona o link do vídeo em memories.js.</p>`;
    }
    return `<div class="hero-mark">▶</div><h2>Um momento para rever</h2>${media}<p class="note">${esc(m.message)}</p>`;
  }

  function renderClue(m) {
    return `<div class="hero-mark">✦</div><h2>Uma pista especial</h2><p class="lead">${esc(m.clue)}</p><p class="note">${esc(m.message)}</p>`;
  }

  function renderEnvelopeGuidance(m) {
    const photoHint = m.photoHint || "Ainda falta escrever a dica das fotografias deste envelope.";
    const nextClue = m.nextClue || "";
    const nextEnvelope = m.nextEnvelope || "O próximo envelope";
    return `
      <div class="question-box guidance-box">
        <label>✧ Uma dica sobre estas fotografias</label>
        <p>${esc(photoHint)}</p>
      </div>
      ${nextClue ? `<div class="question-box guidance-box">
        <label>♡ Para continuares a nossa história</label>
        <p>${esc(nextClue)}</p>
        <p class="small-note">A pista leva-te até: ${esc(nextEnvelope)}</p>
      </div>` : `<div class="question-box guidance-box">
        <label>♡ Chegaste ao fim desta viagem</label>
        <p>Agora só falta ouvires a pergunta que o teu bombonzinho preparou para ti. ❤️</p>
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
    app.innerHTML = `<section class="card admin">
      <span class="eyebrow">ÁREA DE PREPARAÇÃO</span><h2>Gerar os QR Codes</h2>
      <p>Esta página cria um código para o início e 10 códigos, um para cada conjunto de fotografias. Publica primeiro o site e depois imprime os códigos.</p>
      <div class="admin-tools">
        <button class="btn" id="printBtn">Imprimir QR Codes</button>
        <a class="btn secondary" href="./">Ver página inicial</a>
      </div>
      <div class="admin-grid" id="qrGrid"></div>
      <p class="small-note">Os QR Codes são gerados no navegador através da biblioteca QRCode.js. É necessária ligação à internet para carregar essa biblioteca.</p>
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
        card.innerHTML = `<strong>${esc(entry.label)}</strong><div class="qr"></div><small>${esc(entry.url)}</small>`;
        grid.appendChild(card);
        new QRCode(card.querySelector(".qr"), {text:entry.url,width:145,height:145,colorDark:"#332a28",colorLight:"#fffdfa",correctLevel:QRCode.CorrectLevel.H});
      });
      document.getElementById("printBtn").onclick = () => window.print();
    };
    document.body.appendChild(script);
  }

  document.getElementById("soundToggle").addEventListener("click", e => {
    e.currentTarget.textContent = e.currentTarget.textContent === "♫" ? "♪" : "♫";
    // Não inicia música automaticamente: respeita as definições do telemóvel.
  });

  if (adminMode) admin();
  else if (params.get("final") === "1") finalPage();
  else if (params.get("regras") === "1") rules();
  else if (id) {
    const m = memories.find(x => x.id === id.padStart(2,"0"));
    m ? memoryPage(m) : home();
  } else home();
})();
