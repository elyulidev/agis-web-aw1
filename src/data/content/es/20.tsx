import { Ban, CircleDashed, Hash, ToggleLeft, Type } from "lucide-react";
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

const demoFichaHtml = `<div class="ficha">
  <p class="titulo">Ficha generada por JavaScript</p>
  <p>Nombre: <strong id="v-nombre"></strong></p>
  <p>Edad: <strong id="v-edad"></strong></p>
  <p>¿Estudiante?: <strong id="v-estudiante"></strong></p>
</div>`;

const demoFichaCss = `.ficha {
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 12px;
  max-width: 260px;
}
.ficha p { margin: 0 0 6px; font-size: 0.875rem; }
.ficha .titulo {
  margin-bottom: 10px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}`;

const demoFichaJs = `const nombre = "Ana";
const edad = 30;
const esEstudiante = false;

document.querySelector("#v-nombre").textContent = nombre;
document.querySelector("#v-edad").textContent = edad;
document.querySelector("#v-estudiante").textContent = esEstudiante;`;

const demoReasignacionHtml = `<div class="fila">
  <div class="panel">
    <button id="btn-let" type="button">Reasignar con let</button>
    <pre id="log-let">puntuacion = 100</pre>
  </div>
  <div class="panel">
    <button id="btn-const" type="button">Reasignar una const</button>
    <pre id="log-const">respuesta = "sí"</pre>
  </div>
</div>`;

const demoPanelCss = `.fila { display: flex; flex-wrap: wrap; gap: 12px; }
.panel {
  flex: 1 1 150px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
pre {
  margin: 8px 0 0;
  font-size: 0.78rem;
  white-space: pre-wrap;
  color: #1f2937;
}
pre.error { color: #b91c1c; }`;

const demoReasignacionJs = `let puntuacion = 100;
const respuesta = "sí";

document.querySelector("#btn-let").addEventListener("click", () => {
  puntuacion += 50;
  document.querySelector("#log-let").textContent = "puntuacion = " + puntuacion;
});

document.querySelector("#btn-const").addEventListener("click", () => {
  try {
    respuesta = "no"; // una const no se puede reasignar
  } catch (error) {
    const log = document.querySelector("#log-const");
    log.textContent = "Error capturado: " + error.name;
    log.classList.add("error");
  }
});`;

const demoVarHtml = `<div class="fila">
  <div class="panel">
    <button id="btn-var" type="button">Leer con var</button>
    <pre id="log-var">Sin probar</pre>
  </div>
  <div class="panel">
    <button id="btn-let" type="button">Leer con let</button>
    <pre id="log-let">Sin probar</pre>
  </div>
  <div class="panel">
    <button id="btn-hoisting" type="button">Usar antes de declarar</button>
    <pre id="log-hoisting">Sin probar</pre>
  </div>
</div>`;

const demoVarJs = `document.querySelector("#btn-var").addEventListener("click", () => {
  const log = document.querySelector("#log-var");
  if (true) {
    var mensaje = "declarada dentro";
  }
  log.textContent = "Afuera del bloque vale: " + mensaje;
});

document.querySelector("#btn-let").addEventListener("click", () => {
  const log = document.querySelector("#log-let");
  try {
    if (true) {
      let mensaje = "declarada dentro";
    }
    log.textContent = "Afuera del bloque vale: " + mensaje;
  } catch (error) {
    log.textContent = "Error capturado: " + error.name;
    log.classList.add("error");
  }
});

document.querySelector("#btn-hoisting").addEventListener("click", () => {
  const log = document.querySelector("#log-hoisting");
  log.textContent = "Antes de declararla vale: " + apellido;
  var apellido = "Pérez";
});`;

const demoTiposHtml = `<table class="tabla">
  <thead>
    <tr><th>Valor</th><th>typeof</th></tr>
  </thead>
  <tbody>
    <tr><td>42</td><td id="t-numero"></td></tr>
    <tr><td>"texto"</td><td id="t-string"></td></tr>
    <tr><td>true</td><td id="t-boolean"></td></tr>
    <tr><td>undefined</td><td id="t-undefined"></td></tr>
    <tr><td>null</td><td id="t-null"></td></tr>
  </tbody>
</table>`;

