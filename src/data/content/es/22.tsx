import { DoorOpen, Repeat } from "lucide-react";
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

const demoBuclesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; }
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
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px 12px;
  font-size: 0.85rem;
}`;

const demoTablaHtml = `<p class="etiqueta">Tabla del número</p>
<input id="numero" class="control" type="range" min="1" max="10" value="7" />
<p id="titulo" class="valor">Tabla del 7</p>
<ul id="lista" class="lista"></ul>`;

const demoTablaJs = `const input = document.querySelector("#numero");
const titulo = document.querySelector("#titulo");
const lista = document.querySelector("#lista");

function pintar() {
  const numero = Number(input.value);
  titulo.textContent = "Tabla del " + numero;
  lista.innerHTML = "";

  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("li");
    fila.textContent = numero + " x " + i + " = " + numero * i;
    lista.append(fila);
  }
}

input.addEventListener("input", pintar);
pintar();`;

const demoVueltasHtml = `<p class="etiqueta">Vidas al empezar</p>
<input id="vidas" class="control" type="range" min="0" max="4" value="0" />
<p id="con-while" class="resultado"></p>
<p id="con-do" class="resultado"></p>`;

const demoVueltasJs = `const input = document.querySelector("#vidas");
const conWhile = document.querySelector("#con-while");
const conDo = document.querySelector("#con-do");

function pintar() {
  const vidas = Number(input.value);

  let vueltasWhile = 0;
  let i = vidas;
  while (i > 0) {
    vueltasWhile++;
    i--;
  }

  let vueltasDo = 0;
  let j = vidas;
  do {
    vueltasDo++;
    j--;
  } while (j > 0);

  conWhile.textContent = "while (vidas > 0) → " + vueltasWhile + " vueltas";
  conDo.textContent = "do...while (vidas > 0) → " + vueltasDo + " vueltas";
}

input.addEventListener("input", pintar);
pintar();`;

const demoFlujoHtml = `<p class="etiqueta">Recorrer del 1 al</p>
<input id="hasta" class="control" type="range" min="5" max="20" value="10" />
<p id="impares" class="resultado"></p>
<p id="primer" class="resultado"></p>`;

const demoFlujoJs = `const input = document.querySelector("#hasta");
const impares = document.querySelector("#impares");
const primer = document.querySelector("#primer");

function pintar() {
  const hasta = Number(input.value);

  const impresos = [];
  for (let i = 1; i <= hasta; i++) {
    if (i % 2 === 0) {
      continue;
    }
    impresos.push(i);
  }

  let encontrado = null;
  for (let i = 101; i < 200; i++) {
    if (i % 7 === 0) {
      encontrado = i;
      break;
    }
  }

  impares.textContent =
    "continue → impares del 1 al " + hasta + ": " + impresos.join(", ");
  primer.textContent =
    "break → primer múltiplo de 7 después de 100: " + encontrado;
}

