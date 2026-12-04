import { ArrowUp, Boxes, Rows3 } from "lucide-react";
import {
	Callout,
	ConceptCard,
	SectionTitle,
	Step,
} from "@/components/lecture/lecture-blocks";
import CodeTabs from "@/components/ui/code-tabs";

const Code = ({ children }: { children: React.ReactNode }) => (
	<code className="rounded-md bg-gray-200 px-1.5 py-1 font-mono text-sm text-pink-600 dark:bg-gray-700 dark:text-pink-400">
		{children}
	</code>
);

const Subhead = ({ children }: { children: React.ReactNode }) => (
	<p className="mt-8 mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
		<span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden />
		<span>{children}</span>
	</p>
);

const Preview = ({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) => (
	<div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-5 dark:border-gray-600 dark:bg-gray-800/40">
		<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
			{label}
		</p>
		<div className="text-gray-800 dark:text-gray-200">{children}</div>
	</div>
);

const BASE_CSS = `* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 12px;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  color: #1f2937;
  background-color: #ffffff;
}`;

const buildDoc = ({
	html = "",
	css = "",
	js = "",
}: {
	html?: string;
	css?: string;
	js?: string;
}) => `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <style>${BASE_CSS}${css}</style>
</head>
<body>${html}
<script>${js}</script>
</body>
</html>`;

const LivePreview = ({
	label,
	height = 150,
	html,
	css,
	js,
	doc,
}: {
	label: string;
	height?: number;
	html?: string;
	css?: string;
	js?: string;
	doc?: string;
}) => (
	<div className="mb-4">
		<Preview label={label}>
			<iframe
				title={label}
				sandbox="allow-scripts"
				className="w-full rounded-lg border border-gray-200 dark:border-gray-700"
				style={{ height }}
				srcDoc={doc ?? buildDoc({ html, css, js })}
			/>
		</Preview>
	</div>
);

const tableHead =
	"px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

const demoAlcanceCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.boton {
  margin: 0 8px 8px 0;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.boton:disabled {
  background-color: #9ca3af;
  cursor: default;
}
.secundario {
  background-color: #e5e7eb;
  color: #1f2937;
}
.lista {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #1e3a8a;
  font-size: 0.85rem;
}
.lista div { margin: 0 0 2px; }`;

const demoBloqueHtml = `<p class="etiqueta">Alcance de bloque, paso a paso</p>
<button id="paso" class="boton" type="button">Paso 1 de 3</button>
<button id="reiniciar" class="boton secundario" type="button">Reiniciar</button>
<div id="salida-bloque" class="lista"></div>`;

const demoBloqueJs = `const salida = document.querySelector("#salida-bloque");
const paso = document.querySelector("#paso");
const reiniciar = document.querySelector("#reiniciar");
let visibles = 0;
let lineas = [];

function calcular() {
  const resultado = [];
  {
    var escapa = "var sigue vivo fuera del bloque";
    let queda = "let muere al cerrar el bloque";
    resultado.push("Dentro del bloque: queda = " + queda);
  }
  resultado.push("Fuera del bloque, var: " + escapa);
  try {
    resultado.push("Fuera del bloque, let: " + queda);
  } catch (e) {
    resultado.push("Fuera del bloque, let → " + e.name + ": " + e.message);
  }
  return resultado;
}

function pintar() {
  salida.innerHTML = "";
  lineas.slice(0, visibles).forEach((texto) => {
    const fila = document.createElement("div");
    fila.textContent = texto;
    salida.appendChild(fila);
  });
}

function avanzar() {
  if (visibles < lineas.length) {
    visibles = visibles + 1;
    if (visibles === lineas.length) {
      paso.textContent = "Listo";
      paso.disabled = true;
    } else {
      paso.textContent = "Paso " + (visibles + 1) + " de " + lineas.length;
    }
  }
  pintar();
}

function reiniciarDemo() {
  visibles = 0;
  paso.disabled = false;
  paso.textContent = "Paso 1 de " + lineas.length;
  pintar();
}

lineas = calcular();
paso.addEventListener("click", avanzar);
reiniciar.addEventListener("click", reiniciarDemo);
pintar();`;

const demoHoistingHtml = `<p class="etiqueta">Hoisting de var y de funciones</p>
<div id="salida-hoisting" class="lista"></div>`;

const demoHoistingJs = `const salida = document.querySelector("#salida-hoisting");

function agregar(texto) {
  const fila = document.createElement("div");
  fila.textContent = texto;
  salida.appendChild(fila);
}

agregar("Antes de la línea, typeof nombre → " + typeof nombre);
agregar("Antes de la línea, saludar('Ana') → " + saludar("Ana"));

var nombre = "Carlos";

agregar("Después de la línea, nombre → " + nombre);

function saludar(quien) {
  return "Hola, " + quien;
}`;

const demoTdzHtml = `<p class="etiqueta">Temporal Dead Zone, en orden de lectura</p>
<div id="salida-tdz" class="lista"></div>`;

const demoTdzJs = `const salida = document.querySelector("#salida-tdz");

function agregar(texto) {
  const fila = document.createElement("div");
  fila.textContent = texto;
  salida.appendChild(fila);
}

try {
  agregar("Antes del let, edad → " + edad);
} catch (e) {
  agregar("Antes del let → " + e.name + ": " + e.message);
}

let edad = 30;
agregar("Después del let, edad → " + edad);

try {
  agregar("Antes del const, nombre → " + nombre);
} catch (e) {
  agregar("Antes del const → " + e.name + ": " + e.message);
}

const nombre = "Ana";
agregar("Después del const, nombre → " + nombre);`;

const Lecture25Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Alcance: el Mapa de tus Variables</SectionTitle>
			<p className="mb-4">
				Hasta ahora escribiste variables y funciones sin preguntarte dónde
				viven. El <strong>alcance</strong> (scope) responde exactamente eso:{" "}
				<em>¿desde qué líneas puedo usar este nombre?</em>. Es la regla que
				decide qué variable puedes leer en cada punto del programa.
			</p>
			<p className="mb-4">
				El <strong>hoisting</strong> es la otra cara de la moneda: antes de
				ejecutar, JavaScript registra las declaraciones de su ámbito. Ese
				registro previo explica por qué <Code>var</Code> vale{" "}
				<Code>undefined</Code> antes de su línea y por qué <Code>let</Code> y{" "}
				<Code>const</Code> lanzan un error.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Alcance"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					La zona del programa donde un nombre existe. Se decide en el lugar
					donde lo declaras, no donde lo usas.
				</ConceptCard>
				<ConceptCard
					icon={<Rows3 className="h-5 w-5" aria-hidden />}
					title="Bloque"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cualquier par de llaves: el cuerpo de un <Code>if</Code>, de un{" "}
					<Code>for</Code> o de una función.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowUp className="h-5 w-5" aria-hidden />}
					title="Hoisting"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					El registro previo de las declaraciones al inicio de su ámbito, antes
					de ejecutar la primera línea.
				</ConceptCard>
			</div>

			<Subhead>Cómo busca JavaScript un nombre</Subhead>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Mira en el bloque actual">
					Si el nombre está declarado en el bloque donde escribiste la línea, lo
					usa. Ese es su alcance más cercano.
				</Step>
				<Step number={2} title="Si no está, sube un nivel">
					Busca en el bloque que contiene al anterior, y así hacia afuera, hasta
					llegar al ámbito global.
				</Step>
				<Step number={3} title="Si no aparece en ninguno, error">
					Si ningún ámbito lo declara, obtienes un <Code>ReferenceError</Code>:
					el nombre no existe para esa línea.
				</Step>
			</ol>
			<CodeTabs
				js={`const planeta = "Tierra"; // ámbito global

function mostrar() {
  const luna = "Luna"; // ámbito de la función

  function anidada() {
    console.log(luna);    // "Luna": sube un nivel y lo encuentra
    console.log(planeta); // "Tierra": sube hasta el global
  }

  anidada();
}

mostrar();
// console.log(luna); // ReferenceError: luna is not defined

// La sombra: el nombre local tapa al global
const mensaje = "global";
function hablar() {
  const mensaje = "local";
  console.log(mensaje); // "local"
}
hablar();
console.log(mensaje); // "global"`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>Ámbito Global y de Función</SectionTitle>
			<p className="mb-4">
				Una variable declarada fuera de toda función y de todo bloque vive en el{" "}
				<strong>ámbito global</strong>: cualquier parte del archivo la puede
				leer. Una declarada con <Code>var</Code> dentro de una función vive en
				el <strong>ámbito de esa función</strong> y no se puede tocar desde
				afuera.
			</p>
			<CodeTabs
				js={`const planeta = "Tierra"; // global

function mostrarPlaneta() {
  var secreto = "123"; // de función
  console.log(planeta); // "Tierra": lo ve por la cadena
  console.log(secreto); // "123"
}

mostrarPlaneta();
console.log(planeta); // "Tierra"
// console.log(secreto); // ReferenceError: secreto is not defined`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Cuidado con el alcance global">
				Abusar de las variables globales trae colisiones de nombres: cualquier
				parte del programa puede pisar el mismo nombre. Declara dentro del
				ámbito más pequeño que necesites y deja el global para lo que de verdad
				es de todo el archivo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Alcance de Bloque</SectionTitle>
			<p className="mb-4">
				Un <strong>bloque</strong> es cualquier par de llaves: el cuerpo de un{" "}
				<Code>if</Code>, de un <Code>for</Code> o incluso un par de llaves
				suelto. <Code>let</Code> y <Code>const</Code> respetan ese límite;{" "}
				<Code>var</Code> lo ignora y se queda en la función (o en el global).
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Declaración</th>
							<th className={tableHead}>Alcance</th>
							<th className={tableHead}>¿Se reasigna?</th>
							<th className={tableHead}>¿Se redeclara?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>var</Code>
							</td>
							<td className="px-4 py-3 align-top">Función o global.</td>
							<td className="px-4 py-3 align-top">Sí.</td>
							<td className="px-4 py-3 align-top">Sí, en el mismo ámbito.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>let</Code>
							</td>
							<td className="px-4 py-3 align-top">Bloque.</td>
							<td className="px-4 py-3 align-top">Sí.</td>
							<td className="px-4 py-3 align-top">No.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>const</Code>
							</td>
							<td className="px-4 py-3 align-top">Bloque.</td>
							<td className="px-4 py-3 align-top">No.</td>
							<td className="px-4 py-3 align-top">No.</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`if (true) {
  let poder = "Volar";
  const debilidad = "Kriptonita";
  var color = "Rojo";
}

console.log(color);        // "Rojo": var ignora el bloque
// console.log(poder);     // ReferenceError: poder is not defined
// console.log(debilidad); // ReferenceError: debilidad is not defined`}
				defaultTab="js"
			/>

			<Subhead>El bloque, en vivo</Subhead>
			<p className="mb-4">
				Pulsa los pasos y mira qué sobrevive al bloque y qué no. La tercera
				línea es el intento de leer <Code>let</Code> desde fuera: el resultado
				es un error, y lo mostramos con su nombre y su mensaje.
			</p>
			<LivePreview
				label="Vista previa · var escapa del bloque, let no"
				height={250}
				html={demoBloqueHtml}
				css={demoAlcanceCss}
				js={demoBloqueJs}
			/>
			<CodeTabs
				html={demoBloqueHtml}
				css={demoAlcanceCss}
				js={demoBloqueJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Prefiere let y const">
				El alcance de bloque es la razón principal para no usar <Code>var</Code>{" "}
				en código nuevo: <Code>let</Code> y <Code>const</Code> te dan un límite
				predecible y evitan que una variable se escape de donde no debería.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Hoisting de Variables</SectionTitle>
			<p className="mb-4">
				Antes de ejecutar el archivo, JavaScript registra las declaraciones de
				cada ámbito. Con <Code>var</Code> se eleva solo la{" "}
				<strong>declaración</strong>, no la asignación: la variable existe desde
				el inicio del ámbito, pero vale <Code>undefined</Code> hasta que el
				código llega a su línea.
			</p>
			<CodeTabs
				js={`console.log(miNombre); // undefined: no es un error
var miNombre = "Carlos";
console.log(miNombre); // "Carlos"

// Lo que ejecuta JavaScript, en la práctica:
// var miNombre;
// console.log(miNombre);
// miNombre = "Carlos";
// console.log(miNombre);`}
				defaultTab="js"
			/>

			<Subhead>El hoisting, en vivo</Subhead>
			<p className="mb-4">
				Este fragmento se ejecuta tal cual: primero consulta el tipo de{" "}
				<Code>nombre</Code> y llama a <Code>saludar</Code> antes de sus líneas
				de declaración. Mira las tres salidas.
			</p>
			<LivePreview
				label="Vista previa · var y función usados antes de su línea"
				height={170}
				html={demoHoistingHtml}
				css={demoAlcanceCss}
				js={demoHoistingJs}
			/>
			<CodeTabs
				html={demoHoistingHtml}
				css={demoAlcanceCss}
				js={demoHoistingJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="undefined no es un valor">
				Que <Code>console.log</Code> no falle no significa que esté bien.{" "}
				<Code>undefined</Code> es la ausencia de valor: si operas con él,
				obtienes <Code>NaN</Code> o resultados raros. Declara antes de usar.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				Temporal Dead Zone y Hoisting de Funciones
			</SectionTitle>
			<p className="mb-4">
				<Code>let</Code> y <Code>const</Code> también se elevan, pero no se
				inicializan: quedan en la <strong>Temporal Dead Zone</strong> (TDZ)
				hasta su línea. Tocar la variable dentro de esa zona lanza un{" "}
				<Code>ReferenceError</Code>, aunque el nombre exista en el ámbito.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Tipo</th>
							<th className={tableHead}>¿Se eleva?</th>
							<th className={tableHead}>Antes de su línea</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>var</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí, solo la declaración.</td>
							<td className="px-4 py-3 align-top">
								Vale <Code>undefined</Code>.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>let</Code> / <Code>const</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí, al inicio del bloque.</td>
							<td className="px-4 py-3 align-top">
								<Code>ReferenceError</Code> (TDZ).
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>function nombre()</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí, completa.</td>
							<td className="px-4 py-3 align-top">Se puede llamar.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>const nombre = function ()</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí, solo la variable.</td>
							<td className="px-4 py-3 align-top">
								<Code>ReferenceError</Code> (TDZ).
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`// console.log(edad); // ReferenceError: Cannot access 'edad' before initialization
let edad = 30;
console.log(edad); // 30

// console.log(nombre); // ReferenceError: Cannot access 'nombre' before initialization
const nombre = "Ana";
console.log(nombre); // "Ana"

// Las declaraciones de función sí están completas antes de su línea
console.log(saludar("Ana")); // "Hola, Ana"

function saludar(quien) {
  return "Hola, " + quien;
}`}
				defaultTab="js"
			/>

			<Subhead>La TDZ, en vivo</Subhead>
			<p className="mb-4">
				El código intenta leer <Code>edad</Code> y <Code>nombre</Code> antes de
				sus declaraciones, captura el error y lo muestra. Fíjate en el mensaje:
				no dice &quot;no existe&quot;, dice que no se puede acceder antes de
				inicializarla.
			</p>
			<LivePreview
				label="Vista previa · let y const antes de su línea"
				height={230}
				html={demoTdzHtml}
				css={demoAlcanceCss}
				js={demoTdzJs}
			/>
			<CodeTabs
				html={demoTdzHtml}
				css={demoAlcanceCss}
				js={demoTdzJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="La TDZ es tu amiga">
				La TDZ te obliga a declarar antes de usar. Ese error temprano es mejor
				que un <Code>undefined</Code> silencioso que se propaga por todo el
				programa y aparece tarde, lejos de su causa.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Predice el Resultado</SectionTitle>
			<p className="mb-4">
				Analiza los tres fragmentos. Sin ejecutarlos, anota qué muestra cada{" "}
				<Code>console.log</Code>: un valor, <Code>undefined</Code> o un error.
				Después comprueba tus predicciones en la consola del navegador.
			</p>
			<p className="mt-4 mb-2 font-semibold">
				Fragmento 1: dos consolas, una función
			</p>
			<CodeTabs
				js={`var a = 1;

function miFuncion() {
  console.log(a);
  var a = 2;
  console.log(a);
}

miFuncion();`}
				defaultTab="js"
			/>
			<p className="mt-4 mb-2 font-semibold">
				Fragmento 2: el mismo nombre, dos bloques
			</p>
			<CodeTabs
				js={`let b = "global";

if (true) {
  let b = "bloque";
  console.log(b);
}

console.log(b);`}
				defaultTab="js"
			/>
			<p className="mt-4 mb-2 font-semibold">
				Fragmento 3: antes de la declaración
			</p>
			<CodeTabs
				js={`console.log(c);
let c = 10;`}
				defaultTab="js"
			/>
			<ol className="mt-4 flex flex-col gap-3">
				<Step number={1} title="Predice con lápiz y papel">
					Escribe una línea por <Code>console.log</Code> con lo que crees que
					muestra. No ejecutes todavía.
				</Step>
				<Step number={2} title="Ejecuta los tres fragmentos">
					Abre la consola del navegador y pega cada fragmento por separado.
					Copia la salida real.
				</Step>
				<Step number={3} title="Explica cada diferencia">
					Si fallaste, identifica la causa: hoisting de <Code>var</Code>, un
					bloque que oculta el nombre o la TDZ de <Code>let</Code>.
				</Step>
				<Step number={4} title="Escribe tus propios casos">
					Inventa un fragmento que muestre <Code>undefined</Code> y otro que
					lance <Code>ReferenceError</Code>. Explica por qué cada uno hace lo
					que hace.
				</Step>
			</ol>
			<Callout variant="tip" title="La regla que resuelve casi todo">
				Pregúntate siempre dos cosas:{" "}
				<em>¿en qué bloque está declarado este nombre?</em> y{" "}
				<em>¿la línea actual está antes o después de esa declaración?</em>. Con
				esas dos respuestas predices el resultado sin ejecutar nada.
			</Callout>
		</section>
	</div>
);

export default Lecture25Es;