const demoTiposCss = `.tabla { border-collapse: collapse; width: 100%; font-size: 0.85rem; }
.tabla th, .tabla td {
  border-bottom: 1px solid #e5e7eb;
  padding: 6px 8px;
  text-align: left;
}
.tabla th {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.tabla td:last-child { font-family: ui-monospace, monospace; color: #7c3aed; }`;

const demoTiposJs = `document.querySelector("#t-numero").textContent = typeof 42;
document.querySelector("#t-string").textContent = typeof "texto";
document.querySelector("#t-boolean").textContent = typeof true;
document.querySelector("#t-undefined").textContent = typeof undefined;
document.querySelector("#t-null").textContent = typeof null;`;

const demoOperadoresHtml = `<div class="controles">
  <label>a <input id="a" type="number" value="10" /></label>
  <label>b <input id="b" type="number" value="5" /></label>
</div>
<table class="tabla">
  <tbody>
    <tr><td>a + b</td><td id="r-suma"></td></tr>
    <tr><td>a - b</td><td id="r-resta"></td></tr>
    <tr><td>a * b</td><td id="r-mult"></td></tr>
    <tr><td>a / b</td><td id="r-div"></td></tr>
    <tr><td>a % b</td><td id="r-mod"></td></tr>
    <tr><td>a ** b</td><td id="r-pot"></td></tr>
  </tbody>
</table>`;

const demoOperadoresCss = `.controles { display: flex; gap: 12px; margin-bottom: 10px; font-size: 0.85rem; }
.controles input {
  width: 64px;
  margin-left: 4px;
  padding: 4px 6px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #1f2937;
  background-color: #ffffff;
}
.tabla { border-collapse: collapse; width: 100%; font-size: 0.85rem; }
.tabla td {
  border-bottom: 1px solid #e5e7eb;
  padding: 5px 8px;
  font-family: ui-monospace, monospace;
}
.tabla td:last-child { text-align: right; color: #2563eb; }`;

const demoOperadoresJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");

const actualizar = () => {
  const x = Number(a.value);
  const y = Number(b.value);
  document.querySelector("#r-suma").textContent = x + y;
  document.querySelector("#r-resta").textContent = x - y;
  document.querySelector("#r-mult").textContent = x * y;
  document.querySelector("#r-div").textContent = x / y;
  document.querySelector("#r-mod").textContent = x % y;
  document.querySelector("#r-pot").textContent = x ** y;
};

a.addEventListener("input", actualizar);
b.addEventListener("input", actualizar);
actualizar();`;

const Lecture20Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Almacenando Información: ¿Qué son las Variables?
			</SectionTitle>
			<p className="mb-4">
				Imagina que estás cocinando. Necesitas recipientes para guardar tus
				ingredientes: un bol para la harina, una taza para el azúcar. En
				programación, esos recipientes se llaman <strong>variables</strong>: un
				contenedor con nombre donde guardamos un dato para usarlo y modificarlo
				más tarde en el programa.
			</p>

			<Subhead>Una variable, un dato guardado</Subhead>
			<p className="mb-4">
				El código declara tres variables y las escribe en la página. Nada está
				escrito a mano en el HTML: todo sale de las variables.
			</p>
			<LivePreview
				label="Vista previa · la ficha se llena desde JavaScript"
				height={150}
				html={demoFichaHtml}
				css={demoFichaCss}
				js={demoFichaJs}
			/>
			<CodeTabs
				html={demoFichaHtml}
				css={demoFichaCss}
				js={demoFichaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>
				Declarando Variables: <Code>let</Code>, <Code>const</Code> y el porqué
				de no usar <Code>var</Code>
			</SectionTitle>
			<p className="mb-4">
				En JavaScript moderno hay dos formas principales de declarar variables:{" "}
				<Code>let</Code> y <Code>const</Code>.
			</p>

			<Subhead>
				<Code>let</Code>: el valor puede cambiar
			</Subhead>
			<p className="mb-4">
				Se usa para variables cuyo valor se va a reasignar a lo largo del
				programa.
			</p>
			<CodeTabs
				js={`let puntuacion = 100;
