import { GitBranch, Route } from "lucide-react";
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

const demoControlesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; }
.valor {
  margin: 4px 0 10px;
  font-size: 1.1rem;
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
.fila {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
  font-size: 0.875rem;
}`;

const demoNotaHtml = `<p class="etiqueta">Nota</p>
<input id="nota" class="control" type="range" min="0" max="100" value="75" />
<p id="valor" class="valor">75 puntos</p>
<p id="mensaje" class="resultado"></p>`;

const demoNotaJs = `const input = document.querySelector("#nota");
const valor = document.querySelector("#valor");
const mensaje = document.querySelector("#mensaje");

function pintar() {
  const nota = Number(input.value);
  valor.textContent = nota + " puntos";

  if (nota >= 90) {
    mensaje.textContent = "Excelente (A)";
  } else if (nota >= 80) {
    mensaje.textContent = "Muy bien (B)";
  } else if (nota >= 70) {
    mensaje.textContent = "Bien (C)";
  } else {
    mensaje.textContent = "Necesitas mejorar (F)";
  }
}

input.addEventListener("input", pintar);
pintar();`;

const demoLogicaHtml = `<label class="fila"><input id="carnet" type="checkbox" checked /> Tengo carnet</label>
<label class="fila"><input id="coche" type="checkbox" /> Tengo coche</label>
<label class="fila"><input id="premium" type="checkbox" checked /> Soy premium</label>
<label class="fila"><input id="cupon" type="checkbox" /> Tengo cupón</label>
<p id="r-and" class="resultado"></p>
<p id="r-or" class="resultado"></p>
<p id="r-not" class="resultado"></p>`;

const demoLogicaJs = `const carnet = document.querySelector("#carnet");
const coche = document.querySelector("#coche");
const premium = document.querySelector("#premium");
const cupon = document.querySelector("#cupon");
const rAnd = document.querySelector("#r-and");
const rOr = document.querySelector("#r-or");
const rNot = document.querySelector("#r-not");

function pintar() {
  const puedeConducir = carnet.checked && coche.checked;
  const tieneDescuento = premium.checked || cupon.checked;
  const llueve = false;

  rAnd.textContent = "carnet && coche → " + puedeConducir;
  rOr.textContent = "premium || cupón → " + tieneDescuento;
  rNot.textContent = "!llueve → " + !llueve;
}

document.querySelectorAll("input").forEach((casilla) => {
  casilla.addEventListener("change", pintar);
});
pintar();`;

const demoSwitchHtml = `<p class="etiqueta">Día de la semana</p>
<select id="dia" class="control">
  <option value="lunes">lunes</option>
  <option value="martes">martes</option>
  <option value="miércoles">miércoles</option>
  <option value="jueves">jueves</option>
  <option value="viernes">viernes</option>
  <option value="sábado">sábado</option>
  <option value="domingo">domingo</option>
</select>
<p id="mensaje" class="resultado"></p>`;

const demoSwitchJs = `const select = document.querySelector("#dia");
const mensaje = document.querySelector("#mensaje");

function pintar() {
  switch (select.value) {
    case "lunes":
      mensaje.textContent = "¡Comienza la semana!";
      break;
    case "viernes":
      mensaje.textContent = "¡Casi es fin de semana!";
      break;
    case "sábado": // sin break: cae a propósito en el case siguiente
    case "domingo":
      mensaje.textContent = "¡Disfruta el fin de semana!";
      break;
    default:
      mensaje.textContent = "Es un día normal de trabajo.";
  }
}

select.addEventListener("change", pintar);
pintar();`;

const Lecture21Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Tomando Decisiones en el Código</SectionTitle>
			<p className="mb-4">
				Hasta ahora, tu código se ejecuta de forma lineal, una instrucción tras
				otra. Pero los programas interesantes necesitan tomar decisiones y
				seguir caminos diferentes según ciertas condiciones. ¿El usuario está
				registrado? ¿La contraseña es correcta? ¿El producto tiene stock? Para
				manejar estas situaciones, usamos las estructuras de control
				condicionales.
			</p>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<GitBranch className="h-5 w-5" aria-hidden />}
					title="Condición"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Una expresión que se evalúa a un booleano: <Code>true</Code> o{" "}
					<Code>false</Code>. Casi siempre es una comparación (
					<Code>edad &gt;= 18</Code>) combinada con operadores lógicos.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Rama"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cada camino que puede tomar el programa. Solo se ejecuta la rama de la
					primera condición verdadera; las demás se saltan.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista previa · el mismo programa, con y sin decisiones">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Sin decisiones
							</p>
							<ol className="space-y-1 text-sm">
								<li>1. Pedir la edad</li>
								<li>2. Mostrar &quot;puedes entrar&quot;</li>
								<li>3. Despedirse</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Las tres líneas se ejecutan siempre.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Con decisiones
							</p>
							<ol className="space-y-1 text-sm">
								<li>1. Pedir la edad</li>
								<li>2. ¿Edad &gt;= 18?</li>
								<li className="pl-4">2a. Sí → &quot;puedes entrar&quot;</li>
								<li className="pl-4">2b. No → &quot;no puedes entrar&quot;</li>
								<li>3. Despedirse</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								El paso 2 elige una rama y descarta la otra.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>
				La Sentencia <Code>if...else</Code>
			</SectionTitle>
			<p className="mb-4">
				La estructura condicional más fundamental es el <Code>if</Code> (si).
				Permite ejecutar un bloque de código solo si una condición específica es
				verdadera (<Code>true</Code>).
			</p>

			<Subhead>
				<Code>if</Code> básico
			</Subhead>
			<p className="mb-4">
				La condición va entre paréntesis y el bloque entre llaves. Si la
				condición es <Code>false</Code>, el bloque se salta entero.
			</p>
			<CodeTabs
				js={`const edad = 20;

if (edad >= 18) {
  console.log("Eres mayor de edad. Puedes entrar.");
}
// Si la edad fuera 15, este bloque nunca se ejecutaría.`}
				defaultTab="js"
			/>

			<Subhead>
				Agregando el <Code>else</Code>
			</Subhead>
			<p className="mb-4">
				A menudo queremos que ocurra algo diferente si la condición es falsa (
				<Code>false</Code>). Para eso, agregamos un bloque <Code>else</Code> (si
				no).
			</p>
			<CodeTabs
				js={`const temperatura = 15;

if (temperatura > 25) {
  console.log("Hace calor. ¡Ponte ropa ligera!");
} else {
  console.log("No hace calor. Mejor lleva una chaqueta.");
}`}
				defaultTab="js"
			/>

			<Subhead>
				Encadenando con <Code>else if</Code>
			</Subhead>
			<p className="mb-4">
				Para manejar múltiples condiciones, puedes encadenar bloques con{" "}
				<Code>else if</Code>. JavaScript evalúa cada condición en orden y
				ejecuta el primer bloque cuyo resultado sea <Code>true</Code>. Si
				ninguno lo es, ejecuta el bloque <Code>else</Code> final (si existe).
			</p>
			<CodeTabs
				js={`const nota = 75;

if (nota >= 90) {
  console.log("Excelente (A)");
} else if (nota >= 80) {
  console.log("Muy bien (B)");
} else if (nota >= 70) {
  console.log("Bien (C)");
} else {
  console.log("Necesitas mejorar (F)");
}`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="El orden de las condiciones decide">
				Las condiciones se comprueban de arriba hacia abajo y{" "}
				<strong>
					la primera que da <Code>true</Code> gana
				</strong>
				. Si pusieras <Code>nota &gt;= 70</Code> antes de{" "}
				<Code>nota &gt;= 90</Code>, un 95 entraría en &quot;Bien (C)&quot; y
				nunca llegaría a &quot;Excelente (A)&quot;. Ordena de la condición más
				exigente a la más amplia.
			</Callout>

			<Subhead>La cadena completa, en vivo</Subhead>
			<p className="mb-4">
				Mueve la nota y mira qué rama se ejecuta en cada caso. Fíjate en que
				solo se pinta un mensaje, nunca dos:
			</p>
			<LivePreview
				label="Vista previa · clasificar una nota con else if"
				height={165}
				html={demoNotaHtml}
				css={demoControlesCss}
				js={demoNotaJs}
			/>
			<CodeTabs
				html={demoNotaHtml}
				css={demoControlesCss}
				js={demoNotaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>
				Operadores Lógicos: <Code>&&</Code>, <Code>||</Code>, <Code>!</Code>
			</SectionTitle>
			<p className="mb-4">
				Para crear condiciones más complejas, combinas condiciones más simples
				con operadores lógicos. Los tres devuelven siempre un booleano.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"&&"}</span>}
					title="&& (AND, y)"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Devuelve <Code>true</Code> solo si <strong>ambas</strong> condiciones
					son verdaderas. Si una falla, todo falla.
				</ConceptCard>
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"||"}</span>}
					title="|| (OR, o)"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Devuelve <Code>true</Code> si <strong>al menos una</strong> condición
					es verdadera. Basta con que una se cumpla.
				</ConceptCard>
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"!"}</span>}
					title="! (NOT, no)"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Invierte el booleano: convierte <Code>true</Code> en{" "}
					<Code>false</Code> y viceversa.
				</ConceptCard>
			</div>

			<Subhead>Los tres, en código</Subhead>
			<CodeTabs
				js={`const tieneLicencia = true;
const tieneCoche = false;

if (tieneLicencia && tieneCoche) {
  console.log("Puede conducir."); // No se ejecuta
}

const esMiembroPremium = true;
const tieneCupon = false;

if (esMiembroPremium || tieneCupon) {
  console.log("Tiene acceso a descuento."); // Se ejecuta
}

const estaLloviendo = false;

if (!estaLloviendo) {
  console.log("Es un buen día para salir."); // Se ejecuta
}`}
				defaultTab="js"
			/>

			<Subhead>Combinando condiciones, en vivo</Subhead>
			<p className="mb-4">
				Marca y desmarca las casillas: cada línea muestra el resultado de la
				condición, no el de un <Code>if</Code>. El operador lógico produce un
				booleano, y ese booleano es lo que el <Code>if</Code> consumiría
				después.
			</p>
			<LivePreview
				label="Vista previa · && , || y ! con valores reales"
				height={245}
				html={demoLogicaHtml}
				css={demoControlesCss}
				js={demoLogicaJs}
			/>
			<CodeTabs
				html={demoLogicaHtml}
				css={demoControlesCss}
				js={demoLogicaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>
				El Operador Ternario: un atajo para <Code>if...else</Code>
			</SectionTitle>
			<p className="mb-4">
				Para condicionales simples que asignan un valor a una variable, el
				operador ternario es una alternativa más corta. Su sintaxis es:{" "}
				<Code>condición ? valor_si_true : valor_si_false</Code>.
			</p>
			<CodeTabs
				js={`const edad = 19;

// Usando if...else
let tipoEntrada;
if (edad >= 18) {
  tipoEntrada = "Adulto";
} else {
  tipoEntrada = "Menor";
}

// Usando el operador ternario (más conciso)
const tipoEntradaTernario = edad >= 18 ? "Adulto" : "Menor";

console.log(tipoEntrada); // "Adulto"
console.log(tipoEntradaTernario); // "Adulto"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="El ternario devuelve un valor">
				Un <Code>if</Code> es una sentencia: hace algo. El ternario es una
				expresión: <strong>produce</strong> un valor, así que puedes usarlo
				dentro de una asignación, de un <Code>console.log()</Code> o de una
				plantilla literal. Úsalo cuando elijas entre dos valores; si necesitas
				varias instrucciones por rama, vuelve al <Code>if</Code>.
			</Callout>
			<Callout variant="warning" title="No los anides">
				Un ternario dentro de otro ternario se vuelve ilegible en dos segundos.
				Si necesitas tres o más casos, usa <Code>else if</Code> o{" "}
				<Code>switch</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				La Sentencia <Code>switch</Code>
			</SectionTitle>
			<p className="mb-4">
				Cuando necesitas comparar una única variable contra muchos valores
				posibles, una larga cadena de <Code>if...else if</Code> se vuelve
				difícil de leer. La sentencia <Code>switch</Code> es una alternativa más
				limpia en estos casos.
			</p>
			<p className="mb-4">
				Compara una expresión con diferentes <Code>case</Code> (casos). Cuando
				encuentra una coincidencia, ejecuta el código y la sentencia{" "}
				<Code>break</Code> detiene la ejecución. El bloque <Code>default</Code>{" "}
				es opcional y se ejecuta si no hay ninguna coincidencia.
			</p>
			<Callout variant="warning" title="No olvides el break">
				Si lo omites, el código continúa ejecutándose en los siguientes{" "}
				<Code>case</Code> hasta encontrar un <Code>break</Code> o terminar el{" "}
				<Code>switch</Code>. Eso se llama <em>fallthrough</em> y casi siempre es
				un error. La excepción útil es agrupar varios <Code>case</Code> vacíos
				para compartir un mismo bloque, como <Code>sábado</Code> y{" "}
				<Code>domingo</Code> en el ejemplo.
			</Callout>
			<CodeTabs
				js={`const diaSemana = "martes";

switch (diaSemana) {
  case "lunes":
    console.log("¡Comienza la semana!");
    break;
  case "viernes":
    console.log("¡Casi es fin de semana!");
    break;
  case "sábado": // sin break: cae a propósito en el case siguiente
  case "domingo":
    console.log("¡Disfruta el fin de semana!");
    break;
  default:
    console.log("Es un día normal de trabajo.");
}`}
				defaultTab="js"
			/>

			<Subhead>El switch, en vivo</Subhead>
			<p className="mb-4">
				Elige un día y observa cuál de los cuatro mensajes aparece. Prueba{" "}
				<Code>sábado</Code>: entra por el <Code>case</Code> vacío y ejecuta el
				bloque que comparte con <Code>domingo</Code>.
			</p>
			<LivePreview
				label="Vista previa · un switch con cuatro salidas posibles"
				height={150}
				html={demoSwitchHtml}
				css={demoControlesCss}
				js={demoSwitchJs}
			/>
			<CodeTabs
				html={demoSwitchHtml}
				css={demoControlesCss}
				js={demoSwitchJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Clasificador de Edades</SectionTitle>
			<p className="mb-4">
				Vas a crear un script que pida la edad al usuario y le diga en qué
				categoría de vida se encuentra.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Pide la edad">
					En tu archivo <Code>main.js</Code>, usa <Code>prompt()</Code> para
					pedir la edad y guarda el resultado en una variable:{" "}
					<Code>let edadInput = prompt(&quot;¿Cuál es tu edad?&quot;);</Code>
				</Step>
				<Step number={2} title="Convierte el texto a número">
					<Code>prompt()</Code> devuelve siempre un string. Conviértelo con{" "}
					<Code>parseInt()</Code>: <Code>let edad = parseInt(edadInput);</Code>
				</Step>
				<Step number={3} title="Valida lo que llegó">
					Antes de clasificar, comprueba que el usuario escribió un número. Si{" "}
					<Code>parseInt</Code> no pudo convertir nada, devuelve{" "}
					<Code>NaN</Code> (Not a Number) y lo detectas con{" "}
					<Code>isNaN(edad)</Code>. En ese caso, muestra con{" "}
					<Code>alert()</Code> el mensaje{" "}
					<Code>&quot;Por favor, introduce un número válido&quot;</Code> y no
					sigas.
				</Step>
				<Step
					number={4}
					title="Clasifica con una cadena de if...else if...else"
				>
					Escribe la estructura que muestre un mensaje según la edad:
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>Menor de 0 → alerta &quot;Edad no válida&quot;.</li>
						<li>Entre 0 y 12 → &quot;Eres un niño/a&quot;.</li>
						<li>Entre 13 y 18 → &quot;Eres un adolescente&quot;.</li>
						<li>Entre 19 y 64 → &quot;Eres un adulto/a&quot;.</li>
						<li>65 o más → &quot;Eres un adulto/a mayor&quot;.</li>
					</ul>
				</Step>
			</ol>
			<Callout variant="tip" title="Un solo estilo de límites">
				Con números enteros, <Code>edad &lt;= 12</Code> y{" "}
				<Code>edad &lt; 13</Code> dan lo mismo. Elige uno y sé consistente: si
				mezclas ambos estilos, tarde o temprano dos ramas se solapan o queda un
				hueco entre ellas.
			</Callout>
			<Callout variant="warning" title="Si cancelas el prompt">
				<Code>prompt()</Code> devuelve <Code>null</Code> cuando el usuario pulsa
				Cancelar, y <Code>parseInt(null)</Code> también es <Code>NaN</Code>. Tu
				validación del paso 3 ya cubre ese caso.
			</Callout>
		</section>
	</div>
);

export default Lecture21Es;
