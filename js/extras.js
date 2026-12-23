(() => {
const q = s => document.querySelector(s);
const fiesta = () => typeof particulas === 'function' && particulas();
const mostrar = (el, texto) => {
  el.textContent = texto;
  el.classList.remove('oculto', 'sale');
  void el.offsetWidth;
  el.classList.add('sale');
};
// Reparte sin repetir hasta agotar la lista
const bolsa = (lista, azar) => {
  let resto = [];
  return () => {
    if (!resto.length) {
      resto = [...lista];
      if (azar) resto.sort(() => Math.random() - .5);
    }
    return resto.shift();
  };
};

// Ilustraciones del menú
const O = '#D6B16D', V = '#842D45', P = '#28483B', R = '#E8C6C5';
const arte = {
  calendario: `<rect x="8" y="12" width="48" height="44" rx="6" fill="${V}"/><path d="M8 24h48M18 7v10M46 7v10" stroke="${O}" stroke-width="4"/><path d="M32 29l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="${O}"/>`,
  ramito: `<path d="M32 60L20 28M32 60V20M32 60L45 28" stroke="${P}" stroke-width="3"/><circle cx="19" cy="24" r="10" fill="${V}"/><circle cx="32" cy="15" r="11" fill="#b4304a"/><circle cx="46" cy="25" r="10" fill="${V}"/><path d="M32 46l-13-7v14zm0 0l13-7v14z" fill="${O}"/>`,
  carta: `<rect x="6" y="15" width="52" height="36" rx="4" fill="${R}"/><path d="M6 17l26 22 26-22" stroke="${V}" stroke-width="3" fill="none"/><circle cx="32" cy="39" r="6" fill="${V}"/>`,
  sorpresa: `<rect x="12" y="28" width="40" height="30" fill="${P}"/><rect x="8" y="20" width="48" height="10" fill="${V}"/><path d="M32 20v38M32 20C14 0 12 24 32 20C52 24 50 0 32 20" stroke="${O}" stroke-width="5" fill="none"/>`,
  frasquito: `<rect x="20" y="5" width="24" height="9" rx="2" fill="${O}"/><rect x="12" y="14" width="40" height="46" rx="12" fill="${R}" stroke="${V}" stroke-width="3"/><path d="M20 40l12-6 3 12-12 5zM34 27h11v10H34z" fill="${V}"/>`,
  deseo: `<rect x="10" y="30" width="44" height="28" rx="4" fill="${V}"/><path d="M10 30l8-10h28l8 10z" fill="${P}"/><path d="M32 2l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${O}"/>`,
  ruleta: `<circle cx="32" cy="34" r="26" fill="${V}"/><path d="M32 34V8a26 26 0 0118 8zM32 34h26a26 26 0 01-8 18zM32 34v26a26 26 0 01-18-8zM32 34H6a26 26 0 018-18z" fill="${P}"/><circle cx="32" cy="34" r="6" fill="${O}"/><path d="M25 2h14l-7 11z" fill="${O}"/>`,
  cielo: `<rect x="5" y="5" width="54" height="54" rx="14" fill="#151a3a"/><path d="M27 13a15 15 0 100 28 18 18 0 010-28z" fill="${R}"/><path d="M45 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM38 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${O}"/>`
};
for (const [id, dibujo] of Object.entries(arte)) {
  const hueco = q(`.tarjetas [data-ir="${id}"] span`);
  if (hueco) hueco.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${dibujo}</svg>`;
}

// Frascos
const frascoSVG = relleno => `<svg viewBox="0 0 200 250"><rect x="62" y="10" width="76" height="28" rx="6" fill="${O}"/><rect x="30" y="38" width="140" height="200" rx="38" fill="#ffffff22" stroke="${R}" stroke-width="4"/>${relleno}<path d="M62 46q38 24 76 0" stroke="${P}" stroke-width="5" fill="none"/>${[[55,85],[85,68],[140,80],[150,140],[52,150]].map(([x,y], i) => `<circle class="luz" style="animation-delay:${i * .3}s" cx="${x}" cy="${y}" r="5" fill="#ffe7a3"/>`).join('')}<path d="M100 92l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="${O}"/></svg>`;
const rollos = [[55,180,-20],[95,190,12],[70,145,30],[115,160,-35],[108,205,5]].map(([x,y,a]) => `<rect x="${x}" y="${y}" width="42" height="18" rx="6" fill="#FFF5E9" stroke="${V}" transform="rotate(${a} ${x} ${y})"/>`).join('');
q('#frasco').innerHTML = frascoSVG(rollos);
q('#cajita').innerHTML = frascoSVG([[65,170],[100,200],[135,175],[90,145],[130,215],[60,212]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${R}" stroke="${O}" stroke-width="3"/>`).join(''));
const agitar = el => { el.classList.remove('mover'); void el.offsetWidth; el.classList.add('mover'); };

const recuerdo = bolsa([
  'Contigo hasta un rato cualquiera termina siendo un buen recuerdo.',
  'Gracias por escucharme, incluso cuando cuento la historia tres veces.',
  'Gracias por estar en los días bonitos y en los otros también.',
  'Nuestra amistad es mi lugar favorito para reírme sin pena.',
  'Advertencia: eres responsable de muchas de mis carcajadas.',
  'Somos un gran equipo, sobre todo para comer y chismear.',
  'Si hoy fue un día pesado, respira. Lo estás haciendo muy bien.',
  'Recordatorio: eres más valiente y bonita de lo que crees.',
  'Que hoy te pase algo pequeño que te haga sonreír mucho.',
  'Ojalá nunca te falten motivos para celebrar.',
  'Gracias por tu cariño sincero. Se nota y se agradece.',
  'Este papelito vale por un abrazo mental hasta que te dé uno de verdad.',
  'Lo que se habla en nuestros chismes queda protegido por la Navidad.'
], true);
const sacar = () => { agitar(q('#frasco')); mostrar(q('#papelito'), recuerdo()); q('#otroPapel').textContent = 'Sacar otro papelito'; };
q('#frasco').onclick = q('#otroPapel').onclick = sacar;

const deseos = [
  'Que el próximo año te encuentre tranquila y feliz.',
  'Que tu salud y la de quienes amas estén siempre bien.',
  'Que te animes a empezar eso que tanto sueñas.',
  'Que lleguen buenas noticias cuando menos las esperes.',
  'Que nunca te falte quien te cuide bonito.',
  'Que tu esfuerzo dé frutos que te llenen de orgullo.',
  'Que conozcas lugares que te dejen sin palabras.',
  'Que descanses sin culpa cuando lo necesites.',
  'Que te quieras tanto como mereces.',
  'Que sumemos muchos recuerdos juntas.'
];
let n = 0;
q('#cajita').onclick = () => {
  const i = n++ % deseos.length;
  agitar(q('#cajita'));
  mostrar(q('#textoDeseo'), deseos[i]);
  q('#cuentaDeseo').textContent = `Deseo ${i + 1} de ${deseos.length}`;
};

// Ruleta
const planes = [['Ver una película','🎬'],['Salir a pasear','🌳'],['Comer un heladito','🍦'],['Tener una tarde de chismes','💬'],['Compartir una merienda','🧁'],['Hacer una llamada','📞'],['Salir a tomar fotos','📸'],['Pasar una tarde juntas','💛']];
const punto = (g, r) => `${r * Math.sin(g * Math.PI / 180)} ${-r * Math.cos(g * Math.PI / 180)}`;
q('#rueda').innerHTML = planes.map(([, e], i) => `<path d="M0 0L${punto(i * 45, 100)}A100 100 0 0 1 ${punto(i * 45 + 45, 100)}Z" fill="${i % 2 ? P : V}" stroke="${O}" stroke-width="2"/><text transform="rotate(${i * 45 + 22.5}) translate(0 -68)" font-size="26" text-anchor="middle">${e}</text>`).join('') + `<circle r="14" fill="${O}"/>`;
let giro = 0;
q('#girar').onclick = () => {
  const k = Math.floor(Math.random() * planes.length);
  giro += 1800 + (360 - (k * 45 + 22.5) - giro % 360 + 360) % 360;
  q('#girar').disabled = true;
  q('#resultado').classList.add('oculto');
  q('#rueda').style.transform = `rotate(${giro}deg)`;
  setTimeout(() => {
    mostrar(q('#resultado'), `${planes[k][1]} Nos toca: ${planes[k][0]}`);
    q('#girar').disabled = false;
    fiesta();
  }, 4100);
};

// Cielo
const cielo = q('#firmamento');
cielo.innerHTML = '<i></i><small aria-hidden="true">••••••••••••••••••••••••••••••</small>';
[
  [44,10,'Que la alegría te visite seguido.'], [72,18,'Que cumplas una meta que hoy se ve lejana.'],
  [12,40,'Que tu casa esté llena de paz.'], [42,34,'Que cada tropiezo te deje más fuerte y sin moretones.'],
  [76,44,'Que te sorprendan cosas bonitas.'], [22,66,'Que nunca pierdas tu forma de reír.'],
  [52,58,'Que tengas abrazos justo cuando los necesites.'], [74,72,'Que este año sea amable contigo.']
].forEach(([x, y, texto], i) => {
  const b = document.createElement('button');
  b.className = 'estrella';
  b.textContent = '★';
  b.setAttribute('aria-label', `Estrella ${i + 1}`);
  b.style.cssText = `left:${x}%;top:${y}%;animation-delay:${i * .25}s`;
  b.onclick = () => { b.classList.add('vista'); mostrar(q('#textoEstrella'), texto); };
  cielo.append(b);
});
})();
