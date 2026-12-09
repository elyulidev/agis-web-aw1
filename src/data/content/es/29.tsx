import { Paintbrush, Palette, Tag } from "lucide-react";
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

const botonBase = `button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
button:disabled {
  background-color: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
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

const demoAtributosCss = `.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
${botonBase}`;

const demoAtributosHtml = `<div class="fila">
  <button id="alternar" type="button">Alternar disabled</button>
  <button id="objetivo" type="button">Botón objetivo</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoAtributosJs = `const objetivo = document.querySelector("#objetivo");
const salida = document.querySelector("#salida");

const pintar = () => {
  salida.textContent =
    "getAttribute(\\"disabled\\"): " +
    JSON.stringify(objetivo.getAttribute("disabled")) + "\\n" +
    "objetivo.disabled: " + objetivo.disabled + "\\n" +
    "hasAttribute(\\"disabled\\"): " + objetivo.hasAttribute("disabled");
};

document.querySelector("#alternar").addEventListener("click", () => {
  if (objetivo.hasAttribute("disabled")) {
    objetivo.removeAttribute("disabled");
  } else {
    objetivo.setAttribute("disabled", "");
  }
  pintar();
});

pintar();`;

const demoClasesCss = `.tarjeta {
  margin-bottom: 10px;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  transition: background-color 0.2s, color 0.2s;
}
.tarjeta .etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.tarjeta .estado {
  margin: 0;
  font-size: 0.9rem;
}
${botonBase}`;

const demoClasesHtml = `<div id="tarjeta" class="tarjeta">
  <p class="etiqueta">classList</p>
  <p id="estado" class="estado">Sin la clase activo</p>
</div>
<button id="alternar" type="button">toggle(&quot;activo&quot;)</button>
<pre id="salida" class="salida"></pre>`;

const demoClasesJs = `const tarjeta = document.querySelector("#tarjeta");
const estado = document.querySelector("#estado");
const salida = document.querySelector("#salida");

const pintar = () => {
  const tiene = tarjeta.classList.contains("activo");
  estado.textContent = tiene ? "Con la clase activo" : "Sin la clase activo";
  salida.textContent =
    "contains(\\"activo\\"): " + tiene + "\\n" +
    "className: " + JSON.stringify(tarjeta.className) + "\\n" +
    "classList.length: " + tarjeta.classList.length;
};

document.querySelector("#alternar").addEventListener("click", () => {
  tarjeta.classList.toggle("activo");
  pintar();
});

pintar();`;

const demoEstilosCss = `#caja {
  margin-bottom: 10px;
  padding: 12px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
}
#texto { margin: 0; }
label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.78rem;
  color: #6b7280;
}
input[type="range"] { width: 100%; }
${botonBase}`;

const demoEstilosHtml = `<div id="caja"><p id="texto">Ajustá el tamaño y mirá el estilo en línea.</p></div>
<label>font-size: <input id="rango" type="range" min="10" max="28" value="16" /></label>
<button id="reset" type="button">Quitar el estilo</button>
<pre id="salida" class="salida"></pre>`;

const demoEstilosJs = `const caja = document.querySelector("#caja");
const rango = document.querySelector("#rango");
const salida = document.querySelector("#salida");

const pintar = () => {
  salida.textContent =
    "style.fontSize: " + JSON.stringify(caja.style.fontSize) + "\\n" +
    "style.color: " + JSON.stringify(caja.style.color);
};

rango.addEventListener("input", () => {
  caja.style.fontSize = rango.value + "px";
  caja.style.color = "#b45309";
  pintar();
});

document.querySelector("#reset").addEventListener("click", () => {
  caja.style.fontSize = "";
  caja.style.color = "";
  pintar();
});

pintar();`;

