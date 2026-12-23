const $ = s => document.querySelector(s);
const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let usuaria = leer('navidad_usuaria', null);
let canjeados = leer('navidad_vales', []);
let actual = 0;

// [título, mensaje, dibujo SVG]
const vales = [
  ['un abrazo enorme','De esos apretaditos que arreglan hasta un mal día.','<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M3 21v-4c0-6 9-6 9 0 0-6 9-6 9 0v4M7 16q5 5 10 0"/>'],
  ['una foto juntas','Sonríe, o haz tu mejor cara chistosa. Las dos valen.','<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7l2-3h4l2 3"/>'],
  ['una salida especial','Arréglate bonito, que nos vamos a pasarla bien.','<path d="M12 22s7-7 7-13A7 7 0 005 9c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>'],
  ['una bolsita de dulces','Para endulzarte el día. Prometo no comérmelos todos.','<circle cx="12" cy="12" r="5"/><path d="M7 12L2 8v8zM17 12l5-4v8zM10 8l4 8"/>'],
  ['una llamada cuando quieras','Para contarme algo urgente o absolutamente nada.','<path d="M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q-2 3-6 2Q5 18 3 7q0-3 2-4z"/>'],
  ['una tarde de películas','Tú eliges la película y yo apoyo las palomitas.','<path d="M5 10l2 12h10l2-12zM10 10l1 12M14 10l-1 12"/><path d="M5 10q-2-5 4-5 3-5 6 0 6 0 4 5"/>'],
  ['un heladito','Del sabor que quieras, con topping incluido.','<path d="M7 11l5 11 5-11zM6 11a6 6 0 0112 0z"/>'],
  ['una tarde de chismes','Trae todos los detalles. Lo que se cuenta, aquí se queda.','<path d="M3 4h13v10H9l-4 4v-4H3zM19 9h2v9h-2v3l-4-3h-4"/>'],
  ['una merienda juntas','Algo rico, algo calientito y buena conversación.','<path d="M4 10h13v6a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 12h2a3 3 0 010 6h-3M8 3v4M13 3v4"/>'],
  ['un paseo','Caminar sin prisa y ver las luces navideñas o lo que encontremos.','<path d="M12 2L5 11h4l-5 7h16l-5-7h4zM12 18v4"/>'],
  ['un pequeño detalle sorpresa','No preguntes qué es. ¡Es sorpresa!','<path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C5 7 7 0 12 7c5-7 7 0 0 0"/>'],
  ['un día para compartir y pasar tiempo juntas','Un día entero para nosotras, con planes o sin ellos.','<path d="M12 21C-5 10 5-1 12 7c7-8 17 3 0 14z"/>']
];
const icono = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${p}</svg>`;

function ir(id) {
  document.querySelectorAll('.pantalla').forEach(s => s.classList.toggle('activa', s.id === id));
  $('#modal').close?.();
  window.scrollTo(0, 0);
}
function particulas() {
  for (let n = 0; n < 40; n++) {
    const p = document.createElement('i');
    p.textContent = '★✦❄•'[n % 4];
    p.style.setProperty('--x', (Math.random() * 360 - 180) + 'px');
    p.style.setProperty('--y', (Math.random() * 500 - 350) + 'px');
    $('#particulas').append(p);
    setTimeout(() => p.remove(), 1700);
  }
}

// Registro
if (usuaria) {
  $('#nombre').value = usuaria.nombre;
  const r = $(`input[value="${usuaria.relacion}"]`);
  if (r) r.checked = true;
}
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const nombre = $('#nombre').value.trim();
  const relacion = $('input[name="relacion"]:checked')?.value;
  if (!nombre || !relacion) {
    $('#error').textContent = !nombre ? 'Escribe tu nombre para entrar.' : 'Elige si eres mi amiga o mi prima.';
    return;
  }
  $('#error').textContent = '';
  usuaria = { nombre, relacion };
  guardar('navidad_usuaria', usuaria);
  personalizar();
  $('#saludo').textContent = '';
  $('#sobreEntrada').classList.remove('abierto');
  ir('apertura');
  setTimeout(() => $('#sobreEntrada').classList.add('abierto'), 500);
  setTimeout(() => { $('#saludo').textContent = `¡Bienvenida, ${nombre}!`; particulas(); }, 1600);
  setTimeout(() => ir('menu'), 3600);
});

function personalizar() {
  const { nombre, relacion } = usuaria;
  $('#feliz').textContent = `¡Feliz Navidad, ${nombre}!`;
  const cuerpo = relacion === 'prima'
    ? 'Tener una prima como tú es tener familia y amiga en la misma persona. Entre reuniones, anécdotas y risas que nadie más entiende, hemos juntado recuerdos que quiero mucho.\n\nOjalá sigamos sumando muchos más, aunque crezcamos y la vida nos ponga ocupadas.'
    : 'Hay amistades que se sienten como casa, y la tuya es así. Gracias por escucharme, por las risas sin sentido y por quedarte también en los días no tan bonitos.\n\nOjalá sigamos sumando recuerdos, chismes y planes, aunque la vida nos ponga ocupadas.';
  $('#papel').textContent = `🎄 Querida ${nombre}:\n\n${cuerpo}\n\nQue esta Navidad te traiga paz, salud y muchos motivos para sonreír.\n\nCon mucho cariño,\ntu ${relacion} 🌟`;
  $('#msgFinal').textContent = `${nombre}, el mejor regalo no cabe en una caja: es tenerte como ${relacion}. ¡Feliz Navidad y que el nuevo año te trate precioso! ✨`;
  $('#papel').classList.add('oculto');
  $('#sobreCarta').classList.remove('abierto', 'oculto');
  $('#regalo').classList.remove('abierto');
  $('#msgFinal').classList.add('oculto');
}

document.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => ir(b.dataset.ir));
$('#cambiar').onclick = () => ir('registro');

// Calendario
function pintar() {
  $('#casillas').innerHTML = vales.map((v, i) => {
    const c = canjeados.includes(i);
    return `<button class="casilla${c ? ' canjeado' : ''}" data-i="${i}" aria-label="Vale ${i + 1}, ${c ? 'canjeado' : 'disponible'}"><b>${i + 1}</b>${icono(v[2])}<small>${c ? '✓ Canjeado' : '✦ Disponible'}</small></button>`;
  }).join('');
  $('#contador').textContent = `Canjeados: ${canjeados.length} de 12`;
}
function estado() {
  const c = canjeados.includes(actual);
  $('#mEstado').textContent = 'Estado: ' + (c ? 'Canjeado ✓' : 'Disponible');
  $('#canjear').disabled = c;
  $('#canjear').textContent = c ? 'Vale canjeado' : 'Canjear mi vale';
}
$('#casillas').onclick = e => {
  const b = e.target.closest('.casilla');
  if (!b) return;
  actual = +b.dataset.i;
  const [t, m, p] = vales[actual];
  $('#mIcono').innerHTML = icono(p);
  $('#mNumero').textContent = `Vale número ${actual + 1}`;
  $('#mTitulo').textContent = 'Vale por ' + t;
  $('#mTexto').textContent = m;
  estado();
  $('#modal').showModal();
};
$('#canjear').onclick = () => {
  if (canjeados.includes(actual)) return;
  canjeados.push(actual);
  guardar('navidad_vales', canjeados);
  estado(); pintar();
  $('#mIcono').classList.remove('festejo');
  void $('#mIcono').offsetWidth;
  $('#mIcono').classList.add('festejo');
  $('#modal').append($('#particulas'));
  particulas();
};
$('#cerrar').onclick = () => $('#modal').close();
$('#modal').addEventListener('close', () => document.body.append($('#particulas')));

// Ramito
function dibujarRamo() {
  let s = '<path d="M150 320L80 130M150 320L150 80M150 320L220 130M150 320L110 80M150 320L195 75" stroke="#28483B" stroke-width="6" fill="none"/>';
  const hoja = (x, y, a) => `<ellipse class="flor" cx="${x}" cy="${y}" rx="38" ry="15" fill="#3f6b55" transform="rotate(${a} ${x} ${y})"/>`;
  s += hoja(70,185,30) + hoja(230,185,-30) + hoja(95,120,55) + hoja(210,110,-55) + hoja(150,190,90);
  [[100,130,1],[200,135,1],[150,80,1.15]].forEach(([x,y,k]) => {
    let f = '';
    for (let a = 0; a < 360; a += 45) f += `<path d="M0 0Q14 -18 0 -44Q-14 -18 0 0" fill="${a % 90 ? '#842D45' : '#b4304a'}" transform="rotate(${a})"/>`;
    for (let a = 0; a < 360; a += 72) f += `<circle r="4" cy="-7" fill="#D6B16D" transform="rotate(${a})"/>`;
    s += `<g class="flor"><g transform="translate(${x} ${y}) scale(${k})">${f}</g></g>`;
  });
  [[60,115],[240,110],[105,60],[198,60],[150,160],[75,155],[232,155]].forEach(([x,y]) => {
    let f = '';
    for (let a = 0; a < 360; a += 72) f += `<circle cy="-8" r="7" fill="#fff" transform="rotate(${a})"/>`;
    s += `<g class="flor"><g transform="translate(${x} ${y})">${f}<circle r="5" fill="#D6B16D"/></g></g>`;
  });
  s += '<path d="M150 255C90 215 90 295 150 260C210 295 210 215 150 255M145 260L120 320M155 260L180 320" fill="#641E32" stroke="#D6B16D" stroke-width="4"/><circle cx="150" cy="258" r="10" fill="#D6B16D"/>';
  $('#ramo').innerHTML = s;
  $('#ramo').querySelectorAll('.flor').forEach((f, i) => f.style.transitionDelay = i * .2 + 's');
}
$('#descubrir').onclick = () => {
  $('#ramo').classList.add('visible');
  $('#descubrir').classList.add('oculto');
  setTimeout(() => $('#msgRamo').classList.remove('oculto'), 2800);
};

// Carta y sorpresa
$('#sobreCarta').onclick = () => {
  $('#sobreCarta').classList.add('abierto');
  setTimeout(() => {
    $('#sobreCarta').classList.add('oculto');
    $('#papel').classList.remove('oculto');
  }, 1000);
};
$('#regalo').onclick = () => {
  $('#regalo').classList.add('abierto');
  $('#msgFinal').classList.remove('oculto');
  particulas();
};

// Música
const audio = $('#audio');
const sinMusica = () => $('#aviso').textContent = 'Falta assets/audio/musica.mp3';
$('#play').onclick = () => audio.paused ? audio.play().catch(sinMusica) : audio.pause();
audio.onerror = sinMusica;
audio.onplay = () => { $('#play').textContent = '⏸ Pausar'; $('#play').setAttribute('aria-pressed', 'true'); $('#aviso').textContent = ''; };
audio.onpause = () => { $('#play').textContent = '▶ Música'; $('#play').setAttribute('aria-pressed', 'false'); };

dibujarRamo();
pintar();
