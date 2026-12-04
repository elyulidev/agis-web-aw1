import { Boxes, Route, Variable } from "lucide-react";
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
}`;

const demoSaludoHtml = `<p class="etiqueta">Tu nombre</p>
<input id="nombre" class="control" type="text" value="Ana" />
<p id="saludo" class="valor">Hola, Ana!</p>
<p id="retorno" class="resultado"></p>`;

const demoSaludoJs = `const input = document.querySelector("#nombre");
const saludo = document.querySelector("#saludo");
const retorno = document.querySelector("#retorno");

function saludar(nombre) {
  return "Hola, " + nombre + "!";
}

function pintar() {
  const nombre = input.value || "invitado";
  const resultado = saludar(nombre);
  saludo.textContent = resultado;
  retorno.textContent = "La función devolvió: " + resultado;
}

input.addEventListener("input", pintar);
pintar();`;

const demoParametrosHtml = `<p class="etiqueta">Primer número</p>
<input id="a" class="control" type="range" min="1" max="10" value="4" />
<p class="etiqueta">Segundo número</p>
<input id="b" class="control" type="range" min="1" max="10" value="6" />
<p id="suma" class="resultado"></p>
<p id="producto" class="resultado"></p>
<p id="faltante" class="resultado"></p>`;

const demoParametrosJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");
const suma = document.querySelector("#suma");
const producto = document.querySelector("#producto");
const faltante = document.querySelector("#faltante");

function sumar(x, y) {
  return x + y;
}

function multiplicar(x, y) {
  return x * y;
}

function pintar() {
  const x = Number(a.value);
  const y = Number(b.value);
  suma.textContent = "sumar(" + x + ", " + y + ") = " + sumar(x, y);
  producto.textContent =
    "multiplicar(" + x + ", " + y + ") = " + multiplicar(x, y);
  faltante.textContent = "sumar(" + x + ") = " + sumar(x);
}

a.addEventListener("input", pintar);
b.addEventListener("input", pintar);
pintar();`;

const demoExpresionHtml = `<p class="etiqueta">Número del que restamos</p>
<input id="a" class="control" type="range" min="10" max="100" value="40" />
<p class="etiqueta">Cuánto restamos</p>
<input id="b" class="control" type="range" min="1" max="9" value="7" />
<p id="resultado" class="resultado"></p>
<p id="tipo" class="resultado"></p>`;

const demoExpresionJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");
const resultado = document.querySelector("#resultado");
const tipo = document.querySelector("#tipo");

const restar = function (x, y) {
  return x - y;
};

function pintar() {
  const x = Number(a.value);
  const y = Number(b.value);
  resultado.textContent = "restar(" + x + ", " + y + ") = " + restar(x, y);
  tipo.textContent = "typeof restar → " + typeof restar;
}

