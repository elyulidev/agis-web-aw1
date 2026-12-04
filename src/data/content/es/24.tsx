import { ArrowRight, Repeat, Route } from "lucide-react";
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

const demoFuncionesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; margin-bottom: 8px; }
.valor {
  margin: 4px 0 8px;
  font-size: 1rem;
  font-weight: 700;
}
.resultado {
  margin: 0 0 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #1e3a8a;
  font-size: 0.85rem;
}
.lista {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #ecfdf5;
  color: #065f46;
  font-size: 0.85rem;
}
.lista div { margin: 0; }`;

const demoDoblarHtml = `<p class="etiqueta">Número</p>
<input id="numero" class="control" type="range" min="1" max="20" value="6" />
<p id="clasica" class="resultado"></p>
<p id="flecha" class="resultado"></p>
<p id="tipo" class="resultado"></p>`;

const demoDoblarJs = `const control = document.querySelector("#numero");
const clasica = document.querySelector("#clasica");
const flecha = document.querySelector("#flecha");
const tipo = document.querySelector("#tipo");

const doblarClasica = function (n) {
  return n * 2;
};

const doblarFlecha = (n) => n * 2;

function pintar() {
  const n = Number(control.value);
  clasica.textContent = "función clásica → " + doblarClasica(n);
  flecha.textContent = "arrow function → " + doblarFlecha(n);
  tipo.textContent = "typeof doblarFlecha → " + typeof doblarFlecha;
}

control.addEventListener("input", pintar);
pintar();`;

const demoCallbackHtml = `<p class="etiqueta">Tu nombre</p>
<input id="nombre" class="control" type="text" value="Ana" />
<p id="saludo" class="resultado"></p>
<p id="despedida" class="resultado"></p>
<p id="aclaracion" class="resultado"></p>`;

const demoCallbackJs = `const nombre = document.querySelector("#nombre");
const saludo = document.querySelector("#saludo");
const despedida = document.querySelector("#despedida");
const aclaracion = document.querySelector("#aclaracion");

const saludar = (quien) => "Hola, " + quien + "!";
const despedir = (quien) => "Adiós, " + quien + "!";

function aplicar(valor, transformacion) {
  return transformacion(valor);
}

function pintar() {
  const quien = nombre.value || "invitado";
  saludo.textContent = "aplicar(nombre, saludar) → " + aplicar(quien, saludar);
  despedida.textContent =
    "aplicar(nombre, despedir) → " + aplicar(quien, despedir);
  aclaracion.textContent = "El callback recibió: " + quien;
}

nombre.addEventListener("input", pintar);
pintar();`;

const demoMetodosHtml = `<p class="etiqueta">Nota mínima para aprobar</p>
<input id="minimo" class="control" type="range" min="0" max="100" step="5" value="70" />
<p id="minimo-valor" class="valor"></p>
<p id="original" class="resultado"></p>
<p id="aprobados" class="resultado"></p>
<div id="mensajes" class="lista"></div>`;

const demoMetodosJs = `const minimo = document.querySelector("#minimo");
const etiqueta = document.querySelector("#minimo-valor");
const original = document.querySelector("#original");
const aprobados = document.querySelector("#aprobados");
const mensajes = document.querySelector("#mensajes");

const estudiantes = [
  { nombre: "Ana", nota: 90 },
  { nombre: "Luis", nota: 65 },
  { nombre: "Juan", nota: 85 },
  { nombre: "Elena", nota: 75 },
  { nombre: "Carlos", nota: 50 },
];

function pintar() {
  const corte = Number(minimo.value);
  etiqueta.textContent = "Nota mínima: " + corte;
  original.textContent =
    "Notas: " + estudiantes.map((e) => e.nombre + " " + e.nota).join(", ");

  const aprobadosLista = estudiantes.filter((e) => e.nota >= corte);
  aprobados.textContent =
    "Aprobados (" + aprobadosLista.length + "): " +
    aprobadosLista.map((e) => e.nombre).join(", ");

  mensajes.innerHTML = "";
  aprobadosLista.forEach((e) => {
    const linea = document.createElement("div");
    linea.textContent = "¡Felicidades, " + e.nombre + "! Aprobaste.";
    mensajes.appendChild(linea);
  });
}

