/* =========================================================
   CALENDARIO DE ADVIENTO · lógica
   (normalmente no necesitas tocar este archivo; edita datos.js)
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  const MODO_PRUEBA = CONFIG.modoPrueba || params.has("prueba");
  const PREFIJO = (MODO_PRUEBA ? "prueba-" : "") + "adviento-" + CONFIG.anio;  // la versión de prueba guarda aparte
  const CLAVE = PREFIJO + "-abiertas";
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
    "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* ---------- Fechas ---------- */
  function hoy() {
    const f = params.get("fecha");
    if (f) {
      const d = new Date(f + "T12:00:00");
      if (!isNaN(d)) return d;
    }
    return new Date();
  }
  const soloDia = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const fechaDe = (dia) => new Date(CONFIG.anio, 11, dia);
  const diasEntre = (a, b) => Math.round((soloDia(b) - soloDia(a)) / 864e5);
  const estaDesbloqueado = (dia) => MODO_PRUEBA || soloDia(hoy()) >= fechaDe(dia);
  const esHoy = (dia) => diasEntre(hoy(), fechaDe(dia)) === 0;
  const plural = (n, s, p) => n + " " + (n === 1 ? s : p);

  /* ---------- Guardado (qué puertas ya abrió) ---------- */
  function leerAbiertas() {
    try { return new Set(JSON.parse(localStorage.getItem(CLAVE) || "[]")); }
    catch (e) { return new Set(); }
  }
  function guardarAbierta(dia) {
    const s = leerAbiertas(); s.add(dia);
    try { localStorage.setItem(CLAVE, JSON.stringify([...s])); } catch (e) { /* sin guardado */ }
  }

  /* ---------- Textos personalizables ---------- */
  function rellenarTextos() {
    $$("[data-nombre]").forEach((el) => (el.textContent = CONFIG.nombre));
    $$("[data-remitente]").forEach((el) => (el.textContent = CONFIG.remitente));
    $$("[data-anio]").forEach((el) => (el.textContent = CONFIG.anio));
    $$("[data-titulo]").forEach((el) => (el.textContent = CONFIG.titulo));
    $$("[data-subtitulo]").forEach((el) => (el.textContent = CONFIG.subtitulo));
    document.title = "Para " + CONFIG.nombre + " · Calendario de Adviento";
  }

  /* ---------- Iconos (SVG) ---------- */
  const ICONOS = {
    corazon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.8 6 6.6.7-4.9 4.4 1.4 6.5L12 16.8 6.1 20.1l1.4-6.5L2.6 9.2l6.6-.7z"/></svg>',
    copo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.5 10.5L6.3 12 3.5 13.5M20.5 10.5L17.7 12l2.8 1.5"/></svg>',
    arbol: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l4.5 6.5h-2.3L18 14h-2.6l3.6 5H5l3.6-5H6l3.8-5.5H7.5z"/><rect x="10.6" y="19" width="2.8" height="3" rx=".6"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h18v4H3zM4.5 13h6.5v8H4.5zM13 13h6.5v8H13zM11 9h2v12h-2z" opacity=".9"/><path d="M12 9C10 5 6.5 5 6.8 7.2 7 8.6 9.6 9 12 9zm0 0c2-4 5.5-4 5.2-1.8C17 8.6 14.4 9 12 9z"/></svg>',
    campana: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a1.5 1.5 0 0 1 1.5 1.5v.6A6 6 0 0 1 18 11v4l2 3H4l2-3v-4a6 6 0 0 1 4.5-5.9v-.6A1.5 1.5 0 0 1 12 3z"/><circle cx="12" cy="20.5" r="2"/></svg>',
    vela: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1.8 2.2 2.4 3.6 2.4 4.8A2.4 2.4 0 0 1 12 9.2a2.4 2.4 0 0 1-2.4-2.4C9.6 5.6 10.2 4.2 12 2z"/><rect x="9" y="10.5" width="6" height="11" rx="1.2"/></svg>',
    libro: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4.5C6.5 3.5 9.5 3.7 11.3 5.2v15c-1.8-1.4-4.8-1.6-7.3-.6zM20 4.5c-2.5-1-5.5-.8-7.3.7v15c1.8-1.4 4.8-1.6 7.3-.6z"/></svg>',
    camara: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5l1.4-2h4.2l1.4 2H20a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM12 17.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z"/></svg>',
    mando: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 7h10a5 5 0 0 1 4.9 6l-.8 3.6a2.3 2.3 0 0 1-3.9 1L15 15.5H9l-2.2 2.1a2.3 2.3 0 0 1-3.9-1L2.1 13A5 5 0 0 1 7 7zm0 3v1.5H5.5v1.5H7v1.5h1.5V13H10v-1.5H8.5V10zm9 .2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
    sobre: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.2 2L12 12.5 19.8 7z"/></svg>',
    calendario: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zm-2 7v10h14V9zm2 2h3v3H7z"/></svg>',
    lugar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>',
    candado: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7.5a3 3 0 0 0-6 0z"/></svg>'
  };
  const ICONO_TIPO = { frase: "corazon", versiculo: "libro", foto: "camara", juego: "mando", carta: "sobre", bienvenida: "sobre", album: "camara", galleta: "estrella", cancion: "campana", vale: "regalo", espejo: "libro", trivia: "mando", frasco: "corazon", arbol: "arbol", memoria: "camara", camara: "camara", pergamino: "sobre", corona: "libro", cumple: "regalo", raspa: "estrella", mapa: "corazon", playlist: "campana", diario: "sobre", trineo: "mando", adviento: "libro", solsticio: "estrella", puzzle: "mando", sopa: "mando", nochebuena: "sobre", navidad: "regalo", historia: "camara", cordon: "libro", meamas: "corazon", reina: "regalo", farolitos: "estrella", anionuevo: "estrella" };
  const NOMBRE_TIPO = { frase: "Frase", versiculo: "Versículo", foto: "Foto", juego: "Juego", carta: "Carta", bienvenida: "Bienvenida", album: "Álbum", galleta: "Fortuna", cancion: "Canción", vale: "Vale", espejo: "Versículo", trivia: "Trivia", frasco: "Razones", arbol: "Juego", memoria: "Juego", camara: "Video", pergamino: "Carta", corona: "Versículo", cumple: "Cumpleaños", raspa: "Raspa y gana", mapa: "Mapa", playlist: "Playlist", diario: "Diario", trineo: "Juego", adviento: "Versículo", solsticio: "Un día", puzzle: "Juego", sopa: "Juego", nochebuena: "Carta", navidad: "Tu regalo", historia: "Recuerdos", cordon: "Versículo", meamas: "Pregunta", reina: "Vale", farolitos: "Sueños", anionuevo: "Año Nuevo" };
  const DECOS = ["estrella", "corazon", "copo", "arbol", "regalo", "campana", "vela"];

  /* ---------- Estrellas que titilan ---------- */
  function crearEstrellas() {
    const cont = $("#estrellas");
    const n = innerWidth < 600 ? 70 : 140;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      const destello = Math.random() < 0.08;
      s.className = "estrella" + (destello ? " destello" : "");
      if (destello) s.textContent = "✦";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.setProperty("--t", destello ? 8 + Math.random() * 10 + "px" : 1 + Math.random() * 2.2 + "px");
      s.style.setProperty("--d", 2 + Math.random() * 4 + "s");
      s.style.setProperty("--r", -Math.random() * 6 + "s");
      frag.appendChild(s);
    }
    cont.appendChild(frag);
  }

  /* ---------- Guirnalda de luces ---------- */
  function crearLuces(cont) {
    const ancho = cont.clientWidth || innerWidth;
    const n = Math.max(10, Math.round(ancho / 55));
    const colores = ["#ff5a6e", "#ffd36b", "#7fe0a4", "#8ec5ff", "#ffb0d0"];
    const curvas = Math.max(2, Math.round(ancho / 380));
    const y = (t) => 10 + Math.abs(Math.sin(t * Math.PI * curvas)) * 22;
    let d = "";
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      d += (i ? "L" : "M") + (t * 100).toFixed(2) + " " + y(t).toFixed(2) + " ";
    }
    cont.innerHTML = '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="' + d +
      '" fill="none" stroke="#3d4a3a" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>';
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const f = document.createElement("span");
      f.className = "foco";
      f.style.left = t * 100 + "%";
      f.style.top = y(t) + 1 + "px";
      f.style.setProperty("--c", colores[i % colores.length]);
      f.style.setProperty("--r", -Math.random() * 2.4 + "s");
      f.style.setProperty("--rot", (Math.random() * 20 - 10).toFixed(1) + "deg");
      cont.appendChild(f);
    }
  }

  /* ---------- Bolas navideñas colgando ---------- */
  function crearBolas() {
    const cont = $("#bolas");
    const movil = innerWidth < 600;
    const n = movil ? 5 : 9;
    const colores = ["rojo", "oro", "verde", "vino", "crema"];
    for (let i = 0; i < n; i++) {
      // en celular dejamos libre el centro para el sobre
      let x = (i + 0.5) / n * 100 + (Math.random() * 4 - 2);
      const centro = Math.abs(x - 50) < (movil ? 14 : 10);
      const largo = centro ? 12 + Math.random() * 10 : (movil ? 18 : 50) + Math.random() * (movil ? 34 : 130);
      const b = document.createElement("div");
      b.className = "bola";
      b.style.left = x + "%";
      b.style.setProperty("--largo", largo + "px");
      b.style.setProperty("--tam", (movil ? 26 : 32) + Math.random() * (movil ? 14 : 24) + "px");
      b.style.setProperty("--vel", 3 + Math.random() * 2.5 + "s");
      b.style.setProperty("--retraso", -Math.random() * 4 + "s");
      b.style.setProperty("--ang", 3 + Math.random() * 5 + "deg");
      b.innerHTML = '<span class="hilo"></span><span class="tapa"></span><span class="esfera c-' +
        colores[i % colores.length] + '"></span>';
      cont.appendChild(b);
    }
  }

  /* ---------- Nieve (canvas) ---------- */
  const Nieve = {
    copos: [], color: "255,255,255", alfa: 0.9,
    iniciar() {
      this.c = $("#nieve");
      this.ctx = this.c.getContext("2d");
      this.ajustar();
      addEventListener("resize", () => this.ajustar());
      requestAnimationFrame((t) => this.dibujar(t));
    },
    ajustar() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      this.w = innerWidth; this.h = innerHeight;
      this.c.width = this.w * dpr; this.c.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const objetivo = Math.round(Math.min(160, (this.w * this.h) / 9000) * (this.densidad || 1));
      while (this.copos.length < objetivo) this.copos.push(this.nuevo(true));
      this.copos.length = objetivo;
    },
    nuevo(alAzar) {
      const r = 0.8 + Math.random() * 2.8;
      return {
        x: Math.random() * this.w,
        y: alAzar ? Math.random() * this.h : -10,
        r, vy: 0.3 + r * 0.28 + Math.random() * 0.3,
        fase: Math.random() * Math.PI * 2,
        amp: 0.3 + Math.random() * 0.8,
        o: 0.45 + Math.random() * 0.55
      };
    },
    modo(claro) {
      this.color = claro ? "196,206,220" : "255,255,255";
      this.densidad = claro ? 0.55 : 1;
      this.ajustar();
    },
    dibujar(t) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      for (const p of this.copos) {
        p.y += p.vy;
        p.x += Math.sin(t / 1400 + p.fase) * p.amp * 0.6;
        if (p.y > this.h + 10) Object.assign(p, this.nuevo(false));
        if (p.x > this.w + 10) p.x = -10; else if (p.x < -10) p.x = this.w + 10;
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + this.color + "," + (p.o * this.alfa).toFixed(2) + ")";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame((tt) => this.dibujar(tt));
    }
  };

  /* ---------- Chispas / corazones ---------- */
  function chispas(x, y, cantidad = 26, simbolos = ["✦", "❤︎", "✧", "❄︎"]) {
    const colores = ["#f1d48a", "#ff8fa3", "#ffffff", "#e8495f", "#bfe3c8"];
    for (let i = 0; i < cantidad; i++) {
      const s = document.createElement("span");
      s.className = "chispa";
      s.textContent = simbolos[i % simbolos.length];
      const ang = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 150;
      s.style.setProperty("--x0", x + "px");
      s.style.setProperty("--y0", y + "px");
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist - 40 + "px");
      s.style.setProperty("--t", 10 + Math.random() * 14 + "px");
      s.style.setProperty("--c", colores[i % colores.length]);
      s.style.setProperty("--dur", 0.9 + Math.random() * 0.8 + "s");
      s.style.setProperty("--rot", Math.random() * 240 - 120 + "deg");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1900);
    }
  }

  /* ---------- Paso de la entrada al calendario ---------- */
  let yaEnCalendario = false;
  function abrirSobre() {
    const entrada = $("#entrada");
    if (entrada.classList.contains("abriendo")) return;
    entrada.classList.add("abriendo");
    setTimeout(() => {
      const r = $(".carta").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 34);
    }, 1300);
    setTimeout(irAlCalendario, 3100);
  }
  function irAlCalendario() {
    if (yaEnCalendario) return;
    yaEnCalendario = true;
    const entrada = $("#entrada");
    entrada.classList.add("saliendo");
    setTimeout(() => {
      entrada.classList.remove("activa");
      $("#calendario").classList.add("activa");
      scrollTo(0, 0);
      Nieve.modo(true);
      crearLuces($("#luces-calendario"));
      pintarPuertas();
    }, 850);
  }

  /* ---------- Puertas ---------- */
  // Colores y formas variados, pero siempre iguales para el mismo día
  const PATRON_COLOR = ["crema", "vino", "salvia", "oro", "rosa", "salvia", "crema", "pino",
    "vino", "oro", "salvia", "rosa", "crema", "vino", "pino", "oro"];
  const PATRON_FORMA = ["esquina", "recta", "arco", "esquina", "recta", "esquina", "arco"];

  function claseEstado(dia, abiertas) {
    const lista = [];
    if (!estaDesbloqueado(dia)) lista.push("bloqueada");
    else lista.push("disponible");
    if (abiertas.has(dia) && estaDesbloqueado(dia)) lista.push("abierta");
    if (esHoy(dia)) lista.push("hoy");
    return lista.join(" ");
  }

  function pintarPuertas() {
    const cont = $("#puertas");
    const abiertas = leerAbiertas();
    cont.innerHTML = "";
    DIAS.slice().sort((a, b) => a.dia - b.dia).forEach((d, idx) => {
      const n = d.dia;
      let color = PATRON_COLOR[(n - 1) % PATRON_COLOR.length];
      let forma = PATRON_FORMA[(n - 1) % PATRON_FORMA.length];
      let tam = "";
      let especial = "";
      if (n === 24) { tam = "ancha"; color = "vino"; forma = "recta"; especial = "Nochebuena"; }
      if (n === 25) { tam = "ancha"; color = "pino"; forma = "recta"; especial = "Navidad"; }
      if (n === 31) { tam = "ancha"; color = "oro"; forma = "recta"; especial = "Fin de año"; }

      const b = document.createElement("button");
      b.type = "button";
      b.className = ["puerta", "c-" + color, "f-" + forma, tam, claseEstado(n, abiertas)].join(" ");
      b.dataset.dia = n;
      b.style.setProperty("--i", idx);
      b.setAttribute("aria-label", "Día " + n + (estaDesbloqueado(n) ? "" : " (todavía cerrada)"));
      b.innerHTML =
        '<span class="interior">' + ICONOS[ICONO_TIPO[d.tipo] || "corazon"] +
          "<span>" + (NOMBRE_TIPO[d.tipo] || "Sorpresa") + "</span></span>" +
        '<span class="hoja">' +
          '<span class="num">' + String(n).padStart(2, "0") + "</span>" +
          (especial ? '<span class="etiqueta-especial">' + especial + "</span>" : "") +
          '<span class="deco">' + ICONOS[DECOS[(n * 3) % DECOS.length]] + "</span>" +
          '<span class="candado">' + ICONOS.candado + "</span>" +
          (forma !== "arco" ? '<span class="pomo"></span>' : "") +
        "</span>" +
        (esHoy(n) ? '<span class="cinta-hoy">Hoy</span>' : "");
      b.addEventListener("click", (e) => tocarPuerta(b, d, e));
      cont.appendChild(b);
    });

    acomodar(true);
    actualizarCabecera();
  }

  // Rellena con adornos los huecos que dejan las puertas anchas,
  // así las puertas siempre quedan en orden (1, 2, 3...) sin espacios vacíos.
  let columnasPrevias = 0;
  function acomodar(forzar) {
    const cont = $("#puertas");
    const cols = getComputedStyle(cont).gridTemplateColumns.split(" ").filter(Boolean).length;
    if (!forzar && cols === columnasPrevias) return;
    columnasPrevias = cols;
    $$(".adorno", cont).forEach((el) => cont.removeChild(el));
    const iconos = ["arbol", "regalo", "vela", "estrella", "campana"];
    let k = 0;
    const adorno = () => {
      const el = document.createElement("div");
      el.className = "adorno";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = ICONOS[iconos[k++ % iconos.length]];
      return el;
    };
    let col = 0;
    $$(".puerta", cont).forEach((p) => {
      const span = p.classList.contains("ancha") ? 2 : 1;
      if (col + span > cols) {
        for (; col < cols; col++) cont.insertBefore(adorno(), p);
        col = 0;
      }
      col = (col + span) % cols;
    });
    if (col > 0) for (; col < cols; col++) cont.appendChild(adorno());
  }
  addEventListener("resize", () => { if ($("#calendario.activa")) acomodar(false); });

  function tocarPuerta(btn, d, e) {
    if (!estaDesbloqueado(d.dia)) {
      btn.classList.remove("temblar");
      void btn.offsetWidth;
      btn.classList.add("temblar");
      const faltan = diasEntre(hoy(), fechaDe(d.dia));
      const plantilla = MENSAJES_ESPERA[Math.floor(Math.random() * MENSAJES_ESPERA.length)];
      avisar(plantilla
        .replace("{dias}", plural(faltan, "día", "días"))
        .replace("{fecha}", d.dia + " de diciembre"));
      return;
    }
    // la música se inicia aquí, en el mismo toque, para que el celular la deje sonar
    if (d.musica) { Portada.pausar(); Musica.tocar(d.musica, d.musicaBucle); }
    const yaAbierta = btn.classList.contains("abierta");
    btn.classList.add("abierta");
    guardarAbierta(d.dia);
    actualizarCabecera();
    if (!yaAbierta) {
      const r = btn.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 18);
    }
    setTimeout(() => abrirModal(d), yaAbierta ? 50 : 700);
  }

  /* ---------- Cabecera: cuenta regresiva y progreso ---------- */
  function actualizarCabecera() {
    const h = soloDia(hoy());
    const a = CONFIG.anio;
    const navidad = new Date(a, 11, 25);
    const primero = new Date(a, 11, 1);
    let txt;
    if (h < primero) {
      const n = diasEntre(h, primero);
      txt = "Faltan " + plural(n, "día", "días") + " para abrir la primera puerta";
    } else if (h < navidad) {
      const n = diasEntre(h, navidad);
      txt = n === 1 ? "¡Mañana es Navidad!" : "Faltan " + n + " días para Navidad";
    } else if (+h === +navidad) {
      txt = "¡Hoy es Navidad!";
    } else {
      txt = "Gracias por este diciembre conmigo";
    }
    if (MODO_PRUEBA) txt += " · modo prueba";
    $("#cuenta").textContent = txt;
    const abiertas = [...leerAbiertas()].filter(estaDesbloqueado).length;
    $("#progreso").textContent = "Has abierto " + abiertas + " de " + DIAS.length;
  }

  /* ---------- Ventana con la sorpresa ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function abrirModal(d) {
    let html = '<p class="m-dia">' + d.dia + " de diciembre</p>";
    const icono = '<div class="m-icono">' + ICONOS[ICONO_TIPO[d.tipo] || "corazon"] + "</div>";
    const personal = (t) => esc(String(t || "")
      .replace(/\{nombre\}/g, CONFIG.nombre).replace(/\{remitente\}/g, CONFIG.remitente));
    switch (d.tipo) {
      case "bienvenida": {
        const parrafos = String(d.texto || "").split(/\n\s*\n/).filter(Boolean);
        const sorpresas = (d.sorpresas || []).map((s, i) =>
          '<li style="--k:' + i + '"><span class="m-sorpresa-icono">' + (ICONOS[s.icono] || ICONOS.corazon) +
          "</span>" + esc(s.texto) + "</li>").join("");
        html += '<div class="m-sello">' + ICONOS.corazon + "</div>" +
          '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="m-cuerpo-carta">' +
            parrafos.map((p, i) => '<p class="m-parrafo" style="--k:' + i + '">' + personal(p) + "</p>").join("") +
          "</div>" +
          (sorpresas ? '<p class="m-subtitulo" style="--k:' + parrafos.length + '">Lo que te espera</p>' +
            '<ul class="m-sorpresas" style="--base:' + (parrafos.length + 1) + '">' + sorpresas + "</ul>" : "") +
          '<p class="m-firma m-parrafo" style="--k:' + (parrafos.length + 2) + '">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          '<button class="boton m-boton m-parrafo" style="--k:' + (parrafos.length + 3) + '" data-cerrar-modal>' +
            esc(d.boton || "Empezar diciembre") + "</button>";
        break;
      }
      case "espejo": {
        const parrafos = String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean);
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="espejo-toca">Pasa tu dedo por el espejo</p>' +
          '<div class="espejo">' +
            '<span class="espejo-corona">' + ICONOS.corazon + "</span>" +
            '<div class="espejo-marco">' +
              '<div class="espejo-vidrio" tabindex="0" aria-label="Espejo empañado. Pasa el dedo para limpiarlo.">' +
                (d.foto ? '<img src="' + esc(d.foto) + '" alt="' + esc(CONFIG.nombre) + '">' : "") +
                '<span class="espejo-brillo"></span>' +
                '<canvas class="espejo-vaho"></canvas>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="espejo-despues">' +
            '<blockquote class="espejo-verso"><p>&laquo;' + personal(d.versiculo) + '&raquo;</p><cite>' + esc(d.cita || "") + "</cite></blockquote>" +
            (d.frase ? '<p class="espejo-frase">' + personal(d.frase) + "</p>" : "") +
            '<div class="espejo-mensaje">' + parrafos.map((p) => "<p>" + personal(p) + "</p>").join("") + "</div>" +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "trivia": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="trivia">' +
            '<div class="tv-inicio">' +
              '<div class="tv-insignia">' + ICONOS.corazon + "<b>?</b></div>" +
              '<p class="tv-intro">' + personal(d.intro || "") + "</p>" +
              '<button type="button" class="boton tv-empezar">Empezar la trivia</button>' +
            "</div>" +
            '<div class="tv-juego" hidden>' +
              '<div class="tv-cabeza"><span class="tv-num"></span><span class="tv-puntos"></span></div>' +
              '<div class="tv-barra"><i></i></div>' +
              '<div class="tv-tarjeta">' +
                '<p class="tv-pregunta"></p>' +
                '<div class="tv-opciones"></div>' +
                '<p class="tv-reaccion" aria-live="polite"></p>' +
                '<button type="button" class="boton tv-siguiente" hidden>Siguiente</button>' +
              "</div>" +
            "</div>" +
            '<div class="tv-final" hidden>' +
              '<p class="tv-puntaje"><b></b><span>de ' + (d.preguntas || []).length + "</span></p>" +
              '<div class="tv-corazones"></div>' +
              '<h3 class="tv-titulo-final"></h3>' +
              '<p class="tv-texto-final"></p>' +
              '<p class="tv-mensaje">' + personal(d.mensaje || "") + "</p>" +
              '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
              '<button type="button" class="tv-otra">Jugar otra vez</button>' +
            "</div>" +
          "</div>";
        break;
      }
      case "frasco": {
        const n = (d.razones || []).length;
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="fr-toca">Toca el frasco y saca un corazoncito</p>' +
          '<div class="frasco-zona">' +
            '<button type="button" class="frasco" aria-label="Sacar una razón del frasco">' +
              '<span class="frasco-tapa"><i></i></span>' +
              '<span class="frasco-vidrio"><span class="frasco-corazones"></span><span class="frasco-reflejo"></span>' +
                '<span class="frasco-etiqueta">' + n + " razones<br>por las que<br>te amo</span></span>" +
            "</button>" +
          "</div>" +
          '<div class="fr-nota" hidden><span class="fr-nota-num"></span><p class="fr-nota-txt"></p></div>' +
          '<div class="fr-final" hidden><p>' + personal(d.final || "") + '</p><p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p></div>" +
          '<ol class="fr-lista"></ol>';
        break;
      }
      case "arbol": {
        const ops = (d.opciones || []).map((o, k) =>
          '<button type="button" class="ar-op" data-k="' + k + '"><span>' + esc(o.icono || "") + "</span>" + personal(o.texto) + "</button>").join("") +
          '<button type="button" class="ar-op" data-k="otra"><span>💭</span>Otra idea</button>';
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="ar-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="arbol">' +
            '<svg class="ar-svg" viewBox="0 0 200 240" aria-hidden="true">' +
              '<defs><radialGradient id="ar-brillo"><stop offset="0" stop-color="#fff6c8"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>' +
              '<circle class="ar-halo" cx="100" cy="16" r="34" fill="url(#ar-brillo)"/>' +
              '<path d="M74 212h52l-6 26H80z" fill="#8e1b2c"/><rect x="70" y="208" width="60" height="9" rx="3" fill="#a92a3d"/>' +
              '<rect x="90" y="190" width="20" height="22" fill="#6b4630"/>' +
              '<polygon points="100,98 26,196 174,196" fill="#2e4a3b" stroke="#2e4a3b" stroke-width="8" stroke-linejoin="round"/>' +
              '<polygon points="100,98 100,196 174,196" fill="#243d30" opacity=".5"/>' +
              '<polygon points="100,54 40,142 160,142" fill="#365a47" stroke="#365a47" stroke-width="8" stroke-linejoin="round"/>' +
              '<polygon points="100,54 100,142 160,142" fill="#2a4a3a" opacity=".5"/>' +
              '<polygon points="100,20 56,90 144,90" fill="#3f6a53" stroke="#3f6a53" stroke-width="8" stroke-linejoin="round"/>' +
              '<polygon points="100,20 100,90 144,90" fill="#33594a" opacity=".5"/>' +
              '<g class="ar-luces"></g>' +
              '<path class="ar-estrella" d="M100 2l4.4 9 9.9 1.4-7.2 7 1.7 9.8L100 24.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z"/>' +
            "</svg>" +
            '<div class="ar-slots"></div>' +
          "</div>" +
          '<div class="ar-bandeja"></div>' +
          '<div class="ar-tarjeta" hidden>' +
            '<span class="ar-cuerda"></span>' +
            '<div class="ar-tarjeta-in">' +
              '<p class="ar-t-sup">' + ICONOS.regalo + " Para " + esc(CONFIG.nombre) + "</p>" +
              '<h3 class="ar-t-titulo">' + personal(d.tarjeta || "") + "</h3>" +
              '<p class="ar-t-texto">' + personal(d.tarjetaTexto || "") + "</p>" +
              '<div class="ar-elegido" hidden></div>' +
              '<div class="ar-form">' +
                '<p class="ar-label">' + personal(d.pregunta || "¿Qué te gustaría hacer?") + ' <small>(puedes elegir varias)</small></p>' +
                '<div class="ar-ops">' + ops + "</div>" +
                '<textarea class="ar-otra" rows="2" placeholder="Escribe tu idea aquí…" hidden></textarea>' +
                '<div class="ar-fila">' +
                  '<label><span class="ar-label">¿Qué día?</span><input type="date" class="ar-fecha" min="' + CONFIG.anio + '-12-01" max="' + CONFIG.anio + '-12-31"></label>' +
                  '<label><span class="ar-label">¿A qué hora?</span><input type="time" class="ar-hora" step="900"></label>' +
                "</div>" +
                '<button type="button" class="boton ar-enviar">Enviar a ' + esc(CONFIG.remitente) + " 💌</button>" +
              "</div>" +
              ((d.condiciones || []).length ? '<div class="vale-letra"><p>Letra chiquita</p><ul>' +
                d.condiciones.map((c) => "<li>" + personal(c) + "</li>").join("") + "</ul></div>" : "") +
              '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
            "</div>" +
          "</div>";
        break;
      }
      case "memoria": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="mm-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="mm-stats"><span>Parejas <b class="mm-parejas">0/' + (d.pares || []).length + '</b></span><span>Intentos <b class="mm-intentos">0</b></span><span>Tiempo <b class="mm-tiempo">0:00</b></span></div>' +
          '<div class="mm-tablero"></div>' +
          '<p class="mm-msg" aria-live="polite"></p>' +
          '<div class="mm-final" hidden>' +
            '<p class="mm-final-titulo">¡Lo lograste! 💖</p>' +
            '<p class="mm-final-stats"></p>' +
            '<p class="mm-final-txt">' + personal(d.final || "") + "</p>" +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
            '<button type="button" class="tv-otra mm-otra">Jugar otra vez</button>' +
          "</div>";
        break;
      }
      case "camara": {
        const fc = d.citaFecha ? new Date(d.citaFecha + "T12:00:00") : null;
        const verCita = d.cita && fc && !isNaN(fc) && (MODO_PRUEBA || diasEntre(hoy(), fc) === 0);
        const parrafos = String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean);
        html += (verCita ? '<p class="cam-cita">' + personal(d.cita) + "</p>" : "") +
          '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="cam-toca">Toca el botón rojo para tomar la foto 📸</p>' +
          '<div class="cam">' +
            '<button type="button" class="cam-disparo" aria-label="Tomar la foto"></button>' +
            '<div class="cam-cuerpo">' +
              '<span class="cam-flash-luz"></span><span class="cam-visor"></span>' +
              '<span class="cam-lente"><i></i></span>' +
              '<span class="cam-marca">instax · amor</span>' +
              '<span class="cam-ranura"></span>' +
            "</div>" +
          "</div>" +
          '<div class="cam-foto-zona">' +
            '<div class="cam-foto">' +
              '<div class="cam-cara cam-frente">' +
                '<div class="cam-imagen"><video src="' + esc(d.video || "") + '" muted loop playsinline preload="auto"></video><span class="cam-revela"></span></div>' +
                '<p class="cam-pie">' + personal(d.pie || "") + "</p>" +
              "</div>" +
              '<div class="cam-cara cam-dorso">' +
                parrafos.map((p) => "<p>" + personal(p) + "</p>").join("") +
                '<p class="cam-firma">' + personal(d.firma || "{remitente}") + "</p>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<button type="button" class="boton cam-voltear" hidden>Voltear la foto ↻</button>';
        break;
      }
      case "pergamino": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="pg-toca">Jala el lacito para abrir tu carta 🎀</p>' +
          '<div class="pg">' +
            '<span class="pg-vela"><i></i></span>' +
            '<div class="pg-rollo pg-rollo-arriba"></div>' +
            '<div class="pg-hoja">' +
              '<p class="pg-saludo"></p>' +
              (d.parrafos || []).map((p, i) => '<p class="pg-p" data-i="' + i + '">' + personal(p) + "</p>").join("") +
              '<div class="pg-final"><span class="pg-sello">' + ICONOS.corazon + "</span>" +
                '<p class="pg-firma">' + personal(d.firma || "{remitente}") + "</p></div>" +
            "</div>" +
            '<div class="pg-rollo pg-rollo-abajo"></div>' +
            '<button type="button" class="pg-lazo" aria-label="Abrir la carta"><span></span></button>' +
          "</div>";
        break;
      }
      case "corona": {
        const J = d.joyas || [], xs = [36, 68, 100, 132, 164];
        const joyas = J.map((j, k) => '<g class="cr-joya" data-k="' + k + '" style="--jc:' + esc(j.color) + ";--k:" + k + '" tabindex="0" role="button" aria-label="Joya ' + (k + 1) + '">' +
          '<circle class="cr-halo" cx="' + xs[k] + '" cy="96" r="17"/>' +
          '<circle class="cr-gema" cx="' + xs[k] + '" cy="96" r="11"/>' +
          '<circle class="cr-brillo" cx="' + (xs[k] - 3.5) + '" cy="92" r="3"/></g>').join("");
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="cr-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="cr-escena">' +
            '<svg class="cr-corona" viewBox="0 0 200 120" aria-hidden="false">' +
              '<defs><linearGradient id="cr-oro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e2b34f"/><stop offset="1" stop-color="#a87a28"/></linearGradient></defs>' +
              '<path d="M14 84 L22 26 L58 62 L100 10 L142 62 L178 26 L186 84 Z" fill="url(#cr-oro)" stroke="#9c6f22" stroke-width="2" stroke-linejoin="round"/>' +
              '<circle cx="22" cy="24" r="6" fill="#fff8e6" stroke="#c9a04a" stroke-width="1.5"/><circle cx="100" cy="8" r="7" fill="#fff8e6" stroke="#c9a04a" stroke-width="1.5"/><circle cx="178" cy="24" r="6" fill="#fff8e6" stroke="#c9a04a" stroke-width="1.5"/>' +
              '<rect x="12" y="80" width="176" height="32" rx="8" fill="url(#cr-oro)" stroke="#9c6f22" stroke-width="2"/>' +
              joyas +
            "</svg>" +
            '<div class="cr-marco"><img src="' + esc(d.foto || "") + '" alt="' + esc(CONFIG.nombre) + '"></div>' +
          "</div>" +
          '<p class="cr-cuenta">0 de ' + J.length + " joyitas</p>" +
          '<div class="cr-tarjeta" hidden><p class="cr-verso"></p><p class="cr-cita"></p><p class="cr-texto"></p></div>' +
          '<div class="cr-final" hidden>' +
            '<blockquote class="espejo-verso"><p>&laquo;' + personal(d.versiculo || "") + "&raquo;</p><cite>" + esc(d.citaFinal || "") + "</cite></blockquote>" +
            '<p class="cr-mensaje">' + personal(d.mensaje || "") + "</p>" +
            '<p class="m-firma">' + personal(d.firma || "{remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "anionuevo": {
        const UV = [[100,58],[78,64],[122,64],[62,84],[100,84],[138,84],[76,106],[124,106],[100,108],[88,128],[112,128],[100,148]];
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="an-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="an-uvas-sec">' +
            '<p class="an-paso">' + personal(d.textoUvas || "") + "</p>" +
            '<div class="an-copa">' +
              '<svg viewBox="0 0 200 260" class="an-svg" aria-hidden="true">' +
                '<defs><radialGradient id="an-uva" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#d6a8ff"/><stop offset=".45" stop-color="#8a3fc4"/><stop offset="1" stop-color="#3f1466"/></radialGradient>' +
                '<linearGradient id="an-vidrio" x1="0" x2="1"><stop offset="0" stop-color="rgba(255,255,255,.55)"/><stop offset=".5" stop-color="rgba(255,255,255,.12)"/><stop offset="1" stop-color="rgba(255,255,255,.4)"/></linearGradient></defs>' +
                '<path d="M40 40 Q40 170 100 176 Q160 170 160 40 Z" fill="url(#an-vidrio)" stroke="rgba(255,255,255,.8)" stroke-width="2"/>' +
                '<rect x="96" y="176" width="8" height="54" fill="url(#an-vidrio)" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>' +
                '<ellipse cx="100" cy="234" rx="44" ry="9" fill="url(#an-vidrio)" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>' +
                '<path d="M100 40 q-4 -14 6 -24" stroke="#5b7a2f" stroke-width="3" fill="none"/>' +
              "</svg>" +
              UV.map((p, i) => '<button type="button" class="an-uva" data-i="' + i + '" style="left:' + (p[0] / 2) + "%;top:" + (p[1] / 2.6) + '%" aria-label="Comer la uva ' + (i + 1) + '"></button>').join("") +
            "</div>" +
            '<p class="an-cuenta-uvas"></p>' +
            '<div class="an-deseo" aria-live="polite"><p class="an-deseo-t">' + personal(d.intro || "") + "</p></div>" +
          "</div>" +
          '<div class="an-reloj-sec" hidden>' +
            '<p class="an-reloj-tit"></p>' +
            '<div class="an-reloj"></div>' +
            '<div class="an-gigante" hidden></div>' +
            '<div class="an-botones"></div>' +
          "</div>" +
          '<div class="an-final" hidden>' +
            '<button type="button" class="an-otra">Ver otra vez los fuegos 🎆</button>' +
            '<div class="an-foto"><img src="' + esc(d.foto || "") + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" +
            '<h3 class="an-tit">' + personal(d.finalTitulo || "") + "</h3>" +
            '<p class="an-mos-tit">' + personal(d.textoMosaico || "") + "</p>" +
            '<div class="an-mosaico">' + (typeof DIAS !== "undefined" ? DIAS : []).map((x) => '<div class="an-tesela"><b>' + x.dia + "</b><span>" + esc(String(x.titulo || "").replace(/\{nombre\}/g, CONFIG.nombre)) + "</span></div>").join("") + "</div>" +
            String(d.carta || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="an-p">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "farolitos": {
        const S = d.suenos || [];
        const POS = [[14, 70], [38, 78], [62, 72], [86, 79], [24, 52], [50, 58], [76, 54], [50, 38]];
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="fa-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="fa-cielo">' +
            '<div class="fa-estrellas"></div><div class="fa-luna"></div><div class="fa-ciudad"></div>' +
            '<p class="fa-anio">2027</p>' +
            S.map((s, i) => '<button type="button" class="fa-farol" data-i="' + i + '" style="left:' + POS[i % POS.length][0] + "%;top:" + POS[i % POS.length][1] + '%" aria-label="Encender farolito ' + (i + 1) + '"><span class="fa-papel"><span class="fa-ic">' + s.e + '</span></span><span class="fa-base"></span></button>').join("") +
          "</div>" +
          '<p class="fa-cuenta"></p>' +
          '<div class="fa-sueno" aria-live="polite"><p class="fa-sueno-t">' + personal(d.intro || "") + "</p></div>" +
          '<div class="fa-tuyo" hidden>' +
            '<p class="fa-tuyo-tit">' + personal(d.textoPropio || "") + "</p>" +
            '<textarea class="fa-texto" rows="3" maxlength="220" placeholder="' + esc(personal_(d.placeholder || "Mi sueño para 2027 es…")) + '"></textarea>' +
            '<button type="button" class="fa-soltar">Soltar mi farolito ✨</button>' +
            '<div class="fa-enviado" hidden><p class="fa-enviado-t"></p>' +
              (numWA() ? '<button type="button" class="fa-wa">Enviárselo a {remitente} por WhatsApp 💌</button>'.replace("{remitente}", esc(CONFIG.remitente)) + '<button type="button" class="fa-copiar">Copiar mensaje</button>' : "") +
            "</div>" +
          "</div>" +
          '<div class="fa-final" hidden>' +
            '<div class="fa-foto"><img src="' + esc(d.foto || "") + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" +
            '<h3 class="fa-tit">' + personal(d.finalTitulo || "") + "</h3>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="fa-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "reina": {
        const C = d.categorias || [];
        html += '<div class="rn-cabeza">' +
            '<div class="rn-marco"><span class="rn-corona">👑</span><img src="' + esc(d.foto || "") + '" alt="' + esc(CONFIG.nombre) + '"></div>' +
            '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
            '<p class="rn-sub">' + personal(d.subtitulo || "") + "</p>" +
          "</div>" +
          '<div class="rn-pasos">' + C.map((c, i) => '<button type="button" class="rn-paso" data-i="' + i + '"><span>' + c.icono + "</span><b>" + esc(c.corto) + "</b></button>").join("") + "</div>" +
          '<div class="rn-panel">' +
            '<p class="rn-preg"></p>' +
            '<div class="rn-opciones"></div>' +
            '<div class="rn-acc"><button type="button" class="rn-suerte">🎲 Que decida la suerte</button><button type="button" class="rn-sig">Siguiente →</button></div>' +
          "</div>" +
          '<button type="button" class="rn-sellar" hidden>Sellar mi decreto real 👑</button>' +
          '<div class="rn-decreto" hidden>' +
            '<div class="rn-d-borde">' +
              '<p class="rn-d-top">✦ Decreto Real ✦</p>' +
              '<h3 class="rn-d-tit">' + personal(d.decretoTitulo || "") + "</h3>" +
              '<div class="rn-d-foto"><img src="' + esc(d.foto || "") + '" alt=""></div>' +
              '<p class="rn-d-intro">' + personal(d.decretoIntro || "") + "</p>" +
              '<ul class="rn-d-lista"></ul>' +
              '<p class="rn-d-valido">' + personal(d.validez || "") + "</p>" +
              '<div class="rn-d-pie"><span class="rn-d-firma">' + personal(d.firmaVale || "{remitente}") + '</span><span class="rn-d-sello">👑</span></div>' +
            "</div>" +
            (numWA() ? '<button type="button" class="rn-wa">Enviar mi decreto por WhatsApp 💌</button>' +
              '<div class="rn-ayuda"><p>¿No se abrió WhatsApp?</p><button type="button" class="rn-copiar">Copiar mensaje</button></div>' : "") +
            '<button type="button" class="rn-cambiar">Cambiar mis elecciones</button>' +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="rn-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "meamas": {
        const vid = (src, poster) => '<video src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : "") + ' autoplay muted loop playsinline webkit-playsinline preload="auto"></video>';
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="ma-arena">' +
            '<div class="ma-sobre"><span class="ma-cor">💌</span><p class="ma-preg">' + personal(d.pregunta || "") + "</p></div>" +
            '<p class="ma-reaccion" aria-live="polite">' + personal(d.intro || "") + "</p>" +
            '<div class="ma-sticker" hidden><div class="ma-sticker-v"></div><p></p></div>' +
            '<button type="button" class="ma-si">Sí 💖</button>' +
            '<button type="button" class="ma-no">No</button>' +
          "</div>" +
          '<div class="ma-final" hidden>' +
            '<h3 class="ma-tit">' + personal(d.finalTitulo || "") + "</h3>" +
            '<p class="ma-sub">' + personal(d.finalSub || "") + "</p>" +
            '<div class="ma-collage">' +
              '<figure class="ma-pol ma-p1"><img src="' + esc(d.fotoPrincipal || "") + '" alt=""><figcaption>' + personal(d.piePrincipal || "") + "</figcaption></figure>" +
              '<figure class="ma-pol ma-p2">' + vid(d.videoBeso, d.posterBeso) + "<figcaption>" + personal(d.pieBeso || "") + "</figcaption></figure>" +
              '<figure class="ma-pol ma-p3"><img src="' + esc(d.foto2 || "") + '" alt=""><figcaption>' + personal(d.pie2 || "") + "</figcaption></figure>" +
              '<figure class="ma-pol ma-p4"><img src="' + esc(d.foto3 || "") + '" alt=""><figcaption>' + personal(d.pie3 || "") + "</figcaption></figure>" +
            "</div>" +
            '<div class="ma-contrato"><p class="ma-c-tit">' + personal(d.contratoTitulo || "") + "</p>" +
              (d.contrato || []).map((x) => '<p class="ma-c-l">♥ ' + personal(x) + "</p>").join("") +
              '<p class="ma-c-firma"><span>' + esc(CONFIG.nombre) + '</span><span>' + esc(CONFIG.remitente) + "</span></p></div>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="ma-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "cordon": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="cd-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="cd-escena">' +
            '<div class="cd-rayos"></div>' +
            '<div class="cd-leyenda"><span class="cd-l1">Dios</span><span class="cd-l2">{nombre}</span><span class="cd-l3">{remitente}</span></div>'.replace("{nombre}", esc(CONFIG.nombre)).replace("{remitente}", esc(CONFIG.remitente)) +
            '<svg class="cd-svg" viewBox="0 0 200 300" aria-hidden="true"></svg>' +
            '<div class="cd-corazon">♥</div>' +
          "</div>" +
          '<div class="cd-barra"><span class="cd-cuenta"></span><button type="button" class="cd-boton">Trenzar ✨</button></div>' +
          '<div class="cd-verso" aria-live="polite"><p class="cd-verso-t">' + personal(d.intro || "") + "</p></div>" +
          '<div class="cd-final" hidden>' +
            '<blockquote class="cd-cita"><p>&laquo;' + personal(d.versiculo || "") + "&raquo;</p><cite>" + esc(d.citaFinal || "") + "</cite></blockquote>" +
            '<div class="cd-foto"><img src="' + esc(d.foto || "") + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="cd-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "historia": {
        const PIN = '<svg class="hs-pinza" viewBox="0 0 34 44" aria-hidden="true"><rect x="3" y="1" width="11" height="39" rx="3.5" fill="#c9925f"/><rect x="20" y="1" width="11" height="39" rx="3.5" fill="#b17c49"/><circle cx="17" cy="13" r="4.6" fill="none" stroke="#7c5230" stroke-width="2.2"/><rect x="1" y="35" width="32" height="7" rx="2.4" fill="#7c5230"/></svg>';
        html += '<div class="hs-petalos" aria-hidden="true"></div>' +
          '<div class="hs-contenido">' +
          '<h2 class="hs-titulo" id="modal-titulo"><span>❧</span> ' + personal(d.titulo) + ' <span>❧</span></h2>' +
          '<p class="hs-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="hs-regla"></div>' +
          '<p class="hs-toca">' + personal(d.intro || "") + "</p>" +
          '<div class="hs-luces"><svg viewBox="0 0 900 26" preserveAspectRatio="none"></svg></div>' +
          '<div class="hs-tendal">' +
            (d.recuerdos || []).map((r, i) => '<div class="hs-item' + (r.destacada ? " hs-dest" : "") + '">' +
              '<div class="hs-hilo"></div>' + PIN +
              '<button type="button" class="hs-polaroid" data-i="' + i + '">' +
                '<span class="hs-marco">' + (r.video
                  ? '<video src="' + esc(r.video) + '"' + (r.foto ? ' poster="' + esc(r.foto) + '"' : "") + ' autoplay muted loop playsinline webkit-playsinline preload="auto"></video>'
                  : '<img src="' + esc(r.foto) + '" alt="' + esc(r.titulo) + '" loading="lazy">') + "</span>" +
                '<span class="hs-etq">' + personal(r.titulo) + "</span>" +
                '<span class="hs-frase">' + personal(r.frase) + "</span>" +
                '<span class="hs-cor">♥</span>' +
              "</button></div>").join("") +
          "</div>" +
          '<div class="hs-cierre">' +
            '<div class="hs-cor-g">♥</div>' +
            String(d.cierre || "").split(/\n\s*\n/).filter(Boolean).map((x) => "<p>" + personal(x) + "</p>").join("") +
            '<p class="hs-firma">' + personal(d.firma || "Con todo mi amor, {remitente}") + "</p>" +
          "</div>" +
          "</div>" +
          '<div class="hs-zoom" hidden><div class="hs-zoom-in"><span class="hs-zoom-media"></span><p class="hs-zoom-t"></p><p class="hs-zoom-f"></p></div></div>';
        break;
      }
      case "navidad": {
        const regalos = (d.regalos || []);
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="nv-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="nv-escena">' +
            '<div class="nv-estrellas"></div><div class="nv-nieve"></div>' +
            '<div class="nv-arbol">' +
              '<div class="nv-punta">★</div>' +
              '<div class="nv-capa nv-c1"></div><div class="nv-capa nv-c2"></div><div class="nv-capa nv-c3"></div><div class="nv-tronco"></div>' +
              '<div class="nv-luces"></div>' +
            "</div>" +
            '<div class="nv-regalos">' +
              regalos.map((r, i) => '<button type="button" class="nv-regalo nv-r' + (i + 1) + '" data-i="' + i + '" aria-label="Abrir el regalo ' + (i + 1) + '">' +
                '<span class="nv-caja"></span><span class="nv-tapa-r"></span><span class="nv-lazo">🎀</span><span class="nv-num">' + (i + 1) + "</span></button>").join("") +
            "</div>" +
          "</div>" +
          '<p class="nv-toca">' + personal(d.intro || "") + "</p>" +
          '<div class="nv-pista" aria-live="polite"><p class="nv-pista-t">Abre los regalitos uno por uno, mi amor 🎁</p></div>' +
          '<div class="nv-candado-sec">' +
            '<p class="nv-cand-tit">' + personal(d.textoCandado || "") + "</p>" +
            '<div class="nv-candado">' +
              '<div class="nv-arco"></div>' +
              '<div class="nv-cuerpo-c">' +
                '<div class="nv-campos">' + regalos.map((r, i) => '<label class="nv-campo"><span>' + (i + 1) + '</span><input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="' + String(r.codigo).length + '" data-i="' + i + '" placeholder="' + "•".repeat(String(r.codigo).length) + '" aria-label="Número del regalo ' + (i + 1) + '"></label>').join("") + "</div>" +
                '<button type="button" class="nv-abrir">Abrir 🔓</button>' +
              "</div>" +
            "</div>" +
            '<p class="nv-msg-c" aria-live="polite"></p>' +
          "</div>" +
          '<div class="nv-final" hidden>' +
            '<div class="nv-sorpresa"><div class="nv-sorpresa-ico">🎁</div>' +
              '<h3 class="nv-tit">' + personal(d.finalTitulo || "") + "</h3>" +
              '<p class="nv-revela">' + personal(d.revelacion || "") + "</p></div>" +
            '<div class="nv-carta">' +
              String(d.carta || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="nv-p">' + personal(x) + "</p>").join("") +
              '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
            "</div>" +
            (d.video ? '<div class="nb-video-sec">' +
              '<p class="nb-video-txt">' + personal(d.textoVideo || "") + "</p>" +
              '<div class="nb-video"><video src="' + esc(d.video) + '"' + (d.poster ? ' poster="' + esc(d.poster) + '"' : "") + ' controls playsinline webkit-playsinline preload="metadata"></video></div>' +
              '<p class="nb-video-pie">' + personal(d.pieVideo || "") + "</p>" +
            "</div>" : "") +
          "</div>";
        break;
      }
      case "nochebuena": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="nb-sub">' + personal(d.subtitulo || "") + "</p>" +
          '<div class="nb-escena">' +
            '<div class="nb-estrellas"></div><div class="nb-nieve"></div>' +
            '<div class="nb-belen">✦</div>' +
            '<div class="nb-sobre">' +
              '<div class="nb-hoja"><span>Para ti, mi amor</span></div>' +
              '<div class="nb-cuerpo"></div>' +
              '<div class="nb-tapa"></div>' +
              '<button type="button" class="nb-sello" aria-label="Abrir la carta">' + personal(d.sello || "A ♥ T") + "</button>" +
            "</div>" +
            '<p class="nb-toca">' + personal(d.intro || "Toca el sello, mi amor") + "</p>" +
          "</div>" +
          '<div class="nb-carta" hidden>' +
            '<p class="nb-saludo">' + personal(d.saludo || "Mi amor:") + "</p>" +
            String(d.carta || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="nb-p">' + personal(x) + "</p>").join("") +
            '<p class="m-firma nb-p">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
            (d.video ? '<div class="nb-video-sec nb-p">' +
              '<p class="nb-video-txt">' + personal(d.textoVideo || "") + "</p>" +
              '<div class="nb-video"><video src="' + esc(d.video) + '"' + (d.poster ? ' poster="' + esc(d.poster) + '"' : "") + ' controls playsinline webkit-playsinline preload="metadata"></video></div>' +
              '<p class="nb-video-pie">' + personal(d.pieVideo || "") + "</p>" +
            "</div>" : "") +
          "</div>";
        break;
      }
      case "sopa": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="ss-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="ss-marco"><div class="ss-grid"></div></div>' +
          '<div class="ss-barra"><span class="ss-cuenta"></span><button type="button" class="ss-pista">💡 Pista</button></div>' +
          '<div class="ss-nota" aria-live="polite"><p class="ss-nota-t">Desliza el dedo sobre una palabra, mi amor ✨</p></div>' +
          '<ul class="ss-lista"></ul>' +
          '<div class="ss-frase" hidden><p class="ss-frase-ant">Las letras que sobraron dicen…</p><p class="ss-frase-t"></p></div>' +
          '<div class="ss-final" hidden>' +
            '<div class="ss-polaroid"><img src="' + esc(d.foto || "") + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" +
            '<h3 class="ss-tit">' + personal(d.finalTitulo || "") + "</h3>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="ss-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "puzzle": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="pz-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="pz-nivel"><button type="button" class="pz-n activo" data-n="3">Fácil 3×3</button><button type="button" class="pz-n" data-n="4">Difícil 4×4</button></div>' +
          '<div class="pz-marco"><div class="pz-tablero"></div><div class="pz-pista"></div></div>' +
          '<div class="pz-barra"><span class="pz-mov">Movimientos: 0</span><button type="button" class="pz-ver">👀 Ver pista</button></div>' +
          '<div class="pz-final" hidden>' +
            '<p class="pz-pie">' + personal(d.pieFoto || "") + "</p>" +
            '<h3 class="pz-tit">' + personal(d.finalTitulo || "") + "</h3>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="pz-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "solsticio": {
        const H = d.horas || [];
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="sl-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="sl-escena">' +
            '<div class="sl-estrellas"></div>' +
            '<span class="sl-luna">🌙</span>' +
            '<span class="sl-sol"><i></i></span>' +
            '<svg class="sl-tierra" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">' +
              '<path class="sl-misti" d="M-10 120 L40 92 L120 30 L150 22 L178 30 L250 80 L330 100 L330 120 Z"/>' +
              '<path class="sl-nieve" d="M112 36 L120 30 L150 22 L178 30 L186 36 L172 40 L160 34 L148 42 L136 35 L124 41 Z"/>' +
              '<path class="sl-cerro" d="M-10 120 L-10 96 Q60 78 130 98 T330 92 L330 120 Z"/>' +
              Array.from({ length: 16 }, (_, i) => { const x = 6 + i * 20, h = 10 + (i * 7) % 13; return '<rect class="sl-casa" x="' + x + '" y="' + (112 - h) + '" width="16" height="' + (h + 8) + '"/><rect class="sl-ventana" x="' + (x + 5) + '" y="' + (115 - h) + '" width="5" height="4"/>'; }).join("") +
            "</svg>" +
            '<span class="sl-pista">Arrastra el sol con tu dedito ☀️ →</span>' +
          "</div>" +
          '<div class="sl-linea">' + H.map((h, k) => '<button type="button" class="sl-punto" data-k="' + k + '"><i>' + esc(h.icono || "•") + "</i><span>" + esc(h.corta || h.hora) + "</span></button>").join("") + "</div>" +
          '<div class="sl-carta" hidden><p class="sl-hora"></p><p class="sl-texto"></p></div>' +
          '<div class="sl-final" hidden>' +
            '<p class="sl-msj-fin">' + personal(d.mensaje || "") + "</p>" +
            '<div class="sl-vale">' +
              '<p class="sl-vale-tit">' + personal(d.valeTitulo || "") + "</p>" +
              (d.video ? '<div class="sl-video"><video src="' + esc(d.video) + '" muted loop playsinline autoplay></video></div>' : "") +
              '<p class="sl-vale-txt">' + personal(d.valeTexto || "") + "</p>" +
              '<button type="button" class="boton sl-canjear">' + personal(d.botonCanjear || "Canjear mi vale 💌") + "</button>" +
            "</div>" +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "adviento": {
        const V = d.velas || [];
        const pos = [[24, 63, .82, "morada"], [76, 63, .82, "morada"], [67, 80, 1, "rosa"], [33, 80, 1, "morada"]];
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="av-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="av-escena">' +
            '<div class="av-halo"></div>' +
            '<svg class="av-corona" viewBox="0 0 320 140" aria-hidden="true">' +
              '<ellipse cx="160" cy="78" rx="138" ry="44" class="av-aro-sombra"/>' +
              Array.from({ length: 34 }, (_, i) => { const a = i / 34 * Math.PI * 2, x = 160 + Math.cos(a) * 128, y = 72 + Math.sin(a) * 38; return '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="22" ry="9" transform="rotate(' + ((a * 180 / Math.PI + 90) % 180 - 90 + (i % 2 ? 25 : -25)).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')" class="av-hoja' + (i % 3 ? "" : " av-hoja2") + '"/>'; }).join("") +
              Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2 + .2, x = 160 + Math.cos(a) * 126, y = 74 + Math.sin(a) * 37; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" class="av-baya"/>'; }).join("") +
              '<path d="M132 108 q28 -14 56 0 l-8 22 q-20 -8 -40 0 z" class="av-lazo"/>' +
            "</svg>" +
            pos.map(([x, y, sc, col], k) => '<button type="button" class="av-vela av-' + col + '" data-k="' + k + '" style="left:' + x + "%;top:" + y + "%;--s:" + sc + '" aria-label="Encender velita ' + (k + 1) + '"><span class="av-llama"></span><span class="av-cera"></span></button>').join("") +
            '<button type="button" class="av-vela av-blanca" data-k="4" style="left:50%;top:60%;--s:1.15" aria-label="Encender la velita del centro" disabled><span class="av-llama"></span><span class="av-cera"></span></button>' +
          "</div>" +
          '<p class="av-guia">Toca una velita para encenderla ✨</p>' +
          '<div class="av-carta" hidden><p class="av-verso"></p><p class="av-cita"></p><p class="av-frase"></p></div>' +
          '<div class="av-final" hidden>' +
            '<blockquote class="av-completo"><p>&laquo;' + V.map((v) => personal(v.verso)).join(" ") + '&raquo;</p><cite>' + esc(d.cita || "1 Corintios 13:4-7") + "</cite></blockquote>" +
            (d.foto ? '<div class="av-foto"><img src="' + esc(d.foto) + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" : "") +
            '<div class="av-oracion"><h3>Una oracioncita por nosotros 🙏</h3><p>' + personal(d.oracion || "") + "</p></div>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="av-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "trineo": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="tn-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="tn-juego">' +
            '<div class="tn-hud"><span class="tn-pts">🎁 0 / ' + (d.meta || 30) + '</span><span class="tn-barra"><i></i></span></div>' +
            '<canvas class="tn-canvas" aria-label="Minijuego: atrapa los regalitos con el trineo"></canvas>' +
            '<div class="tn-portada">' +
              '<p class="tn-p-tit">¡Atrapa los regalitos!</p>' +
              '<ul class="tn-leyenda">' + (d.leyenda || []).map((x) => "<li>" + personal(x) + "</li>").join("") + "</ul>" +
              '<button type="button" class="boton tn-jugar">¡A jugar! 🛷</button>' +
            "</div>" +
          "</div>" +
          '<div class="tn-premio" hidden>' +
            '<p class="tn-gano">' + personal(d.premioTitulo || "¡Ganaste, mi amor!") + "</p>" +
            '<div class="tn-polaroid"><img src="' + esc(d.foto || "") + '" alt=""><p>' + personal(d.pieFoto || "") + "</p></div>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => '<p class="tn-msj">' + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
            '<button type="button" class="boton boton-sec tn-otra">Jugar otra vez 🎄</button>' +
          "</div>";
        break;
      }
      case "diario": {
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="dr-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="dr-escena">' +
            '<div class="dr-libro">' +
              '<div class="dr-tapa"><span class="dr-tapa-tit">' + personal(d.tapa || "Mi diario") + '</span><span class="dr-tapa-sub">' + personal(d.tapaSub || "") + "</span></div>" +
              '<button type="button" class="dr-candado" aria-label="Abrir el diario"><span class="dr-arco"></span><span class="dr-cuerpo">❤</span></button>' +
            "</div>" +
            '<div class="dr-hoja" hidden>' +
              '<p class="dr-pag"></p>' +
              '<h3 class="dr-titulo-pag"></h3>' +
              '<div class="dr-texto"></div>' +
              '<figure class="dr-foto" hidden>' + (d.foto ? '<img src="' + esc(d.foto) + '" alt="">' : "") + '<figcaption>' + personal(d.pieFoto || "") + "</figcaption></figure>" +
              '<p class="dr-toca">Toca la hoja para leer más rápido</p>' +
              '<button type="button" class="boton dr-pasar" hidden>Pasar la página ➜</button>' +
            "</div>" +
          "</div>" +
          '<div class="dr-cierre" hidden>' +
            '<h3 class="dr-cierre-tit">' + personal(d.cierreTitulo || "") + "</h3>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => "<p>" + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "playlist": {
        const C = d.canciones || [];
        const carrete = (cx) => '<g class="pl-carrete" style="transform-origin:' + cx + 'px 62px"><circle cx="' + cx + '" cy="62" r="17" class="pl-cinta"/><circle cx="' + cx + '" cy="62" r="9" class="pl-eje"/>' +
          [0, 60, 120, 180, 240, 300].map((a) => '<rect x="' + (cx - 1.5) + '" y="53" width="3" height="5" rx="1" transform="rotate(' + a + " " + cx + ' 62)" class="pl-diente"/>').join("") + "</g>";
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="pl-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="pl-walkman">' +
            '<svg class="pl-casete" viewBox="0 0 240 130" aria-hidden="true">' +
              '<rect x="4" y="4" width="232" height="122" rx="10" class="pl-cuerpo"/>' +
              '<rect x="18" y="14" width="204" height="30" rx="4" class="pl-etiqueta"/>' +
              '<text x="120" y="35" class="pl-etq-txt">' + esc(personal_(d.etiqueta || "Para mi amorcito ♡")) + "</text>" +
              '<rect x="52" y="44" width="136" height="36" rx="18" class="pl-ventana"/>' +
              carrete(80) + carrete(160) +
              '<path d="M60 126 L74 100 L166 100 L180 126 Z" class="pl-base"/>' +
              '<text x="24" y="118" class="pl-lado">A</text>' +
            "</svg>" +
            '<div class="pl-pantalla"><p class="pl-ahora">Elige una canción, mi amor</p><p class="pl-artista">&nbsp;</p>' +
              '<div class="pl-barra"><i></i></div></div>' +
            '<div class="pl-controles">' +
              '<button type="button" class="pl-btn pl-ant" aria-label="Anterior">⏮︎</button>' +
              '<button type="button" class="pl-btn pl-play" aria-label="Reproducir">▶︎</button>' +
              '<button type="button" class="pl-btn pl-sig" aria-label="Siguiente">⏭︎</button>' +
            "</div>" +
          "</div>" +
          '<div class="pl-porque" hidden><p class="pl-porque-tit">Por qué me recuerda a ti</p><p class="pl-porque-txt"></p></div>' +
          '<ol class="pl-lista">' + C.map((c, k) => '<li><button type="button" class="pl-tema" data-k="' + k + '"><span class="pl-num">' + (k + 1) + '</span><span class="pl-info"><b>' + esc(c.titulo) + "</b><small>" + esc(c.artista) + '</small></span><span class="pl-eq"><i></i><i></i><i></i></span></button></li>').join("") + "</ol>" +
          '<p class="pl-cuenta">Escuchaste 0 de ' + C.length + "</p>" +
          '<button type="button" class="boton pl-nota-btn" hidden>' + personal(d.botonNota || "Leer la notita del casete 💌") + "</button>" +
          '<div class="pl-final" hidden>' +
            '<h3 class="pl-final-tit">' + personal(d.finalTitulo || "Tú eres mi canción favorita") + "</h3>" +
            String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => "<p>" + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "mapa": {
        const L = d.lugares || [], F = d.final || {};
        const pts = L.map((l) => [l.x, l.y]).concat([[F.x || 200, F.y || 55]]);
        let segs = "", masks = "";
        for (let i = 1; i < pts.length; i++) {
          const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
          const mx = (x1 + x2) / 2 + (y2 - y1) * .22, my = (y1 + y2) / 2 - (x2 - x1) * .22;
          const dd = "M" + x1 + " " + y1 + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + x2 + " " + y2;
          masks += '<mask id="mp-m' + i + '" maskUnits="userSpaceOnUse"><path class="mp-revela" data-i="' + i + '" d="' + dd + '" pathLength="1"/></mask>';
          segs += '<path class="mp-seg" d="' + dd + '" mask="url(#mp-m' + i + ')"/>';
        }
        const deco =
          '<path class="mp-rio" d="M-10 300 C 40 280, 70 330, 120 310 S 200 250, 240 270 S 290 250, 320 230"/>' +
          '<g class="mp-misti"><path d="M8 128 L62 46 L118 128 Z"/><path class="mp-nieve" d="M47 69 L62 46 L78 70 L70 66 L64 73 L57 66 Z"/></g>' +
          '<g class="mp-cometa"><path d="M128 120 l9 -12 l9 12 l-9 14 z"/><path class="mp-hilo" d="M137 134 q -6 14 4 26 q 8 10 -2 22"/></g>' +
          '<g class="mp-cometa mp-c2"><path d="M150 140 l7 -9 l7 9 l-7 11 z"/><path class="mp-hilo" d="M157 151 q 5 10 -3 20"/></g>' +
          [[30, 300], [205, 345], [280, 255], [20, 175], [180, 150], [275, 160], [118, 225]].map(([x, y]) => '<g class="mp-arbol" transform="translate(' + x + " " + y + ')"><path d="M0 -12 L7 2 L-7 2 Z"/><rect x="-1.2" y="2" width="2.4" height="4"/></g>').join("") +
          '<g class="mp-rosa" transform="translate(272 378)"><circle r="13"/><path d="M0 -17 L3 0 L0 17 L-3 0 Z"/><path d="M-17 0 L0 3 L17 0 L0 -3 Z"/><text y="-20">N</text></g>';
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="mp-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="mp-escena">' +
            '<div class="mp-mapa">' +
              '<svg class="mp-svg" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true"><defs>' + masks + "</defs>" + deco + segs + "</svg>" +
              '<span class="mp-titulo-mapa">Nuestra historia · Arequipa</span>' +
              L.map((l, k) => '<button type="button" class="mp-pin' + (k === 0 ? " mp-sig" : "") + '" data-k="' + k + '" style="left:' + (l.x / 3) + "%;top:" + (l.y / 4) + '%" aria-label="Parada ' + (k + 1) + ": " + esc(l.nombre) + '"' + (k ? " disabled" : "") + '><b>' + (k + 1) + "</b><i><span>" + esc(l.icono || "❤") + "</span></i></button>").join("") +
              '<button type="button" class="mp-pin mp-pin-final" data-k="final" style="left:' + ((F.x || 200) / 3) + "%;top:" + ((F.y || 55) / 4) + '%" disabled aria-label="Destino final"><i>❤</i></button>' +
              '<span class="mp-yo" aria-hidden="true">💑</span>' +
            "</div>" +
            '<div class="mp-hoja" hidden>' +
              '<p class="mp-parada"></p>' +
              '<div class="mp-polaroid"><div class="mp-media"></div><p class="mp-nombre"></p></div>' +
              '<p class="mp-chip"></p>' +
              '<p class="mp-texto"></p>' +
              '<button type="button" class="boton mp-seguir">Seguir el camino ➜</button>' +
            "</div>" +
          "</div>" +
          '<p class="mp-progreso">Parada 0 de ' + L.length + "</p>" +
          '<div class="mp-fin" hidden>' +
            '<h3 class="mp-fin-titulo">' + personal(F.titulo || "Todos mis caminos me llevan a ti") + "</h3>" +
            String(F.mensaje || "").split(/\n\s*\n/).filter(Boolean).map((x) => "<p>" + personal(x) + "</p>").join("") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "raspa": {
        const parrafos = String(d.mensaje || "").split(/\n\s*\n/).filter(Boolean);
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="rs-intro">' + personal(d.intro || "") + "</p>" +
          '<div class="rs-boleto">' +
            '<div class="rs-cabeza"><span>✦ Raspa y gana ✦</span><b>15 · 12</b></div>' +
            '<div class="rs-zona">' +
              '<div class="rs-premio">' +
                (d.foto ? '<div class="rs-foto"><img src="' + esc(d.foto) + '" alt=""></div>' : "") +
                '<p class="rs-gano">' + personal(d.premioTitulo || "¡Ganaste!") + "</p>" +
                '<p class="rs-que">' + personal(d.premioTexto || "") + "</p>" +
              "</div>" +
              '<canvas class="rs-capa" aria-label="Capa dorada para raspar"></canvas>' +
            "</div>" +
            '<p class="rs-pie">' + personal(d.pie || "Premio garantizado, mi amor 💕") + "</p>" +
          "</div>" +
          '<div class="rs-despues" hidden>' +
            '<div class="rs-mensaje">' + parrafos.map((x) => "<p>" + personal(x) + "</p>").join("") + "</div>" +
            (d.condiciones && d.condiciones.length ? '<div class="rs-letra"><h3>Letra pequeñita (pero con mucho amor)</h3><ul>' + d.condiciones.map((c) => "<li>" + personal(c) + "</li>").join("") + "</ul></div>" : "") +
            '<button type="button" class="boton rs-canjear">' + personal(d.botonCanjear || "Canjear mi salida 💌") + "</button>" +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "cumple": {
        const G = d.globos || [], cols = ["#e8546b", "#f2a541", "#7fc8f8", "#b57edc", "#7ed6a5", "#ff8fb3", "#ffd166", "#5b8fd6", "#f78c6b", "#e0b450"];
        const bloques = (d.carta || []).map((b) => b.verso
          ? '<blockquote class="cp-verso"><p>«' + personal(b.verso) + "»</p><cite>" + esc(b.cita || "") + "</cite>" + (b.nota ? '<span>' + personal(b.nota) + "</span>" : "") + "</blockquote>"
          : '<p class="cp-p">' + personal(b.texto) + "</p>").join("");
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<p class="cp-deseo">' + personal(d.deseo || "") + "</p>" +
          '<div class="cp-pastel">' +
            '<div class="cp-velas"></div>' +
            '<div class="cp-piso cp-piso-arriba"><span class="cp-glaseado"></span></div>' +
            '<div class="cp-piso cp-piso-abajo"><span class="cp-glaseado"></span><b>' + esc(String(d.edad || "")) + "</b></div>" +
            '<div class="cp-plato"></div>' +
          "</div>" +
          '<p class="cp-ayuda">Pasa tu dedo por las velitas para soplarlas 🌬️</p>' +
          '<button type="button" class="cp-mic">🎤 O sóplalas de verdad con el micrófono</button>' +
          '<div class="cp-fiesta" hidden>' +
            '<p class="cp-banner">¡Feliz cumpleaños, mi amor! 🎉</p>' +
            '<p class="cp-sub">Revienta los globitos, cada uno trae un deseo para ti 🎈</p>' +
            '<div class="cp-globos">' + G.map((g, k) => '<button type="button" class="cp-globo" data-k="' + k + '" style="--c:' + cols[k % cols.length] + ";--k:" + k + '" aria-label="Globo"><i></i></button>').join("") + "</div>" +
            '<div class="cp-visor" hidden><div class="cp-visor-media"></div><p class="cp-visor-txt"></p></div>' +
            '<p class="cp-quedan"></p>' +
          "</div>" +
          '<div class="cp-final" hidden>' +
            '<button type="button" class="boton cp-abrir">Abrir tu cartita de cumpleaños 💌</button>' +
            '<div class="cp-carta" hidden>' +
              '<p class="cp-saludo">' + personal(d.saludo || "") + "</p>" + bloques +
              '<p class="m-firma">' + personal(d.firma || "{remitente}") + "</p>" +
            "</div>" +
            '<div class="cp-vales" hidden>' +
              '<p class="cp-vales-titulo">🎁 Tus vales de cumpleaños</p>' +
              '<p class="cp-vales-sub">Canjéalos cuando quieras, mi amorcito. Al canjear uno, me llega tu aviso por WhatsApp 💕</p>' +
              '<div class="cp-vales-lista">' + (d.vales || []).map((v, k) =>
                '<div class="cp-vale" data-k="' + k + '"><span class="cp-vale-ico">' + esc(v.icono || "🎁") + "</span>" +
                '<div><p class="cp-vale-sup">Vale por</p><p class="cp-vale-txt">' + personal(v.texto) + "</p></div>" +
                '<button type="button" class="cp-canjear">Canjear</button></div>').join("") + "</div>" +
              '<p class="cp-vales-letra">Válidos para siempre. Solo para ' + esc(CONFIG.nombre) + '. No se aceptan devoluciones de besos 😘</p>' +
            "</div>" +
          "</div>";
        break;
      }
      case "vale": {
        const f = d.fecha ? new Date(d.fecha + "T12:00:00") : null;
        const faltan = f && !isNaN(f) ? diasEntre(hoy(), f) : null;
        const cuentaTxt = faltan === null ? "" : faltan > 1 ? "Faltan " + faltan + " días para nuestra cita"
          : faltan === 1 ? "¡Nuestra cita es mañana!" : faltan === 0 ? "¡Nuestra cita es hoy!" : "¡Ya tuvimos nuestra cita!";
        const pistas = (d.pistas || []).map((t, i) =>
          '<button type="button" class="vale-pista" data-i="' + i + '"' + (i ? " disabled" : "") + ">" +
            '<span class="vale-pista-tapa">Pista ' + (i + 1) + "<small>" + (i ? "Descubre la anterior primero" : "Toca para descubrirla") + "</small></span>" +
            '<span class="vale-pista-texto">' + personal(t) + "</span>" +
          "</button>").join("");
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="vale">' +
            '<div class="vale-sobre" role="button" tabindex="0" aria-label="Abrir el sobre">' +
              '<div class="vale-sobre-atras"></div>' +
              '<div class="vale-boleto">' +
                '<div class="vale-boleto-main">' +
                  '<p class="vale-boleto-sup">Admite 2 · Nº 0001</p>' +
                  '<p class="vale-boleto-titulo">' + esc(d.vale || "Vale por una cita") + "</p>" +
                  '<p class="vale-boleto-para">Para ' + esc(CONFIG.nombre) + "</p>" +
                  '<div class="vale-boleto-datos">' +
                    (d.fechaTexto ? "<span>" + ICONOS.calendario + esc(d.fechaTexto) + "</span>" : "") +
                    (d.hora ? '<span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.3z"/></svg>' + esc(d.hora) + "</span>" : "") +
                  "</div>" +
                "</div>" +
                '<div class="vale-boleto-talon"><span>' + ICONOS.corazon + "</span><b>ADMIT ONE</b></div>" +
                '<div class="vale-sello-canjeado">Canjeado <i>&#10084;&#xFE0E;</i></div>' +
              "</div>" +
              '<div class="vale-sobre-frente"></div>' +
              '<div class="vale-sobre-solapa"></div>' +
              '<div class="vale-sobre-sello">' + ICONOS.corazon + "</div>" +
            "</div>" +
            '<p class="vale-toca">Toca el sobre para abrirlo</p>' +
          "</div>" +
          '<div class="vale-despues">' +
            (cuentaTxt ? '<p class="vale-cuenta">' + cuentaTxt + "</p>" : "") +
            (pistas ? '<p class="m-subtitulo">Pistas de la cita</p><div class="vale-pistas">' + pistas + "</div>" : "") +
            '<button type="button" class="boton vale-canjear">Canjear mi vale</button>' +
            ((d.condiciones || []).length ? '<div class="vale-letra"><p>Letra chiquita</p><ul>' +
              d.condiciones.map((c) => "<li>" + personal(c) + "</li>").join("") + "</ul></div>" : "") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "cancion": {
        const parrafos = String(d.dedicatoria || "").split(/\n\s*\n/).filter(Boolean);
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="tocadiscos">' +
            '<div class="td-notas"></div>' +
            '<button type="button" class="td-disco" aria-label="Tocar o pausar la canción">' +
              '<span class="td-etiqueta">' + (d.foto ? '<img src="' + esc(d.foto) + '" alt="">' : "") + "</span>" +
              '<span class="td-brillo"></span>' +
            "</button>" +
            '<div class="td-brazo"><span class="td-eje"></span><span class="td-vara"></span><span class="td-cabeza"></span></div>' +
            '<div class="td-perilla"></div>' +
          "</div>" +
          '<p class="td-pista">Toca el disco para escucharla</p>' +
          '<div class="td-info">' +
            '<p class="td-cancion">' + esc(d.cancion || "") + "</p>" +
            '<p class="td-artista">' + esc(d.artista || "") + "</p>" +
            (d.cita ? '<p class="td-cita">“' + esc(d.cita) + '”</p>' : "") +
            parrafos.map((t) => '<p class="td-dedicatoria">' + personal(t) + "</p>").join("") +
            (d.porque ? '<p class="td-porque">' + personal(d.porque) + "</p>" : "") +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "galleta": {
        const mitad = (l) => '<svg viewBox="0 0 200 130" aria-hidden="true">' +
          '<defs><linearGradient id="gGalleta' + l + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#f7d996"/><stop offset=".6" stop-color="#e3a84e"/><stop offset="1" stop-color="#c2802f"/></linearGradient></defs>' +
          '<path d="M8 104 C 6 44, 58 8, 100 8 C 142 8, 194 44, 192 104 C 176 114, 150 108, 134 94 C 122 84, 110 84, 100 100 C 90 84, 78 84, 66 94 C 50 108, 24 114, 8 104 Z" fill="url(#gGalleta' + l + ')"/>' +
          '<path d="M66 94 C 74 74, 90 70, 100 100 C 110 70, 126 74, 134 94 C 122 86, 110 86, 100 100 C 90 86, 78 86, 66 94 Z" fill="#b8762a" opacity=".55"/>' +
          '<path d="M100 98 C 97 72, 99 44, 100 16" fill="none" stroke="#b8762a" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>' +
          '<path d="M40 50 C 55 30, 75 20, 92 18" fill="none" stroke="#fff4d6" stroke-width="5" stroke-linecap="round" opacity=".6"/>' +
          '</svg>';
        const conNumero = (d.frases || []).some((f) => f && f.numero) || d.numero !== undefined;
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="galleta-escena">' +
            '<div class="galleta-plato"></div>' +
            '<div class="galleta-migas"></div>' +
            '<div class="galleta-papel" aria-live="polite"><p class="galleta-frase"></p></div>' +
            '<button type="button" class="galleta" aria-label="Romper la galleta">' +
              '<span class="galleta-mitad izq">' + mitad("I") + "</span>" +
              '<span class="galleta-mitad der">' + mitad("D") + "</span>" +
            "</button>" +
          "</div>" +
          '<p class="galleta-pista">Toca la galleta para romperla</p>' +
          '<div class="galleta-despues">' +
            (conNumero ? '<p class="galleta-numero">Tu número de la suerte: <strong></strong><span></span></p>' : "") +
            '<button type="button" class="boton galleta-otra">Abrir otra galleta</button>' +
            '<p class="galleta-cuenta"></p>' +
            '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>" +
          "</div>";
        break;
      }
      case "album": {
        const f = d.fecha ? new Date(d.fecha + "T12:00:00") : null;
        const fechaOk = f && !isNaN(f);
        const fechaTxt = fechaOk ? f.getDate() + " de " + MESES[f.getMonth()] + " de " + f.getFullYear() : "Fecha por completar";
        const dias = fechaOk ? diasEntre(f, hoy()) : 0;
        const parrafos = String(d.recuerdo || "").split(/\n\s*\n/).filter(Boolean);
        html += '<h2 class="m-titulo m-titulo-script" id="modal-titulo">' + personal(d.titulo) + "</h2>" +
          '<div class="album">' +
            '<div class="album-pila"><div class="album-fondo f1"></div><div class="album-fondo f2"></div></div>' +
            '<div class="album-controles">' +
              '<button type="button" class="album-flecha" data-album="-1" aria-label="Foto anterior">&#8249;</button>' +
              '<span class="album-cuenta"></span>' +
              '<button type="button" class="album-flecha" data-album="1" aria-label="Foto siguiente">&#8250;</button>' +
            "</div>" +
            '<p class="album-pista">Desliza o toca la foto para ver la siguiente</p>' +
          "</div>" +
          '<p class="album-mensaje" aria-live="polite"></p>' +
          (fechaOk || d.lugar ? '<div class="album-datos">' +
            (fechaOk ? '<span class="album-dato">' + ICONOS.calendario + esc(fechaTxt) + "</span>" : "") +
            (d.lugar ? '<span class="album-dato">' + ICONOS.lugar + esc(d.lugar) + "</span>" : "") +
          "</div>" : "") +
          (fechaOk && dias > 0 ? '<p class="album-contador">Desde ese día han pasado <strong>' + dias.toLocaleString("es") + "</strong> días</p>" : "") +
          (parrafos.length ? '<div class="album-recuerdo">' + parrafos.map((t) => "<p>" + personal(t) + "</p>").join("") + "</div>" : "") +
          '<p class="m-firma">' + personal(d.firma || "Con amor, {remitente}") + "</p>";
        break;
      }
      case "versiculo":
        html += '<h2 class="m-titulo" id="modal-titulo">' + esc(d.titulo) + "</h2>" +
          '<p class="m-texto m-versiculo">' + esc(d.texto) + "</p>" +
          '<p class="m-cita">' + esc(d.cita) + "</p>" +
          (d.nota ? '<p class="m-nota">' + esc(d.nota) + "</p>" : "");
        break;
      case "foto":
        html += '<div class="m-polaroid">' +
          (d.imagen ? '<img src="' + esc(d.imagen) + '" alt="' + esc(d.titulo) + '">'
                    : '<div class="m-foto-vacia">Nuestra foto</div>') + "</div>" +
          '<h2 class="m-titulo" id="modal-titulo">' + esc(d.titulo) + "</h2>" +
          '<p class="m-texto">' + esc(d.texto) + "</p>";
        break;
      case "carta":
        html += icono + '<h2 class="m-titulo" id="modal-titulo">' + esc(d.titulo) + "</h2>" +
          '<p class="m-texto m-carta">' + esc(d.texto) + "</p>" +
          '<p class="m-firma">Con amor, ' + esc(CONFIG.remitente) + "</p>";
        break;
      case "juego":
        html += icono + '<h2 class="m-titulo" id="modal-titulo">' + esc(d.titulo) + "</h2>" +
          '<p class="m-texto">' + esc(d.texto) + "</p>";
        break;
      default:
        html += icono + '<h2 class="m-titulo" id="modal-titulo">' + esc(d.titulo) + "</h2>" +
          '<p class="m-texto">' + esc(d.texto) + "</p>" +
          (d.firma ? '<p class="m-firma">' + esc(d.firma) + "</p>" : "");
    }
    if (d.musica) {
      html = html.replace("</p>", "</p>" + '<button class="m-musica sonando" type="button" aria-label="Pausar o reanudar la canción">' +
        '<span class="m-musica-barras"><i></i><i></i><i></i></span><span class="m-musica-txt">Nuestra canción</span></button>');
    }
    $("#modal-contenido").innerHTML = html;
    const bm = $(".m-musica");
    if (bm) {
      Musica.alCambiar = (sonando) => bm.classList.toggle("sonando", sonando);
      Musica.alCambiar(Musica.sonando());
      bm.addEventListener("click", () => Musica.alternar());
    }
    $(".modal-tarjeta").className = "modal-tarjeta tipo-" + (d.tipo || "frase");
    $$("[data-cerrar-modal]").forEach((b) => b.addEventListener("click", cerrarModal));
    if (d.tipo === "album") iniciarAlbum(d.fotos || []);
    if (d.tipo === "galleta") iniciarGalleta(d.frases || [], d);
    if (d.tipo === "cancion") iniciarTocadiscos(d);
    if (d.tipo === "vale") iniciarVale(d);
    if (d.tipo === "espejo") iniciarEspejo();
    if (d.tipo === "trivia") iniciarTrivia(d);
    if (d.tipo === "frasco") iniciarFrasco(d);
    if (d.tipo === "arbol") iniciarArbol(d);
    if (d.tipo === "memoria") iniciarMemoria(d);
    if (d.tipo === "camara") iniciarCamara();
    if (d.tipo === "pergamino") iniciarPergamino(d);
    if (d.tipo === "corona") iniciarCorona(d);
    if (d.tipo === "cumple") iniciarCumple(d);
    if (d.tipo === "raspa") iniciarRaspa(d);
    if (d.tipo === "mapa") iniciarMapa(d);
    if (d.tipo === "playlist") iniciarPlaylist(d);
    if (d.tipo === "diario") iniciarDiario(d);
    if (d.tipo === "trineo") iniciarTrineo(d);
    if (d.tipo === "adviento") iniciarAdviento(d);
    if (d.tipo === "solsticio") iniciarSolsticio(d);
    if (d.tipo === "puzzle") iniciarPuzzle(d);
    if (d.tipo === "sopa") iniciarSopa(d);
    if (d.tipo === "nochebuena") iniciarNochebuena(d);
    if (d.tipo === "navidad") iniciarNavidad(d);
    if (d.tipo === "historia") iniciarHistoria(d);
    if (d.tipo === "cordon") iniciarCordon(d);
    if (d.tipo === "meamas") iniciarMeAmas(d);
    if (d.tipo === "reina") iniciarReina(d);
    if (d.tipo === "farolitos") iniciarFarolitos(d);
    if (d.tipo === "anionuevo") iniciarAnioNuevo(d);
    if (d.tipo === "bienvenida") {
      setTimeout(() => {
        const r = $(".m-sello").getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 22, ["❤︎", "✦", "✧"]);
      }, 450);
    }
    const m = $("#modal");
    m.hidden = false;
    $(".modal-cerrar").focus({ preventScroll: true });
  }
  function cerrarModal() { const estabaAbierto = !$("#modal").hidden; $("#modal").hidden = true; Musica.parar(); if (estabaAbierto) Portada.reanudar(); if (window.__pararMic) window.__pararMic(); if (window.__alCerrar) { window.__alCerrar(); window.__alCerrar = null; } }

  const personal_ = (t) => String(t || "")
    .replace(/\{nombre\}/g, CONFIG.nombre).replace(/\{remitente\}/g, CONFIG.remitente);

  /* ---------- Cumpleaños ---------- */
  function confeti(n = 70) {
    const cols = ["#e8546b", "#f2a541", "#7fc8f8", "#b57edc", "#7ed6a5", "#ffd166", "#ff8fb3"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i");
      c.className = "cp-confeti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = cols[i % cols.length];
      c.style.animationDuration = 2.4 + Math.random() * 2 + "s";
      c.style.animationDelay = Math.random() * .6 + "s";
      c.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
      document.body.appendChild(c);
      setTimeout(() => c.parentNode && c.parentNode.removeChild(c), 5200);
    }
  }
  function iniciarCumple(d) {
    const pastel = $(".cp-pastel");
    if (!pastel) return;
    const tarjeta = $(".modal-tarjeta"), velasBox = $(".cp-velas"), N = d.edad || 22;
    // velitas en dos filas
    const fila1 = Math.ceil(N / 2);
    velasBox.innerHTML = Array.from({ length: N }, (_, i) => {
      const f = i < fila1 ? 0 : 1, idx = f ? i - fila1 : i, tot = f ? N - fila1 : fila1;
      const x = 8 + (84 * (idx + (f ? .5 : 0))) / (fila1 - (f ? 0 : 1) || 1);
      return '<span class="cp-vela" style="left:' + Math.min(x, 92).toFixed(1) + "%;--f:" + f + ";--k:" + (i % 7) + '"><i></i></span>';
    }).join("");
    const velas = [...velasBox.querySelectorAll(".cp-vela")];
    let apagadas = 0, fiesta = false;
    function apagar(v) {
      if (v.classList.contains("off")) return;
      v.classList.add("off"); apagadas++;
      if (apagadas === velas.length) celebrar();
    }
    function cerca(x, y) {
      velas.forEach((v) => {
        if (v.classList.contains("off")) return;
        const r = v.getBoundingClientRect();
        if (Math.abs(x - (r.left + r.width / 2)) < 16 && y > r.top - 26 && y < r.bottom + 10) apagar(v);
      });
    }
    let soplando = false;
    pastel.addEventListener("pointerdown", (e) => { soplando = true; cerca(e.clientX, e.clientY); });
    pastel.addEventListener("pointermove", (e) => { if (soplando || e.pointerType === "mouse") cerca(e.clientX, e.clientY); });
    window.addEventListener("pointerup", () => { soplando = false; });
    // micrófono
    let stream = null, ctx = null, raf = 0, micPauso = false;
    function pararMic() {
      cancelAnimationFrame(raf);
      if (stream) stream.getTracks().forEach((t) => t.stop());
      if (ctx) ctx.close().catch(() => {});
      stream = null; ctx = null; window.__pararMic = null;
      if (micPauso && Musica.audio && !Musica.sonando()) Musica.alternar();
      micPauso = false;
    }
    $(".cp-mic").addEventListener("click", async () => {
      const b = $(".cp-mic");
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) { b.textContent = "No pude usar el micrófono, sopla con tu dedito 😊"; b.disabled = true; return; }
      window.__pararMic = pararMic;
      if (Musica.sonando()) { micPauso = true; Musica.alternar(); }
      b.textContent = "🎤 ¡Sopla fuerte, mi amor!"; b.classList.add("escuchando");
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const an = ctx.createAnalyser(); an.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      let t0 = 0;
      const loop = (t) => {
        an.getByteTimeDomainData(buf);
        let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; }
        const rms = Math.sqrt(s / buf.length);
        if (rms > .1 && t - t0 > 70) { t0 = t; const v = velas.find((x) => !x.classList.contains("off")); if (v) apagar(v); }
        if (apagadas < velas.length) raf = requestAnimationFrame(loop); else pararMic();
      };
      raf = requestAnimationFrame(loop);
    });
    function celebrar() {
      if (fiesta) return; fiesta = true;
      pararMic();
      tarjeta.classList.add("cp-sopladas");
      $(".cp-deseo").textContent = "¡Que se cumpla tu deseo, mi amorcito! ✨";
      confeti();
      const r = pastel.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 30, 30, ["✦", "✧", "❤︎", "🎉"]);
      setTimeout(() => {
        $(".cp-fiesta").hidden = false;
        $(".cp-fiesta").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 1500);
    }
    // globos
    const G = d.globos || [], visor = $(".cp-visor");
    let reventados = 0;
    function mostrar(k) {
      const g = G[k];
      visor.hidden = false;
      $(".cp-visor-media").innerHTML = g.video
        ? '<video src="' + esc(g.video) + '" muted loop playsinline autoplay></video>'
        : '<img src="' + esc(g.foto) + '" alt="">';
      const v = $(".cp-visor-media video"); if (v) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      $(".cp-visor-txt").textContent = personal_(g.deseo);
      visor.classList.remove("cp-entra"); void visor.offsetWidth; visor.classList.add("cp-entra");
      setTimeout(() => visor.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
    }
    $$(".cp-globo").forEach((b) => b.addEventListener("click", () => {
      const k = +b.dataset.k;
      if (b.classList.contains("pum")) { mostrar(k); return; }
      b.classList.add("pum");
      const r = b.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 3, 14, ["✦", "❤︎", "✧"]);
      setTimeout(() => {
        b.innerHTML = G[k].video ? '<span class="cp-mini cp-mini-video">▶</span>' : '<span class="cp-mini" style="background-image:url(\'' + G[k].foto + '\')"></span>';
      }, 260);
      mostrar(k);
      reventados++;
      $(".cp-quedan").textContent = reventados < G.length ? "Quedan " + (G.length - reventados) + " globitos 🎈" : "¡Los reventaste todos! 🥳";
      if (reventados === G.length) setTimeout(() => {
        $(".cp-final").hidden = false;
        confeti(40);
        $(".cp-final").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 2200);
    }));
    // carta + vales
    $(".cp-abrir").addEventListener("click", () => {
      $(".cp-abrir").hidden = true;
      $(".cp-carta").hidden = false; $(".cp-vales").hidden = false;
      const r = $(".cp-carta").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 30, 22, ["❤︎", "✦", "♡"]);
    });
    const clave = PREFIJO + "-vales-" + d.dia;
    let canj = [];
    try { canj = JSON.parse(localStorage.getItem(clave) || "[]"); } catch (e) {}
    function pintarVale(el, animar) {
      el.classList.add("canjeado"); if (animar) el.classList.add("sellando");
      el.querySelector(".cp-canjear").textContent = "Canjeado ❤";
    }
    $$(".cp-vale").forEach((el) => {
      const k = +el.dataset.k;
      if (canj.includes(k)) pintarVale(el, false);
      el.querySelector(".cp-canjear").addEventListener("click", () => {
        const txt = personal_(d.vales[k].texto);
        if (!canj.includes(k)) {
          canj.push(k);
          try { localStorage.setItem(clave, JSON.stringify(canj)); } catch (e) {}
          pintarVale(el, true);
          const r = el.getBoundingClientRect();
          chispas(r.left + r.width / 2, r.top + r.height / 2, 14, ["❤︎", "✦"]);
        }
        const msj = "¡Amorcito! 🎂 Quiero canjear mi vale de cumpleaños:\n\n" + (d.vales[k].icono || "🎁") + " " + txt + "\n\nTe espero 💕 " + CONFIG.nombre;
        if (numWA()) setTimeout(() => abrirWhatsApp(msj), 500); else avisar("¡Vale canjeado! 💕");
      });
    });
  }

  /* ---------- Corona de joyas ---------- */
  function iniciarCorona(d) {
    const tarjeta = $(".modal-tarjeta"), J = d.joyas || [];
    const joyas = $$(".cr-joya");
    if (!joyas.length) return;
    let encendidas = 0;
    const tj = $(".cr-tarjeta");
    function encender(g) {
      if (g.classList.contains("on") || tarjeta.classList.contains("cr-completa")) return;
      const k = +g.dataset.k, j = J[k];
      g.classList.add("on");
      encendidas++;
      const r = g.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 12, ["✦", "✧", "❤︎"]);
      tj.hidden = false;
      tj.style.setProperty("--jc", j.color);
      $(".cr-verso").textContent = "«" + personal_(j.verso) + "»";
      $(".cr-cita").textContent = j.cita || "";
      $(".cr-texto").textContent = personal_(j.texto);
      tj.classList.remove("cr-entra"); void tj.offsetWidth; tj.classList.add("cr-entra");
      $(".cr-cuenta").textContent = encendidas < J.length ? encendidas + " de " + J.length + " joyitas" : "¡Encendiste todas! ✨";
      if (encendidas === J.length) setTimeout(coronar, 2600);
    }
    function coronar() {
      tarjeta.classList.add("cr-completa");
      setTimeout(() => {
        const m = $(".cr-marco").getBoundingClientRect();
        chispas(m.left + m.width / 2, m.top + 20, 36, ["✦", "✧", "❤︎", "👑"]);
        const f = $(".cr-final"); f.hidden = false;
        setTimeout(() => f.scrollIntoView({ behavior: "smooth", block: "start" }), 1400);
      }, 1100);
    }
    joyas.forEach((g) => {
      g.addEventListener("click", () => encender(g));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); encender(g); } });
    });
  }

  /* ---------- Pergamino / carta ---------- */
  function iniciarPergamino(d) {
    const tarjeta = $(".modal-tarjeta"), lazo = $(".pg-lazo");
    if (!lazo) return;
    const saludo = $(".pg-saludo"), texto = personal_(d.saludo || "");
    const parrafos = $$(".pg-p");
    let abierta = false;
    function escribir(i) {
      saludo.textContent = texto.slice(0, i);
      if (i < texto.length) setTimeout(() => escribir(i + 1), 85);
      else { saludo.classList.add("listo"); observar(); }
    }
    function observar() {
      const zona = tarjeta;
      const ver = (p) => p.classList.add("pg-ve");
      if (!("IntersectionObserver" in window)) { parrafos.forEach(ver); return; }
      const io = new IntersectionObserver((ents) => ents.forEach((e) => {
        if (e.isIntersecting) { const n = +e.target.dataset.i; parrafos.forEach((p, k) => { if (k <= n) { ver(p); io.unobserve(p); } }); }
      }), { root: zona, threshold: 0.15 });
      parrafos.forEach((p) => io.observe(p));
      const fin = $(".pg-final");
      const io2 = new IntersectionObserver((ents) => ents.forEach((e) => {
        if (e.isIntersecting) {
          fin.classList.add("pg-ve"); io2.disconnect(); parrafos.forEach(ver);
          setTimeout(() => { const r = $(".pg-sello").getBoundingClientRect(); chispas(r.left + r.width / 2, r.top + r.height / 2, 26, ["❤︎", "✦", "♡"]); }, 700);
        }
      }), { root: zona, threshold: 0.5 });
      io2.observe(fin);
    }
    function petalos() {
      const pg = $(".pg");
      for (let k = 0; k < 14; k++) {
        const s = document.createElement("span");
        s.className = "pg-petalo";
        s.style.left = Math.random() * 100 + "%";
        s.style.animationDelay = (Math.random() * 6) + "s";
        s.style.animationDuration = (7 + Math.random() * 5) + "s";
        pg.appendChild(s);
      }
    }
    lazo.addEventListener("click", () => {
      if (abierta) return;
      abierta = true;
      tarjeta.classList.add("pg-abierta");
      $(".pg-toca").textContent = "Léela despacito, mi amor 💌";
      petalos();
      setTimeout(() => escribir(1), 1300);
    });
  }

  /* ---------- Cámara instantánea ---------- */
  function iniciarCamara() {
    const tarjeta = $(".modal-tarjeta"), boton = $(".cam-disparo"), cam = $(".cam");
    if (!boton) return;
    const video = $(".cam-imagen video"), voltear = $(".cam-voltear"), foto = $(".cam-foto");
    let tomada = false;
    function disparar() {
      if (tomada) return;
      tomada = true;
      boton.classList.add("pulsado");
      cam.classList.add("cam-dispara");
      const fl = document.createElement("div");
      fl.className = "cam-flash"; document.body.appendChild(fl);
      setTimeout(() => fl.parentNode && fl.parentNode.removeChild(fl), 900);
      try { video.currentTime = 0; const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {}
      setTimeout(() => {
        tarjeta.classList.add("cam-sale");
        $(".cam-toca").textContent = "Espera… se está revelando ✨";
      }, 500);
      setTimeout(() => {
        $(".cam-toca").textContent = "¡Mírate, qué hermosa! 💕";
        voltear.hidden = false;
        const r = foto.getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 3, 22, ["✦", "✧", "❤︎"]);
      }, 4200);
    }
    foto.addEventListener("animationend", (e) => { if (e.target === foto) foto.classList.add("ya"); });
    boton.addEventListener("click", disparar);
    $(".cam-cuerpo").addEventListener("click", disparar);
    voltear.addEventListener("click", () => {
      const v = foto.classList.toggle("volteada");
      voltear.textContent = v ? "Ver el video otra vez ↻" : "Voltear la foto ↻";
      if (v) setTimeout(() => foto.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
    });
  }

  /* ---------- Juego de memoria ---------- */
  function iniciarMemoria(d) {
    const tablero = $(".mm-tablero");
    if (!tablero) return;
    const P = d.pares || [];
    let abiertas = [], bloqueado = false, intentos = 0, parejas = 0, inicio = 0, reloj = null;
    const fmt = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    function tic() { $(".mm-tiempo").textContent = fmt(Math.floor((Date.now() - inicio) / 1000)); }
    function repartir() {
      const cartas = P.flatMap((p, k) => [k, k]);
      for (let i = cartas.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cartas[i], cartas[j]] = [cartas[j], cartas[i]]; }
      tablero.innerHTML = cartas.map((k, i) =>
        '<button type="button" class="mm-carta" data-k="' + k + '" style="--i:' + i + '" aria-label="Carta">' +
          '<span class="mm-cara mm-dorso">' + ICONOS.corazon + "</span>" +
          '<span class="mm-cara mm-frente"><img src="' + esc(P[k].foto) + '" alt=""></span>' +
        "</button>").join("");
      abiertas = []; bloqueado = false; intentos = 0; parejas = 0; inicio = 0;
      clearInterval(reloj); reloj = null;
      $(".mm-intentos").textContent = "0"; $(".mm-parejas").textContent = "0/" + P.length; $(".mm-tiempo").textContent = "0:00";
      $(".mm-msg").textContent = ""; $(".mm-msg").className = "mm-msg";
      $(".mm-final").hidden = true;
      tablero.querySelectorAll(".mm-carta").forEach((c) => c.addEventListener("click", () => voltear(c)));
    }
    function voltear(c) {
      if (bloqueado || c.classList.contains("abierta") || c.classList.contains("hecha")) return;
      if (!inicio) { inicio = Date.now(); reloj = setInterval(tic, 1000); }
      c.classList.add("abierta");
      abiertas.push(c);
      if (abiertas.length < 2) return;
      intentos++; $(".mm-intentos").textContent = intentos;
      const [a, b] = abiertas;
      if (a.dataset.k === b.dataset.k) {
        abiertas = [];
        setTimeout(() => {
          a.classList.add("hecha"); b.classList.add("hecha");
          parejas++; $(".mm-parejas").textContent = parejas + "/" + P.length;
          const m = $(".mm-msg");
          m.textContent = personal_(P[+a.dataset.k].mensaje);
          m.className = "mm-msg"; void m.offsetWidth; m.className = "mm-msg mm-msg-ve";
          const r = b.getBoundingClientRect();
          chispas(r.left + r.width / 2, r.top + r.height / 2, 14, ["❤︎", "✦", "♡"]);
          if (parejas === P.length) terminar();
        }, 450);
      } else {
        bloqueado = true;
        setTimeout(() => { a.classList.add("mm-no"); b.classList.add("mm-no"); }, 500);
        setTimeout(() => {
          a.classList.remove("abierta", "mm-no"); b.classList.remove("abierta", "mm-no");
          abiertas = []; bloqueado = false;
        }, 1100);
      }
    }
    function terminar() {
      clearInterval(reloj); tic();
      const seg = Math.floor((Date.now() - inicio) / 1000);
      setTimeout(() => {
        const f = $(".mm-final");
        $(".mm-final-stats").textContent = "Lo hiciste en " + intentos + " intentos y " + fmt(seg) + " minutos";
        f.hidden = false;
        f.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          const r = f.getBoundingClientRect();
          chispas(r.left + r.width / 2, r.top + 30, 36, ["❤︎", "✦", "✧", "♡"]);
        }, 500);
      }, 2200);
    }
    $(".mm-otra").addEventListener("click", () => { repartir(); $(".modal-tarjeta").scrollTo({ top: 0, behavior: "smooth" }); });
    repartir();
  }

  /* ---------- WhatsApp (compartido) ---------- */
  const numWA = () => String(CONFIG.whatsapp || "").replace(/\D/g, "");
  const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function abrirWhatsApp(msj) {
    const num = numWA(), txt = encodeURIComponent(msj);
    if (!num) return;
    const web = "https://api.whatsapp.com/send?phone=" + num + "&text=" + txt;
    if (esMovil) {
      // Abre directo la app de WhatsApp; si no responde, usa la página oficial.
      let salio = false;
      const alSalir = () => { salio = true; };
      document.addEventListener("visibilitychange", alSalir, { once: true });
      window.addEventListener("pagehide", alSalir, { once: true });
      location.href = "whatsapp://send?phone=" + num + "&text=" + txt;
      setTimeout(() => { if (!salio && !document.hidden) location.href = web; }, 1600);
    } else {
      const w = window.open("https://web.whatsapp.com/send?phone=" + num + "&text=" + txt, "_blank");
      if (!w) location.href = web;
    }
  }
  function copiar(txt) {
    const ok = () => avisar("¡Mensaje copiado! Pégalo en WhatsApp 💌");
    const viejo = () => {
      const t = document.createElement("textarea");
      t.value = txt; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); ok(); } catch (e) { avisar("No se pudo copiar 😅"); }
      document.body.removeChild(t);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, viejo);
    else viejo();
  }

  /* ---------- Árbol para decorar + plan ---------- */
  function iniciarArbol(d) {
    const raiz = $(".arbol");
    if (!raiz) return;
    const tarjeta = $(".modal-tarjeta"), clave = PREFIJO + "-plan-" + d.dia;
    const SLOTS = [[90, 70], [116, 80], [76, 112], [124, 120], [100, 132], [64, 172], [102, 180], [138, 168]];
    const ADORNOS = ["bola vino", "bola oro", "🎀", "bola rosa", "🔔", "🍭", "bola pino", "⛄"];
    const luces = $(".ar-luces"), lineas = [[72, 64, 128, 80, 6], [58, 106, 142, 126, 8], [44, 158, 156, 182, 10]];
    const colL = ["#ffd56b", "#ff7a8a", "#8fd3ff", "#b8f28a", "#ffb36b"];
    let svgL = "", n = 0;
    lineas.forEach(([x1, y1, x2, y2, c]) => {
      for (let k = 0; k < c; k++) {
        const t = k / (c - 1), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 6;
        svgL += '<circle class="ar-luz" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.2" style="--c:' + colL[n % colL.length] + ";--k:" + (n % 5) + '"/>';
        n++;
      }
    });
    luces.innerHTML = svgL;
    const slots = $(".ar-slots"), bandeja = $(".ar-bandeja");
    const dibujo = (a) => a.startsWith("bola") ? '<i class="ar-bola ' + a.split(" ")[1] + '"></i>' : "<b>" + a + "</b>";
    slots.innerHTML = SLOTS.map(([x, y]) => '<span class="ar-slot" style="left:' + (x / 2) + "%;top:" + (y / 2.4) + '%"></span>').join("");
    bandeja.innerHTML = ADORNOS.map((a, k) => '<button type="button" class="ar-adorno" data-k="' + k + '" aria-label="Colgar adorno">' + dibujo(a) + "</button>").join("");
    let puestos = 0;
    const slotEls = slots.querySelectorAll(".ar-slot");
    function encender(animar) {
      tarjeta.classList.add("ar-encendido");
      bandeja.hidden = true;
      $(".ar-intro").textContent = "¡Quedó precioso! Mira lo que colgó del árbol 👇";
      const t = $(".ar-tarjeta"); t.hidden = false;
      if (!animar) { t.classList.add("ar-sin-anim"); return; }
      const r = $(".ar-estrella").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["✦", "✧", "❄︎", "❤︎"]);
      setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "start" }), 1400);
    }
    bandeja.querySelectorAll(".ar-adorno").forEach((b) => b.addEventListener("click", () => {
      if (b.disabled) return;
      const destino = slotEls[puestos++];
      b.disabled = true;
      const de = b.getBoundingClientRect(), a = destino.getBoundingClientRect();
      const el = document.createElement("span");
      el.className = "ar-colgado"; el.innerHTML = b.innerHTML;
      destino.appendChild(el);
      const r2 = el.getBoundingClientRect();
      el.style.transform = "translate(" + (de.left + de.width / 2 - r2.left - r2.width / 2) + "px," + (de.top + de.height / 2 - r2.top - r2.height / 2) + "px) scale(1.2)";
      void el.offsetWidth;
      el.classList.add("ar-vuela"); el.style.transform = "";
      b.classList.add("ar-usado");
      setTimeout(() => chispas(a.left + a.width / 2, a.top + a.height / 2, 6, ["✦", "✧"]), 550);
      if (puestos === SLOTS.length) setTimeout(() => encender(true), 900);
    }));
    // formulario
    const elegidos = new Set();
    const otra = $(".ar-otra");
    $$(".ar-op").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.k;
      if (elegidos.has(k)) elegidos.delete(k); else elegidos.add(k);
      b.classList.toggle("activa", elegidos.has(k));
      if (k === "otra") { otra.hidden = !elegidos.has("otra"); if (!otra.hidden) otra.focus(); }
    }));
    function textoFecha(f) {
      if (!f) return "";
      const x = new Date(f + "T12:00:00");
      return isNaN(x) ? f : x.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
    }
    function textoHora(h) {
      if (!h) return "";
      let [hh, mm] = h.split(":").map(Number);
      const suf = hh >= 12 ? "p. m." : "a. m.";
      hh = hh % 12 || 12;
      return hh + ":" + String(mm).padStart(2, "0") + " " + suf;
    }
    function resumen(p) {
      return '<p class="ar-sello">¡Plan elegido! 💌</p><ul>' + p.planes.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
        "<p>📅 " + esc(textoFecha(p.fecha)) + (p.hora ? " · 🕓 " + esc(textoHora(p.hora)) : "") + "</p>" +
        (numWA() ? '<div class="ar-ayuda"><p>¿No se abrió WhatsApp?</p>' +
          '<button type="button" class="ar-reabrir">Abrir WhatsApp otra vez</button>' +
          '<button type="button" class="ar-copiar">Copiar mensaje</button></div>' : "") +
        '<button type="button" class="ar-cambiar">Cambiar mi elección</button>';
    }
    function mensaje(p) {
      return "¡Amorcito! 🎄 Ya decoré el arbolito y elegí nuestro plan navideño:\n\n" +
        p.planes.map((t) => "✨ " + t).join("\n") +
        "\n\n📅 " + textoFecha(p.fecha) + (p.hora ? "\n🕓 " + textoHora(p.hora) : "") +
        "\n\nTe espero 💕 " + CONFIG.nombre;
    }
    function mostrarElegido(p) {
      const e = $(".ar-elegido");
      e.innerHTML = resumen(p); e.hidden = false;
      $(".ar-form").hidden = true;
      e.querySelector(".ar-cambiar").addEventListener("click", () => { e.hidden = true; $(".ar-form").hidden = false; });
      const re = e.querySelector(".ar-reabrir"), co = e.querySelector(".ar-copiar");
      if (re) re.addEventListener("click", () => abrirWhatsApp(mensaje(p)));
      if (co) co.addEventListener("click", () => copiar(mensaje(p)));
    }
    $(".ar-enviar").addEventListener("click", () => {
      const planes = [...elegidos].filter((k) => k !== "otra").map((k) => personal_(d.opciones[+k].texto));
      const idea = otra.value.trim();
      if (elegidos.has("otra") && idea) planes.push(idea);
      const fecha = $(".ar-fecha").value, hora = $(".ar-hora").value;
      if (!planes.length) { avisar("Elige al menos un plan, amorcito 🎄"); return; }
      if (!fecha) { avisar("¿Qué día quieres? Elige una fecha 📅"); return; }
      const p = { planes, fecha, hora };
      try { localStorage.setItem(clave, JSON.stringify(p)); } catch (e) {}
      mostrarElegido(p);
      const r = $(".ar-elegido").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 20, 24, ["❤︎", "✦", "♡"]);
      if (numWA()) abrirWhatsApp(mensaje(p));
      else avisar("¡Plan guardado! 💌");
    });
    // estado guardado
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(clave) || "null"); } catch (e) {}
    if (guardado && guardado.planes) {
      bandeja.querySelectorAll(".ar-adorno").forEach((b, k) => {
        const el = document.createElement("span");
        el.className = "ar-colgado"; el.innerHTML = b.innerHTML; slotEls[k].appendChild(el);
      });
      puestos = SLOTS.length;
      encender(false);
      mostrarElegido(guardado);
    }
  }

  /* ---------- Frasco de razones ---------- */
  function iniciarFrasco(d) {
    const R = d.razones || [], frasco = $(".frasco"), cont = $(".frasco-corazones");
    if (!frasco) return;
    const colores = ["#8e1b2c", "#e7a3a6", "#d9b86c", "#c95a6a", "#f2cfc4", "#b8324a"];
    const porFila = 5, tam = 30;
    cont.innerHTML = R.map((_, k) => {
      const fila = Math.floor(k / porFila), col = k % porFila;
      const x = 4 + col * 16 + (fila % 2 ? 7 : 0) + (Math.random() * 3 - 1.5);
      const y = fila * (tam - 8) + Math.random() * 4;
      const rot = Math.round(Math.random() * 70 - 35);
      return '<i class="fr-c" style="left:' + x + '%;bottom:' + (y + 6) + 'px;--r:' + rot + 'deg;color:' + colores[k % colores.length] + '">' + ICONOS.corazon + "</i>";
    }).join("");
    let i = 0, ocupado = false;
    const nota = $(".fr-nota"), lista = $(".fr-lista");
    frasco.addEventListener("click", () => {
      if (ocupado || i >= R.length) return;
      ocupado = true;
      const hs = cont.querySelectorAll(".fr-c:not(.fr-sale)");
      const h = hs[hs.length - 1];
      if (h) { h.classList.add("fr-sale"); setTimeout(() => h.remove(), 800); }
      frasco.classList.remove("fr-agita"); void frasco.offsetWidth; frasco.classList.add("fr-agita");
      const r = frasco.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 20, 12, ["❤︎", "✦", "♡"]);
      setTimeout(() => {
        const prev = $(".fr-nota-txt").textContent;
        if (prev) {
          const li = document.createElement("li");
          li.innerHTML = '<span>' + ICONOS.corazon + "</span>" + esc(prev);
          lista.insertBefore(li, lista.firstChild);
        }
        nota.hidden = false;
        $(".fr-nota-num").innerHTML = ICONOS.corazon + " Razón " + (i + 1) + " de " + R.length;
        $(".fr-nota-txt").textContent = personal_(R[i]);
        nota.classList.remove("fr-abre"); void nota.offsetWidth; nota.classList.add("fr-abre");
        i++;
        if (i >= R.length) {
          frasco.classList.add("fr-vacio");
          $(".fr-toca").textContent = "¡Las sacaste todas!";
          setTimeout(() => {
            $(".fr-final").hidden = false;
            const f = $(".fr-final").getBoundingClientRect();
            chispas(f.left + f.width / 2, f.top + 30, 30, ["❤︎", "✦", "✧", "♡"]);
          }, 1200);
        } else {
          $(".fr-toca").textContent = "Quedan " + (R.length - i) + " corazoncitos en el frasco";
        }
        ocupado = false;
      }, 450);
    });
  }

  /* ---------- Trivia ---------- */
  function iniciarTrivia(d) {
    const raiz = $(".trivia"), tarjeta = $(".modal-tarjeta");
    if (!raiz) return;
    const P = d.preguntas || [], fallos = d.fallos && d.fallos.length ? d.fallos : ["¿Segura? Inténtalo otra vez"];
    const q = (s) => raiz.querySelector(s);
    let i = 0, puntos = 0, primerIntento = true, nFallo = 0;
    const subir = () => { tarjeta.scrollTo({ top: 0, behavior: "smooth" }); };
    function mostrar() {
      const p = P[i], ok = [].concat(p.correcta);
      primerIntento = true;
      q(".tv-num").textContent = "Pregunta " + (i + 1) + " de " + P.length;
      q(".tv-puntos").innerHTML = ICONOS.corazon + " " + puntos;
      q(".tv-barra i").style.width = (i / P.length * 100) + "%";
      q(".tv-pregunta").textContent = personal_(p.pregunta);
      q(".tv-reaccion").textContent = ""; q(".tv-reaccion").className = "tv-reaccion";
      q(".tv-siguiente").hidden = true;
      const letras = "ABCD";
      q(".tv-opciones").innerHTML = p.opciones.map((o, k) =>
        '<button type="button" class="tv-op" data-k="' + k + '" style="--k:' + k + '"><span>' + letras[k] + "</span>" + esc(personal_(o)) + "</button>").join("");
      const t = q(".tv-tarjeta"); t.classList.remove("tv-entra"); void t.offsetWidth; t.classList.add("tv-entra");
      q(".tv-opciones").querySelectorAll(".tv-op").forEach((b) => b.addEventListener("click", () => {
        const k = +b.dataset.k, reac = q(".tv-reaccion");
        if (ok.includes(k)) {
          if (primerIntento) puntos++;
          b.classList.add("tv-bien");
          q(".tv-opciones").querySelectorAll(".tv-op").forEach((x) => { x.disabled = true; if (x !== b) x.classList.add("tv-apagada"); });
          reac.textContent = personal_(p.acierto || "¡Correcto!");
          reac.className = "tv-reaccion tv-reaccion-bien";
          q(".tv-puntos").innerHTML = ICONOS.corazon + " " + puntos;
          q(".tv-barra i").style.width = ((i + 1) / P.length * 100) + "%";
          const r = b.getBoundingClientRect();
          chispas(r.left + r.width / 2, r.top + r.height / 2, 18, ["❤︎", "✦", "♡"]);
          const s = q(".tv-siguiente");
          s.textContent = i + 1 < P.length ? "Siguiente pregunta" : "Ver mi resultado";
          s.hidden = false;
        } else {
          primerIntento = false;
          b.classList.add("tv-mal"); b.disabled = true;
          reac.textContent = fallos[nFallo++ % fallos.length];
          reac.className = "tv-reaccion tv-reaccion-mal";
        }
      }));
    }
    function final() {
      q(".tv-juego").hidden = true;
      const f = q(".tv-final"); f.hidden = false;
      const res = (d.resultados || []).slice().sort((x, y) => y.min - x.min).find((r) => puntos >= r.min) || { titulo: "", texto: "" };
      q(".tv-puntaje b").textContent = puntos;
      q(".tv-corazones").innerHTML = P.map((_, k) => '<i class="' + (k < puntos ? "lleno" : "") + '" style="--k:' + k + '">' + ICONOS.corazon + "</i>").join("");
      q(".tv-titulo-final").textContent = personal_(res.titulo);
      q(".tv-texto-final").textContent = personal_(res.texto);
      subir();
      setTimeout(() => {
        const r = q(".tv-puntaje").getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 34, ["❤︎", "✦", "✧", "♡"]);
      }, 400);
    }
    q(".tv-empezar").addEventListener("click", () => {
      q(".tv-inicio").hidden = true; q(".tv-juego").hidden = false; i = 0; puntos = 0; mostrar();
    });
    q(".tv-siguiente").addEventListener("click", () => {
      i++;
      if (i < P.length) { mostrar(); subir(); } else final();
    });
    q(".tv-otra").addEventListener("click", () => {
      q(".tv-final").hidden = true; q(".tv-juego").hidden = false; i = 0; puntos = 0; nFallo = 0; mostrar(); subir();
    });
  }

  /* ---------- Espejo empañado ---------- */
  function iniciarEspejo() {
    const tarjeta = $(".modal-tarjeta"), vidrio = $(".espejo-vidrio"), cv = $(".espejo-vaho");
    if (!vidrio || !cv) return;
    const ctx = cv.getContext("2d");
    let listo = false, dibujando = false, ultimo = null, ultimoChequeo = 0, w = 0, h = 0, dpr = 1;
    function pintarVaho() {
      const r = vidrio.getBoundingClientRect();
      if (!r.width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "rgba(236,240,246,.97)");
      g.addColorStop(.5, "rgba(214,222,232,.97)");
      g.addColorStop(1, "rgba(232,236,244,.97)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) {
        const x = Math.random() * w, y = Math.random() * h, rr = 20 + Math.random() * 60;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rr);
        rg.addColorStop(0, "rgba(255,255,255,.35)"); rg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = rg; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
      for (let i = 0; i < 70; i++) {
        const x = Math.random() * w, y = Math.random() * h, rr = .6 + Math.random() * 1.8;
        ctx.fillStyle = "rgba(255,255,255,.75)";
        ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "rgba(120,130,150,.55)";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = Math.round(w * .13) + 'px "Great Vibes", cursive';
      ctx.fillText("límpiame", w / 2, h * .46);
      ctx.font = Math.round(w * .09) + "px serif";
      ctx.fillText("\u2661", w / 2, h * .58);
    }
    function borrar(p) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(34, w * .17);
      ctx.shadowBlur = 14; ctx.shadowColor = "#000";
      ctx.strokeStyle = "#000";
      ctx.beginPath();
      ctx.moveTo((ultimo || p).x, (ultimo || p).y);
      ctx.lineTo(p.x + .01, p.y);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ultimo = p;
      const t = performance.now();
      if (t - ultimoChequeo > 200) { ultimoChequeo = t; if (limpio() > .52) revelar(); }
    }
    function limpio() {
      const datos = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let claros = 0, total = 0;
      for (let i = 3; i < datos.length; i += 4 * 23) { total++; if (datos[i] < 90) claros++; }
      return total ? claros / total : 0;
    }
    function pos(e) {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function revelar() {
      if (listo) return;
      listo = true;
      tarjeta.classList.add("espejo-limpio");
      const r = vidrio.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["✦", "✧", "❤︎"]);
      setTimeout(() => {
        const v = $(".espejo-despues");
        if (v) v.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 1600);
    }
    cv.addEventListener("pointerdown", (e) => {
      if (listo) return;
      dibujando = true; ultimo = null;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      borrar(pos(e));
    });
    cv.addEventListener("pointermove", (e) => { if (dibujando && !listo) borrar(pos(e)); });
    const fin = () => { dibujando = false; ultimo = null; };
    cv.addEventListener("pointerup", fin);
    cv.addEventListener("pointercancel", fin);
    vidrio.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revelar(); } });
    requestAnimationFrame(pintarVaho);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!listo && !ultimo) pintarVaho(); });
  }

  /* ---------- Día 31: Año Nuevo (uvas, cuenta regresiva real, fuegos) ---------- */
  function fuegosArtificiales(contenedor) {
    const cv = document.createElement("canvas");
    contenedor.appendChild(cv);
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    function medir() { W = cv.width = Math.round(contenedor.clientWidth * dpr); H = cv.height = Math.round(contenedor.clientHeight * dpr); }
    medir();
    window.addEventListener("resize", medir);
    const cohetes = [], parts = [], destellos = [];
    const G = 0.045 * dpr;
    const PALETAS = [[350, 95], [45, 100], [200, 95], [130, 85], [290, 90], [20, 100], [320, 95], [0, 0]];
    const rnd = (a, b) => a + Math.random() * (b - a);
    function lanzar(x, ty) {
      x = x == null ? rnd(W * 0.15, W * 0.85) : x;
      ty = ty == null ? rnd(H * 0.12, H * 0.42) : ty;
      const y0 = H + 10 * dpr;
      const vy = -Math.sqrt(2 * G * (y0 - ty));
      cohetes.push({ x, y: y0, px: x, py: y0, vx: rnd(-0.6, 0.6) * dpr, vy, ty, h: PALETAS[Math.floor(Math.random() * PALETAS.length)] });
    }
    function chispa(x, y, vx, vy, h, s, l, vida, caida, tam, arrastre, extra) {
      parts.push(Object.assign({ x, y, px: x, py: y, vx, vy, h, s, l, a: 1, vida, caida, tam, arrastre, parpadeo: Math.random() < 0.3 }, extra || {}));
    }
    function explotar(c) {
      const tipos = ["peonia", "peonia", "anillo", "sauce", "corazon", "crepitar", "doble"];
      const t = tipos[Math.floor(Math.random() * tipos.length)];
      const [h, s] = c.h, h2 = (h + rnd(30, 160)) % 360;
      const V = rnd(3.2, 4.6) * dpr;
      destellos.push({ x: c.x, y: c.y, r: 60 * dpr, a: 1 });
      if (t === "peonia" || t === "doble" || t === "crepitar") {
        const n = Math.round(rnd(90, 140));
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * Math.PI * 2, sp = V * Math.cbrt(Math.random());
          const hh = t === "doble" && i % 2 ? h2 : h;
          chispa(c.x, c.y, Math.cos(ang) * sp, Math.sin(ang) * sp, hh + rnd(-12, 12), s, rnd(55, 70), 1, rnd(0.008, 0.014), rnd(1.4, 2.4) * dpr, 0.975, t === "crepitar" ? { crepita: true } : null);
        }
      } else if (t === "anillo") {
        const n = 80, giro = Math.random() * Math.PI;
        for (let i = 0; i < n; i++) {
          const ang = (i / n) * Math.PI * 2;
          let vx = Math.cos(ang) * V, vy = Math.sin(ang) * V * 0.55;
          const c1 = Math.cos(giro), s1 = Math.sin(giro);
          chispa(c.x, c.y, vx * c1 - vy * s1, vx * s1 + vy * c1, h, s, 65, 1, 0.012, 2 * dpr, 0.975);
        }
        for (let i = 0; i < 30; i++) { const ang = Math.random() * 6.283, sp = V * 0.3 * Math.random(); chispa(c.x, c.y, Math.cos(ang) * sp, Math.sin(ang) * sp, h2, s, 70, 1, 0.02, 1.6 * dpr, 0.96); }
      } else if (t === "sauce") {
        const n = 110;
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * Math.PI * 2, sp = V * 0.85 * Math.sqrt(Math.random());
          chispa(c.x, c.y, Math.cos(ang) * sp, Math.sin(ang) * sp, rnd(38, 48), 100, rnd(55, 68), 1, rnd(0.0045, 0.007), rnd(1.2, 2) * dpr, 0.982, { sauce: true });
        }
      } else if (t === "corazon") {
        const n = 90, k = V / 17;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          chispa(c.x, c.y, hx * k, hy * k, 345 + rnd(-8, 8), 95, 66, 1, 0.011, 2.2 * dpr, 0.968);
        }
      }
    }
    let ultimo = 0, sig = 400, vivo = true, raf = 0;
    function cuadro(ts) {
      if (!vivo) return;
      raf = requestAnimationFrame(cuadro);
      if (ts - ultimo > sig) {
        ultimo = ts; sig = rnd(380, 950);
        lanzar();
        if (Math.random() < 0.28) { setTimeout(() => lanzar(), 140); setTimeout(() => lanzar(), 290); }
      }
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = destellos.length - 1; i >= 0; i--) {
        const f = destellos[i];
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, "rgba(255,240,210," + (0.55 * f.a) + ")"); g.addColorStop(1, "rgba(255,200,120,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        f.a -= 0.12; f.r *= 1.06;
        if (f.a <= 0) destellos.splice(i, 1);
      }
      for (let i = cohetes.length - 1; i >= 0; i--) {
        const c = cohetes[i];
        c.px = c.x; c.py = c.y;
        c.vy += G; c.vx *= 0.995;
        c.x += c.vx; c.y += c.vy;
        ctx.strokeStyle = "rgba(255,225,170,0.95)"; ctx.lineWidth = 2.2 * dpr;
        ctx.beginPath(); ctx.moveTo(c.px, c.py); ctx.lineTo(c.x, c.y); ctx.stroke();
        if (Math.random() < 0.9) chispa(c.x, c.y, rnd(-0.4, 0.4) * dpr, rnd(0.2, 1.2) * dpr, 35, 100, 60, 0.7, 0.04, 1.1 * dpr, 0.95);
        if (c.vy >= -0.4 * dpr || c.y <= c.ty) { explotar(c); cohetes.splice(i, 1); }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.px = p.x; p.py = p.y;
        p.vx *= p.arrastre; p.vy = p.vy * p.arrastre + G * (p.sauce ? 0.55 : 0.75);
        p.x += p.vx; p.y += p.vy;
        p.vida -= p.caida;
        if (p.vida <= 0) {
          if (p.crepita) for (let k = 0; k < 3; k++) chispa(p.x, p.y, rnd(-1, 1) * dpr, rnd(-1, 1) * dpr, 50, 30, 92, 0.5, 0.06, 1.2 * dpr, 0.9);
          parts.splice(i, 1); continue;
        }
        let al = Math.min(1, p.vida * 1.4);
        if (p.parpadeo && p.vida < 0.5) al *= Math.random() < 0.5 ? 0.2 : 1;
        const l = p.l + (1 - p.vida) * -10 + (p.vida > 0.85 ? 18 : 0);
        ctx.strokeStyle = "hsla(" + p.h + "," + p.s + "%," + l + "%," + al + ")";
        ctx.lineWidth = p.tam * (0.5 + p.vida * 0.6);
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
    }
    raf = requestAnimationFrame(cuadro);
    const tocar = (e) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
      lanzar(x, Math.min(y, H * 0.7));
    };
    cv.addEventListener("pointerdown", tocar);
    return { parar() { vivo = false; cancelAnimationFrame(raf); window.removeEventListener("resize", medir); cv.remove(); }, lanzar };
  }

  function iniciarAnioNuevo(d) {
    const sec = $(".an-uvas-sec");
    if (!sec) return;
    const W = d.deseos || [];
    const K = PREFIJO + "-anionuevo-" + d.dia;
    let est = { uvas: [], festejado: false };
    try { est = Object.assign(est, JSON.parse(localStorage.getItem(K) || "{}")); } catch (e) {}
    const guardar = () => { try { localStorage.setItem(K, JSON.stringify(est)); } catch (e) {} };
    const uvas = $$(".an-uva", sec);
    const objetivo = new Date(CONFIG.anio + 1, 0, 1, 0, 0, 0).getTime();
    let cancionFinal = null, timer = null, fuegos = null, capa = null;
    function prepararCancion() {
      if (cancionFinal || !d.musicaFinal) return;
      try {
        cancionFinal = new Audio(d.musicaFinal);
        cancionFinal.loop = true;
        cancionFinal.muted = true;
        const p = cancionFinal.play();
        const listo = () => { cancionFinal.pause(); cancionFinal.currentTime = 0; cancionFinal.muted = false; };
        if (p && p.then) p.then(listo, () => { cancionFinal.muted = false; }); else listo();
      } catch (e) { cancionFinal = null; }
    }
    function sonarFinal() {
      if (!d.musicaFinal) return;
      if (!cancionFinal) { cancionFinal = new Audio(d.musicaFinal); cancionFinal.loop = true; }
      const viejo = Musica.audio;
      if (viejo === cancionFinal) { if (cancionFinal.paused) cancionFinal.play().catch(() => {}); return; }
      if (viejo) { try { viejo.pause(); } catch (e) {} }
      clearInterval(Musica.fundido);
      Musica.audio = cancionFinal;
      cancionFinal.muted = false;
      try { cancionFinal.volume = 0.9; } catch (e) {}
      if (!cancionFinal.__oyente) {
        cancionFinal.__oyente = true;
        cancionFinal.addEventListener("play", () => Musica.alCambiar && Musica.alCambiar(true));
        cancionFinal.addEventListener("pause", () => Musica.alCambiar && Musica.alCambiar(false));
      }
      cancionFinal.currentTime = 0;
      const p = cancionFinal.play(); if (p && p.catch) p.catch(() => {});
    }
    function mostrarDeseo(i, anim) {
      const box = $(".an-deseo");
      box.innerHTML = '<p class="an-deseo-n">🍇 Uvita ' + (est.uvas.indexOf(i) + 1) + " de 12</p><p class=\"an-deseo-t\">" + esc(personal_(W[i] || "")) + "</p>";
      if (anim) { box.classList.remove("an-nuevo"); void box.offsetWidth; box.classList.add("an-nuevo"); }
    }
    const cuentaUvas = () => { $(".an-cuenta-uvas").textContent = est.uvas.length + " de 12 uvitas 🍇"; };
    function comer(i, anim) {
      const u = uvas[i];
      u.classList.add("comida");
      if (est.uvas.indexOf(i) < 0) { est.uvas.push(i); guardar(); }
      if (anim) {
        const r = u.getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 10, ["✦", "✧", "♥"]);
        prepararCancion();
      }
      mostrarDeseo(i, anim);
      cuentaUvas();
      if (est.uvas.length >= 12) abrirReloj(anim);
    }
    uvas.forEach((u) => u.addEventListener("click", () => { if (!u.classList.contains("comida")) comer(+u.dataset.i, true); }));
    const dos = (n) => String(n).padStart(2, "0");
    function abrirReloj(anim) {
      const rs = $(".an-reloj-sec");
      if (!rs.hidden) return;
      rs.hidden = false;
      if (anim) setTimeout(() => rs.scrollIntoView({ behavior: "smooth", block: "center" }), 900);
      if (est.festejado) { pintarFestejado(); return; }
      tic();
    }
    function botones(html) { $(".an-botones").innerHTML = html; }
    function tic() {
      clearTimeout(timer);
      const falta = objetivo - Date.now();
      const tit = $(".an-reloj-tit"), rel = $(".an-reloj");
      if (falta <= 0) {
        tit.textContent = personal_("¡Ya llegó el " + (CONFIG.anio + 1) + ", mi amor! 🎉");
        rel.innerHTML = "";
        botones('<button type="button" class="an-btn an-rapida">Hacer la cuenta regresiva 🎆</button>');
        $(".an-rapida").addEventListener("click", () => { prepararCancion(); cuentaRapida(); });
        return;
      }
      if (falta <= 10500) { finalReal(); return; }
      const s = Math.floor(falta / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
      tit.textContent = personal_(d.textoReloj || "Faltan para nuestro 2027…");
      rel.innerHTML = (dd > 0 ? '<span class="an-bloque"><b>' + dd + "</b><i>" + (dd === 1 ? "día" : "días") + "</i></span>" : "") +
        '<span class="an-bloque"><b>' + dos(hh) + '</b><i>horas</i></span><span class="an-bloque"><b>' + dos(mm) + '</b><i>min</i></span><span class="an-bloque"><b>' + dos(ss) + "</b><i>seg</i></span>";
      if (!$(".an-botones").dataset.ok) {
        $(".an-botones").dataset.ok = "1";
        botones('<p class="an-espera">' + esc(personal_(d.textoEspera || "")) + "</p>" +
          (MODO_PRUEBA ? '<button type="button" class="an-btn an-prueba">Probar la cuenta final ahora (solo en PRUEBA)</button>' : ""));
        const bp = $(".an-prueba");
        if (bp) bp.addEventListener("click", () => { clearTimeout(timer); prepararCancion(); cuentaRapida(); });
      }
      timer = setTimeout(tic, 1000 - (Date.now() % 1000) + 5);
    }
    function mostrarNumero(n) {
      const g = $(".an-gigante");
      g.hidden = false;
      g.innerHTML = '<span class="an-num">' + n + "</span>";
      $(".an-reloj").innerHTML = "";
      $(".an-reloj-tit").textContent = "¡Cuenta conmigo, mi amor!";
      botones("");
    }
    function finalReal() {
      const paso = () => {
        const falta = objetivo - Date.now();
        if (falta <= 0) { festejar(); return; }
        mostrarNumero(Math.ceil(falta / 1000));
        timer = setTimeout(paso, falta % 1000 + 10);
      };
      paso();
    }
    function cuentaRapida() {
      let n = 10;
      const paso = () => {
        if (n <= 0) { festejar(); return; }
        mostrarNumero(n); n--;
        timer = setTimeout(paso, 1000);
      };
      $(".an-reloj-sec").scrollIntoView({ behavior: "smooth", block: "center" });
      paso();
    }
    function festejar() {
      clearTimeout(timer);
      est.festejado = true; guardar();
      $(".an-gigante").hidden = true;
      sonarFinal();
      abrirFuegos();
    }
    function abrirFuegos() {
      if (capa) return;
      capa = document.createElement("div");
      capa.className = "an-capa";
      capa.innerHTML = '<div class="an-texto"><p class="an-feliz">' + esc(personal_(d.textoFeliz || "¡Feliz Año Nuevo, mi amor!")) + '</p><p class="an-anio">' + (CONFIG.anio + 1) + '</p><p class="an-toca">Toca el cielo para lanzar más fuegos 🎆</p></div>' +
        '<button type="button" class="an-seguir" hidden>Ver mi carta 💌</button>';
      document.body.appendChild(capa);
      fuegos = fuegosArtificiales(capa);
      setTimeout(() => { const b = capa && capa.querySelector(".an-seguir"); if (b) b.hidden = false; }, 7000);
      capa.querySelector(".an-seguir").addEventListener("click", cerrarFuegos);
    }
    function cerrarFuegos() {
      if (fuegos) { fuegos.parar(); fuegos = null; }
      if (capa) { capa.remove(); capa = null; }
      pintarFestejado();
      const fin = $(".an-final");
      setTimeout(() => fin.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
    function pintarFestejado() {
      $(".an-reloj-tit").textContent = personal_("¡Feliz " + (CONFIG.anio + 1) + ", mi amor! 🥂");
      $(".an-reloj").innerHTML = "";
      $(".an-gigante").hidden = true;
      botones("");
      $(".an-final").hidden = false;
    }
    $(".an-otra").addEventListener("click", () => { sonarFinal(); abrirFuegos(); });
    window.__alCerrar = () => { clearTimeout(timer); if (fuegos) fuegos.parar(); if (capa) capa.remove(); fuegos = null; capa = null; if (cancionFinal) { try { cancionFinal.pause(); } catch (e) {} } };
    est.uvas.slice().forEach((i) => comer(i, false));
    if (est.uvas.length) mostrarDeseo(est.uvas[est.uvas.length - 1], false);
    cuentaUvas();
  }

  /* ---------- Día 30: farolitos de los sueños ---------- */
  function iniciarFarolitos(d) {
    const cielo = $(".fa-cielo");
    if (!cielo) return;
    const S = d.suenos || [];
    let h = "";
    for (let i = 0; i < 50; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 60).toFixed(1) + "%;animation-delay:" + (Math.random() * 3).toFixed(2) + "s;transform:scale(" + (0.4 + Math.random()).toFixed(2) + ')"></i>';
    $(".fa-estrellas").innerHTML = h;
    const K = PREFIJO + "-farolitos-" + d.dia;
    let est = { sueltos: [], propio: "" };
    try { est = Object.assign(est, JSON.parse(localStorage.getItem(K) || "{}")); } catch (e) {}
    const guardar = () => { try { localStorage.setItem(K, JSON.stringify(est)); } catch (e) {} };
    const farols = $$(".fa-farol", cielo);
    farols.forEach((f) => { f.style.setProperty("--dur", (2.6 + Math.random() * 1.6).toFixed(2) + "s"); f.style.setProperty("--del", "-" + (Math.random() * 3).toFixed(2) + "s"); });
    const cuenta = () => { $(".fa-cuenta").textContent = est.sueltos.length + " de " + S.length + " farolitos encendidos ✨"; };
    function mostrar(i, anim) {
      const s = S[i], box = $(".fa-sueno");
      box.innerHTML = '<p class="fa-sueno-n">' + s.e + " Sueño " + (est.sueltos.indexOf(i) + 1) + '</p><p class="fa-sueno-ti">' + esc(personal_(s.t)) + '</p><p class="fa-sueno-t">' + esc(personal_(s.d)) + "</p>";
      if (anim) { box.classList.remove("fa-nuevo"); void box.offsetWidth; box.classList.add("fa-nuevo"); }
    }
    function terminar(anim) {
      $(".fa-tuyo").hidden = false;
      const fin = $(".fa-final");
      if (!anim) { fin.hidden = false; return; }
      setTimeout(() => { fin.hidden = false; }, 600);
      setTimeout(() => $(".fa-tuyo").scrollIntoView({ behavior: "smooth", block: "start" }), 1800);
    }
    function soltar(i, anim) {
      const f = farols[i];
      f.classList.add("encendido");
      if (anim) {
        const r = f.getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 14, ["✦", "✧", "♥", "·"]);
        setTimeout(() => f.classList.add("vuela"), 650);
      } else f.classList.add("vuela");
      if (est.sueltos.indexOf(i) < 0) { est.sueltos.push(i); guardar(); }
      mostrar(i, anim);
      cuenta();
      if (est.sueltos.length >= S.length) terminar(anim);
    }
    farols.forEach((f) => f.addEventListener("click", () => { if (!f.classList.contains("encendido")) soltar(+f.dataset.i, true); }));
    function mensaje() { return "Mi amor 🏮✨ Solté mi farolito de los sueños para 2027:\n\n«" + est.propio + "»\n\nQue Dios nos lo cumpla juntitos 💕 " + CONFIG.nombre; }
    function mostrarPropio(anim) {
      $(".fa-texto").value = est.propio;
      $(".fa-enviado").hidden = false;
      $(".fa-enviado-t").textContent = "Tu farolito ya está en el cielo, mi amor: «" + est.propio + "» 🏮";
      if (anim) {
        const lan = document.createElement("div");
        lan.className = "fa-farol fa-propio encendido";
        lan.innerHTML = '<span class="fa-papel"><span class="fa-ic">💖</span></span><span class="fa-base"></span>';
        lan.style.left = "50%"; lan.style.top = "82%";
        cielo.appendChild(lan);
        cielo.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => lan.classList.add("vuela"), 700);
        setTimeout(() => { const r = cielo.getBoundingClientRect(); chispas(r.left + r.width / 2, r.top + 40, 24, ["✦", "♥", "✧"]); }, 2400);
      }
    }
    $(".fa-soltar").addEventListener("click", () => {
      const t = $(".fa-texto").value.trim();
      if (!t) { $(".fa-texto").focus(); avisar("Escribe tu sueño primero, mi amor 💭"); return; }
      est.propio = t; guardar();
      mostrarPropio(true);
    });
    const wa = $(".fa-wa"), co = $(".fa-copiar");
    if (wa) wa.addEventListener("click", () => abrirWhatsApp(mensaje()));
    if (co) co.addEventListener("click", () => copiar(mensaje()));
    est.sueltos.slice().forEach((i) => soltar(i, false));
    if (est.sueltos.length) mostrar(est.sueltos[est.sueltos.length - 1], false);
    cuenta();
    if (est.propio) mostrarPropio(false);
  }

  /* ---------- Día 29: Hoy mandas tú, mi reina ---------- */
  function iniciarReina(d) {
    const panel = $(".rn-panel");
    if (!panel) return;
    const C = d.categorias || [];
    const K = PREFIJO + "-reina-" + d.dia;
    let est = { sel: C.map(() => -1), sellado: false };
    try { const g = JSON.parse(localStorage.getItem(K) || "null"); if (g && g.sel && g.sel.length === C.length) est = g; } catch (e) {}
    const guardar = () => { try { localStorage.setItem(K, JSON.stringify(est)); } catch (e) {} };
    let cat = Math.max(0, est.sel.indexOf(-1));
    let girando = false;
    const pasos = $$(".rn-paso");
    function pintarPasos() {
      pasos.forEach((p, i) => {
        p.classList.toggle("activo", i === cat);
        p.classList.toggle("hecho", est.sel[i] >= 0);
      });
      const listo = est.sel.every((x) => x >= 0);
      $(".rn-sellar").hidden = !listo || est.sellado;
    }
    function pintarCat(anim) {
      const c = C[cat];
      $(".rn-preg").innerHTML = c.icono + " " + esc(personal_(c.pregunta));
      $(".rn-opciones").innerHTML = c.opciones.map((o, j) => '<button type="button" class="rn-op' + (est.sel[cat] === j ? " elegida" : "") + '" data-j="' + j + '"><span class="rn-op-e">' + o.e + '</span><span class="rn-op-t">' + esc(personal_(o.t)) + '</span><span class="rn-op-d">' + esc(personal_(o.d || "")) + "</span></button>").join("");
      $$(".rn-op").forEach((b) => b.addEventListener("click", () => { if (!girando) elegir(+b.dataset.j, true); }));
      $(".rn-sig").textContent = cat < C.length - 1 ? "Siguiente →" : "Listo ✓";
      if (anim) { panel.classList.remove("rn-entra"); void panel.offsetWidth; panel.classList.add("rn-entra"); }
      pintarPasos();
    }
    function elegir(j, chispa) {
      est.sel[cat] = j; guardar();
      $$(".rn-op").forEach((b, k) => b.classList.toggle("elegida", k === j));
      if (chispa) {
        const r = $$(".rn-op")[j].getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 12, ["✦", "👑", "♥", "✧"]);
      }
      pintarPasos();
    }
    $(".rn-suerte").addEventListener("click", () => {
      if (girando) return;
      girando = true;
      const ops = $$(".rn-op"), n = ops.length;
      const destino = Math.floor(Math.random() * n);
      const total = n * 3 + destino;
      let i = 0, t = 50;
      const paso = () => {
        ops.forEach((b, k) => b.classList.toggle("rn-luz", k === i % n));
        if (i >= total) {
          setTimeout(() => { ops.forEach((b) => b.classList.remove("rn-luz")); girando = false; elegir(destino, true); }, 250);
          return;
        }
        i++; t = 50 + Math.pow(i / total, 3) * 330;
        setTimeout(paso, t);
      };
      paso();
    });
    $(".rn-sig").addEventListener("click", () => {
      if (girando) return;
      const sig = est.sel.findIndex((x, k) => x < 0 && k !== cat);
      if (cat < C.length - 1) cat++;
      else if (sig >= 0) cat = sig;
      else { $(".rn-sellar").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      pintarCat(true);
    });
    pasos.forEach((p) => p.addEventListener("click", () => { if (girando) return; cat = +p.dataset.i; pintarCat(true); }));
    const elegidos = () => C.map((c, i) => ({ icono: c.icono, nombre: personal_(c.corto), op: c.opciones[est.sel[i]] }));
    function mensaje() {
      return "¡Amorcito! 👑 Hoy mando yo, y este es mi decreto real:\n\n" +
        elegidos().map((x) => x.icono + " " + x.nombre + ": " + personal_(x.op.t)).join("\n") +
        "\n\nTe aviso cuándo lo canjeamos 😌💕 " + CONFIG.nombre;
    }
    function mostrarDecreto(anim) {
      $(".rn-d-lista").innerHTML = elegidos().map((x) => '<li><span>' + x.op.e + "</span><div><b>" + esc(x.nombre) + "</b>" + esc(personal_(x.op.t)) + "</div></li>").join("");
      const dec = $(".rn-decreto");
      dec.hidden = false;
      $(".rn-sellar").hidden = true;
      panel.hidden = true; $(".rn-pasos").hidden = true;
      if (!anim) { dec.classList.add("sellado"); return; }
      dec.classList.remove("sellado"); void dec.offsetWidth;
      setTimeout(() => dec.classList.add("sellado"), 900);
      confeti(70);
      setTimeout(() => dec.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    }
    $(".rn-sellar").addEventListener("click", () => {
      est.sellado = true; guardar();
      const r = $(".rn-sellar").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["👑", "✦", "♥", "✧"]);
      mostrarDecreto(true);
    });
    const wa = $(".rn-wa"), co = $(".rn-copiar");
    if (wa) wa.addEventListener("click", () => { abrirWhatsApp(mensaje()); setTimeout(() => { const a = $(".rn-ayuda"); if (a) a.classList.add("ver"); }, 2500); });
    if (co) co.addEventListener("click", () => copiar(mensaje()));
    $(".rn-cambiar").addEventListener("click", () => {
      est.sellado = false; guardar();
      $(".rn-decreto").hidden = true; panel.hidden = false; $(".rn-pasos").hidden = false;
      cat = 0; pintarCat(true);
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    pintarCat(false);
    if (est.sellado && est.sel.every((x) => x >= 0)) mostrarDecreto(false);
  }

  /* ---------- Día 28: ¿Me amas? (el No se escapa) ---------- */
  function iniciarMeAmas(d) {
    const arena = $(".ma-arena");
    if (!arena) return;
    const no = $(".ma-no"), si = $(".ma-si"), reac = $(".ma-reaccion"), stk = $(".ma-sticker");
    const F = d.frasesNo || [];
    const K = PREFIJO + "-meamas-" + d.dia;
    let n = 0, ultimo = 0, hecho = false;
    function moverNo() {
      if (hecho) return;
      const ahora = Date.now();
      if (ahora - ultimo < 120) return;
      ultimo = ahora;
      n++;
      const A = arena.getBoundingClientRect(), B = no.getBoundingClientRect();
      const evitar = [si.getBoundingClientRect()];
      if (!stk.hidden) evitar.push(stk.getBoundingClientRect());
      const choca = (x, y) => evitar.some((R) => x < R.right - A.left + 8 && x + B.width > R.left - A.left - 8 && y < R.bottom - A.top + 8 && y + B.height > R.top - A.top - 8);
      const W = A.width - B.width - 12, Y0 = 228, H = A.height - B.height - 10;
      let x, y, tries = 0;
      do {
        x = 6 + Math.random() * W; y = Y0 + Math.random() * Math.max(10, H - Y0);
        tries++;
      } while (tries < 60 && (choca(x, y) || Math.abs(x - (B.left - A.left)) + Math.abs(y - (B.top - A.top)) < 60));
      no.style.left = x.toFixed(0) + "px"; no.style.top = y.toFixed(0) + "px"; no.style.right = "auto"; no.style.transform = "rotate(" + (Math.random() * 30 - 15).toFixed(0) + "deg)";
      const esc2 = Math.max(0.55, 1 - n * 0.045);
      no.style.fontSize = esc2 + "rem";
      si.style.setProperty("--crece", Math.min(1 + n * 0.06, 1.55).toFixed(2));
      reac.textContent = personal_(F[(n - 1) % F.length] || "¿Segura? 🥺");
      reac.classList.remove("ma-pop"); void reac.offsetWidth; reac.classList.add("ma-pop");
      const st = (d.stickers || []).filter((s) => s.desde <= n).pop();
      if (st && stk.dataset.v !== st.video) {
        stk.dataset.v = st.video;
        $(".ma-sticker-v", stk).innerHTML = '<video src="' + esc(st.video) + '" autoplay muted loop playsinline webkit-playsinline></video>';
        $("p", stk).textContent = personal_(st.texto);
        stk.hidden = false; stk.classList.remove("ma-pop"); void stk.offsetWidth; stk.classList.add("ma-pop");
      }
      if (n === (d.rendirse || 12)) {
        no.textContent = "Sí 💕";
        no.dataset.desde = String(Date.now() + 500);
        no.classList.add("ma-convertido"); no.style.fontSize = "1.05rem";
        reac.textContent = personal_(d.fraseRendirse || "Ya ni el botón del No quiere decir que no 😌");
      }
    }
    ["pointerenter", "pointerdown", "touchstart"].forEach((ev) => no.addEventListener(ev, (e) => {
      if (no.classList.contains("ma-convertido")) return;
      if (ev !== "pointerenter") e.preventDefault();
      moverNo();
    }, { passive: false }));
    no.addEventListener("click", (e) => { if (no.classList.contains("ma-convertido")) { if (Date.now() > +(no.dataset.desde || 0)) decirSi(false); return; } e.preventDefault(); moverNo(); });
    function decirSi(rapido) {
      if (hecho) return; hecho = true;
      try { localStorage.setItem(K, "1"); } catch (e) {}
      arena.classList.add("ma-dijo");
      reac.textContent = personal_(d.fraseSi || "¡Lo sabía! 💖");
      no.hidden = true; stk.hidden = true; stk.innerHTML = "";
      si.disabled = true; si.textContent = "¡Sí! 💖";
      const fin = $(".ma-final");
      if (rapido) { fin.hidden = false; return; }
      const r = si.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 40, ["❤︎", "💖", "♥", "✦", "💕"]);
      confeti(90);
      lluvia();
      setTimeout(() => { fin.hidden = false; fin.scrollIntoView({ behavior: "smooth", block: "start" }); }, 1600);
    }
    function lluvia() {
      const capa = document.createElement("div");
      capa.className = "ma-lluvia";
      let h = "";
      for (let i = 0; i < 34; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;animation-delay:" + (Math.random() * 1.8).toFixed(2) + "s;animation-duration:" + (2.6 + Math.random() * 2).toFixed(2) + "s;font-size:" + (1 + Math.random() * 1.4).toFixed(2) + 'rem">' + ["💖", "❤️", "💕", "💗", "🥰"][i % 5] + "</i>";
      capa.innerHTML = h;
      document.body.appendChild(capa);
      setTimeout(() => capa.remove(), 5500);
    }
    si.addEventListener("click", () => decirSi(false));
    let ya = false; try { ya = localStorage.getItem(K) === "1"; } catch (e) {}
    if (ya) decirSi(true);
  }

  /* ---------- Día 27: cordón de tres hilos ---------- */
  function iniciarCordon(d) {
    const svg = $(".cd-svg");
    if (!svg) return;
    const V = d.versos || [];
    const TOT = V.length;
    const COL = ["#d9a93a", "#ec7fa0", "#5f8fd6"];
    const TOP = 34, BOT = 268, CX = 100, A = 13, VUELTAS = 5.5;
    const NS = "http://www.w3.org/2000/svg";
    // hilos sueltos (fondo)
    let s = "";
    [-34, 0, 34].forEach((dx, k) => {
      s += '<path class="cd-suelto" d="M' + CX + "," + TOP + " C" + (CX + dx * 0.4) + "," + (TOP + 60) + " " + (CX + dx) + "," + (TOP + 120) + " " + (CX + dx) + "," + (BOT + 22) + '" stroke="' + COL[k] + '"/>';
    });
    // hilos trenzados: cada hilo en tramos para alternar arriba/abajo
    const pasos = 220, seg = [];
    for (let k = 0; k < 3; k++) {
      const fase = k * 2 * Math.PI / 3;
      let pts = [];
      for (let i = 0; i <= pasos; i++) {
        const t = i / pasos, y = TOP + t * (BOT - TOP);
        const ang = t * VUELTAS * 2 * Math.PI + fase;
        pts.push([CX + A * Math.sin(ang), y, Math.cos(ang)]);
      }
      for (let i = 0; i < pasos; i += 4) {
        const tramo = pts.slice(i, i + 5);
        const z = tramo[2] ? tramo[2][2] : tramo[0][2];
        seg.push({ k, z, y0: tramo[0][1], d: "M" + tramo.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L") });
      }
    }
    seg.sort((a, b) => a.z - b.z);
    s += '<g class="cd-trenza">' + seg.map((g) => '<path d="' + g.d + '" stroke="' + COL[g.k] + '" stroke-width="' + (5.2 + g.z * 1.4).toFixed(2) + '" data-y="' + g.y0.toFixed(1) + '" style="filter:brightness(' + (0.82 + (g.z + 1) * 0.14).toFixed(2) + ')"/>').join("") + "</g>";
    s += '<circle class="cd-nudo" cx="' + CX + '" cy="' + (TOP - 4) + '" r="9"/>';
    svg.innerHTML = s;
    const tramos = $$(".cd-trenza path", svg);
    const K = PREFIJO + "-cordon-" + d.dia;
    let n = 0;
    try { n = Math.min(TOT, parseInt(localStorage.getItem(K) || "0", 10) || 0); } catch (e) {}
    function pintar() {
      const lim = TOP + (BOT - TOP) * (n / TOT) + 0.5;
      tramos.forEach((p) => p.classList.toggle("on", +p.dataset.y < lim));
      $(".cd-cuenta").textContent = n + " / " + TOT + " vueltas";
    }
    function mostrar(i, anim) {
      const v = V[i], box = $(".cd-verso");
      box.innerHTML = '<p class="cd-verso-n">Vuelta ' + (i + 1) + " de " + TOT + '</p><p class="cd-verso-v">&laquo;' + esc(personal_(v.verso)) + '&raquo;</p><p class="cd-verso-c">' + esc(v.cita) + '</p><p class="cd-verso-t">' + esc(personal_(v.texto)) + "</p>";
      if (anim) { box.classList.remove("cd-nuevo"); void box.offsetWidth; box.classList.add("cd-nuevo"); }
    }
    function terminar(anim) {
      const esc_ = $(".cd-escena");
      esc_.classList.add("lista");
      $(".cd-boton").textContent = "Trenza completa 💛";
      $(".cd-boton").disabled = true;
      const fin = $(".cd-final");
      if (!anim) { fin.hidden = false; return; }
      setTimeout(() => {
        const r = $(".cd-corazon").getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 34, ["✦", "♥", "✧", "✝"]);
        confeti(50);
      }, 700);
      setTimeout(() => { fin.hidden = false; fin.scrollIntoView({ behavior: "smooth", block: "start" }); }, 3200);
    }
    $(".cd-boton").addEventListener("click", () => {
      if (n >= TOT) return;
      n++;
      try { localStorage.setItem(K, String(n)); } catch (e) {}
      pintar();
      mostrar(n - 1, true);
      const r = svg.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height * (0.12 + 0.78 * n / TOT), 12, ["✦", "♥", "✧"]);
      if (n >= TOT) terminar(true);
    });
    pintar();
    if (n > 0) mostrar(n - 1, false);
    if (n >= TOT) terminar(false);
  }

  /* ---------- Día 26: Nuestra historia (tendal de polaroids) ---------- */
  function iniciarHistoria(d) {
    const caja = $(".hs-tendal");
    if (!caja) return;
    const R = d.recuerdos || [];
    // luces
    const svg = $(".hs-luces svg"), N = 26;
    let p = "M0,10 ";
    for (let i = 0; i <= N; i++) p += "L" + (i * 900 / N) + "," + (10 + Math.sin(i * 0.9) * 6) + " ";
    let s = '<path d="' + p + '" stroke="rgba(255,216,156,.35)" stroke-width="1.5" fill="none"/>';
    for (let i = 1; i < N; i++) s += '<circle class="hs-foco" cx="' + (i * 900 / N) + '" cy="' + (14 + Math.sin(i * 0.9) * 6) + '" r="3.6" fill="' + ["#ffd89c", "#ff8fab", "#ffe9c2"][i % 3] + '" style="animation-delay:' + (Math.random() * 2.6).toFixed(2) + 's"/>';
    svg.innerHTML = s;
    // estrellas + pétalos (fijos detrás de las fotos)
    const capa = $(".hs-petalos");
    const COL = ["#ff8fab", "#ffb6c9", "#e0567e", "#ffd6e0"];
    let h = "";
    for (let i = 0; i < 30; i++) h += '<i class="hs-est" style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 90).toFixed(1) + "%;animation-delay:" + (Math.random() * 3).toFixed(2) + 's"></i>';
    for (let i = 0; i < 22; i++) {
      const t = 6 + Math.random() * 8;
      h += '<b style="left:' + (Math.random() * 100).toFixed(1) + "%;width:" + t.toFixed(1) + "px;height:" + (t * 0.8).toFixed(1) + "px;background:" + COL[i % 4] +
        ";animation-duration:" + (8 + Math.random() * 8).toFixed(1) + "s;animation-delay:-" + (Math.random() * 14).toFixed(1) + "s;--deriva:" + (Math.random() * 120 - 60).toFixed(0) + 'px"></b>';
    }
    capa.innerHTML = h;
    // vaivén aleatorio
    $$(".hs-polaroid", caja).forEach((c) => {
      c.style.setProperty("--dur", (6 + Math.random() * 3).toFixed(2) + "s");
      c.style.setProperty("--del", "-" + (Math.random() * 4).toFixed(2) + "s");
      c.style.setProperty("--ra", (-1 - Math.random() * 1.5).toFixed(2) + "deg");
      c.style.setProperty("--rb", (1 + Math.random() * 1.5).toFixed(2) + "deg");
    });
    $$(".hs-pinza", caja).forEach((x) => x.style.setProperty("--rp", (Math.random() * 8 - 4).toFixed(2) + "deg"));
    // aparecen al bajar
    const items = $$(".hs-item", caja);
    let obs = null;
    if ("IntersectionObserver" in window) {
      obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } }), { threshold: 0.12 });
      items.forEach((x) => obs.observe(x));
    } else items.forEach((x) => x.classList.add("visto"));
    const cierre = $(".hs-cierre");
    if (obs) obs.observe(cierre); else cierre.classList.add("visto");
    // ver en grande
    const zoom = $(".hs-zoom");
    $$(".hs-polaroid", caja).forEach((b) => b.addEventListener("click", () => {
      const r = R[+b.dataset.i];
      $(".hs-zoom-media", zoom).innerHTML = r.video
        ? '<video src="' + esc(r.video) + '" autoplay muted loop playsinline webkit-playsinline></video>'
        : '<img src="' + esc(r.foto) + '" alt="">';
      $(".hs-zoom-t", zoom).textContent = personal_(r.titulo);
      $(".hs-zoom-f", zoom).textContent = personal_(r.frase);
      zoom.hidden = false;
      const q = b.getBoundingClientRect();
      chispas(q.left + q.width / 2, q.top + q.height / 3, 10, ["♥", "✦", "♡"]);
    }));
    zoom.addEventListener("click", () => { zoom.hidden = true; $(".hs-zoom-media", zoom).innerHTML = ""; });
    window.__alCerrar = () => { if (obs) obs.disconnect(); capa.innerHTML = ""; };
  }

  /* ---------- Día 25: Navidad (regalos + candado) ---------- */
  function iniciarNavidad(d) {
    const esc_ = $(".nv-escena");
    if (!esc_) return;
    const R = d.regalos || [];
    let h = "";
    for (let i = 0; i < 40; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 55).toFixed(1) + "%;animation-delay:" + (Math.random() * 3).toFixed(2) + 's"></i>';
    $(".nv-estrellas").innerHTML = h;
    h = "";
    for (let i = 0; i < 22; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;animation-duration:" + (5 + Math.random() * 6).toFixed(1) + "s;animation-delay:-" + (Math.random() * 10).toFixed(1) + "s;font-size:" + (0.5 + Math.random() * 0.6).toFixed(2) + 'rem">❄︎</i>';
    $(".nv-nieve").innerHTML = h;
    const LUZ = [[50,22],[40,38],[60,36],[33,55],[52,52],[67,57],[26,74],[44,72],[60,75],[74,73],[36,88],[64,90]];
    const COL = ["#ff6b7f", "#ffd76a", "#8fe3ff", "#b8ff9a", "#ffa8e0"];
    $(".nv-luces").innerHTML = LUZ.map((p, i) => '<i style="left:' + p[0] + "%;top:" + p[1] + "%;background:" + COL[i % COL.length] + ";color:" + COL[i % COL.length] + ";animation-delay:" + (i * 0.23).toFixed(2) + 's"></i>').join("");
    const K = PREFIJO + "-navidad-" + d.dia;
    let est = { abiertos: [], listo: false };
    try { est = Object.assign(est, JSON.parse(localStorage.getItem(K) || "{}")); } catch (e) {}
    const guardar = () => { try { localStorage.setItem(K, JSON.stringify(est)); } catch (e) {} };
    const btns = $$(".nv-regalo", esc_);
    const pista = $(".nv-pista");
    const inputs = $$(".nv-campo input");
    function mostrarPista(i, anim) {
      const r = R[i];
      pista.innerHTML = '<p class="nv-pista-n">Pista ' + (i + 1) + " de " + R.length + " " + (r.e || "🎁") + '</p><p class="nv-pista-t">' + esc(personal_(r.pista)) + '</p><p class="nv-pista-a">' + esc(personal_(r.mensaje || "")) + "</p>";
      if (anim) { pista.classList.remove("nv-nueva"); void pista.offsetWidth; pista.classList.add("nv-nueva"); }
      btns.forEach((b) => b.classList.toggle("actual", +b.dataset.i === i));
    }
    function abrirRegalo(i, anim) {
      const b = btns[i];
      b.classList.add("abierto");
      if (est.abiertos.indexOf(i) < 0) { est.abiertos.push(i); guardar(); }
      if (anim) {
        const r = b.getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 18, ["✦", "❤︎", "✧", "❄︎"]);
      }
      mostrarPista(i, anim);
      if (est.abiertos.length >= R.length) $(".nv-candado-sec").classList.add("listo");
    }
    btns.forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.i;
      if (b.classList.contains("abierto")) { mostrarPista(i, true); return; }
      abrirRegalo(i, true);
    }));
    inputs.forEach((inp, k) => {
      inp.addEventListener("input", () => {
        inp.value = inp.value.replace(/\D/g, "");
        inp.parentNode.classList.remove("bien", "mal");
        if (inp.value.length >= inp.maxLength && inputs[k + 1]) inputs[k + 1].focus();
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !inp.value && inputs[k - 1]) inputs[k - 1].focus();
        if (e.key === "Enter") probar();
      });
    });
    let intentos = 0;
    function probar() {
      if (est.listo) return;
      const msg = $(".nv-msg-c");
      let ok = true;
      inputs.forEach((inp, k) => {
        const bien = inp.value === String(R[k].codigo);
        inp.parentNode.classList.toggle("bien", bien);
        inp.parentNode.classList.toggle("mal", !bien && inp.value !== "");
        if (!bien) ok = false;
      });
      if (!ok) {
        intentos++;
        const c = $(".nv-candado"); c.classList.remove("nv-tiembla"); void c.offsetWidth; c.classList.add("nv-tiembla");
        msg.textContent = intentos < 3 ? "Casi, mi amor 🥺 Los números en verde ya están bien, revisa los demás." : "Ayudita: abre otra vez los regalitos y lee las pistas con calma, mi amorcito 💕";
        return;
      }
      est.listo = true; guardar();
      abrirCandado(false);
    }
    function abrirCandado(rapido) {
      inputs.forEach((inp, k) => { inp.value = String(R[k].codigo); inp.parentNode.classList.add("bien"); inp.disabled = true; });
      $(".nv-candado").classList.add("abierto");
      $(".nv-msg-c").textContent = "¡Lo abriste, mi amor! 🔓✨";
      const fin = $(".nv-final");
      if (rapido) { fin.hidden = false; return; }
      confeti(80);
      const r = $(".nv-candado").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 3, 30, ["★", "✦", "❤︎", "✧"]);
      setTimeout(() => { fin.hidden = false; fin.scrollIntoView({ behavior: "smooth", block: "start" }); }, 1400);
    }
    $(".nv-abrir").addEventListener("click", probar);
    est.abiertos.slice().forEach((i) => abrirRegalo(i, false));
    if (est.abiertos.length) mostrarPista(est.abiertos[est.abiertos.length - 1], false);
    if (est.listo) abrirCandado(true);
    const v = $(".nv-final video");
    if (v) {
      let pauso = false;
      v.addEventListener("play", () => { if (Musica.sonando()) { pauso = true; Musica.alternar(); } });
      const volver = () => { if (pauso && !Musica.sonando()) { pauso = false; Musica.alternar(); } };
      v.addEventListener("pause", volver);
      v.addEventListener("ended", volver);
      window.__alCerrar = () => { try { v.pause(); } catch (e) {} };
    }
  }

  /* ---------- Día 24: Nochebuena ---------- */
  function iniciarNochebuena(d) {
    const esc_ = $(".nb-escena");
    if (!esc_) return;
    const est = $(".nb-estrellas");
    let h = "";
    for (let i = 0; i < 46; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 70).toFixed(1) + "%;animation-delay:" + (Math.random() * 3).toFixed(2) + "s;transform:scale(" + (0.5 + Math.random()).toFixed(2) + ')"></i>';
    est.innerHTML = h;
    h = "";
    for (let i = 0; i < 26; i++) h += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;animation-duration:" + (5 + Math.random() * 6).toFixed(1) + "s;animation-delay:-" + (Math.random() * 10).toFixed(1) + "s;font-size:" + (0.5 + Math.random() * 0.7).toFixed(2) + 'rem">❄︎</i>';
    $(".nb-nieve").innerHTML = h;
    const carta = $(".nb-carta"), sello = $(".nb-sello");
    let obs = null;
    function revelar(rapido) {
      carta.hidden = false;
      const ps = $$(".nb-p", carta);
      if (rapido || !("IntersectionObserver" in window)) { ps.forEach((x) => x.classList.add("visto")); return; }
      obs = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } }), { threshold: 0.15 });
      ps.forEach((x) => obs.observe(x));
    }
    function abrir(rapido) {
      esc_.classList.add("abierta");
      try { localStorage.setItem(PREFIJO + "-carta-" + d.dia, "1"); } catch (e) {}
      if (rapido) { revelar(true); return; }
      const r = sello.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["✦", "❤︎", "✧", "❄︎"]);
      setTimeout(() => { revelar(false); carta.scrollIntoView({ behavior: "smooth", block: "start" }); }, 1700);
    }
    sello.addEventListener("click", () => { if (!esc_.classList.contains("abierta")) abrir(false); });
    const v = $(".nb-video video");
    if (v) {
      let pauso = false;
      v.addEventListener("play", () => { if (Musica.sonando()) { pauso = true; Musica.alternar(); } });
      const volver = () => { if (pauso && !Musica.sonando()) { pauso = false; Musica.alternar(); } };
      v.addEventListener("pause", volver);
      v.addEventListener("ended", volver);
      window.__alCerrar = () => { try { v.pause(); } catch (e) {} if (obs) obs.disconnect(); };
    }
    let ya = false; try { ya = localStorage.getItem(PREFIJO + "-carta-" + d.dia) === "1"; } catch (e) {}
    if (ya) abrir(true);
  }

  /* ---------- Día 23: sopa de letras ---------- */
  function iniciarSopa(d) {
    const grid = $(".ss-grid");
    if (!grid) return;
    const filas = d.filas, H = filas.length, W = filas[0].length;
    const COLORES = ["#f6b8c4", "#ffd88a", "#bfe3c4", "#c9d7ff", "#f3c1f0", "#ffc9a3", "#b9e8e8", "#e6d3a8"];
    const D8 = [[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]];
    const letra = (x, y) => filas[y][x];
    // localizar cada palabra en la cuadrícula
    const pal = d.palabras.map((w) => {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (const [dx, dy] of D8) {
        let ok = true;
        for (let i = 0; i < w.p.length; i++) {
          const xx = x + dx * i, yy = y + dy * i;
          if (xx < 0 || yy < 0 || xx >= W || yy >= H || letra(xx, yy) !== w.p[i]) { ok = false; break; }
        }
        if (ok) return Object.assign({}, w, { celdas: Array.from({ length: w.p.length }, (_, i) => (y + dy * i) * W + x + dx * i), hallada: false });
      }
      return Object.assign({}, w, { celdas: [], hallada: true });
    });
    grid.style.gridTemplateColumns = "repeat(" + W + ", 1fr)";
    let h = "";
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) h += '<span class="ss-c" data-i="' + (y * W + x) + '">' + letra(x, y) + "</span>";
    grid.innerHTML = h;
    const celdas = $$(".ss-c", grid);
    const lista = $(".ss-lista");
    lista.innerHTML = pal.map((w, k) => '<li data-k="' + k + '">' + esc(w.v) + "</li>").join("");
    const cuenta = () => { $(".ss-cuenta").textContent = pal.filter((w) => w.hallada).length + " / " + pal.length + " palabras"; };
    cuenta();
    let ini = -1, fin = -1, pend = -1, movio = false, terminado = false;
    function linea(a, b) {
      const ax = a % W, ay = Math.floor(a / W), bx = b % W, by = Math.floor(b / W);
      const dx = bx - ax, dy = by - ay;
      if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return null;
      const n = Math.max(Math.abs(dx), Math.abs(dy));
      const sx = Math.sign(dx), sy = Math.sign(dy);
      return Array.from({ length: n + 1 }, (_, i) => (ay + sy * i) * W + ax + sx * i);
    }
    function marcarTmp(arr) {
      celdas.forEach((c) => c.classList.remove("ss-tmp"));
      (arr || []).forEach((i) => celdas[i].classList.add("ss-tmp"));
    }
    function pintarHallada(w, k) {
      w.celdas.forEach((i) => { celdas[i].classList.add("ss-f"); celdas[i].style.background = COLORES[k % COLORES.length]; });
      lista.querySelector('[data-k="' + k + '"]').classList.add("hecha");
    }
    function evaluar(arr) {
      marcarTmp(null);
      if (!arr || arr.length < 2) return;
      const clave = arr.join(","), inv = arr.slice().reverse().join(",");
      const k = pal.findIndex((w) => !w.hallada && (w.celdas.join(",") === clave || w.celdas.join(",") === inv));
      if (k < 0) {
        arr.forEach((i) => { celdas[i].classList.add("ss-mal"); setTimeout(() => celdas[i].classList.remove("ss-mal"), 450); });
        return;
      }
      const w = pal[k]; w.hallada = true;
      pintarHallada(w, k);
      w.celdas.forEach((i, j) => setTimeout(() => celdas[i].classList.add("ss-salta"), j * 40));
      setTimeout(() => w.celdas.forEach((i) => celdas[i].classList.remove("ss-salta")), 900);
      const r = celdas[w.celdas[Math.floor(w.celdas.length / 2)]].getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 14, ["❤︎", "✦", "♡"]);
      const nota = $(".ss-nota");
      nota.innerHTML = '<p class="ss-nota-w">' + esc(w.v) + " " + (w.e || "💕") + '</p><p class="ss-nota-t">' + esc(personal_(w.m)) + "</p>";
      nota.classList.remove("ss-nueva"); void nota.offsetWidth; nota.classList.add("ss-nueva");
      cuenta();
      if (pal.every((x) => x.hallada)) ganar(false);
    }
    const celdaEn = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      return el && el.classList.contains("ss-c") ? +el.dataset.i : -1;
    };
    grid.addEventListener("pointerdown", (e) => {
      if (terminado) return;
      const i = celdaEn(e); if (i < 0) return;
      e.preventDefault();
      ini = fin = i; movio = false;
      marcarTmp([i]);
    });
    grid.addEventListener("pointermove", (e) => {
      if (ini < 0) return;
      const i = celdaEn(e); if (i < 0 || i === fin) return;
      const l = linea(ini, i); if (!l) return;
      fin = i; movio = true; marcarTmp(l);
    });
    const soltar = () => {
      if (ini < 0) return;
      if (movio && fin !== ini) { pend = -1; celdas.forEach((c) => c.classList.remove("ss-ini")); evaluar(linea(ini, fin)); }
      else if (pend >= 0 && pend !== ini) { const a = pend; pend = -1; celdas.forEach((c) => c.classList.remove("ss-ini")); evaluar(linea(a, ini)); }
      else { marcarTmp(null); celdas.forEach((c) => c.classList.remove("ss-ini")); pend = (pend === ini) ? -1 : ini; if (pend >= 0) celdas[pend].classList.add("ss-ini"); }
      ini = fin = -1;
    };
    grid.addEventListener("pointerup", soltar);
    grid.addEventListener("pointercancel", () => { ini = fin = -1; marcarTmp(null); });
    $(".ss-pista").addEventListener("click", () => {
      const q = pal.filter((w) => !w.hallada);
      if (!q.length) return;
      const w = q[Math.floor(Math.random() * q.length)];
      const c = celdas[w.celdas[0]];
      c.classList.add("ss-pis"); setTimeout(() => c.classList.remove("ss-pis"), 1800);
      $(".ss-nota").innerHTML = '<p class="ss-nota-t">Pista: busca <b>' + esc(w.v) + "</b>, empieza en la letra que brilla 💡</p>";
    });
    function ganar(yaEstaba) {
      terminado = true;
      try { localStorage.setItem(PREFIJO + "-sopa-" + d.dia, "1"); } catch (e) {}
      const usadas = new Set(); pal.forEach((w) => w.celdas.forEach((i) => usadas.add(i)));
      const sobran = celdas.filter((c, i) => !usadas.has(i));
      const paso = yaEstaba ? 0 : 140;
      if (!yaEstaba) confeti(60);
      setTimeout(() => {
        sobran.forEach((c, j) => setTimeout(() => c.classList.add("ss-luz"), j * paso));
        setTimeout(() => {
          const f = $(".ss-frase"); f.hidden = false;
          let j = 0;
          $(".ss-frase-t").innerHTML = String(d.frase || "").split(" ").map((pal) => '<span class="ss-fp">' + pal.split("").map((ch) => '<span style="animation-delay:' + (yaEstaba ? 0 : (j++) * 0.06) + 's">' + esc(ch) + "</span>").join("") + "</span>").join(" ");
          if (!yaEstaba) {
            f.scrollIntoView({ behavior: "smooth", block: "center" });
            const r = f.getBoundingClientRect(); chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["❤︎", "✦", "✧", "♡"]);
          }
          setTimeout(() => { const fi = $(".ss-final"); fi.hidden = false; if (!yaEstaba) setTimeout(() => fi.scrollIntoView({ behavior: "smooth", block: "start" }), 300); }, yaEstaba ? 0 : 2600);
        }, sobran.length * paso + (yaEstaba ? 0 : 400));
      }, yaEstaba ? 0 : 700);
    }
    let ya = false; try { ya = localStorage.getItem(PREFIJO + "-sopa-" + d.dia) === "1"; } catch (e) {}
    if (ya) { pal.forEach((w, k) => { w.hallada = true; pintarHallada(w, k); }); cuenta(); ganar(true); }
  }

  /* ---------- Día 22: rompecabezas ---------- */
  function iniciarPuzzle(d) {
    const tab = $(".pz-tablero");
    if (!tab) return;
    const marco = $(".pz-marco"), img = d.foto;
    $(".pz-pista").style.backgroundImage = "url('" + img + "')";
    let n = 3, orden = [], sel = -1, movs = 0, listo = false;
    function mezclar() {
      const N = n * n;
      do {
        orden = Array.from({ length: N }, (_, i) => i);
        for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
      } while (orden.filter((v, i) => v === i).length > Math.floor(N / 4));
    }
    function pintar() {
      tab.style.gridTemplateColumns = "repeat(" + n + ", 1fr)";
      tab.innerHTML = orden.map((pz, pos) => {
        const x = pz % n, y = Math.floor(pz / n);
        return '<button type="button" class="pz-pieza' + (pz === pos ? " ok" : "") + (pos === sel ? " sel" : "") + '" data-pos="' + pos + '" style="background-image:url(\'' + img + "');background-size:" + (n * 100) + "% " + (n * 100) + "%;background-position:" + (x * 100 / (n - 1)) + "% " + (y * 100 / (n - 1)) + '%" aria-label="Pieza"></button>';
      }).join("");
    }
    function empezar(nn) {
      n = nn; sel = -1; movs = 0; listo = false;
      marco.classList.remove("pz-armado"); $(".pz-final").hidden = true;
      $(".pz-mov").textContent = "Movimientos: 0";
      mezclar(); pintar();
    }
    tab.addEventListener("click", (e) => {
      const b = e.target.closest(".pz-pieza"); if (!b || listo) return;
      const pos = +b.dataset.pos;
      if (sel < 0) { sel = pos; b.classList.add("sel"); return; }
      if (sel === pos) { sel = -1; b.classList.remove("sel"); return; }
      [orden[sel], orden[pos]] = [orden[pos], orden[sel]];
      const nuevos = [sel, pos].filter((q) => orden[q] === q);
      sel = -1; movs++;
      $(".pz-mov").textContent = "Movimientos: " + movs;
      pintar();
      nuevos.forEach((q) => {
        const el = tab.querySelector('[data-pos="' + q + '"]'); el.classList.add("pz-brilla");
        const r = el.getBoundingClientRect(); chispas(r.left + r.width / 2, r.top + r.height / 2, 6, ["❤︎", "✦"]);
      });
      if (orden.every((v, i) => v === i)) ganar();
    });
    function ganar() {
      listo = true;
      try { localStorage.setItem(PREFIJO + "-puzzle-" + d.dia, "1"); } catch (e) {}
      setTimeout(() => {
        marco.classList.add("pz-armado");
        confeti(70);
        const r = marco.getBoundingClientRect(); chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["❤︎", "✦", "✧", "♡"]);
        $(".pz-mov").textContent = "¡Lo armaste en " + movs + " movimientos, mi amor! 💕";
        setTimeout(() => { const f = $(".pz-final"); f.hidden = false; f.scrollIntoView({ behavior: "smooth", block: "start" }); }, 2200);
      }, 350);
    }
    $$(".pz-n").forEach((b) => b.addEventListener("click", () => {
      $$(".pz-n").forEach((x) => x.classList.toggle("activo", x === b));
      empezar(+b.dataset.n);
    }));
    $(".pz-ver").addEventListener("click", () => {
      if (listo) return;
      marco.classList.add("pz-mira"); setTimeout(() => marco.classList.remove("pz-mira"), 1600);
    });
    empezar(3);
    let ya = false; try { ya = localStorage.getItem(PREFIJO + "-puzzle-" + d.dia) === "1"; } catch (e) {}
    if (ya) $(".pz-final").hidden = false;
  }

  /* ---------- Día 21: un día pensando en ti ---------- */
  function iniciarSolsticio(d) {
    const esc_ = $(".sl-escena");
    if (!esc_) return;
    const H = d.horas || [], N = H.length, sol = $(".sl-sol"), luna = $(".sl-luna"), puntos = $$(".sl-punto");
    const paradas = H.map((_, k) => k / (N - 1));
    const vistos = new Set();
    let p = 0, actual = -1, arrastrando = false, terminado = false;
    const est = $(".sl-estrellas");
    for (let i = 0; i < 40; i++) { const e = document.createElement("i"); e.style.left = Math.random() * 100 + "%"; e.style.top = Math.random() * 60 + "%"; e.style.animationDelay = Math.random() * 3 + "s"; est.appendChild(e); }
    const CIELO = [[0, "#f6a5a0", "#ffdcae"], [.3, "#7cc1f2", "#d6efff"], [.55, "#4aa3ee", "#c3e6ff"], [.72, "#f0a066", "#ffd894"], [.86, "#6d4597", "#f2807a"], [1, "#0d1338", "#2a2c6c"]];
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    function mezcla(a, b, t) { const x = hex(a), y = hex(b); return "rgb(" + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",") + ")"; }
    function pintar() {
      let i = 0; while (i < CIELO.length - 2 && p > CIELO[i + 1][0]) i++;
      const [p0, a0, b0] = CIELO[i], [p1, a1, b1] = CIELO[i + 1], t = Math.max(0, Math.min(1, (p - p0) / (p1 - p0)));
      esc_.style.background = "linear-gradient(" + mezcla(a0, a1, t) + ", " + mezcla(b0, b1, t) + ")";
      const q = Math.min(p / .86, 1);
      sol.style.left = (8 + q * 84) + "%";
      sol.style.top = (p <= .86 ? 70 - Math.sin(q * Math.PI) * 56 : 70 + (p - .86) / .14 * 40) + "%";
      const noche = Math.max(0, Math.min(1, (p - .84) / .16));
      esc_.style.setProperty("--noche", noche);
      sol.style.opacity = 1 - Math.max(0, (p - .9) / .1);
    }
    function mostrar(k) {
      if (k === actual) return; actual = k;
      vistos.add(k);
      puntos.forEach((b, i) => { b.classList.toggle("activo", i === k); if (vistos.has(i)) b.classList.add("visto"); });
      const c = $(".sl-carta"); c.hidden = false;
      $(".sl-hora").textContent = (H[k].icono || "") + "  " + H[k].hora;
      $(".sl-texto").textContent = personal_(H[k].texto || "");
      c.classList.remove("sl-entra"); void c.offsetWidth; c.classList.add("sl-entra");
      if (k === N - 1 && !terminado) terminar();
    }
    function fijar(np) {
      const antes = p; p = Math.max(0, Math.min(1, np)); pintar();
      $(".sl-pista").classList.add("oculta");
      let k = 0; paradas.forEach((s, i) => { if (p >= s - .015) k = i; });
      paradas.forEach((s, i) => { if (s <= p + .015 && s >= Math.min(antes, p) - .015) vistos.add(i); });
      mostrar(k);
    }
    function terminar() {
      terminado = true;
      const r = luna.getBoundingClientRect();
      setTimeout(() => {
        chispas(r.left + r.width / 2, r.top + r.height / 2, 24, ["✦", "✧", "❤︎"]);
        const f = $(".sl-final"); f.hidden = false;
        const v = $(".sl-video video"); if (v) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }
        setTimeout(() => f.scrollIntoView({ behavior: "smooth", block: "start" }), 1600);
      }, 900);
    }
    function desdeX(e) { const r = esc_.getBoundingClientRect(); return (e.clientX - r.left - r.width * .08) / (r.width * .84) * .86 + (e.clientX - r.left > r.width * .92 ? (e.clientX - r.left - r.width * .92) / (r.width * .08) * .14 : 0); }
    esc_.addEventListener("pointerdown", (e) => { arrastrando = true; try { esc_.setPointerCapture(e.pointerId); } catch (er) {} fijar(desdeX(e)); });
    esc_.addEventListener("pointermove", (e) => { if (arrastrando) fijar(desdeX(e)); });
    const fin = () => { arrastrando = false; };
    esc_.addEventListener("pointerup", fin); esc_.addEventListener("pointercancel", fin);
    puntos.forEach((b) => b.addEventListener("click", () => fijar(paradas[+b.dataset.k])));
    pintar(); mostrar(0);
    // vale
    const clave = PREFIJO + "-desayuno-" + d.dia, btn = $(".sl-canjear");
    let canj = false; try { canj = localStorage.getItem(clave) === "1"; } catch (e) {}
    const txtCanj = "Canjeado ❤ ¡Te preparo tu desayunito!";
    if (canj) btn.textContent = txtCanj;
    btn.addEventListener("click", () => {
      try { localStorage.setItem(clave, "1"); } catch (e) {}
      btn.textContent = txtCanj;
      const r = btn.getBoundingClientRect(); chispas(r.left + r.width / 2, r.top, 14, ["❤︎", "✦", "☕"]);
      const msj = personal_(d.mensajeWhatsApp || "¡Amorcito! Quiero canjear mi vale 💕") + "\n\n" + CONFIG.nombre;
      if (numWA()) setTimeout(() => abrirWhatsApp(msj), 500); else avisar("¡Vale canjeado, mi amor! 💕");
    });
  }

  /* ---------- Día 20: corona de Adviento ---------- */
  function iniciarAdviento(d) {
    const velas = $$(".av-vela");
    if (!velas.length) return;
    const V = d.velas || [], escena = $(".av-escena"), carta = $(".av-carta");
    let prendidas = 0;
    velas.forEach((b) => b.addEventListener("click", () => {
      const k = +b.dataset.k;
      if (b.classList.contains("on")) { mostrar(k); return; }
      b.classList.add("on"); prendidas++;
      escena.style.setProperty("--luz", prendidas / 5);
      const r = b.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top, 12, ["✦", "✧", "❤︎"]);
      mostrar(k);
      if (prendidas === 4) { const c = $(".av-blanca"); c.disabled = false; c.classList.add("av-lista"); $(".av-guia").textContent = "Ahora enciende la velita blanca del centro, mi amor 🤍"; }
      else if (prendidas < 4) $(".av-guia").textContent = "Velitas encendidas: " + prendidas + " de 5";
      if (prendidas === 5) {
        escena.classList.add("av-completa");
        $(".av-guia").textContent = "¡Encendiste toda la corona! ✨";
        setTimeout(() => { confeti(40); const f = $(".av-final"); f.hidden = false; f.scrollIntoView({ behavior: "smooth", block: "start" }); }, 3200);
      }
    }));
    function mostrar(k) {
      const v = V[k]; if (!v) return;
      carta.hidden = false;
      $(".av-verso").textContent = "«" + personal_(v.verso) + "»";
      $(".av-cita").textContent = v.cita || "";
      $(".av-frase").textContent = personal_(v.frase || "");
      carta.classList.remove("av-entra"); void carta.offsetWidth; carta.classList.add("av-entra");
    }
  }

  /* ---------- Día 19: trineo ---------- */
  function iniciarTrineo(d) {
    const cv = $(".tn-canvas");
    if (!cv) return;
    const ctx = cv.getContext("2d"), META = d.meta || 30;
    let W = 0, H = 0, dpr = 1, raf = 0, ultimo = 0, jugando = false, pts = 0, t = 0, prox = 0, sacudir = 0;
    let trineo = { x: 0, w: 74 }, destino = null, cosas = [], textos = [], copos = [];
    const TIPOS = [
      { k: "gato", n: "Panshito", v: 3, p: 14 }, { k: "gato", n: "Michu", v: 3, p: 14 },
      { k: "anillo", v: 2, p: 12 }, { k: "reloj", v: 2, p: 12 },
      { k: "emo", e: "💄", v: 1, p: 10 }, { k: "emo", e: "💅", v: 1, p: 7 }, { k: "emo", e: "🪞", v: 1, p: 6 },
      { k: "emo", e: "🎀", v: 1, p: 7 }, { k: "emo", e: "👠", v: 1, p: 6 }, { k: "emo", e: "🎁", v: 1, p: 8 },
      { k: "carbon", v: -2, p: 12 }
    ];
    const TOT = TIPOS.reduce((a, x) => a + x.p, 0);
    function azar() { let r = Math.random() * TOT; for (const x of TIPOS) { if ((r -= x.p) < 0) return x; } return TIPOS[0]; }
    function medir() {
      const r = cv.getBoundingClientRect(); if (!r.width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!trineo.x) trineo.x = W / 2;
      if (!copos.length) copos = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.2, v: 18 + Math.random() * 30, f: Math.random() * 6 }));
    }
    // ---------- dibujos ----------
    function fondo() {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#1b2259"); g.addColorStop(.55, "#3b3f9a"); g.addColorStop(1, "#7a6fd0");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,248,210,.9)"; ctx.beginPath(); ctx.arc(W * .82, 58, 18, 0, 7); ctx.fill();
      ctx.fillStyle = "#3b3f9a"; ctx.beginPath(); ctx.arc(W * .82 + 8, 52, 16, 0, 7); ctx.fill();
      // luces navideñas
      ctx.strokeStyle = "#2e5a2a"; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = 0; x <= W; x += 4) ctx.lineTo(x, 10 + Math.sin(x / W * Math.PI * 3) * 6 + 6);
      ctx.stroke();
      const cols = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#f72585"];
      for (let i = 0, x = 12; x < W; x += 24, i++) {
        const y = 10 + Math.sin(x / W * Math.PI * 3) * 6 + 12, on = (Math.floor(t * 3) + i) % 3 !== 0;
        ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = on ? 1 : .35;
        ctx.shadowColor = cols[i % cols.length]; ctx.shadowBlur = on ? 10 : 0;
        ctx.beginPath(); ctx.ellipse(x, y, 4, 6, 0, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      // colinas, casitas y pinos
      ctx.fillStyle = "#dfe8ff"; ctx.beginPath(); ctx.moveTo(0, H - 60);
      ctx.quadraticCurveTo(W * .3, H - 95, W * .6, H - 62); ctx.quadraticCurveTo(W * .85, H - 40, W, H - 70); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      [[.12, 66, 1], [.3, 80, .8], [.72, 58, 1.1], [.9, 72, .9]].forEach(([fx, hy, s]) => pino(W * fx, H - hy, s));
      casita(W * .5, H - 74);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, H - 28); ctx.quadraticCurveTo(W * .5, H - 44, W, H - 26); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    }
    function pino(x, y, s) {
      ctx.fillStyle = "#6b4226"; ctx.fillRect(x - 3 * s, y, 6 * s, 9 * s);
      ctx.fillStyle = "#1f7a4a";
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x, y - 40 * s + i * 11 * s); ctx.lineTo(x + (14 + i * 4) * s, y - 14 * s + i * 8 * s); ctx.lineTo(x - (14 + i * 4) * s, y - 14 * s + i * 8 * s); ctx.fill(); }
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x, y - 41 * s, 3 * s, 0, 7); ctx.fill();
      ["#ff4d6d", "#4cc9f0", "#ffd166"].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + (i - 1) * 7 * s, y - 12 * s - i * 9 * s, 2 * s, 0, 7); ctx.fill(); });
    }
    function casita(x, y) {
      ctx.fillStyle = "#c2414f"; ctx.fillRect(x - 18, y - 22, 36, 24);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x - 24, y - 20); ctx.lineTo(x, y - 40); ctx.lineTo(x + 24, y - 20); ctx.fill();
      ctx.fillStyle = "#ffd166"; ctx.shadowColor = "#ffd166"; ctx.shadowBlur = 8; ctx.fillRect(x - 12, y - 15, 9, 8); ctx.fillRect(x + 4, y - 15, 9, 8); ctx.shadowBlur = 0;
    }
    function gato(x, y, r, nombre) {
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = "#f28c28";
      ctx.beginPath(); ctx.moveTo(-r * .85, -r * .35); ctx.lineTo(-r * .6, -r * 1.1); ctx.lineTo(-r * .15, -r * .75); ctx.fill();
      ctx.beginPath(); ctx.moveTo(r * .85, -r * .35); ctx.lineTo(r * .6, -r * 1.1); ctx.lineTo(r * .15, -r * .75); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * .9, 0, 7); ctx.fill();
      ctx.fillStyle = "#ffc4d0"; ctx.beginPath(); ctx.moveTo(-r * .62, -r * .55); ctx.lineTo(-r * .55, -r * .9); ctx.lineTo(-r * .32, -r * .7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(r * .62, -r * .55); ctx.lineTo(r * .55, -r * .9); ctx.lineTo(r * .32, -r * .7); ctx.fill();
      ctx.strokeStyle = "#c4621a"; ctx.lineWidth = r * .12; ctx.lineCap = "round";
      [-.25, 0, .25].forEach((o) => { ctx.beginPath(); ctx.moveTo(r * o, -r * .85); ctx.lineTo(r * o * .8, -r * .55); ctx.stroke(); });
      ctx.fillStyle = "#fff3e0"; ctx.beginPath(); ctx.ellipse(0, r * .35, r * .5, r * .38, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#2b1a12"; ctx.beginPath(); ctx.ellipse(-r * .33, -r * .1, r * .1, r * .15, 0, 0, 7); ctx.ellipse(r * .33, -r * .1, r * .1, r * .15, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#ff7a9a"; ctx.beginPath(); ctx.moveTo(-r * .1, r * .18); ctx.lineTo(r * .1, r * .18); ctx.lineTo(0, r * .3); ctx.fill();
      ctx.strokeStyle = "#5a3a2a"; ctx.lineWidth = 1;
      [-1, 1].forEach((sg) => { ctx.beginPath(); ctx.moveTo(sg * r * .25, r * .32); ctx.lineTo(sg * r * .95, r * .22); ctx.moveTo(sg * r * .25, r * .38); ctx.lineTo(sg * r * .95, r * .45); ctx.stroke(); });
      ctx.fillStyle = "#e8546b"; ctx.fillRect(-r * .55, r * .72, r * 1.1, r * .16);
      ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(0, r * .9, r * .12, 0, 7); ctx.fill();
      ctx.font = "800 " + Math.round(r * .55) + 'px "Nunito", sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(40,20,60,.75)"; ctx.strokeText(nombre, 0, -r * 1.35); ctx.fillStyle = "#fff"; ctx.fillText(nombre, 0, -r * 1.35);
      ctx.restore();
    }
    function oro(x0, y0, x1, y1) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, "#fff1b0"); g.addColorStop(.45, "#e9b93f"); g.addColorStop(1, "#a8761e"); return g; }
    function anillo(x, y, r) {
      ctx.save(); ctx.translate(x, y);
      ctx.strokeStyle = oro(-r, -r, r, r); ctx.lineWidth = r * .32; ctx.beginPath(); ctx.ellipse(-r * .28, 0, r * .55, r * .62, 0, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(r * .32, r * .05, r * .55, r * .62, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(-r * .6, -r * .4, r * .1, 0, 7); ctx.fill();
      ctx.restore();
    }
    function reloj(x, y, r) {
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = oro(-r, -r, r, r); ctx.fillRect(-r * .32, -r * 1.05, r * .64, r * 2.1);
      ctx.beginPath(); ctx.arc(0, 0, r * .66, 0, 7); ctx.fill();
      ctx.fillStyle = "#fffaf0"; ctx.beginPath(); ctx.arc(0, 0, r * .5, 0, 7); ctx.fill();
      ctx.strokeStyle = "#5a3a12"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r * .35); ctx.moveTo(0, 0); ctx.lineTo(r * .25, r * .1); ctx.stroke();
      ctx.fillStyle = "#e8546b"; ctx.beginPath(); ctx.arc(0, -r * .5, r * .07, 0, 7); ctx.fill();
      ctx.restore();
    }
    function carbon(x, y, r) {
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = "#2a2a2e"; ctx.beginPath();
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, rr = r * (.75 + (i % 2) * .2); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.fill(); ctx.fillStyle = "#55555c"; ctx.beginPath(); ctx.arc(-r * .25, -r * .25, r * .2, 0, 7); ctx.fill();
      ctx.restore();
    }
    function dibujarTrineo() {
      const x = trineo.x, y = H - 52, w = trineo.w;
      ctx.save(); ctx.translate(x + (sacudir > 0 ? Math.sin(t * 60) * 4 : 0), y);
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-w * .55, 18); ctx.lineTo(w * .45, 18); ctx.quadraticCurveTo(w * .62, 18, w * .6, 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-w * .3, 18); ctx.lineTo(-w * .3, 10); ctx.moveTo(w * .25, 18); ctx.lineTo(w * .25, 10); ctx.stroke();
      const g = ctx.createLinearGradient(0, -14, 0, 12); g.addColorStop(0, "#ff4d6d"); g.addColorStop(1, "#b5172f");
      ctx.fillStyle = g; ctx.beginPath();
      ctx.moveTo(-w * .5, -10); ctx.quadraticCurveTo(-w * .55, 12, -w * .38, 12); ctx.lineTo(w * .42, 12); ctx.quadraticCurveTo(w * .55, 10, w * .5, -2); ctx.quadraticCurveTo(w * .2, -4, w * .05, -14); ctx.lineTo(-w * .5, -14); ctx.fill();
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w * .48, 4); ctx.lineTo(w * .46, 4); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-9, -8, -4, -16, 0, -10); ctx.bezierCurveTo(4, -16, 9, -8, 0, 0); ctx.fill();
      ctx.fillStyle = "#1f7a4a"; ctx.fillRect(-w * .45, -26, 16, 13); ctx.fillStyle = "#ffd166"; ctx.fillRect(-w * .45 + 6, -26, 4, 13);
      ctx.fillStyle = "#4cc9f0"; ctx.fillRect(-w * .45 + 18, -22, 13, 9); ctx.fillStyle = "#fff"; ctx.fillRect(-w * .45 + 23, -22, 3, 9);
      ctx.restore();
    }
    // ---------- lógica ----------
    function cuadro(now) {
      const dt = Math.min(.05, (now - (ultimo || now)) / 1000); ultimo = now; t += dt;
      if (destino !== null) trineo.x += (destino - trineo.x) * Math.min(1, dt * 16);
      trineo.x = Math.max(trineo.w / 2, Math.min(W - trineo.w / 2, trineo.x));
      if (sacudir > 0) sacudir -= dt;
      fondo();
      copos.forEach((c) => { c.y += c.v * dt; c.x += Math.sin(t + c.f) * 8 * dt; if (c.y > H) { c.y = -4; c.x = Math.random() * W; } ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7); ctx.fill(); });
      if (jugando) {
        prox -= dt;
        const nivel = Math.min(1, pts / META);
        if (prox <= 0) { const ti = azar(); cosas.push({ ti, x: 20 + Math.random() * (W - 40), y: -24, v: 85 + nivel * 90 + Math.random() * 40, r: ti.k === "gato" ? 20 : 17, a: Math.random() * 6 }); prox = .75 - nivel * .3; }
        const ty = H - 58;
        cosas = cosas.filter((c) => {
          c.y += c.v * dt; c.a += dt * 2;
          if (c.y > ty - 16 && c.y < ty + 18 && Math.abs(c.x - trineo.x) < trineo.w / 2 + c.r * .8) { atrapar(c); return false; }
          return c.y < H + 30;
        });
      }
      cosas.forEach((c) => {
        const ti = c.ti, sw = Math.sin(c.a) * .15;
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(sw);
        if (ti.k === "gato") gato(0, 0, c.r, ti.n);
        else if (ti.k === "anillo") anillo(0, 0, c.r);
        else if (ti.k === "reloj") reloj(0, 0, c.r);
        else if (ti.k === "carbon") carbon(0, 0, c.r);
        else { ctx.font = Math.round(c.r * 1.9) + "px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ti.e, 0, 0); }
        ctx.restore();
      });
      dibujarTrineo();
      textos = textos.filter((x) => (x.vida -= dt) > 0);
      textos.forEach((x) => { ctx.globalAlpha = Math.min(1, x.vida * 1.5); ctx.font = '800 15px "Nunito", sans-serif'; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(30,20,60,.8)"; ctx.strokeText(x.txt, x.x, x.y - (1.2 - x.vida) * 40); ctx.fillStyle = x.col; ctx.fillText(x.txt, x.x, x.y - (1.2 - x.vida) * 40); ctx.globalAlpha = 1; });
      raf = requestAnimationFrame(cuadro);
    }
    function atrapar(c) {
      const ti = c.ti;
      pts = Math.max(0, pts + ti.v);
      const txt = ti.k === "gato" ? "+3 ¡" + ti.n + "! 😻" : ti.k === "anillo" ? "+2 💍 ¡Anillito!" : ti.k === "reloj" ? "+2 ⌚ ¡De oro!" : ti.k === "carbon" ? "−2 ¡Carboncito!" : "+1";
      textos.push({ txt, x: Math.max(60, Math.min(W - 60, c.x)), y: H - 90, vida: 1.2, col: ti.v < 0 ? "#cfd2dc" : "#ffe08a" });
      if (ti.v < 0) sacudir = .35;
      else { const r = cv.getBoundingClientRect(); chispas(r.left + c.x, r.top + H - 70, ti.v > 1 ? 8 : 4, ["✦", "❤︎", "❄︎"]); }
      $(".tn-pts").textContent = "🎁 " + Math.min(pts, META) + " / " + META;
      $(".tn-barra i").style.width = Math.min(100, pts / META * 100) + "%";
      if (pts >= META) ganar();
    }
    function ganar() {
      jugando = false; cosas = [];
      try { localStorage.setItem(PREFIJO + "-trineo-" + d.dia, "1"); } catch (e) {}
      confeti(80);
      textos.push({ txt: "¡Lo lograste, mi amor! 🎉", x: W / 2, y: H / 2, vida: 2.4, col: "#ffe08a" });
      setTimeout(() => { const pr = $(".tn-premio"); pr.hidden = false; pr.scrollIntoView({ behavior: "smooth", block: "start" }); }, 1800);
    }
    function empezar() {
      pts = 0; cosas = []; textos = []; prox = .6; jugando = true;
      $(".tn-pts").textContent = "🎁 0 / " + META; $(".tn-barra i").style.width = "0%";
      $(".tn-portada").hidden = true;
      $(".tn-juego").scrollIntoView({ behavior: "smooth", block: "center" });
    }
    function mover(e) { const r = cv.getBoundingClientRect(); destino = e.clientX - r.left; }
    cv.addEventListener("pointerdown", (e) => { mover(e); try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
    cv.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.buttons || e.pressure) mover(e); });
    $(".tn-jugar").addEventListener("click", empezar);
    $(".tn-otra").addEventListener("click", () => { $(".tn-premio").hidden = true; empezar(); });
    let ya = false; try { ya = localStorage.getItem(PREFIJO + "-trineo-" + d.dia) === "1"; } catch (e) {}
    if (ya) { $(".tn-premio").hidden = false; $(".tn-jugar").textContent = "Jugar otra vez 🛷"; }
    requestAnimationFrame(() => { medir(); raf = requestAnimationFrame(cuadro); });
    window.__alCerrar = () => { cancelAnimationFrame(raf); jugando = false; };
  }

  /* ---------- Día 18: diario ---------- */
  function iniciarDiario(d) {
    const cand = $(".dr-candado");
    if (!cand) return;
    const P = d.paginas || [], hoja = $(".dr-hoja"), caja = $(".dr-texto"), pasar = $(".dr-pasar");
    let pag = -1, items = [], ii = 0, ci = 0, timer = 0, escribiendo = false;
    function terminarPagina() {
      clearTimeout(timer); escribiendo = false;
      items.forEach((it) => { it.el.textContent = it.txt; });
      $(".dr-toca").hidden = true;
      if (pag === P.length - 1) {
        const f = $(".dr-foto");
        if (f.hidden) { f.hidden = false; f.classList.add("dr-pega"); }
        pasar.textContent = "Cerrar el diario 💕";
      } else pasar.textContent = "Pasar la página ➜";
      pasar.hidden = false;
    }
    function paso() {
      if (ii >= items.length) { terminarPagina(); return; }
      const it = items[ii];
      ci++;
      it.el.textContent = it.txt.slice(0, ci);
      if (ci >= it.txt.length) { ii++; ci = 0; timer = setTimeout(paso, 260); return; }
      const ch = it.txt[ci - 1];
      timer = setTimeout(paso, /[.,:;!?…]/.test(ch) ? 140 : 26);
    }
    function mostrar(k) {
      pag = k;
      const pg = P[k];
      $(".dr-pag").textContent = "Página " + (k + 1) + " de " + P.length;
      $(".dr-titulo-pag").textContent = personal_(pg.titulo || "");
      caja.innerHTML = "";
      items = (pg.parrafos || []).map((t) => { const el = document.createElement("p"); caja.appendChild(el); return { el, txt: personal_(t) }; });
      $(".dr-foto").hidden = true;
      pasar.hidden = true; $(".dr-toca").hidden = false;
      hoja.classList.remove("dr-gira"); void hoja.offsetWidth; hoja.classList.add("dr-gira");
      ii = 0; ci = 0; escribiendo = true;
      timer = setTimeout(paso, 700);
    }
    hoja.addEventListener("click", (e) => { if (escribiendo && !e.target.closest(".dr-pasar")) terminarPagina(); });
    pasar.addEventListener("click", () => {
      if (pag < P.length - 1) {
        mostrar(pag + 1);
        $(".dr-escena").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      pasar.hidden = true;
      const c = $(".dr-cierre"); c.hidden = false;
      const r = pasar.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top, 26, ["❤︎", "✦", "♡", "✧"]);
      setTimeout(() => c.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
    });
    cand.addEventListener("click", () => {
      if (pag >= 0) return;
      $(".dr-libro").classList.add("dr-abierto");
      const r = cand.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 18, ["✦", "✧", "❤︎"]);
      setTimeout(() => { $(".dr-libro").hidden = true; hoja.hidden = false; mostrar(0); }, 1200);
    });
    window.__alCerrar = () => clearTimeout(timer);
  }

  /* ---------- Día 17: playlist ---------- */
  function iniciarPlaylist(d) {
    const C = d.canciones || [];
    if (!C.length || !$(".pl-walkman")) return;
    const tarjeta = $(".modal-tarjeta"), barra = $(".pl-barra i"), play = $(".pl-play");
    const temas = $$(".pl-tema"), oidas = new Set();
    let actual = -1, audio = null;
    function parar() { if (audio) { audio.pause(); audio.src = ""; audio = null; } tarjeta.classList.remove("pl-sonando"); }
    window.__alCerrar = parar;
    function estado(sonando) {
      tarjeta.classList.toggle("pl-sonando", sonando);
      play.textContent = sonando ? "❚❚" : "▶︎";
      play.setAttribute("aria-label", sonando ? "Pausar" : "Reproducir");
    }
    function tocar(k) {
      parar();
      actual = (k + C.length) % C.length;
      const c = C[actual];
      audio = new Audio(c.audio);
      audio.addEventListener("timeupdate", () => { if (audio && audio.duration) barra.style.width = (100 * audio.currentTime / audio.duration) + "%"; });
      audio.addEventListener("play", () => estado(true));
      audio.addEventListener("pause", () => estado(false));
      audio.addEventListener("ended", () => tocar(actual + 1));
      const pr = audio.play(); if (pr && pr.catch) pr.catch(() => estado(false));
      barra.style.width = "0%";
      $(".pl-ahora").textContent = c.titulo;
      $(".pl-artista").textContent = c.artista;
      temas.forEach((t, i) => t.classList.toggle("activo", i === actual));
      const caja = $(".pl-porque");
      caja.hidden = false;
      $(".pl-porque-txt").textContent = personal_(c.porque || "");
      caja.classList.remove("pl-entra"); void caja.offsetWidth; caja.classList.add("pl-entra");
      oidas.add(actual);
      temas[actual].classList.add("oida");
      $(".pl-cuenta").textContent = oidas.size < C.length ? "Escuchaste " + oidas.size + " de " + C.length : "¡Escuchaste todo el casete, mi amor! 🎧❤";
      if (oidas.size >= (d.notaDespues || 3)) $(".pl-nota-btn").hidden = !$(".pl-final").hidden;
      if (oidas.size === C.length && $(".pl-final").hidden) mostrarFinal(true);
    }
    temas.forEach((t) => t.addEventListener("click", () => {
      const k = +t.dataset.k;
      if (k === actual && audio) { audio.paused ? audio.play().catch(() => {}) : audio.pause(); return; }
      tocar(k);
      setTimeout(() => $(".pl-walkman").scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }));
    play.addEventListener("click", () => {
      if (!audio) { tocar(actual < 0 ? 0 : actual); return; }
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    });
    $(".pl-sig").addEventListener("click", () => tocar(actual + 1));
    $(".pl-ant").addEventListener("click", () => tocar(actual - 1));
    function mostrarFinal(auto) {
      $(".pl-nota-btn").hidden = true;
      const f = $(".pl-final"); f.hidden = false;
      const r = f.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 20, 24, ["♪", "♫", "❤︎", "✦"]);
      if (!auto) f.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    $(".pl-nota-btn").addEventListener("click", () => mostrarFinal(false));
  }

  /* ---------- Día 16: mapa de nuestros lugares ---------- */
  function iniciarMapa(d) {
    const mapa = $(".mp-mapa");
    if (!mapa) return;
    const L = d.lugares || [], F = d.final || {}, hoja = $(".mp-hoja"), yo = $(".mp-yo");
    const pins = $$(".mp-pin:not(.mp-pin-final)"), fin = $(".mp-pin-final");
    let visitados = 0, abierto = -1;
    function moverYo(x, y) { yo.style.left = (x / 3) + "%"; yo.style.top = (y / 4) + "%"; }
    moverYo(L[0] ? L[0].x - 26 : 30, L[0] ? L[0].y + 22 : 370);
    function trazar(i) { const m = $('.mp-revela[data-i="' + i + '"]'); if (m) m.classList.add("ya"); }
    function abrir(k) {
      const l = L[k]; abierto = k;
      $(".mp-parada").textContent = "Parada " + (k + 1) + " de " + L.length + "  " + (l.icono || "");
      $(".mp-media").innerHTML = l.video
        ? '<video src="' + esc(l.video) + '" muted loop playsinline autoplay></video>'
        : '<img src="' + esc(l.foto) + '" alt="">';
      const v = $(".mp-media video"); if (v) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }
      $(".mp-nombre").textContent = l.nombre;
      $(".mp-chip").textContent = personal_(l.recuerdo || "");
      $(".mp-texto").textContent = personal_(l.mensaje || "");
      $(".mp-seguir").textContent = k === L.length - 1 && visitados <= k + 1 ? "Ir al destino final ❤" : "Seguir el camino ➜";
      hoja.hidden = false; hoja.scrollTop = 0;
      hoja.classList.remove("mp-entra"); void hoja.offsetWidth; hoja.classList.add("mp-entra");
      $(".mp-escena").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    pins.forEach((b) => b.addEventListener("click", () => {
      const k = +b.dataset.k;
      if (k > visitados) return;
      moverYo(L[k].x, L[k].y);
      const r = b.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 12, ["❤︎", "✦", "✧"]);
      if (k === visitados) {
        b.classList.remove("mp-sig"); b.classList.add("mp-visto");
        visitados++;
        $(".mp-progreso").textContent = "Parada " + visitados + " de " + L.length;
      }
      setTimeout(() => abrir(k), 450);
    }));
    $(".mp-seguir").addEventListener("click", () => {
      const v = $(".mp-media video"); if (v) v.pause();
      hoja.hidden = true;
      if (abierto === visitados - 1) {
        trazar(visitados);
        if (visitados < L.length) {
          const s = pins[visitados]; s.disabled = false; s.classList.add("mp-sig");
        } else {
          fin.disabled = false; fin.classList.add("mp-sig");
          $(".mp-progreso").textContent = "¡Falta el destino final, mi amor! ❤";
        }
      }
    });
    fin.addEventListener("click", () => {
      if (fin.classList.contains("mp-visto")) { $(".mp-fin").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      fin.classList.remove("mp-sig"); fin.classList.add("mp-visto");
      moverYo(F.x || 200, F.y || 55);
      mapa.classList.add("mp-completo");
      const r = fin.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + r.height / 2, 34, ["❤︎", "✦", "✧", "♡"]);
      confeti(50);
      $(".mp-progreso").textContent = "¡Recorriste todo nuestro mapa! 🗺️❤";
      setTimeout(() => { $(".mp-fin").hidden = false; $(".mp-fin").scrollIntoView({ behavior: "smooth", block: "start" }); }, 1400);
    });
  }

  /* ---------- Día 15: tarjeta para raspar ---------- */
  function iniciarRaspa(d) {
    const zona = $(".rs-zona"), cv = $(".rs-capa");
    if (!zona || !cv) return;
    const tarjeta = $(".modal-tarjeta"), ctx = cv.getContext("2d");
    const claveR = PREFIJO + "-raspa-" + d.dia, claveC = PREFIJO + "-salida-" + d.dia;
    let listo = false, raspando = false, ultimo = null, chequeo = 0, w = 0, h = 0;
    function pintar() {
      const r = zona.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#b8862f"); g.addColorStop(.25, "#f3d27a"); g.addColorStop(.5, "#c99a3c");
      g.addColorStop(.75, "#f6dc8c"); g.addColorStop(1, "#a97a26");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = Math.random() < .5 ? "rgba(255,248,220,.7)" : "rgba(120,80,20,.25)";
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
      }
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(110,70,15,.22)";
      ctx.font = Math.round(w * .07) + "px serif";
      for (let y = 30; y < h; y += 56) for (let x = 24 + ((y / 56) % 2) * 28; x < w; x += 56) ctx.fillText("♥", x, y);
      ctx.fillStyle = "rgba(255,250,235,.95)";
      ctx.shadowColor = "rgba(90,55,10,.45)"; ctx.shadowBlur = 6;
      ctx.font = "800 " + Math.round(w * .095) + 'px "Nunito", sans-serif';
      ctx.fillText("RASPA AQUÍ", w / 2, h * .44);
      ctx.font = Math.round(w * .085) + 'px "Great Vibes", cursive';
      ctx.fillText("con tu dedito, mi amor", w / 2, h * .56);
      ctx.shadowBlur = 0;
    }
    function raspar(p) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(30, w * .13);
      ctx.strokeStyle = "#000";
      ctx.beginPath(); ctx.moveTo((ultimo || p).x, (ultimo || p).y); ctx.lineTo(p.x + .01, p.y); ctx.stroke();
      if (Math.random() < .25) chispas(p.cx, p.cy, 1, ["✦", "✧"]);
      ultimo = p;
      const t = performance.now();
      if (t - chequeo > 200) { chequeo = t; if (raspado() > .55) revelar(true); }
    }
    function raspado() {
      const dt = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let c = 0, n = 0;
      for (let i = 3; i < dt.length; i += 4 * 23) { n++; if (dt[i] < 90) c++; }
      return n ? c / n : 0;
    }
    function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, cx: e.clientX, cy: e.clientY }; }
    function revelar(animar) {
      if (listo) return; listo = true;
      tarjeta.classList.add("rs-listo");
      try { localStorage.setItem(claveR, "1"); } catch (e) {}
      $(".rs-despues").hidden = false;
      if (!animar) { cv.style.display = "none"; return; }
      const r = zona.getBoundingClientRect();
      confeti(60);
      chispas(r.left + r.width / 2, r.top + r.height / 2, 30, ["✦", "✧", "❤︎", "🎉"]);
      setTimeout(() => $(".rs-despues").scrollIntoView({ behavior: "smooth", block: "start" }), 2200);
    }
    cv.addEventListener("pointerdown", (e) => { if (listo) return; raspando = true; ultimo = null; try { cv.setPointerCapture(e.pointerId); } catch (er) {} raspar(pos(e)); });
    cv.addEventListener("pointermove", (e) => { if (raspando && !listo) raspar(pos(e)); });
    const fin = () => { raspando = false; ultimo = null; };
    cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
    let ya = false;
    try { ya = localStorage.getItem(claveR) === "1"; } catch (e) {}
    if (ya) revelar(false);
    else {
      requestAnimationFrame(pintar);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!listo && !ultimo) pintar(); });
    }
    const btn = $(".rs-canjear");
    let canj = false;
    try { canj = localStorage.getItem(claveC) === "1"; } catch (e) {}
    if (canj) btn.textContent = "Salida canjeada ❤ ¡Pídemela otra vez cuando quieras!";
    btn.addEventListener("click", () => {
      try { localStorage.setItem(claveC, "1"); } catch (e) {}
      btn.textContent = "Salida canjeada ❤ ¡Pídemela otra vez cuando quieras!";
      const r = btn.getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top, 14, ["❤︎", "✦"]);
      const msj = personal_(d.mensajeWhatsApp || "¡Amorcito! 🎟️ Raspé mi tarjeta y me gané una salida contigo 💕") + "\n\n" + CONFIG.nombre;
      if (numWA()) setTimeout(() => abrirWhatsApp(msj), 500); else avisar("¡Salida canjeada, mi amor! 💕");
    });
  }

  /* ---------- Vale / boleto ---------- */
  function iniciarVale(d) {
    const tarjeta = $(".modal-tarjeta"), sobre = $(".vale-sobre"), canjear = $(".vale-canjear");
    if (!sobre) return;
    const clave = PREFIJO + "-vale-" + d.dia;
    let canjeado = false;
    try { canjeado = localStorage.getItem(clave) === "1"; } catch (e) {}
    function marcarCanjeado(animar) {
      tarjeta.classList.add("vale-canjeado");
      if (animar) tarjeta.classList.add("vale-sellando");
      canjear.textContent = "¡Canjeado! Nos vemos ahí ❤";
      canjear.disabled = true;
    }
    function abrir() {
      if (tarjeta.classList.contains("vale-abierto")) return;
      tarjeta.classList.add("vale-abierto");
      setTimeout(() => {
        const r = $(".vale-boleto").getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 22, ["✦", "✧", "❤︎"]);
      }, 900);
    }
    sobre.addEventListener("click", abrir);
    sobre.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });
    $$(".vale-pista").forEach((b) => b.addEventListener("click", () => {
      if (b.classList.contains("vista")) return;
      b.classList.add("vista");
      const sig = $('.vale-pista[data-i="' + (+b.dataset.i + 1) + '"]');
      if (sig) { sig.disabled = false; sig.querySelector("small").textContent = "Toca para descubrirla"; }
    }));
    canjear.addEventListener("click", () => {
      if (canjeado) return;
      canjeado = true;
      try { localStorage.setItem(clave, "1"); } catch (e) {}
      marcarCanjeado(true);
      setTimeout(() => {
        const r = $(".vale-boleto").getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 2, 30);
      }, 450);
    });
    if (canjeado) { tarjeta.classList.add("vale-abierto", "vale-sin-animacion"); marcarCanjeado(false); }
  }

  /* ---------- Tocadiscos ---------- */
  function iniciarTocadiscos(d) {
    const td = $(".tocadiscos"), disco = $(".td-disco"), notas = $(".td-notas"), pista = $(".td-pista");
    if (!td || !d.audio) return;
    let iniciado = false, tNotas = null;
    function estado(sonando) {
      td.classList.toggle("sonando", sonando);
      pista.textContent = sonando ? "Toca el disco para pausarla" : (iniciado ? "Toca el disco para seguir escuchándola" : "Toca el disco para escucharla");
      clearInterval(tNotas);
      if (sonando) tNotas = setInterval(nota, 650);
    }
    function nota() {
      if (!document.body.contains(notas)) { clearInterval(tNotas); return; }
      const n = document.createElement("span");
      n.textContent = ["♪", "♫", "❤︎", "♬"][Math.floor(Math.random() * 4)];
      n.style.left = (15 + Math.random() * 70) + "%";
      n.style.setProperty("--dx", (Math.random() * 60 - 30).toFixed(0) + "px");
      n.style.setProperty("--t", (14 + Math.random() * 12).toFixed(0) + "px");
      notas.appendChild(n);
      setTimeout(() => n.parentNode && n.parentNode.removeChild(n), 2600);
    }
    disco.addEventListener("click", () => {
      if (!iniciado) {
        iniciado = true;
        td.classList.add("brazo-abajo");
        Musica.tocar(d.audio);
        Musica.alCambiar = estado;
        estado(true);
      } else {
        Musica.alternar();
      }
    });
  }

  /* ---------- Galleta de la fortuna ---------- */
  function iniciarGalleta(frases, d) {
    const tarjeta = $(".modal-tarjeta");
    const galleta = $(".galleta"), migas = $(".galleta-migas"), frase = $(".galleta-frase");
    const otra = $(".galleta-otra"), cuenta = $(".galleta-cuenta");
    if (!galleta || !frases.length) return;
    let n = 0, estado = "entera";

    function romper() {
      if (estado !== "entera") return;
      estado = "rompiendo";
      galleta.classList.add("tiembla");
      setTimeout(() => {
        galleta.classList.remove("tiembla");
        const actual = frases[n % frases.length];
        const obj = typeof actual === "string" ? { texto: actual } : (actual || {});
        frase.textContent = personal_(obj.texto);
        const caja = $(".galleta-numero");
        if (caja) {
          const num = obj.numero || d.numero || "";
          const txt = obj.numero ? obj.numeroTexto : d.numeroTexto;
          caja.hidden = !num;
          caja.querySelector("strong").textContent = num;
          caja.querySelector("span").textContent = personal_(txt || "");
          caja.classList.toggle("largo", num.length > 6);
        }
        tarjeta.classList.add("galleta-rota");
        // migajas
        migas.innerHTML = "";
        for (let k = 0; k < 14; k++) {
          const m = document.createElement("i");
          m.style.setProperty("--dx", (Math.random() * 180 - 90).toFixed(0) + "px");
          m.style.setProperty("--dy", (Math.random() * 50 + 20).toFixed(0) + "px");
          m.style.setProperty("--t", (3 + Math.random() * 5).toFixed(1) + "px");
          m.style.setProperty("--r", (Math.random() * 360).toFixed(0) + "deg");
          migas.appendChild(m);
        }
        const r = galleta.getBoundingClientRect();
        chispas(r.left + r.width / 2, r.top + r.height / 3, 14, ["✦", "✧", "❤︎"]);
        n++;
        cuenta.textContent = frases.length > 1 ? "Galleta " + Math.min(n, frases.length) + " de " + frases.length : "";
        otra.textContent = n >= frases.length ? "Volver a empezar" : "Abrir otra galleta";
        otra.hidden = frases.length < 2;
        estado = "rota";
      }, 650);
    }
    function nueva() {
      if (estado !== "rota") return;
      if (n >= frases.length) n = 0;
      tarjeta.classList.remove("galleta-rota");
      estado = "entera";
      galleta.classList.add("vuelve");
      setTimeout(() => galleta.classList.remove("vuelve"), 600);
    }
    galleta.addEventListener("click", romper);
    otra.addEventListener("click", nueva);
  }

  /* ---------- Álbum de fotos que se revelan ---------- */
  function iniciarAlbum(fotos) {
    const pila = $(".album-pila"), cuenta = $(".album-cuenta");
    if (!pila || !fotos.length) return;
    let i = 0, ocupado = false;
    // precargar
    fotos.forEach((f) => { if (f.src) { const im = new Image(); im.src = f.src; } });
    const mensaje = $(".album-mensaje");

    function crear(idx, clase) {
      const f = fotos[idx];
      const fig = document.createElement("figure");
      fig.className = "album-polaroid " + clase;
      fig.style.setProperty("--giro", ((idx * 37) % 9 - 4) + "deg");
      const medio = f.video
        ? '<video src="' + esc(f.video) + '" autoplay muted loop playsinline webkit-playsinline preload="auto"></video>'
        : '<img src="' + esc(f.src) + '" alt="Foto ' + (idx + 1) + '" draggable="false">';
      fig.innerHTML = '<div class="album-foto">' + medio + "</div>" +
        '<figcaption>' + (f.texto ? esc(f.texto) : "&nbsp;") + "</figcaption>";
      pila.appendChild(fig);
      const v = fig.querySelector("video");
      if (v) { v.muted = true; const pp = v.play(); if (pp && pp.catch) pp.catch(() => {}); }
      if (mensaje) {
        mensaje.classList.remove("visible");
        void mensaje.offsetWidth;
        mensaje.textContent = f.mensaje ? personal_(f.mensaje) : "";
        mensaje.classList.toggle("visible", !!f.mensaje);
      }
      return fig;
    }
    function actualizarCuenta() { cuenta.textContent = (i + 1) + " / " + fotos.length; }
    function ir(dir) {
      if (ocupado || fotos.length < 2) return;
      ocupado = true;
      const actual = $(".album-polaroid.activa", pila);
      i = (i + dir + fotos.length) % fotos.length;
      if (actual) {
        actual.classList.remove("activa");
        actual.classList.add(dir > 0 ? "sale-izq" : "sale-der");
        setTimeout(() => actual.parentNode && actual.parentNode.removeChild(actual), 500);
      }
      crear(i, "activa");
      actualizarCuenta();
      setTimeout(() => (ocupado = false), 380);
    }
    crear(0, "activa");
    actualizarCuenta();

    $$("[data-album]").forEach((b) => b.addEventListener("click", () => ir(+b.dataset.album)));
    let x0 = null, movido = false;
    pila.addEventListener("pointerdown", (e) => { x0 = e.clientX; movido = false; });
    pila.addEventListener("pointermove", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 10) movido = true; });
    pila.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
      else if (!movido) ir(1);
    });
    pila.addEventListener("pointercancel", () => (x0 = null));
  }

  /* ---------- Música de cada puerta ---------- */
  const Musica = {
    audio: null, fundido: null, alCambiar: null,
    tocar(src, bucle) {
      this.parar(true);
      const a = new Audio(src);
      a.loop = !!bucle;
      a.volume = 0;
      a.addEventListener("play", () => this.alCambiar && this.alCambiar(true));
      a.addEventListener("pause", () => this.alCambiar && this.alCambiar(false));
      a.addEventListener("ended", () => this.alCambiar && this.alCambiar(false));
      this.audio = a;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      this.fundir(0.9, 1500);
    },
    sonando() { return !!(this.audio && !this.audio.paused); },
    alternar() {
      const a = this.audio; if (!a) return;
      if (a.paused) { a.play().catch(() => {}); this.fundir(0.9, 600); } else a.pause();
    },
    fundir(destino, ms, alTerminar) {
      const a = this.audio; if (!a) return;
      clearInterval(this.fundido);
      const inicio = a.volume, t0 = Date.now();
      this.fundido = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / ms);
        try { a.volume = inicio + (destino - inicio) * k; } catch (e) { /* iPhone no deja cambiar volumen */ }
        if (k >= 1) { clearInterval(this.fundido); if (alTerminar) alTerminar(); }
      }, 40);
    },
    parar(inmediato) {
      const a = this.audio; if (!a) return;
      this.audio = null; this.alCambiar = null;
      clearInterval(this.fundido);
      if (inmediato) { a.pause(); return; }
      const inicio = a.volume, t0 = Date.now();
      const id = setInterval(() => {
        const k = Math.min(1, (Date.now() - t0) / 700);
        try { a.volume = inicio * (1 - k); } catch (e) {}
        if (k >= 1) { clearInterval(id); a.pause(); a.currentTime = 0; }
      }, 40);
      setTimeout(() => a.pause(), 900); // por si el celular no deja bajar el volumen
    }
  };


  /* ---------- Música de la portada ---------- */
  const Portada = {
    a: null, quiere: true, porModal: false,
    iniciar() {
      if (!CONFIG.musicaPortada) return;
      const a = this.a = new Audio(CONFIG.musicaPortada);
      a.loop = true; try { a.volume = 0.6; } catch (e) {}
      const btn = $("#musica-portada");
      btn.hidden = false;
      const pintar = () => { btn.classList.toggle("sonando", !a.paused && !a.muted); btn.classList.toggle("apagada", !this.quiere); };
      a.addEventListener("play", pintar); a.addEventListener("pause", pintar);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (Date.now() - (this.t0 || 0) < 1200) return; // ese mismo toque acaba de prender la música
        this.quiere = !(this.quiere && !a.paused);
        if (this.quiere) { a.muted = false; a.play().catch(() => {}); } else a.pause();
        pintar();
      });
      a.preload = "auto"; try { a.load(); } catch (e) {}
      const eventos = ["pointerdown", "pointerup", "mousedown", "touchstart", "touchend", "click", "keydown"];
      const quitar = () => eventos.forEach((ev) => document.removeEventListener(ev, primero, true));
      const intentar = (conGesto) => {
        if (!this.quiere || this.porModal) return;
        if (!a.paused && !a.muted) { quitar(); return; }
        a.muted = false;
        a.play().then(() => { if (!a.muted) { quitar(); if (conGesto) this.t0 = Date.now(); } pintar(); }).catch(() => {
          // El navegador no deja sonar sin un toque: arranca en silencio para que suene al instante con el primer toque
          if (!conGesto) { a.muted = true; a.play().catch(() => {}); }
        });
      };
      const primero = () => intentar(true);
      eventos.forEach((ev) => document.addEventListener(ev, primero, true));
      intentar(false);
      window.addEventListener("load", () => intentar(false));
      document.addEventListener("visibilitychange", () => { if (!document.hidden) intentar(false); });
      pintar();
    },
    pausar() { this.porModal = true; if (this.a && !this.a.paused) this.a.pause(); },
    reanudar() { this.porModal = false; if (this.a && this.quiere) { this.a.muted = false; this.a.play().catch(() => {}); } }
  };

  /* ---------- Aviso cariñoso ---------- */
  let tAviso;
  function avisar(txt) {
    const a = $("#aviso");
    a.textContent = txt;
    a.classList.add("visible");
    clearTimeout(tAviso);
    tAviso = setTimeout(() => a.classList.remove("visible"), 3200);
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    rellenarTextos();
    crearEstrellas();
    crearLuces($("#luces-entrada"));
    crearBolas();
    Nieve.iniciar();
    Portada.iniciar();
    $("#btn-abrir").addEventListener("click", abrirSobre);
    $("#sobre").addEventListener("click", abrirSobre);
    $("#btn-omitir").addEventListener("click", irAlCalendario);
    $$("[data-cerrar]").forEach((el) => el.addEventListener("click", cerrarModal));
    addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarModal(); });
    if (params.has("calendario")) irAlCalendario();
  }
  document.addEventListener("DOMContentLoaded", iniciar);
})();