console.log(puntuacion); // Muestra 100

puntuacion = 150; // El valor se puede actualizar
console.log(puntuacion); // Muestra 150`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>const</Code>: el valor no se reasigna
			</Subhead>
			<p className="mb-4">
				Se usa para valores que no cambian una vez asignados. Si intentas
				reasignar una <Code>const</Code>, JavaScript lanza un error en el
				momento en que esa línea se ejecuta.
			</p>
			<CodeTabs
				js={`const nombre = "Ana";
console.log(nombre); // Muestra "Ana"

// Si descomentas la línea siguiente, el navegador lanza un error:
// nombre = "Carlos"; // TypeError: Assignment to constant variable.`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Práctica recomendada">
				Usa <Code>const</Code> por defecto. Solo cambia a <Code>let</Code> si
				sabes que vas a reasignar la variable. Tu código queda más seguro y más
				fácil de leer.
			</Callout>

			<Subhead>Velo en vivo: let se reasigna, const no</Subhead>
			<p className="mb-4">
				Cada botón intenta reasignar su variable. El segundo intento falla, y el
				error lo capturamos con <Code>try</Code>/<Code>catch</Code> para poder
				mostrarlo en pantalla.
			</p>
			<LivePreview
				label="Vista previa · reasignar con let y con const"
				height={170}
				html={demoReasignacionHtml}
				css={demoPanelCss}
				js={demoReasignacionJs}
			/>
			<CodeTabs
				html={demoReasignacionHtml}
				css={demoPanelCss}
				js={demoReasignacionJs}
				defaultTab="js"
			/>

			<Subhead>El problema real: var no respeta los bloques</Subhead>
			<p className="mb-4">
				<Code>var</Code> era la forma original de declarar variables, y arrastra
				dos comportamientos que provocan errores difíciles de encontrar. Uno: la
				variable vive en toda la función, no en el bloque donde la escribiste,
				así que lo que declarás dentro de un <Code>if</Code> o un{" "}
				<Code>for</Code> sigue existiendo afuera. Dos: se puede leer antes de su
				declaración y JavaScript no avisa, devuelve <Code>undefined</Code>.
			</p>
			<LivePreview
				label="Vista previa · var escapa del bloque y se puede leer antes de declararla"
				height={210}
				html={demoVarHtml}
				css={demoPanelCss}
				js={demoVarJs}
			/>
			<CodeTabs
				html={demoVarHtml}
				css={demoPanelCss}
				js={demoVarJs}
				defaultTab="js"
			/>
			<p className="mb-4">
				El primer botón no falla: imprime el valor que supuestamente estaba
				encerrado en el <Code>if</Code>. El segundo intenta lo mismo con{" "}
				<Code>let</Code> y el navegador lo detiene con un{" "}
				<Code>ReferenceError</Code>. El tercero usa <Code>var</Code> antes de
				declararla y obtiene <Code>undefined</Code> en lugar de un error.
			</p>

			<Subhead>Y encima se puede redeclarar sin avisar</Subhead>
			<p className="mb-4">
				Otra trampa: declarar dos veces la misma variable con <Code>var</Code>{" "}
				no genera ningún error. El segundo valor pisa al primero en silencio.
			</p>
			<CodeTabs
				js={`var estado = "activo";
var estado = "inactivo"; // sin error: la segunda declaración pisa la primera
console.log(estado); // "inactivo"

// Con let o const el mismo código ni siquiera compila:
// let otro = "activo";
// let otro = "inactivo"; // SyntaxError: Identifier 'otro' has already been declared`}
				defaultTab="js"
			/>

			<Callout variant="warning" title="Por qué no se debe usar var">
				<ul className="list-disc space-y-1 pl-5">
					<li>
						No respeta los bloques <Code>{"{}"}</Code>: lo que declarás dentro
						de un <Code>if</Code> o un <Code>for</Code> queda vivo afuera.
					</li>
					<li>
						Se puede usar antes de declararla y devuelve <Code>undefined</Code>{" "}
						en vez de un error.
					</li>
					<li>
						Se puede redeclarar la misma variable sin aviso, y el valor anterior
						se pierde.
					</li>
				</ul>
				<p className="mt-2">
					En código nuevo se usa <Code>const</Code> por defecto y{" "}
					<Code>let</Code> solo cuando el valor va a cambiar. <Code>var</Code>{" "}
					quedó como reliquia: aparece en tutoriales viejos y en código
					heredado, y es una fuente típica de bugs.
				</p>
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Tipos de Datos Primitivos</SectionTitle>
			<p className="mb-4">
				JavaScript tiene varios tipos de datos fundamentales que podemos guardar
				en variables. Cada uno se comporta distinto.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Type className="h-5 w-5" aria-hidden />}
					title="String (texto)"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Texto entre comillas simples, dobles o backticks. Con backticks puedes
					incrustar variables (<Code>{"${nombre}"}</Code>).
				</ConceptCard>
				<ConceptCard
					icon={<Hash className="h-5 w-5" aria-hidden />}
					title="Number (número)"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cualquier número, entero o con decimales. No se escribe entre
					comillas.
				</ConceptCard>
				<ConceptCard
					icon={<ToggleLeft className="h-5 w-5" aria-hidden />}
					title="Boolean (booleano)"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Solo <Code>true</Code> o <Code>false</Code>. Es la base de toda
					decisión en el código.
				</ConceptCard>
				<ConceptCard
					icon={<CircleDashed className="h-5 w-5" aria-hidden />}
					title="undefined"
					iconClassName="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
				>
					La variable existe pero todavía no tiene valor asignado.
				</ConceptCard>
				<ConceptCard
					icon={<Ban className="h-5 w-5" aria-hidden />}
					title="null"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Ausencia intencional de valor: nosotros decidimos que "no hay nada".
				</ConceptCard>
			</div>

			<Subhead>Cada tipo, en código</Subhead>
			<CodeTabs
				js={`// String y plantillas literales (template literals)
const saludo = "Hola";
const persona = "Mundo";
const saludoCompleto = \`\${saludo}, \${persona}!\`; // "Hola, Mundo!"
console.log("saludoCompleto", saludoCompleto);

// Number: enteros y decimales
const edad = 30;
const precio = 19.99;
console.log("edad, precio", edad, precio);

// Boolean: solo true o false
const esMayorDeEdad = true;
const tieneDescuento = false;
console.log(esMayorDeEdad, tieneDescuento);

// undefined: declarada sin valor
let proximoPaso;
console.log(proximoPaso); // undefined

// null: ausencia intencional de valor
const ganador = null; // Todavía no hay ganador
console.log(ganador);`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>typeof</Code>: preguntarle a JavaScript qué tipo es
			</Subhead>
			<CodeTabs
				js={`const nombre = "Juan";
console.log(typeof nombre); // "string"

const edad = 25;
console.log(typeof edad); // "number"

console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (rareza histórica, ver abajo)`}
				defaultTab="js"
			/>
			<p className="mb-4">
				Y aquí lo ves funcionando, con los valores reales calculados en la
				página:
			</p>
			<LivePreview
				label="Vista previa · typeof aplicado a cinco valores"
				height={210}
				html={demoTiposHtml}
				css={demoTiposCss}
				js={demoTiposJs}
			/>
			<CodeTabs
				html={demoTiposHtml}
				css={demoTiposCss}
				js={demoTiposJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="La trampa clásica: typeof null">
				<Code>typeof null</Code> devuelve <Code>"object"</Code>, no{" "}
				<Code>"null"</Code>. Es un bug histórico de JavaScript que nunca se
				corrigió para no romper la web. Para saber si un valor es{" "}
				<Code>null</Code>, compáralo directamente: <Code>valor === null</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Operadores: Realizando Acciones</SectionTitle>
			<p className="mb-4">
				Los operadores son símbolos que operan sobre valores y variables. El
				resultado, en general, es un valor nuevo.
			</p>

			<Subhead>Operadores aritméticos</Subhead>
			<p className="mb-4">Para hacer matemáticas.</p>
			<CodeTabs
				js={`const a = 10;
const b = 5;

console.log(a + b); // Suma: 15
console.log(a - b); // Resta: 5
console.log(a * b); // Multiplicación: 50
console.log(a / b); // División: 2
console.log(a % b); // Módulo (resto): 0
console.log(a ** b); // Exponenciación: 100000`}
				defaultTab="js"
			/>

			<Subhead>Operadores de asignación</Subhead>
			<p className="mb-4">
				Asignan un valor a una variable, y los combinados hacen la operación y
				la asignación en un solo paso.
			</p>
			<CodeTabs
				js={`let x = 10;
x += 5; // x = x + 5  → 15
x -= 3; // x = x - 3  → 12
x *= 2; // x = x * 2  → 24
console.log(x); // 24`}
				defaultTab="js"
			/>

			<Subhead>Operadores de comparación</Subhead>
			<p className="mb-4">
				Comparan dos valores y siempre devuelven un booleano (<Code>true</Code>{" "}
				o <Code>false</Code>).
			</p>
			<Callout variant="warning" title="Usa === y !== siempre">
				<Code>==</Code> compara solo el valor y convierte tipos por su cuenta,
				lo que produce resultados inesperados. <Code>===</Code> compara valor{" "}
				<strong>y</strong> tipo. Lo mismo con <Code>!=</Code> frente a{" "}
				<Code>!==</Code>.
			</Callout>
			<CodeTabs
				js={`const num = 5;
const str = "5";

console.log(num == str);  // true  → compara solo el valor. ¡Evitar!
console.log(num === str); // false → compara valor Y tipo. ¡Usar siempre!

console.log(num > 3);    // true
console.log(num <= 5);   // true
console.log(num !== 10); // true`}
				defaultTab="js"
			/>

			<Subhead>La calculadora, en vivo</Subhead>
			<p className="mb-4">
				Cambia los dos números y mira cómo se recalculan los seis resultados con
				esos mismos operadores:
			</p>
			<LivePreview
				label="Vista previa · operadores aritméticos con dos valores"
				height={250}
				html={demoOperadoresHtml}
				css={demoOperadoresCss}
				js={demoOperadoresJs}
			/>
			<CodeTabs
				html={demoOperadoresHtml}
				css={demoOperadoresCss}
				js={demoOperadoresJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>Tarea: Mini Perfil de Usuario</SectionTitle>
			<p className="mb-4">
				Vas a crear un script que defina las variables de un perfil y las
				muestre en la consola, combinando variables, tipos y operadores.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Partí de tu main.js">
					Abre <Code>main.js</Code> (o crea uno nuevo) y borra el contenido
					anterior.
				</Step>
				<Step number={2} title="Declara tres const">
					<Code>nombreUsuario</Code> con tu nombre (string),{" "}
					<Code>añoNacimiento</Code> con tu año de nacimiento (number) y{" "}
					<Code>esEstudiante</Code> con un booleano.
				</Step>
				<Step number={3} title="Declara un let">
					Una variable <Code>edadActual</Code> con <Code>let</Code>, porque su
					valor lo vas a calcular.
				</Step>
				<Step number={4} title="Calcula la edad">
					Resta <Code>añoNacimiento</Code> del año actual (puedes fijar 2024) y
					guarda el resultado en <Code>edadActual</Code>.
				</Step>
				<Step number={5} title="Imprime el perfil con una plantilla literal">
					Usa <Code>console.log()</Code> y backticks para un mensaje como:
					&quot;Bienvenido [nombreUsuario], tienes [edadActual] años y tu estado
					de estudiante es [esEstudiante]&quot;.
				</Step>
				<Step number={6} title="Imprime los tipos">
					Usa <Code>typeof</Code> dentro de otro <Code>console.log()</Code> para
					mostrar el tipo de cada variable que creaste.
				</Step>
			</ol>
			<Callout variant="tip" title="Si el mensaje sale con ${...} literal">
				Revisa que el string esté delimitado por backticks, no por comillas
				dobles. Solo las plantillas literales interpolan variables.
			</Callout>
		</section>
	</div>
);

export default Lecture20Es;