input.addEventListener("input", pintar);
pintar();`;

const Lecture22Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Repitiendo Tareas sin Repetir Código
			</SectionTitle>
			<p className="mb-4">
				Imagina que necesitas mostrar una lista de 100 productos o saludar a 50
				usuarios. ¿Copiarías y pegarías el mismo código 100 o 50 veces? ¡Por
				supuesto que no! La programación se basa en la eficiencia. Para realizar
				tareas repetitivas, utilizamos <strong>bucles</strong> (en inglés,{" "}
				<em>loops</em>). Un bucle es una estructura de control que repite un
				bloque de código varias veces hasta que se cumple una condición de
				salida.
			</p>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Iteración"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Cada vuelta completa del bloque. Un bucle de 10 vueltas tiene 10
					iteraciones, y el contador te dice en cuál vas.
				</ConceptCard>
				<ConceptCard
					icon={<DoorOpen className="h-5 w-5" aria-hidden />}
					title="Condición de salida"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Lo que decide cuándo se detiene el bucle. Si nunca se vuelve{" "}
					<Code>false</Code>, el bucle no termina nunca.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista previa · el mismo trabajo, copiado y con bucle">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Copiando y pegando
							</p>
							<ol className="space-y-1 text-sm">
								<li>console.log(&quot;Producto 1&quot;)</li>
								<li>console.log(&quot;Producto 2&quot;)</li>
								<li>console.log(&quot;Producto 3&quot;)</li>
								<li className="text-gray-500">... 97 líneas más</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Si cambia el formato, hay que tocar 100 líneas.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Con un bucle
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>for (let i = 1; i &lt;= 100; i++) {"{"}</li>
								<li className="pl-4">console.log(&quot;Producto &quot; + i)</li>
								<li>{"}"}</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Siempre son tres líneas, para 100 o para un millón.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>
				El Bucle <Code>for</Code>
			</SectionTitle>
			<p className="mb-4">
				El bucle <Code>for</Code> es el más común y estructurado. Es ideal
				cuando sabes de antemano cuántas veces quieres que se repita el código.
				Su sintaxis tiene tres partes separadas por punto y coma:
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Inicialización">
					Se ejecuta una sola vez, al principio. Generalmente declara el
					contador, llamado <Code>i</Code> por &quot;índice&quot;.
				</Step>
				<Step number={2} title="Condición">
					Se evalúa antes de cada repetición. Mientras sea <Code>true</Code>, el
					bucle continúa; cuando es <Code>false</Code>, termina.
				</Step>
				<Step number={3} title="Incremento o decremento">
					Se ejecuta al final de cada repetición. Actualiza el contador:{" "}
					<Code>i++</Code> es un atajo para <Code>i = i + 1</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// Sintaxis: for (inicialización; condición; incremento)

// Ejemplo: imprimir los números del 1 al 5
for (let i = 1; i <= 5; i++) {
  console.log("El número es: " + i);
}

// i++ es un atajo para i = i + 1`}
				defaultTab="js"
			/>

			<Subhead>La tabla del 7, generada por un for</Subhead>
			<p className="mb-4">
				Un solo <Code>for</Code> recorre del 1 al 10 y reescribe la lista entera
				cada vez. Cambia el número y observa que el código no cambia: solo el
				valor que lee el bucle.
			</p>
			<LivePreview
				label="Vista previa · diez iteraciones generan diez líneas"
				height={200}
				html={demoTablaHtml}
				css={demoBuclesCss}
				js={demoTablaJs}
			/>
			<CodeTabs
				html={demoTablaHtml}
				css={demoBuclesCss}
				js={demoTablaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>
				El Bucle <Code>while</Code>
			</SectionTitle>
			<p className="mb-4">
				El bucle <Code>while</Code> (mientras) es más simple: repite un bloque
				mientras una condición sea verdadera. Es útil cuando no sabes
				exactamente cuántas iteraciones necesitarás, pero sí sabes cuándo debe
				detenerse.
			</p>
			<Callout variant="warning" title="Cuidado con los bucles infinitos">
				Con <Code>while</Code> es tu responsabilidad que la condición llegue a
				ser <Code>false</Code>. Si olvidas actualizar la variable de control
				dentro del bucle, creas un bucle infinito que bloquea el navegador. Con{" "}
				<Code>for</Code> ese riesgo es menor porque el incremento está en la
				cabecera.
			</Callout>
			<CodeTabs
				js={`let contador = 0; // 1. Inicialización, fuera del bucle

while (contador < 3) { // 2. Condición
  console.log("¡Hola!");
  contador++; // 3. Incremento DENTRO del bucle. Sin esto, no termina nunca.
}`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>
				El Bucle <Code>do...while</Code>
			</SectionTitle>
			<p className="mb-4">
				Este bucle es una variante del <Code>while</Code>. La diferencia es que
				la condición se evalúa <strong>después</strong> de ejecutar el bloque.
				Eso garantiza que el código se ejecute <strong>al menos una vez</strong>
				, incluso si la condición es falsa desde el principio.
			</p>
			<CodeTabs
				js={`let i = 5;

do {
  console.log("Este mensaje se muestra una vez.");
  i++;
} while (i < 5); // La condición (5 < 5) es falsa, pero el bloque ya se ejecutó.`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>while</Code> contra <Code>do...while</Code>
			</Subhead>
			<p className="mb-4">
				Los dos bucles tienen la misma condición y el mismo contador. La única
				diferencia es cuándo se comprueba la condición. Empieza con cero vidas y
				mira el resultado:
			</p>
			<LivePreview
				label="Vista previa · la misma condición, distinto número de vueltas"
				height={160}
				html={demoVueltasHtml}
				css={demoBuclesCss}
				js={demoVueltasJs}
			/>
			<CodeTabs
				html={demoVueltasHtml}
				css={demoBuclesCss}
				js={demoVueltasJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>
				Controlando el Flujo: <Code>break</Code> y <Code>continue</Code>
			</SectionTitle>
			<p className="mb-4">
				A veces necesitas más control sobre el bucle de lo que da la condición
				sola.
			</p>

			<Subhead>
				<Code>break</Code>
			</Subhead>
			<p className="mb-4">
				<Code>break</Code> (romper) sale del bucle inmediatamente, aunque la
				condición siga siendo verdadera. Se usa cuando ya encontraste lo que
				buscabas y no vale la pena seguir recorriendo.
			</p>
			<CodeTabs
				js={`// Encontrar el primer número divisible por 7 después de 100
for (let i = 101; i < 200; i++) {
  if (i % 7 === 0) {
    console.log("El primero es: " + i);
    break; // Salimos del bucle en cuanto lo encontramos
  }
}`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>continue</Code>
			</Subhead>
			<p className="mb-4">
				<Code>continue</Code> (continuar) no rompe el bucle: salta el resto del
				código de <strong>esa</strong> iteración y pasa a la siguiente.
			</p>
			<CodeTabs
				js={`// Imprimir solo los números impares del 1 al 10
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; // Es par: salta esta vuelta y no ejecuta el console.log
  }
  console.log(i);
}`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="La diferencia en una frase">
				<Code>break</Code> abandona el bucle para siempre. <Code>continue</Code>{" "}
				abandona solo la vuelta actual y sigue con la siguiente.
			</Callout>

			<Subhead>Los dos, en vivo</Subhead>
			<p className="mb-4">
				La primera línea usa <Code>continue</Code> y depende del control; la
				segunda usa <Code>break</Code> y siempre arranca en 101:
			</p>
			<LivePreview
				label="Vista previa · continue filtra, break corta"
				height={190}
				html={demoFlujoHtml}
				css={demoBuclesCss}
				js={demoFlujoJs}
			/>
			<CodeTabs
				html={demoFlujoHtml}
				css={demoBuclesCss}
				js={demoFlujoJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Tabla de Multiplicar y FizzBuzz
			</SectionTitle>
			<p className="mb-4">
				Dos ejercicios para practicar los bucles, de menor a mayor dificultad.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="La tabla del 7">
					Con un <Code>for</Code> que vaya del 1 al 10, imprime una línea por
					cada vuelta con el formato <Code>&quot;7 x 1 = 7&quot;</Code>,{" "}
					<Code>&quot;7 x 2 = 14&quot;</Code> y así hasta el 10.
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>
							El número de la tabla (<Code>7</Code>) va fijo; lo que cambia en
							cada vuelta es el contador.
						</li>
						<li>
							El resultado se calcula, no se escribe a mano: <Code>7 * i</Code>.
						</li>
					</ul>
				</Step>
				<Step number={2} title="FizzBuzz">
					Recorre del 1 al 100 e imprime:
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>&quot;Fizz&quot; si el número es múltiplo de 3.</li>
						<li>&quot;Buzz&quot; si es múltiplo de 5.</li>
						<li>&quot;FizzBuzz&quot; si es múltiplo de 3 y de 5.</li>
						<li>El número tal cual en cualquier otro caso.</li>
					</ul>
					Pista: dentro del <Code>for</Code> va una cadena{" "}
					<Code>if...else if...else</Code>, y el operador módulo <Code>%</Code>{" "}
					te dice si un número es divisible por otro (<Code>i % 3 === 0</Code>).
				</Step>
			</ol>
			<Callout variant="warning" title="En FizzBuzz, el caso de 15 va primero">
				Si compruebas <Code>i % 3 === 0</Code> antes que{" "}
				<Code>i % 15 === 0</Code>, el 15 entra en &quot;Fizz&quot; y nunca llega
				a &quot;FizzBuzz&quot;. Es la misma trampa del orden de condiciones que
				viste en la conferencia anterior: empieza por el caso más específico.
			</Callout>
		</section>
	</div>
);

export default Lecture22Es;