minimo.addEventListener("input", pintar);
pintar();`;

const Lecture24Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Arrow Functions: la Forma Corta de una Expresión
			</SectionTitle>
			<p className="mb-4">
				En la conferencia anterior viste que una función también es un valor: se
				puede guardar en una constante. Una <strong>arrow function</strong>{" "}
				(función de flecha) es otra forma de escribir esa misma expresión, más
				corta y con un detalle importante en el <Code>this</Code> que ves más
				abajo.
			</p>
			<p className="mb-4">
				No reemplaza a la declaración <Code>function</Code>: es una sintaxis más
				breve para el mismo trabajo. Donde antes escribías{" "}
				<Code>function (a, b) {"{ }"}</Code>, ahora escribes{" "}
				<Code>(a, b) =&gt; {"{ }"}</Code>. La flecha <Code>=&gt;</Code> se lee
				&quot;va a&quot;: <em>a y b van a devolver esto</em>.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<ArrowRight className="h-5 w-5" aria-hidden />}
					title="Arrow function"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Una expresión de función escrita con la flecha <Code>=&gt;</Code>. Es
					un valor, igual que cualquier otra función.
				</ConceptCard>
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Callback"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Una función que se pasa como argumento a otra, para que la llame
					cuando la necesite.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Retorno implícito"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Cuando el cuerpo es una sola expresión, la flecha la devuelve sin
					escribir <Code>return</Code> ni llaves.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista previa · la misma función, con y sin flecha">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Expresión con function
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"const sumar = function (a, b) {"}</li>
								<li className="pl-4">{"return a + b;"}</li>
								<li>{"};"}</li>
								<li>sumar(5, 10)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Ocho palabras para una suma.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Arrow function
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"const sumar = (a, b) => a + b;"}</li>
								<li>sumar(5, 10)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								La misma función, en una línea.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>Sintaxis y Atajos</SectionTitle>
			<p className="mb-4">
				La flecha admite tres atajos. Los tres tienen la misma regla de fondo:
				si el cuerpo es una sola expresión, se puede escribir sin llaves.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Retorno implícito">
					Si el cuerpo es una sola expresión, se quitan las llaves{" "}
					<Code>{"{ }"}</Code> y la palabra <Code>return</Code>. La expresión se
					devuelve sola.
				</Step>
				<Step number={2} title="Un solo parámetro">
					Con un único parámetro, los paréntesis son opcionales:{" "}
					<Code>numero =&gt; numero * numero</Code>.
				</Step>
				<Step number={3} title="Sin parámetros">
					Sin parámetros, los paréntesis son obligatorios y quedan vacíos:{" "}
					<Code>() =&gt; &quot;Hola!&quot;</Code>.
				</Step>
				<Step number={4} title="Cuerpo con llaves">
					Si necesitas varias líneas o un <Code>return</Code> explícito, usas
					llaves. Ahí no hay retorno implícito.
				</Step>
			</ol>
			<CodeTabs
				js={`// Retorno implícito: una sola expresión
const sumar = (a, b) => a + b;

// Un solo parámetro: sin paréntesis
const cuadrado = numero => numero * numero;

// Sin parámetros: paréntesis obligatorios
const saludar = () => "¡Hola Mundo!";

// Cuerpo con llaves: varias líneas y return explícito
const restar = (a, b) => {
  const resultado = a - b;
  return resultado;
};

