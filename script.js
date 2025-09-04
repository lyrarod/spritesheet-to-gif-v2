const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Configurações da spritesheet
const spriteWidth = 1065 / 3;
const spriteHeight = 980 / 4;
const totalFrames = 11;
const frameRate = 8;

// Carrega a spritesheet
const image = new Image();
image.src = "spritesheet.png";

image.onerror = () => {
  console.error("Erro ao carregar a imagem.");
  alert("Erro: Imagem não encontrada!");
};

image.onload = () => {
  console.log("Imagem carregada com sucesso!");
  animate();
};

let currentFrame = 0;
let lastTime = 0;
canvas.width = spriteWidth;
canvas.height = spriteHeight;

function animate(currentTime) {
  const deltaTime = currentTime - lastTime;
  if (deltaTime >= 1000 / frameRate) {
    currentFrame = (currentFrame + 1) % totalFrames;
    lastTime = currentTime;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const frameX = (currentFrame % 3) * spriteWidth;
  const frameY = Math.floor(currentFrame / 3) * spriteHeight;

  ctx.drawImage(
    image,
    frameX,
    frameY,
    spriteWidth,
    spriteHeight,
    0,
    0,
    spriteWidth,
    spriteHeight
  );

  requestAnimationFrame(animate);
}

// ✅ Exportação de GIF com correções
function exportGIF() {
  const gif = new GIF({
    workers: 2,
    quality: 10,
    width: 82,
    height: 90,
    transparent: 0x00ff00, // Cor mágica para transparência (opcional)
    repeat: 0,
    background: null,
    debug: true,
    workerScript: "gif.worker.js", // ⚠️ Importante: aponta para o worker local
  });

  // Simula os quadros
  for (let i = 0; i < totalFrames; i++) {
    // Redesenha no canvas temporário
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = 82;
    tempCanvas.height = 90;
    const tempCtx = tempCanvas.getContext("2d");

    const frameX = (i % 3) * spriteWidth;
    const frameY = Math.floor(i / 3) * spriteHeight;

    // Desenha o fundo transparente (necessário)
    tempCtx.clearRect(0, 0, tempCanvas.width, tempCanvas.height);

    // Desenha o quadro
    tempCtx.drawImage(
      image,
      frameX,
      frameY,
      spriteWidth,
      spriteHeight,
      0,
      0,
      spriteWidth,
      spriteHeight
    );

    // Adiciona ao GIF (com o contexto, não o canvas)
    gif.addFrame(tempCtx, {
      copy: true,
      delay: 100,
    });
  }

  // Quando terminar
  gif.on("finished", function (blob) {
    console.log("GIF finalizado!");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "animacao_magica.gif";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Em caso de erro
  gif.on("error", function (err) {
    console.error("Erro ao gerar GIF:", err);
    alert("Erro ao gerar GIF. Veja o console.");
  });

  // Inicia renderização
  gif.render();
}
