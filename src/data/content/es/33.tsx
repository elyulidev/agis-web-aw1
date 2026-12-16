import { AppWindow, Keyboard, MousePointerClick } from "lucide-react";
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
input,
textarea {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 0.8rem;
  width: 100%;
}
.caja {
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  min-height: 44px;
}
.zona {
  margin-bottom: 10px;
  padding: 10px;
  border: 2px dashed #93c5fd;
  border-radius: 10px;
  background-color: #eff6ff;
  outline: none;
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

const demoTecladoCss = baseCss;

const demoTecladoHtml = `<div id="zona" class="zona" tabindex="0">Hacé click acá y después presioná teclas</div>
<pre id="salida" class="salida"></pre>`;

const demoTecladoJs = `const zona = document.querySelector('#zona');
const salida = document.querySelector('#salida');

let registro = [];

zona.addEventListener('keydown', (event) => {
  registro.push(event.key);
  salida.textContent =
    'teclas: ' + registro.join(', ') + '\\n' +
    'última: ' + event.key + ' (type: ' + event.type + ')';
});`;

const demoFormularioCss = baseCss;

const demoFormularioHtml = `<input type="text" id="campo" placeholder="Escribí algo" />
<pre id="salida" class="salida"></pre>`;

const demoFormularioJs = `const campo = document.querySelector('#campo');
const salida = document.querySelector('#salida');

let vecesInput = 0;
let vecesChange = 0;
let ultimoValor = '';

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'input disparado: ' + vecesInput + '\\n' +
    'change disparado: ' + vecesChange + '\\n' +
    'largo del valor: ' + ultimoValor.length;
};

campo.addEventListener('input', () => {
  vecesInput = vecesInput + 1;
  ultimoValor = campo.value;
  pintar('input: el valor acaba de cambiar');
});

campo.addEventListener('change', () => {
  vecesChange = vecesChange + 1;
  pintar('change: el campo perdió el foco');
});

pintar('todavía sin escribir');`;

const demoDocumentoCss = baseCss;

const demoDocumentoHtml = `<div class="caja">Presioná Escape en cualquier parte de la página</div>
<pre id="salida" class="salida"></pre>`;

const demoDocumentoJs = `const salida = document.querySelector('#salida');

let avisosCerrados = 0;

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  avisosCerrados = avisosCerrados + 1;
  salida.textContent =
    'avisos cerrados con Escape: ' + avisosCerrados + '\\n' +
    'el listener vive en document, no en el div';
});`;

const Lecture33Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Un catálogo, no un solo botón</SectionTitle>
			<p className="mb-4">
				Hasta acá todo fue <Code>click</Code>. Pero la página escucha mucho más
				que eso: el puntero entra y sale, las teclas se presionan, el formulario
				cambia mientras escribís, el documento termina de cargar. Cada uno de
				esos hechos es un <strong>tipo de evento</strong> con su propio nombre.
			</p>
			<p className="mb-4">
				No hace falta memorizar la lista completa. Hace falta saber en qué
				categoría buscar cuando necesitás reaccionar a algo.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="Ratón"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>click</Code>, <Code>mouseenter</Code>, <Code>mouseover</Code>,{" "}
					<Code>mousemove</Code>: lo que hace el puntero.
				</ConceptCard>
				<ConceptCard
					icon={<Keyboard className="h-5 w-5" aria-hidden />}
					title="Teclado"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>keydown</Code> y <Code>keyup</Code>, con la tecla concreta en{" "}
					<Code>event.key</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<AppWindow className="h-5 w-5" aria-hidden />}
					title="Formulario y documento"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					<Code>input</Code>, <Code>change</Code>, <Code>submit</Code>,{" "}
					<Code>DOMContentLoaded</Code>: el estado del documento y de los
					campos.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Burbujean o no burbujean">
				<Code>mouseover</Code> y <Code>mouseout</Code> burbujean: también se
				disparan cuando el puntero entra o sale de un hijo.{" "}
				<Code>mouseenter</Code> y <Code>mouseleave</Code> no burbujean, y por
				eso son los preferidos para efectos de hover. El burbujeo tiene su
				propia conferencia: la 34.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Eventos de ratón</SectionTitle>
			<p className="mb-4">
				Son los que produce el puntero. La diferencia importante no es el nombre
				sino si el evento burbujea o no.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="click y dblclick">
					<Code>click</Code> se dispara al presionar y soltar el botón principal
					sobre el elemento. <Code>dblclick</Code> llega después del segundo
					click rápido. Un doble click también genera dos <Code>click</Code>.
				</Step>
				<Step number={2} title="mouseenter y mouseleave">
					Entrar y salir del área del elemento. <strong>No burbujean</strong>:
					si el puntero pasa por un hijo, no se disparan de nuevo. Son los que
					querés para un hover.
				</Step>
				<Step number={3} title="mouseover y mouseout">
					Lo mismo, pero <strong>sí burbujean</strong>, así que se disparan cada
					vez que el puntero cruza un hijo. Sirven cuando necesitás enterarte de
					los hijos; molestan cuando solo querés el contenedor.
				</Step>
				<Step number={4} title="mousemove y su costo">
					Se dispara continuamente mientras el puntero se mueve. Puede llegar a
					decenas por segundo: si adentro hacés trabajo pesado, la página se
					arrastra.
				</Step>
			</ol>
			<CodeTabs
				html={`<div id="caja" class="caja">Pasá el mouse por acá</div>

<script src="main.js" defer></script>`}
				css={`.caja {
  padding: 16px;
  border: 2px solid #d1d5db;
  border-radius: 10px;
  font-family: system-ui, sans-serif;
}`}
				js={`const caja = document.querySelector('#caja');

caja.addEventListener('mouseenter', () => {
  caja.textContent = '¡Estás dentro!';
});

caja.addEventListener('mouseleave', () => {
  caja.textContent = 'Estás fuera.';
});`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="mousemove no es gratis">
				Cada movimiento del puntero ejecuta tu callback. Si ahí adentro medís,
				dibujás o pedís datos, vas a notar el tirón. Para animaciones, guardá el
				dato y pintá en el próximo frame (<Code>requestAnimationFrame</Code>),
				en lugar de pintar en cada evento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Eventos de teclado</SectionTitle>
			<p className="mb-4">
				Son la base de los atajos, de la navegación con teclado y de las
				validaciones en vivo. Todo lo que necesitás saber está en una propiedad:{" "}
				<Code>event.key</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="keydown y keyup">
					<Code>keydown</Code> se dispara al presionar la tecla;{" "}
					<Code>keyup</Code> al soltarla. Si la tecla se mantiene apretada,{" "}
					<Code>keydown</Code> se repite y <Code>keyup</Code> no.
				</Step>
				<Step number={2} title="event.key">
					El valor de la tecla como string: <Code>&apos;a&apos;</Code>,{" "}
					<Code>&apos;Enter&apos;</Code>, <Code>&apos;Escape&apos;</Code>,{" "}
					<Code>&apos;ArrowLeft&apos;</Code>. Es lo que querés comparar para un
					atajo.
				</Step>
				<Step number={3} title="event.code y keypress">
					<Code>event.code</Code> da la posición física de la tecla (
					<Code>&apos;KeyA&apos;</Code>) y sirve para juegos con WASD.{" "}
					<Code>keypress</Code> está obsoleto: usá siempre <Code>keydown</Code>.
				</Step>
			</ol>

			<Subhead>Demo: leer cada tecla con event.key</Subhead>
			<p className="mb-4">
				La zona tiene el foco y escucha <Code>keydown</Code>. Cada tecla
				presionada queda en la salida con su nombre exacto.
			</p>
			<LivePreview
				label="Vista previa · keydown y event.key"
				height={230}
				html={demoTecladoHtml}
				css={demoTecladoCss}
				js={demoTecladoJs}
			/>
			<CodeTabs
				html={demoTecladoHtml}
				css={demoTecladoCss}
				js={demoTecladoJs}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="key es lo que se escribe, code es dónde está"
			>
				<Code>event.key</Code> cambia con el idioma y con Shift: la misma tecla
				da <Code>&apos;a&apos;</Code> o <Code>&apos;A&apos;</Code>.{" "}
				<Code>event.code</Code> no cambia nunca. Para un atajo de teclado querés{" "}
				<Code>key</Code>; para «la tecla que está a la izquierda de la S»,{" "}
				<Code>code</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Eventos de formulario</SectionTitle>
			<p className="mb-4">
				Acá el evento no depende del mouse ni del teclado, sino del{" "}
				<strong>estado del campo</strong>. Es lo que permite mostrar feedback
				mientras la persona escribe, en lugar de esperar al envío.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="submit">
					En el <Code>&lt;form&gt;</Code>, al intentar enviarlo. Ya lo
					trabajaste en la conferencia 32: ahí se intercepta con{" "}
					<Code>preventDefault()</Code>.
				</Step>
				<Step number={2} title="input">
					En <Code>&lt;input&gt;</Code>, <Code>&lt;select&gt;</Code> y{" "}
					<Code>&lt;textarea&gt;</Code>, <strong>cada vez</strong> que el valor
					cambia: tecla, pegado, dictado, autocompletado. Es el evento del
					feedback en vivo.
				</Step>
				<Step number={3} title="change">
					Parecido a <Code>input</Code>, pero se dispara cuando el valor queda
					confirmado: al perder el foco (<Code>blur</Code>) o al elegir en un{" "}
					<Code>&lt;select&gt;</Code>. Un cambio por teclado no lo dispara
					todavía.
				</Step>
				<Step number={4} title="focus y blur">
					Cuando el campo gana o pierde el foco. Sirven para resaltar el campo
					activo o validar recién cuando la persona terminó de escribir.
				</Step>
			</ol>

			<Subhead>Demo: input en cada tecla, change al perder el foco</Subhead>
			<p className="mb-4">
				El campo tiene dos listeners y cada uno lleva su contador. Escribí y
				después hacé click afuera para ver cuál de los dos se mueve.
			</p>
			<LivePreview
				label="Vista previa · input frente a change"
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
			<Callout variant="warning" title="input dispara mucho">
				<Code>input</Code> corre en cada tecla, así que si adentro hacés una
				petición al servidor vas a mandar una por letra. Para eso se usa un
				pequeño retraso (<em>debounce</em>) o directamente <Code>change</Code>,
				que espera a que el campo pierda el foco.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>La ventana y el documento</SectionTitle>
			<p className="mb-4">
				El último grupo no pertenece a un elemento: pertenece a la página
				entera. Son los eventos que te dicen cuándo el documento está listo y
				cuándo la ventana cambia de tamaño.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="DOMContentLoaded">
					En <Code>document</Code>, cuando el HTML terminó de parsearse. Todavía
					pueden estar bajando imágenes y estilos, pero tus elementos ya
					existen.
				</Step>
				<Step number={2} title="load">
					En <Code>window</Code>, cuando además terminaron de cargar imágenes,
					estilos y recursos. Más tarde que <Code>DOMContentLoaded</Code> y casi
					nunca necesario para manipular el DOM.
				</Step>
				<Step number={3} title="resize, scroll y teclas globales">
					<Code>resize</Code> y <Code>scroll</Code> en <Code>window</Code>; las
					teclas globales, en <Code>document</Code>. Un atajo como Escape se
					registra una vez y funciona en toda la página.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Categoría</th>
							<th className={tableHead}>Evento</th>
							<th className={tableHead}>Se dispara cuando</th>
							<th className={tableHead}>Dato útil</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Ratón</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseenter</Code> / <Code>mouseleave</Code>
							</td>
							<td className="px-4 py-3 align-top">
								El puntero entra o sale del elemento, sin contar hijos
							</td>
							<td className="px-4 py-3 align-top">No burbujea</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Ratón</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseover</Code> / <Code>mouseout</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Igual, pero también al cruzar un hijo
							</td>
							<td className="px-4 py-3 align-top">Sí burbujea</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Teclado</td>
							<td className="px-4 py-3 align-top">
								<Code>keydown</Code>
							</td>
							<td className="px-4 py-3 align-top">Se presiona una tecla</td>
							<td className="px-4 py-3 align-top">
								<Code>event.key</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulario</td>
							<td className="px-4 py-3 align-top">
								<Code>input</Code>
							</td>
							<td className="px-4 py-3 align-top">
								El valor del campo cambia, aunque sea una letra
							</td>
							<td className="px-4 py-3 align-top">
								<Code>campo.value</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulario</td>
							<td className="px-4 py-3 align-top">
								<Code>change</Code>
							</td>
							<td className="px-4 py-3 align-top">
								El valor queda confirmado y el campo pierde el foco
							</td>
							<td className="px-4 py-3 align-top">
								Sirve para validar al terminar
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulario</td>
							<td className="px-4 py-3 align-top">
								<Code>submit</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Se intenta enviar el formulario
							</td>
							<td className="px-4 py-3 align-top">
								<Code>preventDefault()</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Documento</td>
							<td className="px-4 py-3 align-top">
								<Code>DOMContentLoaded</Code>
							</td>
							<td className="px-4 py-3 align-top">
								El HTML terminó de parsearse
							</td>
							<td className="px-4 py-3 align-top">
								Se registra en <Code>document</Code>
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>Demo: una tecla global en document</Subhead>
			<p className="mb-4">
				Este listener no está en ningún botón: está en <Code>document</Code>.
				Cualquier Escape de la página lo alcanza y cierra el aviso.
			</p>
			<LivePreview
				label="Vista previa · keydown en document"
				height={220}
				html={demoDocumentoHtml}
				css={demoDocumentoCss}
				js={demoDocumentoJs}
			/>
			<CodeTabs
				html={demoDocumentoHtml}
				css={demoDocumentoCss}
				js={demoDocumentoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="¿DOMContentLoaded o defer?">
				Si tu <Code>&lt;script&gt;</Code> va al final del{" "}
				<Code>&lt;body&gt;</Code> o tiene el atributo <Code>defer</Code>, el DOM
				ya está listo cuando corre: no necesitás el listener. El envoltorio con{" "}
				<Code>DOMContentLoaded</Code> es para scripts en el{" "}
				<Code>&lt;head&gt;</Code> sin <Code>defer</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Contador de Caracteres</SectionTitle>
			<p className="mb-4">
				Vas a construir una utilidad chica: un <Code>&lt;textarea&gt;</Code> con
				límite de 200 caracteres y un contador de cuántos quedan, actualizado en
				tiempo real.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Armá el HTML">
					Copiá la estructura en <Code>index.html</Code>: el{" "}
					<Code>&lt;textarea&gt;</Code>, el párrafo con el contador y el script.
				</Step>
				<Step number={2} title="Esperá a que el DOM esté listo">
					Envolvé todo tu código en un listener de <Code>DOMContentLoaded</Code>{" "}
					sobre <Code>document</Code>.
				</Step>
				<Step number={3} title="Seleccioná los dos nodos">
					Dentro del listener, guardá el <Code>&lt;textarea&gt;</Code> (
					<Code>#mensaje-input</Code>) y el <Code>&lt;span&gt;</Code> (
					<Code>#contador</Code>) en constantes.
				</Step>
				<Step number={4} title="Escuchá input">
					Agregá un <Code>addEventListener</Code> al{" "}
					<Code>&lt;textarea&gt;</Code> para el evento{" "}
					<Code>&apos;input&apos;</Code>.
				</Step>
				<Step number={5} title="Calculá lo que queda">
					En el callback, leé <Code>textarea.value.length</Code> y actualizá el{" "}
					<Code>textContent</Code> del contador con <Code>200 - largo</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Contador</title>
</head>
<body>
  <h2>Escribe tu mensaje:</h2>
  <textarea id="mensaje-input" maxlength="200"></textarea>
  <p>Caracteres restantes: <span id="contador">200</span></p>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.querySelector('#mensaje-input');
  const contador = document.querySelector('#contador');
  const limite = 200;

  textarea.addEventListener('input', () => {
    const usados = textarea.value.length;
    contador.textContent = limite - usados;
  });
});`}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="maxlength es el cinturón, input es el aviso"
			>
				<Code>maxlength=&quot;200&quot;</Code> es lo que impide pasarse de
				verdad, incluso al pegar texto. El contador con <Code>input</Code> es la
				información para la persona. Necesitás los dos: uno limita, el otro
				avisa.
			</Callout>
		</section>
	</div>
);

export default Lecture33Es;
