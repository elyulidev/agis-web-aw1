import { MousePointerClick, Terminal, ToggleLeft } from "lucide-react";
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

const baseCss = `button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
input {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 0.8rem;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.caja {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f3f4f6;
}
.salida {
  margin: 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoEscuchaCss = baseCss;

const demoEscuchaHtml = `<button id="objetivo" type="button">Objetivo</button>
<pre id="salida" class="salida">Todavía no se hizo click</pre>`;

const demoEscuchaJs = `const objetivo = document.querySelector('#objetivo');
const salida = document.querySelector('#salida');

let corrieron = [];
let contador = 0;

const primera = () => {
  corrieron.push('primera');
};

const segunda = () => {
  corrieron.push('segunda');
};

const contar = () => {
  contador = contador + 1;
};

objetivo.addEventListener('click', primera);
objetivo.addEventListener('click', segunda);
objetivo.addEventListener('click', contar);
objetivo.addEventListener('click', contar);

objetivo.addEventListener('click', () => {
  salida.textContent =
    'listeners que corrieron: ' + corrieron.join(' + ') + '\\n' +
    'contar, registrada dos veces: ' + contador + ' vez';
});`;

const demoQuitarCss = baseCss;

const demoQuitarHtml = `<div class="fila">
  <button id="sumar" type="button">Sumar</button>
  <button id="quitar" type="button">Quitar el listener extra</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoQuitarJs = `const sumar = document.querySelector('#sumar');
const quitar = document.querySelector('#quitar');
const salida = document.querySelector('#salida');

let base = 0;
let extra = 0;

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'listener base: ' + base + '\\n' +
    'listener extra: ' + extra;
};

const contarBase = () => {
  base = base + 1;
  pintar('click en Sumar');
};

const contarExtra = () => {
  extra = extra + 1;
  pintar('click en Sumar');
};

sumar.addEventListener('click', contarBase);
sumar.addEventListener('click', contarExtra);

quitar.addEventListener('click', () => {
  sumar.removeEventListener('click', contarExtra);
  sumar.click();
  pintar('después de removeEventListener');
});

pintar('inicial');`;

const demoFormularioCss = baseCss;

const demoFormularioHtml = `<form id="formulario">
  <input type="text" id="mensaje" placeholder="Escribe un mensaje" />
  <button type="submit" id="enviar">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoFormularioJs = `const formulario = document.querySelector('#formulario');
const mensaje = document.querySelector('#mensaje');
const salida = document.querySelector('#salida');

