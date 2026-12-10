/*
  PERSONALIZA AQUI AS 37 MEMÓRIAS.
  Tipos aceites: "memory", "challenge", "music", "video", "clue".
  image: caminho de uma imagem, por exemplo "assets/foto-01.jpg"
  musicUrl: link de Spotify/YouTube/etc.
  videoUrl: link público/partilhável de vídeo ou ficheiro mp4.
*/
window.MEMORIES = Array.from({ length: 37 }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return {
    id,
    type: index < 20 ? "memory" :
          index < 28 ? "challenge" :
          index < 32 ? "music" :
          index < 36 ? "video" : "clue",
    title: `Memória ${id}`,
    dateLabel: "Um momento nosso",
    message: "Escreve aqui a tua mensagem sobre esta fotografia. Conta-lhe o que aconteceu, o que sentiste ou porque guardas este momento com carinho.",
    question: "O que te lembras deste dia?",
    // Personaliza estas duas pistas para cada envelope:
    photoHint: "Dica das fotografias: escreve aqui uma pista sobre as imagens deste envelope, sem revelar o momento por completo.",
    nextClue: "Pista do próximo envelope: escreve aqui uma charada que a ajude a encontrar o envelope seguinte.",
    nextEnvelope: index === 36 ? "Surpresa final" : `Envelope ${String(index + 2).padStart(2, "0")}`,
    image: "",
    musicTitle: "A nossa música",
    musicUrl: "",
    videoUrl: "",
    challenge: "Antes de continuares, dá-me um abraço bem apertado e conta-me uma coisa de que te lembras deste ano.",
    clue: "Procura o próximo envelope que tenha uma pequena estrela desenhada."
  };
});

window.INTRO_MESSAGE = "Tens diante de ti 37 pequenas partes da nossa história. Escolhe os envelopes, segue as pistas e deixa que a sorte decida qual memória vais encontrar. Não precisas de ter pressa: quero viver cada uma contigo.";
window.FINAL_MESSAGE = "Um ano passou, mas a minha vontade de continuar a construir uma vida contigo só cresceu. Obrigado por cada sorriso, cada abraço, cada desafio e cada momento. Que esta seja apenas a primeira de muitas histórias nossas.";
window.SIGNATURE = "Com amor, o teu namorado ❤️";