const Lecture29Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Más allá del contenido: atributos, clases y estilos
			</SectionTitle>
			<p className="mb-4">
				Ya sabés seleccionar elementos y cambiar su contenido. Pero un elemento
				no es solo su texto: también tiene <strong>atributos</strong> (
				<Code>href</Code>, <Code>src</Code>, <Code>disabled</Code>),{" "}
				<strong>clases CSS</strong> que deciden cómo se ve, y{" "}
				<strong>estilos en línea</strong>. Esas tres capas son las que te
				permiten construir interacción de verdad: un botón que se deshabilita,
				una tarjeta que se resalta, una barra que crece.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Tag className="h-5 w-5" aria-hidden />}
					title="Atributos"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Datos y estado del HTML: <Code>href</Code>, <Code>src</Code>,{" "}
					<Code>disabled</Code>, <Code>aria-*</Code>. Se leen y escriben con{" "}
					<Code>getAttribute</Code>, <Code>setAttribute</Code> y{" "}
					<Code>removeAttribute</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<Palette className="h-5 w-5" aria-hidden />}
					title="Clases"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					La apariencia por estados. <Code>classList</Code> agrega, quita y
					alterna clases sin pisar las demás.
				</ConceptCard>
				<ConceptCard
					icon={<Paintbrush className="h-5 w-5" aria-hidden />}
					title="Estilos en línea"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					La excepción puntual: un valor calculado en tiempo de ejecución, como
					el ancho de una barra o el tamaño que sigue a un slider.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Tres capas, una regla">
				Atributos = datos. Clases = apariencia. <Code>style</Code> = excepción.
				Si respetás esa separación, tu código se vuelve predecible y tu CSS
				sigue sirviendo. Mezclar las tres para todo es el camino a un proyecto
				imposible de mantener.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Manipulación de atributos</SectionTitle>
			<p className="mb-4">
				Los atributos son lo que está escrito dentro de la etiqueta:{" "}
				<Code>href</Code>, <Code>src</Code>, <Code>alt</Code>,{" "}
				<Code>disabled</Code>, <Code>data-*</Code>, <Code>aria-*</Code>. Cada
				elemento te da cuatro formas de trabajarlos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="getAttribute()">
					Devuelve el valor del atributo como string, o <Code>null</Code> si no
					existe. Es la lectura fiel: lo que está escrito, sin normalizar.
				</Step>
				<Step number={2} title="setAttribute()">
					Cambia el valor o crea el atributo si no existía. Recibe dos strings:
					nombre y valor.
				</Step>
				<Step number={3} title="removeAttribute()">
					Borra el atributo por completo. Es distinto de asignarle un valor
					vacío.
				</Step>
				<Step number={4} title="Acceso directo">
					Muchos atributos comunes también existen como propiedades:{" "}
					<Code>enlace.href</Code>, <Code>imagen.src</Code>,{" "}
					<Code>boton.disabled</Code>. Son más cómodos, pero algunos devuelven
					el valor normalizado.
				</Step>
			</ol>

			<Subhead>Demo: deshabilitar un botón con un atributo</Subhead>
			<p className="mb-4">
				El botón de la izquierda agrega o quita el atributo{" "}
				<Code>disabled</Code> del botón de la derecha. Abajo ves las tres
				lecturas posibles: el atributo, la propiedad y <Code>hasAttribute</Code>
				.
			</p>
			<LivePreview
				label="Vista previa · activar y quitar el atributo disabled"
				height={220}
				html={demoAtributosHtml}
				css={demoAtributosCss}
				js={demoAtributosJs}
			/>
			<CodeTabs
				html={demoAtributosHtml}
				css={demoAtributosCss}
				js={demoAtributosJs}
				defaultTab="js"
			/>
			<p className="mt-4">
				Ojo con una diferencia que muerde:{" "}
				<Code>getAttribute(&quot;href&quot;)</Code> te da exactamente lo que
				está escrito (<Code>/contacto</Code>), mientras que{" "}
				<Code>enlace.href</Code> te devuelve la URL absoluta ya resuelta (
				<Code>https://…/contacto</Code>). Si querés el valor tal cual, usá el
				método.
			</p>
			<Callout variant="warning" title="Los atributos booleanos no son strings">
				<Code>setAttribute(&quot;disabled&quot;, &quot;false&quot;)</Code>{" "}
				<strong>deshabilita</strong> el botón, porque el atributo existe. Cuando
				existe, <Code>getAttribute</Code> devuelve el string vacío, no{" "}
				<Code>true</Code>. Para preguntar usá <Code>hasAttribute</Code> o la
				propiedad <Code>el.disabled</Code>; para habilitar,{" "}
				<Code>removeAttribute</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>classList</Code>: la forma correcta de estilizar
			</SectionTitle>
			<p className="mb-4">
				Cambiar la apariencia asignando clases es la{" "}
				<strong>práctica recomendada</strong>: el estilo vive en el CSS y
				JavaScript solo decide qué clase va. Cada elemento tiene una propiedad{" "}
				<Code>classList</Code> con métodos para eso.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="add()">
					Agrega una o varias clases. Si ya estaba, no hace nada.
				</Step>
				<Step number={2} title="remove()">
					Quita una o varias clases. Si no estaba, no hace nada.
				</Step>
				<Step number={3} title="toggle()">
					Si la clase está, la quita; si no está, la agrega. Devuelve{" "}
					<Code>true</Code> si quedó puesta. Es la herramienta natural para un
					interruptor.
				</Step>
				<Step number={4} title="contains()">
					Devuelve <Code>true</Code> o <Code>false</Code>. Sirve para decidir
					sin adivinar: leer el estado antes de actuar.
				</Step>
			</ol>
			<p className="mb-4">
				También existen <Code>replace(vieja, nueva)</Code> para cambiar una
				clase por otra, e <Code>item(i)</Code> para leer por posición. Y{" "}
				<Code>classList.length</Code> te dice cuántas hay.
			</p>

			<Subhead>Demo: alternar una clase y leer el estado</Subhead>
			<p className="mb-4">
				El botón aplica <Code>toggle(&quot;activo&quot;)</Code> sobre la
				tarjeta. Abajo, el estado real: si la clase está, cuántas hay y cómo
				quedó <Code>className</Code>.
			</p>
			<LivePreview
				label="Vista previa · classList.toggle y sus lecturas"
				height={230}
				html={demoClasesHtml}
				css={demoClasesCss}
				js={demoClasesJs}
			/>
			<CodeTabs
				html={demoClasesHtml}
				css={demoClasesCss}
				js={demoClasesJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="No uses className para agregar">
				<Code>el.className = &quot;activo&quot;</Code> pisa todas las clases
				existentes. <Code>classList.add(&quot;activo&quot;)</Code> suma la nueva
				y deja las demás intactas. Esa diferencia rompe maquetados enteros
				cuando se descubre tarde.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Estilos en línea con la propiedad <Code>style</Code>
			</SectionTitle>
			<p className="mb-4">
				A veces el valor no es un estado sino un número que cambia en tiempo de
				ejecución: el ancho de una barra de progreso, la posición de un
				elemento, el tamaño de un texto que sigue un slider. Para eso está{" "}
				<Code>element.style</Code>, que escribe directamente en el atributo{" "}
				<Code>style</Code>.
			</p>

			<Subhead>Demo: un valor continuo que sigue al slider</Subhead>
			<p className="mb-4">
				Movés el slider y el script escribe <Code>fontSize</Code> y{" "}
				<Code>color</Code> en el estilo en línea. Abajo ves los valores reales
				que quedaron guardados en el elemento.
			</p>
			<LivePreview
				label="Vista previa · estilos en línea calculados en tiempo de ejecución"
				height={260}
				html={demoEstilosHtml}
				css={demoEstilosCss}
				js={demoEstilosJs}
			/>
			<CodeTabs
				html={demoEstilosHtml}
				css={demoEstilosCss}
				js={demoEstilosJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="camelCase obligatorio">
				Las propiedades CSS con guion se escriben en camelCase al asignarlas
				desde JavaScript: <Code>background-color</Code> es{" "}
				<Code>backgroundColor</Code>, <Code>font-size</Code> es{" "}
				<Code>fontSize</Code>. Si escribís{" "}
				<Code>style[&quot;font-size&quot;]</Code> también funciona, pero el
				acceso con punto es el que vas a ver en todos lados.
			</Callout>
			<Callout
				variant="info"
				title="element.style solo ve lo que está en línea"
			>
				Si el color viene de una clase CSS, <Code>el.style.color</Code> devuelve
				un string vacío: no lee el CSS aplicado. Para el valor efectivo usá{" "}
				<Code>getComputedStyle(el).color</Code>. Y recordá que el estilo en
				línea gana sobre las clases: si lo usás para todo, tu CSS queda inútil.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Qué usar para qué</SectionTitle>
			<p className="mb-4">
				Las tres capas sirven para cosas distintas. La tabla resume dónde vive
				cada valor y quién lo lee.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Capa</th>
							<th className={tableHead}>Se escribe con</th>
							<th className={tableHead}>Vive en</th>
							<th className={tableHead}>Lo lee el CSS</th>
							<th className={tableHead}>Para qué</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Atributo</td>
							<td className="px-4 py-3 align-top">
								<Code>setAttribute</Code>
							</td>
							<td className="px-4 py-3 align-top">La etiqueta HTML</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">Datos y estado</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Clase</td>
							<td className="px-4 py-3 align-top">
								<Code>classList</Code>
							</td>
							<td className="px-4 py-3 align-top">El atributo class</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">Apariencia por estados</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Estilo en línea</td>
							<td className="px-4 py-3 align-top">
								<Code>style.propiedad</Code>
							</td>
							<td className="px-4 py-3 align-top">El atributo style</td>
							<td className="px-4 py-3 align-top">Sí, gana a todo</td>
							<td className="px-4 py-3 align-top">Valores calculados</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="¿Es un dato o un estado? → atributo">
					<Code>href</Code>, <Code>src</Code>, <Code>alt</Code>,{" "}
					<Code>disabled</Code>, <Code>aria-*</Code>. Se leen y se escriben con
					los métodos de atributo.
				</Step>
				<Step number={2} title="¿Es apariencia? → clase">
					Hover, activo, tema oscuro, error. Todo el estilo queda en el CSS y el
					JS solo mueve la clase.
				</Step>
				<Step number={3} title="¿Es un valor continuo? → style">
					Un ancho, una posición, un tamaño que depende de un cálculo en vivo.
					Todo lo demás, en CSS.
				</Step>
			</ol>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Interruptor de Luz (Modo Oscuro)
			</SectionTitle>
			<p className="mb-4">
				Un clásico que usa todo lo de esta conferencia: un botón que alterna la
				clase <Code>modo-oscuro</Code> en el <Code>body</Code> y cambia toda la
				página.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá el HTML">
					Un botón con id <Code>interruptor</Code>, un título y un párrafo.
					Enlazá <Code>styles.css</Code> en el <Code>&lt;head&gt;</Code> y{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Escribí los estilos">
					En <Code>styles.css</Code>, definí <Code>body.modo-oscuro</Code> con
					fondo oscuro y texto claro, y una transición para que el cambio no sea
					brusco.
				</Step>
				<Step number={3} title="Seleccioná el botón y el body">
					Guardá <Code>document.querySelector(&quot;#interruptor&quot;)</Code>{" "}
					en una variable y <Code>document.body</Code> en otra.
				</Step>
				<Step number={4} title="Escuchá el clic">
					Con <Code>addEventListener(&quot;click&quot;, ...)</Code> en el botón.
					Es un adelanto de la próxima conferencia: por ahora copiá la
					estructura.
				</Step>
				<Step number={5} title="Alterná la clase del body">
					Dentro del listener,{" "}
					<Code>body.classList.toggle(&quot;modo-oscuro&quot;)</Code>. Un clic
					activa el modo; otro lo desactiva.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Modo Oscuro</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <button id="interruptor">Cambiar Modo</button>
    </header>
    <main>
        <h1>Bienvenido a la Página</h1>
        <p>Usa el botón para cambiar entre modo claro y oscuro.</p>
    </main>

    <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				css={`body {
  padding: 2rem;
  transition: background-color 0.3s, color 0.3s;
}

/* Estilos para el modo oscuro */
body.modo-oscuro {
  background-color: #1a202c;
  color: #e2e8f0;
}`}
				defaultTab="css"
			/>
			<CodeTabs
				js={`const interruptor = document.querySelector("#interruptor");
const body = document.body;

interruptor.addEventListener("click", () => {
  // Cada clic añade o quita la clase
  body.classList.toggle("modo-oscuro");
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por qué con clase y no con style">
				Con una clase, el cambio queda en el CSS, la transición funciona y podés
				sumar más reglas al tema sin tocar JavaScript. Si lo hicieras con{" "}
				<Code>body.style.backgroundColor</Code>, tendrías que repetir cada
				propiedad a mano y el CSS perdería el control.
			</Callout>
		</section>
	</div>
);

export default Lecture29Es;