a.addEventListener("input", pintar);
b.addEventListener("input", pintar);
pintar();`;

const Lecture23Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				¿Qué es una Función? Empaquetando el Código
			</SectionTitle>
			<p className="mb-4">
				Hasta ahora tu código se ejecuta de arriba hacia abajo, una línea tras
				otra. ¿Qué pasa si la misma tarea aparece tres veces? Copiar y pegar va
				contra el principio más importante de la programación:{" "}
				<strong>DRY (Don&apos;t Repeat Yourself, no te repitas)</strong>.
			</p>
			<p className="mb-4">
				Una <strong>función</strong> es un bloque de código con nombre, diseñado
				para hacer una tarea concreta. Piénsala como una receta de cocina: tiene
				un nombre ("hacer una tortilla"), acepta ingredientes (los parámetros) y
				sigue pasos para producir un resultado (el valor de retorno). La
				escribes una vez y la usas las veces que quieras.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Función"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					El bloque reutilizable. Se define una vez y se ejecuta cada vez que la
					llamas.
				</ConceptCard>
				<ConceptCard
					icon={<Variable className="h-5 w-5" aria-hidden />}
					title="Parámetro"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					La variable que la función recibe entre paréntesis. Es el dato que
					necesita para trabajar.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Return"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					El valor que la función devuelve a quien la llamó. Es la salida de la
					receta.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista previa · el mismo saludo, copiado y dentro de una función">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Copiando y pegando
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>console.log(&quot;Hola, Ana!&quot;)</li>
								<li>console.log(&quot;Hola, Luis!&quot;)</li>
								<li>console.log(&quot;Hola, Marta!&quot;)</li>
								<li className="text-gray-500">... una línea por persona</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Si cambia el formato del saludo, hay que tocar todas las líneas.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Con una función
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"function saludar(nombre) {"}</li>
								<li className="pl-4">
									return &quot;Hola, &quot; + nombre + &quot;!&quot;
								</li>
								<li>{"}"}</li>
								<li>saludar(&quot;Ana&quot;)</li>
								<li>saludar(&quot;Luis&quot;)</li>
								<li>saludar(&quot;Marta&quot;)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								El formato vive en un solo lugar: en el cuerpo de la función.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>Declaración de Función</SectionTitle>
			<p className="mb-4">
				Es la forma más clásica y directa de crear una función. Su estructura
				tiene cuatro partes:
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="La palabra clave function">
					Toda declaración empieza con <Code>function</Code>, en minúsculas. Es
					la que le dice a JavaScript que viene una función.
				</Step>
				<Step number={2} title="El nombre">
					Después va el nombre, en camelCase: <Code>saludar</Code>,{" "}
					<Code>calcularTotal</Code>. Con ese nombre la vas a llamar más tarde.
				</Step>
				<Step number={3} title="Los paréntesis con parámetros">
					Entre paréntesis van los datos que la función necesita, separados por
					comas. Si no necesita ninguno, los paréntesis quedan vacíos:{" "}
					<Code>()</Code>.
				</Step>
				<Step number={4} title="El cuerpo entre llaves">
					Entre <Code>{"{ }"}</Code> va el código que se ejecuta en cada
					llamada, y adentro vive el <Code>return</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// 1. Declaración de la función
function sumar(numeroA, numeroB) {
  const resultado = numeroA + numeroB;
  return resultado; // Devuelve el valor calculado
}

// 2. Llamada (o invocación) de la función
const resultadoSuma = sumar(5, 10); // Le pasamos 5 y 10 como argumentos

console.log(resultadoSuma); // 15`}
				defaultTab="js"
			/>

			<Subhead>El return</Subhead>
			<p className="mb-4">
				<Code>return</Code> hace dos cosas a la vez: corta la función en ese
				punto y devuelve el valor a quien la llamó. Si una función no tiene{" "}
				<Code>return</Code>, devuelve <Code>undefined</Code>.
			</p>
			<CodeTabs
				js={`function sumar(a, b) {
  return a + b; // Devuelve el resultado
}

console.log(sumar(5, 10)); // 15

function saludar(nombre) {
  console.log("Hola, " + nombre + "!");
  // Sin return: devuelve undefined
}

const resultado = saludar("Ana"); // Imprime "Hola, Ana!"
console.log(resultado); // undefined`}
				defaultTab="js"
			/>

			<Subhead>La misma función, en vivo</Subhead>
			<p className="mb-4">
				Escribe tu nombre y mira las dos salidas: el valor que muestra la página
				y el valor que devolvió la función.
			</p>
			<LivePreview
				label="Vista previa · una declaración que recibe un nombre"
				height={190}
				html={demoSaludoHtml}
				css={demoFuncionesCss}
				js={demoSaludoJs}
			/>
			<CodeTabs
				html={demoSaludoHtml}
				css={demoFuncionesCss}
				js={demoSaludoJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>Parámetros y Argumentos</SectionTitle>
			<p className="mb-4">
				No son lo mismo, aunque se confundan todo el tiempo. El{" "}
				<strong>parámetro</strong> es la variable que declaras en la definición;
				el <strong>argumento</strong> es el valor real que pasas en la llamada.
			</p>
			<CodeTabs
				js={`// a y b son los PARÁMETROS
function sumar(a, b) {
  return a + b;
}

// 5 y 10 son los ARGUMENTOS
console.log(sumar(5, 10)); // 15`}
				defaultTab="js"
			/>

			<Subhead>Si falta un argumento</Subhead>
			<p className="mb-4">
				JavaScript no se queja: el parámetro que sobra queda en{" "}
				<Code>undefined</Code> y la operación da <Code>NaN</Code>.
			</p>
			<CodeTabs
				js={`function sumar(a, b) {
  return a + b;
}

console.log(sumar(5)); // NaN: b vale undefined, y 5 + undefined es NaN`}
				defaultTab="js"
			/>

			<Subhead>Valores por defecto</Subhead>
			<p className="mb-4">
				Puedes darle un valor al parámetro con <Code>=</Code>. Ese valor se usa
				solo si el argumento falta o llega como <Code>undefined</Code>.
			</p>
			<CodeTabs
				js={`function saludar(nombre = "invitado") {
  return "Hola, " + nombre + "!";
}

console.log(saludar()); // "Hola, invitado!"
console.log(saludar("Ana")); // "Hola, Ana!"`}
				defaultTab="js"
			/>

			<Subhead>Dos parámetros, en vivo</Subhead>
			<p className="mb-4">
				Mueve los dos controles y mira tres resultados: la suma, el producto y
				qué pasa cuando llamas a la función con un solo argumento.
			</p>
			<LivePreview
				label="Vista previa · la misma función con uno y con dos argumentos"
				height={220}
				html={demoParametrosHtml}
				css={demoFuncionesCss}
				js={demoParametrosJs}
			/>
			<CodeTabs
				html={demoParametrosHtml}
				css={demoFuncionesCss}
				js={demoParametrosJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Expresión de Función</SectionTitle>
			<p className="mb-4">
				En JavaScript las funciones son valores como un número o un texto: se
				pueden guardar en una variable, pasar como argumento y devolver desde
				otra función. Una <strong>expresión de función</strong> es exactamente
				eso: crear la función y asignarla a una constante.
			</p>
			<CodeTabs
				js={`// La función se guarda en la constante "restar"
const restar = function (a, b) {
  return a - b;
};

console.log(restar(20, 7)); // 13
console.log(typeof restar); // "function"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Mismo trabajo, otra sintaxis">
				La función hace lo mismo que una declaración. Cambia dónde vive: ahora
				es el valor de una constante, y por eso se llama con el nombre de la
				constante, <Code>restar(20, 7)</Code>.
			</Callout>

			<Subhead>La expresión también es un valor, en vivo</Subhead>
			<p className="mb-4">
				Acá no hay ninguna declaración <Code>function</Code> con nombre: la
				función existe porque se la asignamos a <Code>restar</Code>. Mira el{" "}
				<Code>typeof</Code>.
			</p>
			<LivePreview
				label="Vista previa · una función guardada en una constante"
				height={210}
				html={demoExpresionHtml}
				css={demoFuncionesCss}
				js={demoExpresionJs}
			/>
			<CodeTabs
				html={demoExpresionHtml}
				css={demoFuncionesCss}
				js={demoExpresionJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>
				Declaración vs. Expresión: la Diferencia Clave
			</SectionTitle>
			<p className="mb-4">
				Las dos crean funciones, pero no se comportan igual cuando el archivo se
				carga. La diferencia tiene un nombre: <strong>hoisting</strong>.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Aspecto</th>
							<th className={tableHead}>Declaración</th>
							<th className={tableHead}>Expresión</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top font-semibold">Sintaxis</td>
							<td className="px-4 py-3 align-top">
								<Code>function nombre() {"{ }"}</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>const nombre = function () {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								¿Se puede llamar antes de definirla?
							</td>
							<td className="px-4 py-3 align-top">
								Sí: el hoisting la eleva al inicio del archivo.
							</td>
							<td className="px-4 py-3 align-top">
								No: la constante todavía no tiene la función asignada.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								Cuándo usarla
							</td>
							<td className="px-4 py-3 align-top">
								Utilidades que quieres poder llamar desde cualquier parte.
							</td>
							<td className="px-4 py-3 align-top">
								Cuando la función es un valor más y no quieres que cambie.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`// Funciona: la declaración se eleva
console.log(saludar("Ana")); // "Hola, Ana!"

function saludar(nombre) {
  return "Hola, " + nombre + "!";
}

// Falla: la constante todavía no tiene la función asignada
// console.log(despedir("Ana")); // ReferenceError

const despedir = function (nombre) {
  return "Adiós, " + nombre + "!";
};

console.log(despedir("Ana")); // "Adiós, Ana!"`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="No es magia: es hoisting">
				Antes de ejecutar el archivo, JavaScript mueve las declaraciones de
				función al inicio de su ámbito. Las expresiones no viajan: quedan en la
				línea donde las escribiste. En la conferencia 25 vas a ver el alcance y
				el hoisting en detalle.
			</Callout>
			<Callout variant="tip" title="Regla práctica">
				Usa declaración cuando quieres llamar la función desde cualquier punto
				del archivo. Usa expresión cuando quieres dejar explícito que la función
				es un valor y que no se reasigna. Elige un estilo por archivo y
				sostenlo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: La Calculadora Universal</SectionTitle>
			<p className="mb-4">
				Vas a construir tu propio set de herramientas matemáticas. En esta tarea
				practicas las dos formas de crear funciones con el mismo trabajo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Parte de tu main.js">
					Abre tu archivo <Code>main.js</Code> y borra el contenido anterior.
					Todo lo de esta tarea vive ahí.
				</Step>
				<Step number={2} title="Cuatro declaraciones">
					Crea cuatro funciones con <Code>function</Code>:{" "}
					<Code>sumar(a, b)</Code>, <Code>restar(a, b)</Code>,{" "}
					<Code>multiplicar(a, b)</Code> y <Code>dividir(a, b)</Code>. Cada una
					tiene que devolver el resultado con <Code>return</Code>.
				</Step>
				<Step number={3} title="Las mismas cuatro como expresión">
					Ahora crea las mismas cuatro con expresión, en constantes con otro
					nombre: <Code>sumarExpresion</Code>, <Code>restarExpresion</Code>,{" "}
					<Code>multiplicarExpresion</Code> y <Code>dividirExpresion</Code>.
				</Step>
				<Step number={4} title="Prueba las ocho">
					Llama cada función con números distintos y muestra el resultado con{" "}
					<Code>console.log</Code> descriptivos, uno por línea.
				</Step>
				<Step number={5} title="Reto: dividir por cero">
					En <Code>dividir</Code>, comprueba si el divisor es <Code>0</Code> con
					un <Code>if</Code> y, en ese caso, devuelve el texto{" "}
					<Code>&quot;Error: no se puede dividir por cero&quot;</Code> en lugar
					de la división.
				</Step>
			</ol>
			<Callout variant="warning" title="Sin return no hay valor">
				Si te olvidas del <Code>return</Code>, la función devuelve{" "}
				<Code>undefined</Code> y el <Code>console.log</Code> muestra eso. No es
				un error de sintaxis: es el valor por defecto.
			</Callout>
			<Callout
				variant="tip"
				title="Cómo comprobar que devuelve y no solo imprime"
			>
				Un <Code>console.log</Code> dentro de la función imprime pero no
				devuelve. Guarda la llamada en una constante y muéstrala: si vale{" "}
				<Code>undefined</Code>, falta el <Code>return</Code>.
			</Callout>
		</section>
	</div>
);

export default Lecture23Es;
