import { Code2, EyeOff, Type } from "lucide-react";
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

const demoTextoBaseCss = `#tarjeta {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  font-size: 0.85rem;
}
#tarjeta h2 { margin: 0 0 4px; font-size: 0.95rem; }
#tarjeta p { margin: 0; }
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.78rem;
  cursor: pointer;
}
.salida {
  margin: 0;
  padding: 8px;
  min-height: 2.4em;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: pre-wrap;
}`;

const demoTextoBaseHtml = `<article id="tarjeta">
  <h2>Bienvenida</h2>
  <p>Un <strong>párrafo</strong> con <a href="#">un enlace</a>.</p>
</article>
<div class="botones">
  <button id="leer" type="button">Leer textContent</button>
  <button id="escribir" type="button">Escribir HTML como texto</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoTextoBaseJs = `const tarjeta = document.querySelector("#tarjeta");
const salida = document.querySelector("#salida");

document.querySelector("#leer").addEventListener("click", () => {
  salida.textContent = tarjeta.textContent;
});

document.querySelector("#escribir").addEventListener("click", () => {
  tarjeta.textContent = "Ahora <em>esto</em> es texto, no HTML.";
  salida.textContent = tarjeta.innerHTML;
});

salida.textContent = "Pulsa un botón para ver el resultado.";`;

const demoEscrituraCss = `label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
input {
  width: 100%;
  margin-bottom: 10px;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
  color: #1f2937;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.panel {
  flex: 1 1 140px;
  min-height: 56px;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
.panel .etiqueta {
  margin: 0 0 4px;
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.valor {
  font-size: 0.85rem;
  word-break: break-word;
}`;

const demoEscrituraHtml = `<label for="entrada">Escribe algo (puede incluir etiquetas)</label>
<input id="entrada" type="text" value="<b>Hola</b> <em>mundo</em>" />
<div class="fila">
  <div class="panel">
    <p class="etiqueta">textContent</p>
    <div id="panel-texto" class="valor"></div>
  </div>
  <div class="panel">
    <p class="etiqueta">innerHTML</p>
    <div id="panel-html" class="valor"></div>
  </div>
</div>`;

const demoEscrituraJs = `const campo = document.querySelector("#entrada");
const panelTexto = document.querySelector("#panel-texto");
const panelHtml = document.querySelector("#panel-html");

const pintar = () => {
  panelTexto.textContent = campo.value;
  panelHtml.innerHTML = campo.value;
};

campo.addEventListener("input", pintar);
pintar();`;

const demoOcultoCss = `#panel {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}
#panel p { margin: 0 0 4px; }
.oculto { display: none; }
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.78rem;
  cursor: pointer;
}
.salida {
  margin: 0;
  padding: 8px;
  min-height: 2.4em;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.74rem;
  line-height: 1.5;
  white-space: pre-wrap;
}`;

const demoOcultoHtml = `<div id="panel">
  <p>Este texto se ve.</p>
  <p class="oculto">Este texto está oculto con CSS.</p>
</div>
<div class="botones">
  <button id="btn-texto" type="button">textContent</button>
  <button id="btn-inner" type="button">innerText</button>
  <button id="btn-html" type="button">innerHTML</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoOcultoJs = `const panel = document.querySelector("#panel");
const salida = document.querySelector("#salida");

const mostrar = (etiqueta, valor) => {
  salida.textContent = etiqueta + " → " + JSON.stringify(valor);
};

document.querySelector("#btn-texto").addEventListener("click", () => {
  mostrar("textContent", panel.textContent);
});

document.querySelector("#btn-inner").addEventListener("click", () => {
  mostrar("innerText", panel.innerText);
});

document.querySelector("#btn-html").addEventListener("click", () => {
  mostrar("innerHTML", panel.innerHTML);
});`;

const Lecture28Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Del seleccionar al modificar</SectionTitle>
			<p className="mb-4">
				En la conferencia anterior aprendiste a encontrar elementos:{" "}
				<Code>getElementById</Code>, <Code>querySelector</Code> y compañía.
				Seleccionar, por sí solo, no cambia nada de la página: te deja el nodo
				en la mano. El paso siguiente es leer lo que ese nodo contiene o
				escribirle contenido nuevo. Para eso cada elemento expone tres
				propiedades que parecen iguales y no lo son.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Type className="h-5 w-5" aria-hidden />}
					title="textContent"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Lee o escribe <strong>texto plano</strong>. Si le pasás etiquetas
					HTML, las muestra como caracteres, no las interpreta.
				</ConceptCard>
				<ConceptCard
					icon={<Code2 className="h-5 w-5" aria-hidden />}
					title="innerHTML"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Lee o escribe <strong>marcado HTML</strong>. Al escribir, el navegador
					parsea el string y crea nodos reales.
				</ConceptCard>
				<ConceptCard
					icon={<EyeOff className="h-5 w-5" aria-hidden />}
					title="innerText"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Lee el texto <strong>tal como se ve</strong>: respeta el CSS y omite
					lo que está oculto.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Las tres conviven en el mismo elemento">
				No tenés que elegir una para siempre. Cualquier elemento tiene{" "}
				<Code>textContent</Code>, <Code>innerHTML</Code> e{" "}
				<Code>innerText</Code> al mismo tiempo. La diferencia está en qué hace
				cada una con el marcado HTML.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>textContent</Code>: leer y escribir texto plano
			</SectionTitle>
			<p className="mb-4">
				<Code>textContent</Code> devuelve <strong>todo el texto</strong> del
				nodo y de sus descendientes, sin etiquetas. Si adentro hay{" "}
				<Code>&lt;strong&gt;</Code>, <Code>&lt;a&gt;</Code> o{" "}
				<Code>&lt;span&gt;</Code>, esas etiquetas desaparecen y queda solo el
				texto. Al revés también sirve: cuando le asignás un string, lo escribe
				como texto literal. Si el string trae{" "}
				<Code>&lt;em&gt;hola&lt;/em&gt;</Code>, el usuario ve los signos{" "}
				<Code>&lt;</Code> y <Code>&gt;</Code>.
			</p>

			<Subhead>
				Demo: leer el texto real y escribir etiquetas como texto
			</Subhead>
			<p className="mb-4">
				Probá los dos botones. El primero lee el contenido y te muestra que las
				etiquetas no aparecen. El segundo escribe un string con{" "}
				<Code>&lt;em&gt;</Code> y comprueba qué hizo el navegador con él.
			</p>
			<LivePreview
				label="Vista previa · textContent leyendo y escribiendo"
				height={260}
				html={demoTextoBaseHtml}
				css={demoTextoBaseCss}
				js={demoTextoBaseJs}
			/>
			<CodeTabs
				html={demoTextoBaseHtml}
				css={demoTextoBaseCss}
				js={demoTextoBaseJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="La opción segura para datos del usuario">
				Si el texto viene de un <Code>&lt;input&gt;</Code>, de una API o de
				cualquier lugar que no controlás, <Code>textContent</Code> es la única
				opción segura. Nunca interpreta HTML, así que no hay forma de que un{" "}
				<Code>&lt;script&gt;</Code> escondido en ese texto se ejecute.
			</Callout>
			<p className="mt-4">
				Un detalle que sorprende la primera vez: <Code>textContent</Code>{" "}
				incluye los espacios y los saltos de línea del HTML. Los nodos de texto
				también son nodos del árbol, y sus espacios cuentan. Por eso dos
				elementos que se ven parecidos pueden devolver textos distintos.
			</p>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>innerHTML</Code>: escribir HTML de verdad
			</SectionTitle>
			<p className="mb-4">
				<Code>innerHTML</Code> lee y escribe el <strong>marcado interno</strong>
				. Cuando la leés, te devuelve un string con las etiquetas tal cual.
				Cuando la asignás, el navegador parsea ese string y construye nodos
				nuevos de verdad: por eso la página cambia.
			</p>

			<Subhead>Demo: el mismo texto, dos interpretaciones</Subhead>
			<p className="mb-4">
				Escribí en el campo y mirá los dos paneles. A la izquierda,{" "}
				<Code>textContent</Code> muestra el string tal cual. A la derecha,{" "}
				<Code>innerHTML</Code> interpreta las etiquetas. Probá con{" "}
				<Code>&lt;b&gt;hola&lt;/b&gt;</Code>: el mismo texto, dos resultados.
			</p>
			<LivePreview
				label="Vista previa · textContent vs innerHTML con la misma entrada"
				height={240}
				html={demoEscrituraHtml}
				css={demoEscrituraCss}
				js={demoEscrituraJs}
			/>
			<CodeTabs
				html={demoEscrituraHtml}
				css={demoEscrituraCss}
				js={demoEscrituraJs}
				defaultTab="js"
			/>

			<Subhead>
				Cuidado: <Code>innerHTML</Code> reemplaza todo
			</Subhead>
			<p className="mb-4">
				Asignar <Code>innerHTML</Code> no "agrega": destruye los hijos
				anteriores y construye otros nuevos. Si esos hijos tenían event
				listeners, se pierden. Y <Code>contenedor.innerHTML += ...</Code> parece
				inocente, pero por dentro hace exactamente eso: lee todo el HTML, lo
				concatena y lo vuelve a escribir.
			</p>
			<CodeTabs
				js={`const lista = document.querySelector("#lista");

// ❌ Reemplaza TODA la lista: los listeners de los <li> anteriores se pierden
lista.innerHTML += "<li>Nuevo</li>";

// ✅ Más adelante vas a ver cómo agregar un nodo sin tocar los demás
// (conferencia 30: createElement, append)`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Nunca confíes en el string">
				Si el HTML viene del usuario, <Code>innerHTML</Code> es una puerta
				abierta al <strong>XSS</strong>. Dato fino: un{" "}
				<Code>&lt;script&gt;</Code> insertado por <Code>innerHTML</Code> no se
				ejecuta, pero{" "}
				<Code>&lt;img src=&quot;x&quot; onerror=&quot;...&quot;&gt;</Code> o{" "}
				<Code>&lt;svg onload=&quot;...&quot;&gt;</Code> sí. Sanitizá o usá{" "}
				<Code>textContent</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				<Code>innerText</Code>: el texto que se ve
			</SectionTitle>
			<p className="mb-4">
				<Code>innerText</Code> intenta devolver lo que el usuario ve. Respeta el
				CSS: no devuelve el texto de elementos ocultos con{" "}
				<Code>display: none</Code>, y separa los bloques con saltos de línea
				como en pantalla. Para lograr eso el navegador tiene que calcular el
				layout: es más lenta que <Code>textContent</Code> y puede forzar un{" "}
				<em>reflow</em>.
			</p>

			<Subhead>Demo: el texto oculto</Subhead>
			<p className="mb-4">
				El panel tiene dos párrafos, pero uno está oculto con CSS. Probá los
				tres botones y compará las salidas: <Code>textContent</Code> sí devuelve
				el texto oculto, <Code>innerText</Code> no.
			</p>
			<LivePreview
				label="Vista previa · textContent, innerText e innerHTML sobre el mismo nodo"
				height={270}
				html={demoOcultoHtml}
				css={demoOcultoCss}
				js={demoOcultoJs}
			/>
			<CodeTabs
				html={demoOcultoHtml}
				css={demoOcultoCss}
				js={demoOcultoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="¿Cuándo sí usar innerText?">
				Casi nunca. Sirve cuando querés el texto tal como se ve, por ejemplo
				para medir o para copiar. Para lógica, leé con <Code>textContent</Code>:
				es más barato y más predecible. Leer <Code>innerText</Code> dentro de un
				bucle de cientos de elementos es una forma fácil de trabar la página.
			</Callout>
			<p className="mt-4">
				Al escribir, <Code>innerText</Code> se comporta casi como{" "}
				<Code>textContent</Code>, con un extra: los saltos de línea que le pasás
				se convierten en <Code>&lt;br&gt;</Code>. Es una diferencia sutil que
				raras veces querés.
			</p>
		</section>

		<section>
			<SectionTitle index={5}>Cuál usar: la tabla de decisión</SectionTitle>
			<p className="mb-4">
				Las tres son válidas según el caso. La regla corta: si es un dato,{" "}
				<Code>textContent</Code>; si es HTML que controlás,{" "}
				<Code>innerHTML</Code>; <Code>innerText</Code> casi nunca.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Propiedad</th>
							<th className={tableHead}>Al leer devuelve</th>
							<th className={tableHead}>¿Interpreta HTML?</th>
							<th className={tableHead}>¿Cuesta layout?</th>
							<th className={tableHead}>Uso típico</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>textContent</Code>
							</td>
							<td className="px-4 py-3 align-top">Todo el texto, sin tags</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">Datos del usuario, APIs</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>innerHTML</Code>
							</td>
							<td className="px-4 py-3 align-top">El marcado completo</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">Al escribir</td>
							<td className="px-4 py-3 align-top">HTML propio y confiable</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>innerText</Code>
							</td>
							<td className="px-4 py-3 align-top">El texto visible</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">Copiar o medir lo visible</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Datos que no controlás → textContent">
					Nombres, emails, comentarios, cualquier cosa que venga de un{" "}
					<Code>&lt;input&gt;</Code> o de una API. Nunca interpreta HTML.
				</Step>
				<Step number={2} title="HTML que escribiste vos → innerHTML">
					Plantillas, fragmentos fijos, contenido sanitizado. Es potente, pero
					reemplaza todo lo que había adentro.
				</Step>
				<Step number={3} title="Texto visible para medir o copiar → innerText">
					Casos puntuales. Para casi todo lo demás, <Code>textContent</Code>.
				</Step>
			</ol>
			<Callout variant="tip" title="Crear sin destruir es la próxima parada">
				Tanto <Code>textContent</Code> como <Code>innerHTML</Code> trabajan
				sobre lo que ya existe. En la conferencia 30 vas a ver{" "}
				<Code>createElement</Code> y <Code>append</Code>: crear nodos nuevos y
				agregarlos sin borrar los anteriores ni perder sus listeners.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Perfil de Usuario Dinámico</SectionTitle>
			<p className="mb-4">
				Vas a construir una tarjeta de perfil y rellenarla con JavaScript,
				simulando la carga de datos de un usuario. Combina las tres propiedades
				de la conferencia.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá el HTML de la tarjeta">
					Creá <Code>index.html</Code> con la estructura de abajo. Dejá vacíos
					el nombre, el email y la biografía.
				</Step>
				<Step number={2} title="Creá main.js con el objeto usuario">
					Enlazá <Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code> y
					definí el objeto con nombre, email y biografía.
				</Step>
				<Step number={3} title="Rellená nombre y email con textContent">
					Seleccioná <Code>#nombre-usuario</Code> y <Code>#email-usuario</Code>{" "}
					y asignales el texto del objeto. Son datos: no hay HTML que
					interpretar.
				</Step>
				<Step number={4} title="Rellená la biografía con innerHTML">
					La biografía trae <Code>&lt;strong&gt;</Code>. Si usás{" "}
					<Code>textContent</Code>, vas a ver la etiqueta escrita; con{" "}
					<Code>innerHTML</Code>, se ve en negrita.
				</Step>
				<Step number={5} title="Abrí la página y verificá">
					Abrí el HTML en el navegador: el nombre, el email y la biografía
					completa, con "diseño UX/UI" en negrita.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Perfil de Usuario</title>
</head>
<body>
    <div id="perfil-card">
        <h1 id="nombre-usuario"></h1>
        <p>Email: <span id="email-usuario"></span></p>
        <div id="bio-usuario"></div>
    </div>

    <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const usuario = {
  nombre: "Ana García",
  email: "ana.garcia@email.com",
  biografia:
    "Desarrolladora web con pasión por el <strong>diseño UX/UI</strong>.",
};

document.querySelector("#nombre-usuario").textContent = usuario.nombre;
document.querySelector("#email-usuario").textContent = usuario.email;
document.querySelector("#bio-usuario").innerHTML = usuario.biografia;`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Cómo comprobar que elegiste bien">
				Si en la biografía ves <Code>&lt;strong&gt;</Code> escrito en pantalla,
				usaste <Code>textContent</Code> donde hacía falta <Code>innerHTML</Code>
				. Si el nombre aparece con etiquetas raras, alguien metió HTML donde era
				un dato.
			</Callout>
		</section>
	</div>
);

export default Lecture28Es;
