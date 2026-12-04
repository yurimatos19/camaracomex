// Globo pontilhado com rotas partindo do Brasil.
(() => {
  const canvas = document.getElementById("globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const D = Math.PI / 180;

  // Contornos simplificados dos continentes: [longitude, latitude]
  const LAND = [
    // América do Norte
    [[-168,66],[-156,71],[-128,70],[-95,69],[-82,73],[-62,60],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,27],[-97,21],[-94,18],[-87,21],[-88,16],[-83,15],[-83,9],[-78,9],[-80,7],[-86,11],[-92,15],[-105,20],[-110,23],[-115,29],[-122,37],[-124,48],[-133,55],[-150,60],[-165,55],[-158,59],[-166,61]],
    // Groenlândia
    [[-55,60],[-43,60],[-22,70],[-18,80],[-30,83],[-62,82],[-72,77],[-55,70]],
    // Caribe
    [[-85,22],[-74,20],[-68,19],[-72,18],[-80,22]],
    // América do Sul
    [[-78,9],[-72,12],[-62,11],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-14],[-40,-22],[-48,-25],[-52,-33],[-58,-35],[-62,-39],[-65,-43],[-68,-50],[-69,-55],[-74,-52],[-73,-42],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,1],[-77,4]],
    // África
    [[-17,15],[-16,23],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[35,28],[43,12],[51,12],[48,5],[40,-3],[40,-15],[35,-20],[33,-27],[26,-34],[18,-35],[12,-18],[14,-6],[9,0],[9,4],[-4,5],[-8,4],[-13,9]],
    // Madagascar
    [[44,-25],[50,-15],[49,-12],[44,-17]],
    // Europa
    [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[8,57],[5,59],[5,62],[14,68],[25,71],[31,70],[40,67],[60,69],[60,50],[48,46],[40,43],[28,45],[28,41],[22,40],[23,36],[19,42],[13,45],[18,40],[16,38],[10,44],[3,43],[0,39],[-5,36]],
    // Escandinávia sul / Báltico
    [[11,55],[19,56],[22,60],[22,65],[17,62],[18,59]],
    // Reino Unido e Irlanda
    [[-5,50],[1,51],[0,53],[-2,57],[-5,58],[-6,55],[-3,53]],
    [[-10,52],[-6,52],[-6,55],[-10,54]],
    // Islândia
    [[-24,64],[-14,64],[-15,66],[-23,66]],
    // Ásia
    [[60,69],[75,73],[105,77],[140,72],[180,69],[180,65],[163,60],[156,51],[155,57],[142,59],[135,54],[141,52],[135,44],[127,39],[126,34],[121,40],[118,38],[122,31],[117,23],[108,21],[109,12],[105,9],[100,13],[104,1],[98,8],[97,17],[91,22],[87,21],[80,15],[77,8],[73,19],[67,24],[57,25],[50,30],[48,30],[56,26],[60,22],[53,17],[43,13],[39,21],[35,28],[36,36],[27,37],[28,41],[40,41],[48,38],[53,37],[53,46],[60,50]],
    // Japão
    [[130,31],[136,34],[141,35],[142,40],[145,44],[141,45],[139,38],[131,34]],
    // Sudeste asiático insular
    [[95,5],[106,-6],[102,-4]],
    [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
    [[105,-6],[115,-8],[106,-7.8]],
    [[131,-2],[141,-3],[150,-10],[141,-9],[135,-4]],
    [[120,18],[124,13],[126,7],[122,7],[120,14]],
    // Austrália e Nova Zelândia
    [[114,-22],[122,-18],[130,-12],[137,-12],[136,-15],[142,-11],[146,-19],[153,-25],[150,-37],[141,-38],[132,-32],[115,-34]],
    [[167,-46],[174,-41],[178,-38],[173,-35],[172,-43]],
  ];

  const inPoly = (x, y, p) => {
    let inside = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };

  const vec = (lon, lat) => {
    const c = Math.cos(lat * D);
    return [c * Math.sin(lon * D), Math.sin(lat * D), c * Math.cos(lon * D)];
  };

  const dots = [];
  const STEP = 2.1;
  for (let lat = -56; lat <= 82; lat += STEP) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * D)) / STEP));
    for (let i = 0; i < n; i++) {
      const lon = -180 + (360 * i) / n;
      if (LAND.some((p) => inPoly(lon, lat, p))) {
        const br = inPoly(lon, lat, LAND[3]) && inBrazil(lon, lat);
        dots.push({ v: vec(lon, lat), br });
      }
    }
  }

  function inBrazil(x, y) {
    return inPoly(x, y, [[-60,5],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-14],[-40,-22],[-48,-25],[-53,-33.5],[-57,-30],[-54,-26],[-58,-20],[-60,-14],[-65,-11],[-73,-8],[-70,-4],[-70,1],[-64,2]]);
  }

  const HOME = { v: vec(-47.9, -15.8), key: "city_br" };
  const CITIES = [
    { v: vec(-74, 40.7), key: "city_ny" },
    { v: vec(4.5, 51.9), key: "city_rtm" },
    { v: vec(55.3, 25.2), key: "city_dxb" },
    { v: vec(28, -26.2), key: "city_jnb" },
    { v: vec(-99.1, 19.4), key: "city_mex" },
    { v: vec(121.5, 31.2), key: "city_sha" },
  ];

  function slerp(a, b, t) {
    const w = Math.acos(Math.min(1, Math.max(-1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2])));
    const s = Math.sin(w);
    const p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s;
    return [a[0]*p + b[0]*q, a[1]*p + b[1]*q, a[2]*p + b[2]*q];
  }

  const arcs = CITIES.map((c, i) => {
    const w = Math.acos(HOME.v[0]*c.v[0] + HOME.v[1]*c.v[1] + HOME.v[2]*c.v[2]);
    const pts = [];
    for (let k = 0; k <= 80; k++) {
      const t = k / 80;
      const h = 1 + Math.sin(Math.PI * t) * (0.05 + w * 0.11);
      pts.push(slerp(HOME.v, c.v, t).map((n) => n * h));
    }
    return { pts, offset: i * 0.173 };
  });

  let size = 0, R = 0, C = 0;
  let lon0 = -28, lat0 = 8, drag = null, userLon = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    C = size / 2;
    R = size * 0.372;
  }

  function project(v) {
    const a = -lon0 * D, b = lat0 * D;
    const x = v[0] * Math.cos(a) + v[2] * Math.sin(a);
    const z1 = -v[0] * Math.sin(a) + v[2] * Math.cos(a);
    const y = v[1] * Math.cos(b) - z1 * Math.sin(b);
    const z = v[1] * Math.sin(b) + z1 * Math.cos(b);
    return { x: C + x * R, y: C - y * R, z, hidden: z < 0 && x * x + y * y < 1 };
  }

  // As duas órbitas da logo: a metade de trás é desenhada antes do globo.
  const ORBITS = [
    { color: "#ffd100", rx: 1.27, ry: 0.36, rot: 18, dot: 0.37, w: 0.03 },
    { color: "#0fae53", rx: 1.24, ry: 0.4, rot: -38, dot: 0.93, w: 0.028 },
  ];

  function orbit(o, front, time) {
    ctx.save();
    ctx.translate(C, C);
    ctx.rotate(o.rot * D);
    ctx.strokeStyle = o.color;
    ctx.lineWidth = Math.max(2, R * o.w * (front ? 1 : 0.55));
    ctx.globalAlpha = front ? 1 : 0.45;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.ellipse(0, 0, R * o.rx, R * o.ry, 0, front ? 0.04 : Math.PI, front ? Math.PI - 0.04 : Math.PI * 2);
    ctx.stroke();
    const ang = (o.dot * Math.PI * 2 + time * 0.00012) % (Math.PI * 2);
    if (ang < Math.PI === front) {
      ctx.fillStyle = o.color;
      ctx.beginPath();
      ctx.arc(R * o.rx * Math.cos(ang), R * o.ry * Math.sin(ang), R * (front ? 0.05 : 0.032), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw(time) {
    ctx.clearRect(0, 0, size, size);
    ORBITS.forEach((o) => orbit(o, false, time));

    const g = ctx.createRadialGradient(C - R * 0.35, C - R * 0.4, R * 0.1, C, C, R);
    g.addColorStop(0, "#1c52b4");
    g.addColorStop(1, "#08245c");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(C, C, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(140,180,255,.35)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const r = Math.max(0.9, R * 0.0095);
    for (const d of dots) {
      const p = project(d.v);
      if (p.z <= 0.02) continue;
      ctx.fillStyle = d.br
        ? `rgba(255,209,0,${0.45 + p.z * 0.55})`
        : `rgba(178,204,255,${0.18 + p.z * 0.62})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * (0.55 + p.z * 0.45) * (d.br ? 1.2 : 1), 0, Math.PI * 2);
      ctx.fill();
    }

    for (const arc of arcs) {
      const pts = arc.pts.map(project);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(232,199,106,.7)";
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (p.hidden) return;
        if (i === 0 || pts[i - 1].hidden) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      const t = reduce ? 1 : (time * 0.00016 + arc.offset) % 1;
      for (let k = 0; k < 9; k++) {
        const p = pts[Math.round((t - k * 0.012) * 80)];
        if (!p || p.hidden) continue;
        ctx.fillStyle = `rgba(255,244,200,${1 - k / 9})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8 * (1 - k / 12), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ORBITS.forEach((o) => orbit(o, true, time)); // antes dos rótulos, para não riscar os nomes

    ctx.font = `600 ${size < 420 ? 11 : 13}px Figtree, sans-serif`;
    ctx.textBaseline = "middle";
    const placed = [];
    for (const c of [HOME, ...CITIES]) {
      const p = project(c.v);
      if (p.z <= 0.18) continue;
      const home = c === HOME;
      ctx.fillStyle = home ? "#0fae53" : "#e8c76a";
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, home ? 6 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const text = window.t(c.key);
      const w = ctx.measureText(text).width + 14;
      let x = p.x + 10;
      if (x + w > size - 2) x = p.x - 10 - w;
      const y = p.y - (home ? -16 : 14);
      if (placed.some((q) => x < q.x + q.w && x + w > q.x && Math.abs(y - q.y) < 22)) continue;
      placed.push({ x, y, w });
      ctx.fillStyle = home ? "#fff" : "rgba(4,18,49,.82)";
      ctx.beginPath();
      ctx.rect(x, y - 10, w, 20);
      ctx.fill();
      ctx.fillStyle = home ? "#061a44" : "#fff";
      ctx.fillText(text, x + 7, y + 1);
    }
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true, frame = 0;

  function loop(time) {
    frame = 0;
    if (!drag) lon0 = -28 + userLon + (reduce ? 0 : Math.sin(time * 0.00014) * 26);
    draw(reduce ? 0 : time);
    if (visible && !reduce) schedule();
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(loop); }

  canvas.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, lon: lon0 };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    lon0 = drag.lon - (e.clientX - drag.x) * 0.35;
    schedule();
  });
  const release = () => {
    if (!drag) return;
    const sway = reduce ? 0 : Math.sin(performance.now() * 0.00014) * 26;
    userLon = lon0 + 28 - sway;
    drag = null;
    schedule();
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  new ResizeObserver(() => { resize(); draw(reduce ? 0 : performance.now()); schedule(); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) schedule(); }).observe(canvas);
  document.addEventListener("langchange", schedule);
})();