formulario.addEventListener('submit', (event) => {
  event.preventDefault();

  salida.textContent =
    'event.type: ' + event.type + '\\n' +
    'defaultPrevented: ' + event.defaultPrevented + '\\n' +
    'mensaje leído: ' + mensaje.value;
});`;

const Lecture32Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Esperar y reaccionar</SectionTitle>
			<p className="mb-4">
				La conferencia pasada terminó con el árbol del DOM en la mano: ya sabés
				navegarlo. Pero la página sigue quieta hasta que alguien la toca. La
				interactividad arranca con una idea muy chica:{" "}
				<strong>esperar a que algo pase y reaccionar</strong>. Ese algo que pasa
				es un <strong>evento</strong>.
			</p>
			<p className="mb-4">
				Un evento es cualquier cosa que el navegador detecta: un click, una
				tecla, el envío de un formulario, el fin de la carga de una imagen.
				JavaScript no adivina cuándo ocurre: se lo registrás por adelantado, con
				una función que queda esperando hasta que pase.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="El evento"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					El hecho en sí: <Code>click</Code>, <Code>keydown</Code>,{" "}
					<Code>submit</Code>. Lo produce la persona o el navegador.
				</ConceptCard>
				<ConceptCard
					icon={<ToggleLeft className="h-5 w-5" aria-hidden />}
					title="El listener"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					El registro que dejás en un elemento. Sin listener, el click ocurre
					igual y no pasa nada.
				</ConceptCard>
				<ConceptCard
					icon={<Terminal className="h-5 w-5" aria-hidden />}
					title="El callback"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					La función que corre cuando el evento ocurre. La llama el navegador,
					no vos.
				</ConceptCard>
			</div>
			<Callout variant="info" title="onclick funciona, pero no escala">
				Podés escribir <Code>&lt;button onclick=&quot;saludar()&quot;&gt;</Code>{" "}
				y va a funcionar. El problema: el HTML queda atado a una función global,
				no podés tener dos handlers para el mismo tipo de evento, no podés
				quitarlo y el archivo JS no dice qué escucha cada botón.{" "}
				<Code>addEventListener</Code> resuelve las cuatro cosas.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>addEventListener</Code>: registrar la escucha
			</SectionTitle>
			<p className="mb-4">
				La forma estándar es un método que existe en cualquier elemento del DOM:{" "}
				<Code>elemento.addEventListener(tipo, callback, opciones)</Code>. Tres
				partes y un cuarto opcional.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="El elemento">
					Sobre quién escuchás. Casi siempre el nodo más chico posible: el
					botón, no el <Code>body</Code>.
				</Step>
				<Step number={2} title="El tipo">
					Un string con el nombre del evento: <Code>&apos;click&apos;</Code>,{" "}
					<Code>&apos;submit&apos;</Code>, <Code>&apos;keydown&apos;</Code>. Sin{" "}
					<Code>on</Code> adelante: se usa <Code>&apos;click&apos;</Code>, no{" "}
					<Code>&apos;onclick&apos;</Code>.
				</Step>
				<Step number={3} title="El callback">
					La función que corre cuando el evento ocurre. Recibe el objeto{" "}
					<Code>event</Code> como primer argumento, que es la sección 4.
				</Step>
				<Step number={4} title="Las opciones">
					Un objeto opcional: <Code>{"{ once: true }"}</Code> ejecuta el
					callback una sola vez y quita el listener;{" "}
					<Code>{"{ capture: true }"}</Code> lo registra en la fase de captura.
					En este módulo, <Code>once</Code> es la que importa.
				</Step>
			</ol>

			<Subhead>Demo: dos listeners y una función registrada dos veces</Subhead>
			<p className="mb-4">
				El botón tiene cuatro registros: dos funciones distintas y la misma
				función <Code>contar</Code> dos veces. Un click y mirá qué corre.
			</p>
			<LivePreview
				label="Vista previa · varios listeners sobre el mismo botón"
				height={230}
				html={demoEscuchaHtml}
				css={demoEscuchaCss}
				js={demoEscuchaJs}
			/>
			<CodeTabs
				html={demoEscuchaHtml}
				css={demoEscuchaCss}
				js={demoEscuchaJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Misma función, mismo registro">
				Si registrás dos veces exactamente la misma función con el mismo tipo,
				el navegador ignora la segunda: no se ejecuta dos veces. Para obtener
				dos ejecuciones necesitás dos funciones distintas, aunque hagan lo
				mismo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>removeEventListener</Code>: se quita con la misma función
			</SectionTitle>
			<p className="mb-4">
				Para quitar una escucha hay que devolverle al navegador{" "}
				<strong>la misma función</strong> que le diste. No alcanza con el mismo
				código escrito de nuevo: tiene que ser la misma referencia.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="La referencia, no el texto">
					<Code>removeEventListener(&apos;click&apos;, alClic)</Code> quita;{" "}
					<Code>removeEventListener(&apos;click&apos;, alClic())</Code> llama a
					la función y le pasa su resultado, que es <Code>undefined</Code>. Es
					el error más común.
				</Step>
				<Step number={2} title="Funciones nombradas o guardadas">
					Una arrow escrita adentro del <Code>addEventListener</Code> no tiene
					referencia: no la vas a poder quitar. Guardala en una constante si vas
					a necesitar quitarla después.
				</Step>
				<Step number={3} title="Cuándo quitarlas">
					Cuando el elemento se reutiliza con otra lógica, cuando el listener ya
					cumplió su objetivo (<Code>{"{ once: true }"}</Code> lo hace solo) o
					cuando desmontás un componente.
				</Step>
			</ol>

			<Subhead>Demo: quitar el listener extra</Subhead>
			<p className="mb-4">
				<Code>Sumar</Code> tiene dos listeners: uno base y uno extra. El segundo
				botón quita el extra y hace un click más para que veas que ya no corre.
			</p>
			<LivePreview
				label="Vista previa · removeEventListener con una función nombrada"
				height={250}
				html={demoQuitarHtml}
				css={demoQuitarCss}
				js={demoQuitarJs}
			/>
			<CodeTabs
				html={demoQuitarHtml}
				css={demoQuitarCss}
				js={demoQuitarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Pasar la función, no llamarla">
				<Code>removeEventListener(&apos;click&apos;, alClic())</Code> no quita
				nada: ejecuta <Code>alClic</Code> en ese momento y le entrega{" "}
				<Code>undefined</Code> al método. Los paréntesis son la diferencia entre
				entregar la función y ejecutarla.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				El objeto <Code>event</Code>: la información del suceso
			</SectionTitle>
			<p className="mb-4">
				Cuando el evento ocurre, el navegador llama a tu callback y le pasa un
				objeto: <Code>event</Code>. No es el elemento y no es el texto: es el{" "}
				<strong>suceso</strong> con todos sus datos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Cómo llega">
					Es el primer parámetro del callback. Si lo usás, nombralo{" "}
					<Code>event</Code> o <Code>e</Code>; si no, podés omitirlo.
				</Step>
				<Step number={2} title="type">
					El nombre del evento que ocurrió: <Code>&apos;click&apos;</Code>,{" "}
					<Code>&apos;submit&apos;</Code>. Sirve para reutilizar un mismo
					callback en varios tipos de evento.
				</Step>
				<Step number={3} title="target y currentTarget">
					<Code>target</Code> es el nodo que originó el evento;{" "}
					<Code>currentTarget</Code> es el nodo donde está registrado el
					listener. Cuando los dos difieren hay burbujeo, y eso es exactamente
					la conferencia 34.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Miembro</th>
							<th className={tableHead}>Qué hace</th>
							<th className={tableHead}>Devuelve</th>
							<th className={tableHead}>Cuándo usarlo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>type</Code>
							</td>
							<td className="px-4 py-3 align-top">Nombre del evento</td>
							<td className="px-4 py-3 align-top">string</td>
							<td className="px-4 py-3 align-top">
								Un callback para varios eventos
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>target</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Nodo que originó el evento
							</td>
							<td className="px-4 py-3 align-top">Element</td>
							<td className="px-4 py-3 align-top">
								Saber qué botón de la lista fue
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>currentTarget</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Nodo con el listener registrado
							</td>
							<td className="px-4 py-3 align-top">Element</td>
							<td className="px-4 py-3 align-top">
								Cuando el handler está en un contenedor
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>preventDefault()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Cancela el comportamiento del navegador
							</td>
							<td className="px-4 py-3 align-top">undefined</td>
							<td className="px-4 py-3 align-top">
								Formularios, enlaces, casillas
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>defaultPrevented</Code>
							</td>
							<td className="px-4 py-3 align-top">Dice si ya se canceló</td>
							<td className="px-4 py-3 align-top">boolean</td>
							<td className="px-4 py-3 align-top">
								Comprobar en un segundo listener
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>stopPropagation()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Frena el avance hacia los padres
							</td>
							<td className="px-4 py-3 align-top">undefined</td>
							<td className="px-4 py-3 align-top">
								Se explica en la conferencia 34
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout variant="info" title="Event es el suceso, no el elemento">
				Cada vez que el evento ocurre se crea un objeto nuevo. No lo guardes en
				una variable global esperando el próximo click: guardá lo que necesites
				(<Code>event.type</Code>, <Code>event.target.id</Code>) dentro del
				callback, que es donde existe.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				<Code>preventDefault</Code>: interceptar lo que el navegador hace solo
			</SectionTitle>
			<p className="mb-4">
				Algunos elementos ya hacen algo cuando los tocás: un{" "}
				<Code>&lt;a href&gt;</Code> navega, un <Code>&lt;form&gt;</Code> se
				envía y recarga, un checkbox se marca. Ese comportamiento lo ejecuta el
				navegador <strong>después</strong> de tu listener, salvo que lo
				canceles.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Los default más comunes">
					Enlace: navega. Formulario: envía y recarga. Checkbox: cambia de
					estado. Si el formulario tiene campos con <Code>required</Code>{" "}
					vacíos, ni siquiera llega el evento.
				</Step>
				<Step number={2} title="preventDefault()">
					Cancela ese comportamiento por defecto. El evento sigue existiendo y
					tu código sigue corriendo: solo se corta lo que el navegador iba a
					hacer por su cuenta.
				</Step>
				<Step number={3} title="defaultPrevented">
					Un booleano que dice si algún listener anterior ya canceló. Es la
					forma de coordinarse cuando hay varios listeners sobre el mismo
					evento.
				</Step>
			</ol>

			<Subhead>Demo: interceptar el envío de un formulario</Subhead>
			<p className="mb-4">
				El formulario tiene un campo y un botón de envío. Sin{" "}
				<Code>preventDefault</Code> el navegador recargaría la página y
				perderías el valor. Con <Code>preventDefault</Code>, lo leés y lo
				mostrás.
			</p>
			<LivePreview
				label="Vista previa · preventDefault en el submit del formulario"
				height={250}
				html={demoFormularioHtml}
				css={demoFormularioCss}
				js={demoFormularioJs}
			/>
			<CodeTabs
				html={demoFormularioHtml}
				css={demoFormularioCss}
				js={demoFormularioJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="preventDefault no valida nada">
				Cancelar el envío solo evita que el navegador mande el formulario. Si lo
				cancelás, la validación y el envío te quedan a vos. Y no uses{" "}
				<Code>innerHTML</Code> con lo que escribió la persona:{" "}
				<Code>3 &lt; 5 &amp; listo</Code> es texto, no marcado.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Saludo Personalizado</SectionTitle>
			<p className="mb-4">
				Vas a saludar a la persona por su nombre cuando hace click en un botón.
				Es el primer programa interactivo completo: escucha, lee, responde.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Armá el HTML">
					Copiá esta estructura en <Code>index.html</Code> y enlazá{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Seleccioná los tres nodos">
					Guardá el campo (<Code>#nombre-input</Code>), el botón (
					<Code>#saludar-btn</Code>) y el <Code>&lt;h1&gt;</Code> (
					<Code>#mensaje-saludo</Code>) en constantes.
				</Step>
				<Step number={3} title="Registrá el click">
					Agregá un <Code>addEventListener</Code> al botón para el evento{" "}
					<Code>&apos;click&apos;</Code>.
				</Step>
				<Step number={4} title="Respondé con el nombre">
					Dentro del callback, leé <Code>.value</Code> del campo y actualizá el{" "}
					<Code>textContent</Code> del <Code>&lt;h1&gt;</Code> con{" "}
					<Code>&apos;¡Hola, &apos; + nombre + &apos;!&apos;</Code>.
				</Step>
				<Step number={5} title="Reto opcional">
					Si el campo está vacío cuando se hace click, mostrá{" "}
					<Code>Por favor, introduce tu nombre</Code> en lugar del saludo.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Saludo</title>
</head>
<body>
  <input type="text" id="nombre-input" placeholder="Escribe tu nombre">
  <button id="saludar-btn">Saludar</button>
  <h1 id="mensaje-saludo"></h1>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const inputNombre = document.querySelector('#nombre-input');
const botonSaludar = document.querySelector('#saludar-btn');
const mensaje = document.querySelector('#mensaje-saludo');

botonSaludar.addEventListener('click', () => {
  const nombre = inputNombre.value.trim();

  if (nombre === '') {
    mensaje.textContent = 'Por favor, introduce tu nombre';
    return;
  }

  mensaje.textContent = '¡Hola, ' + nombre + '!';
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="El botón también responde al teclado">
				Un <Code>&lt;button&gt;</Code> real recibe Enter y espacio sin que hagas
				nada. Si usás un <Code>&lt;div&gt;</Code> con listener de click, perdés
				eso y obligás a la persona a usar el mouse: usá el elemento que ya trae
				el comportamiento.
			</Callout>
		</section>
	</div>
);

export default Lecture32Es;