console.log(sumar(5, 3));    // 8
console.log(cuadrado(4));    // 16
console.log(saludar());      // "¡Hola Mundo!"
console.log(restar(10, 4));  // 6`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="El atajo solo vale para una expresión">
				Si quitas las llaves, el cuerpo tiene que ser una sola expresión. Apenas
				necesitas una variable intermedia o dos líneas, vuelve a las llaves y al{" "}
				<Code>return</Code> explícito.
			</Callout>

			<Subhead>La misma función, en vivo</Subhead>
			<p className="mb-4">
				Mueve el control y compara las dos versiones: la clásica con{" "}
				<Code>function</Code> y la flecha con retorno implícito. El resultado es
				idéntico.
			</p>
			<LivePreview
				label="Vista previa · una expresión y una flecha que doblan un número"
				height={220}
				html={demoDoblarHtml}
				css={demoFuncionesCss}
				js={demoDoblarJs}
			/>
			<CodeTabs
				html={demoDoblarHtml}
				css={demoFuncionesCss}
				js={demoDoblarJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>
				Callbacks: Funciones como Argumentos
			</SectionTitle>
			<p className="mb-4">
				En JavaScript las funciones son valores: se guardan en variables, se
				pasan como argumento y se devuelven desde otra función. Un{" "}
				<strong>callback</strong> es una función que pasas a otra función para
				que la llame &quot;de vuelta&quot; cuando la necesite.
			</p>
			<Callout variant="info" title="Analogía: pedir una pizza">
				Le das al repartidor tu dirección y le dices: &quot;cuando la pizza esté
				lista, llévala a esta dirección&quot;. No te quedas esperando en la
				puerta. El repartidor ejecuta la entrega (llama a tu callback) cuando la
				tarea principal termina. Eso es un callback: el trabajo se delega y se
				avisa después.
			</Callout>
			<CodeTabs
				js={`// 'saludar' es una función normal
function saludar(nombre) {
  console.log("Hola, " + nombre);
}

// 'procesarEntrada' recibe un callback y lo llama
function procesarEntrada(callback) {
  const nombre = "Ana";
  callback(nombre); // Ejecuta el callback que le pasaron
}

// Pasamos 'saludar' como callback
procesarEntrada(saludar); // "Hola, Ana"`}
				defaultTab="js"
			/>

			<Subhead>El callback, en vivo</Subhead>
			<p className="mb-4">
				Escribe tu nombre y mira cómo una sola función, <Code>aplicar</Code>,
				hace dos trabajos distintos según el callback que recibe.
			</p>
			<LivePreview
				label="Vista previa · la misma función con dos callbacks"
				height={230}
				html={demoCallbackHtml}
				css={demoFuncionesCss}
				js={demoCallbackJs}
			/>
			<CodeTabs
				html={demoCallbackHtml}
				css={demoFuncionesCss}
				js={demoCallbackJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Arrow Functions como Callbacks</SectionTitle>
			<p className="mb-4">
				La sintaxis corta de la flecha la vuelve ideal para los callbacks de una
				línea. Los métodos de array son el ejemplo más claro: reciben una
				función y la aplican a cada elemento.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>Qué hace</th>
							<th className={tableHead}>Qué devuelve</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>forEach</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Recorre el array y ejecuta el callback una vez por elemento.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>undefined</Code>: no se puede encadenar.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>map</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Transforma cada elemento con el callback.
							</td>
							<td className="px-4 py-3 align-top">
								Un array nuevo, del mismo tamaño.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>filter</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Deja pasar los elementos para los que el callback devuelve{" "}
								<Code>true</Code>.
							</td>
							<td className="px-4 py-3 align-top">
								Un array nuevo, igual o más corto.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const estudiantes = [
  { nombre: "Ana", nota: 90 },
  { nombre: "Luis", nota: 65 },
  { nombre: "Juan", nota: 85 },
  { nombre: "Elena", nota: 75 },
];

// filter deja solo los aprobados
const aprobados = estudiantes.filter((e) => e.nota >= 70);

// map se queda con los nombres del resultado anterior
const nombres = aprobados.map((e) => e.nombre);

console.log(nombres); // ["Ana", "Juan", "Elena"]`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Arrays nuevos, no mutación">
				<Code>map</Code> y <Code>filter</Code> no tocan el array original:
				devuelven uno nuevo. <Code>forEach</Code> no devuelve nada, así que no
				puedes encadenar un <Code>map</Code> después de él.
			</Callout>

			<Subhead>Los tres métodos, en vivo</Subhead>
			<p className="mb-4">
				Mueve la nota mínima y mira los tres métodos en acción sobre el mismo
				grupo: <Code>map</Code> para las notas, <Code>filter</Code> para los
				aprobados y <Code>forEach</Code> para los mensajes.
			</p>
			<LivePreview
				label="Vista previa · filter, map y forEach sobre los mismos estudiantes"
				height={250}
				html={demoMetodosHtml}
				css={demoFuncionesCss}
				js={demoMetodosJs}
			/>
			<CodeTabs
				html={demoMetodosHtml}
				css={demoFuncionesCss}
				js={demoMetodosJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>El this de las Arrow Functions</SectionTitle>
			<p className="mb-4">
				Una arrow function no crea su propio <Code>this</Code>: hereda el del
				ámbito donde se define. Eso la hace perfecta para callbacks, pero la
				descarta para otras cosas donde sí necesitas el contexto del objeto.
			</p>
			<Subhead>Cuándo sirve y cuándo no</Subhead>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Aspecto</th>
							<th className={tableHead}>
								<Code>function</Code>
							</th>
							<th className={tableHead}>Arrow function</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>this</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Es propio y depende de cómo se llama.
							</td>
							<td className="px-4 py-3 align-top">
								Se hereda del ámbito donde se define.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>new</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Se puede usar como constructor.
							</td>
							<td className="px-4 py-3 align-top">
								No: lanza un <Code>TypeError</Code>.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>arguments</Code>
							</td>
							<td className="px-4 py-3 align-top">Tiene el suyo.</td>
							<td className="px-4 py-3 align-top">
								No tiene uno propio; usa el del ámbito que la rodea.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const persona = {
  nombre: "Ana",
  saludarNormal: function () {
    return "Hola, " + this.nombre;
  },
  saludarFlecha: () => "Hola, " + this.nombre,
};

console.log(persona.saludarNormal()); // "Hola, Ana"
console.log(persona.saludarFlecha()); // "Hola, undefined"`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="No son intercambiables">
				Usa <Code>function</Code> para métodos de un objeto que necesitan{" "}
				<Code>this</Code> y para constructores. Usa flecha para callbacks cortos
				y para funciones que no dependen del contexto. En la conferencia 26 ves{" "}
				<Code>this</Code> a fondo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Procesador de Datos de Estudiantes
			</SectionTitle>
			<p className="mb-4">
				Vas a aplicar flechas y callbacks sobre una lista real. Al final tendrás
				filtrado, transformación y recorrido del mismo grupo de datos.
			</p>
			<p className="mb-4">
				Copia este arreglo al principio de tu <Code>main.js</Code>:
			</p>
			<CodeTabs
				js={`const estudiantes = [
  { nombre: "Ana", nota: 90, curso: "Matemáticas" },
  { nombre: "Luis", nota: 65, curso: "Historia" },
  { nombre: "Juan", nota: 85, curso: "Matemáticas" },
  { nombre: "Elena", nota: 75, curso: "Ciencias" },
  { nombre: "Carlos", nota: 50, curso: "Matemáticas" },
];`}
				defaultTab="js"
			/>
			<ol className="mt-4 flex flex-col gap-3">
				<Step number={1} title="Filtra los aprobados">
					Con <Code>filter</Code> y una arrow function, crea{" "}
					<Code>estudiantesAprobados</Code> con los que tienen una{" "}
					<Code>nota</Code> de <Code>70</Code> o más. Imprime el resultado con{" "}
					<Code>console.log</Code>.
				</Step>
				<Step number={2} title="Mapea los nombres">
					Con <Code>map</Code> y una arrow function, crea{" "}
					<Code>nombresEstudiantes</Code> con solo los nombres del arreglo
					original. Imprime el resultado.
				</Step>
				<Step number={3} title="Mensaje a los aprobados">
					Con <Code>forEach</Code> sobre <Code>estudiantesAprobados</Code>,
					imprime un mensaje por cada uno:{" "}
					<Code>&quot;¡Felicidades, Ana! Aprobaste Matemáticas&quot;</Code>.
				</Step>
				<Step number={4} title="Reto: encadena filter y map">
					En una sola línea, filtra los de <Code>&quot;Matemáticas&quot;</Code>{" "}
					que aprobaron y mapea sus nombres. Guarda el resultado e imprímelo.
				</Step>
			</ol>
			<Callout variant="warning" title="forEach no devuelve un array">
				Si intentas <Code>estudiantes.forEach(...).map(...)</Code>, el segundo
				método falla: <Code>forEach</Code> devuelve <Code>undefined</Code>. Para
				transformar datos usa <Code>map</Code>; <Code>forEach</Code> es solo
				para recorrer y mostrar.
			</Callout>
			<Callout variant="tip" title="Lee la flecha de izquierda a derecha">
				<Code>(e) =&gt; e.nombre</Code> se lee: &quot;recibe un elemento y
				devuelve su nombre&quot;. Si necesitas dos datos del elemento, usa{" "}
				<Code>(e) =&gt; e.nombre + &quot; &quot; + e.nota</Code>. Y si necesitas
				varias líneas, vuelve a las llaves.
			</Callout>
		</section>
	</div>
);

export default Lecture24Es;
