const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const zSlider = document.getElementById("z");
const nSlider = document.getElementById("n");
const speedSlider = document.getElementById("speed");

const zVal = document.getElementById("zVal");
const nVal = document.getElementById("nVal");
const speedVal = document.getElementById("speedVal");

const elementNames = ["", "H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];

function electronDistribution(Z) {
  const caps = [2, 8, 8, 2];
  const shells = [];
  let remaining = Z;
  for (let i = 0; i < caps.length && remaining > 0; i++) {
    const take = Math.min(caps[i], remaining);
    shells.push(take);
    remaining -= take;
  }
  return shells;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const Z = parseInt(zSlider.value);
  const N = parseInt(nSlider.value);
  const speed = parseFloat(speedSlider.value);

  const nucRadius = 28;

  // nucleus (protons red, neutrons blue)
  const particles = Z + N;
  const pCount = Z;
  const nCount = N;
  for (let i = 0; i < particles; i++) {
    const angle = i * 2.4;
    const r = nucRadius * Math.sqrt(i / Math.max(1, particles - 1));
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const isProton = i < pCount;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fillStyle = isProton ? "#ff7a66" : "#7fb6ff";
    ctx.fill();
  }

  // electrons
  const shells = electronDistribution(Z);
  const time = performance.now() / 1000;
  for (let s = 0; s < shells.length; s++) {
    const electrons = shells[s];
    const orbitRadius = 60 + s * 60;
    ctx.beginPath();
    ctx.strokeStyle = "rgba(140,190,255,0.2)";
    ctx.arc(cx, cy, orbitRadius, 0, Math.PI * 2);
    ctx.stroke();

    for (let e = 0; e < electrons; e++) {
      const baseAngle = (e / electrons) * Math.PI * 2;
      const ang = baseAngle + time * (0.6 + s * 0.3) * speed;
      const x = cx + orbitRadius * Math.cos(ang);
      const y = cy + orbitRadius * Math.sin(ang);
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#aee2ff";
      ctx.fill();
    }
  }

  ctx.fillStyle = "#cfe6ff";
  ctx.textAlign = "center";
  ctx.font = "16px Arial";
  ctx.fillText(`${elementNames[Z]} (Z=${Z}, N=${N})`, cx, cy + nucRadius + 50);

  requestAnimationFrame(draw);
}

function updateLabels() {
  zVal.textContent = `${zSlider.value} (${elementNames[zSlider.value] || ""})`;
  nVal.textContent = nSlider.value;
  speedVal.textContent = speedSlider.value;
}

[zSlider, nSlider, speedSlider].forEach(sl => sl.addEventListener("input", updateLabels));
updateLabels();
requestAnimationFrame(draw);
