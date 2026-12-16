import { Boxes, FileCode2, ListTree } from "lucide-react";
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

const demoArbolCss = `#demo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
}
#demo h1 { margin: 0 0 6px; font-size: 1rem; }
#demo p { margin: 0 0 6px; font-size: 0.85rem; }
#demo ul { margin: 0; padding-left: 18px; font-size: 0.85rem; }
.arbol {
  margin: 0;
  padding: 10px;
  border-radius: 10px;
  background-color: #f3f4f6;
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
  line-height: 1.6;
}`;

const demoArbolHtml = `<div id="demo">
  <h1>Título principal</h1>
  <p>Un párrafo con <a href="#">un enlace</a>.</p>
  <ul>
    <li>Uno</li>
    <li>Dos</li>
  </ul>
</div>
<pre id="arbol" class="arbol"></pre>`;

const demoArbolJs = `const raiz = document.querySelector("#demo");
const salida = document.querySelector("#arbol");

const recorrer = (nodo, nivel) => {
  if (nodo.nodeType !== Node.ELEMENT_NODE) {
    return;
  }
  salida.textContent += "  ".repeat(nivel) + "<" + nodo.tagName.toLowerCase() + ">\\n";
  for (const hijo of nodo.children) {
    recorrer(hijo, nivel + 1);
  }
};

recorrer(raiz, 0);`;

const demoBuscadorCss = `.campos {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.campos input {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
  color: #1f2937;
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
.objetivo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}
.objetivo .destacado { color: #b45309; font-weight: 600; }
.objetivo ul { margin: 6px 0 0; padding-left: 18px; }
.salida {
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 0.78rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoBuscadorHtml = `<div class="campos">
  <input id="selector" type="text" value="#lista a" />
  <button id="buscar" type="button">Buscar</button>
</div>
<div id="objetivo" class="objetivo">
  <p>Un párrafo normal.</p>
  <p class="destacado">Un párrafo destacado.</p>
  <ul id="lista">
    <li><a href="#">Primer enlace</a></li>
    <li><a href="#">Segundo enlace</a></li>
  </ul>
</div>
<pre id="salida" class="salida"></pre>`;

const demoBuscadorJs = `const campo = document.querySelector("#selector");
const salida = document.querySelector("#salida");

const buscar = () => {
  const selector = campo.value.trim();
  if (selector === "") {
    salida.textContent = "Escribe un selector CSS para probar.";
    return;
  }
  try {
    const primero = document.querySelector(selector);
    const todos = document.querySelectorAll(selector);
    const etiquetas = Array.from(todos).map((el) => el.tagName.toLowerCase());
    const primeraEtiqueta = primero ? "<" + primero.tagName.toLowerCase() + ">" : "null";
    salida.textContent =
      "querySelector: " + primeraEtiqueta + "\\n" +
      "querySelectorAll: " + todos.length + " elemento(s)" +
      (etiquetas.length > 0 ? " → " + etiquetas.join(", ") : "");
  } catch (error) {
    salida.textContent = "Selector inválido: " + error.name;
  }
};

document.querySelector("#buscar").addEventListener("click", buscar);
campo.addEventListener("input", buscar);
buscar();`;

const demoColeccionesCss = `.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}
.panel {
  flex: 1 1 140px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
.panel .etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.contador {
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 1.2rem;
  font-weight: 700;
  color: #2563eb;
}
.panel .detalle {
  margin: 2px 0 0;
  font-size: 0.72rem;
  color: #6b7280;
}
button {
  margin: 0 8px 10px 0;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
button.secundario { background-color: #e5e7eb; color: #1f2937; }
#lista-demo {
  margin: 0;
  padding: 8px 8px 8px 26px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}`;

const demoColeccionesHtml = `<button id="agregar" type="button">Agregar un &lt;li&gt;</button>
<button id="quitar" type="button" class="secundario">Quitar el último</button>
<div class="fila">
  <div class="panel">
    <p class="etiqueta">getElementsByTagName</p>
    <p class="contador" id="viva">3</p>
    <p class="detalle">viva: se actualiza sola</p>
  </div>
  <div class="panel">
    <p class="etiqueta">querySelectorAll</p>
    <p class="contador" id="estatica">3</p>
    <p class="detalle">estática: es una foto</p>
  </div>
</div>
<ul id="lista-demo">
  <li>Uno</li>
  <li>Dos</li>
  <li>Tres</li>
</ul>`;

const demoColeccionesJs = `const lista = document.querySelector("#lista-demo");
const viva = document.getElementsByTagName("li");
const estatica = document.querySelectorAll("#lista-demo li");

const pintar = () => {
  document.querySelector("#viva").textContent = viva.length;
  document.querySelector("#estatica").textContent = estatica.length;
};

document.querySelector("#agregar").addEventListener("click", () => {
  const nuevo = document.createElement("li");
  nuevo.textContent = "Nuevo " + (lista.children.length + 1);
  lista.appendChild(nuevo);
  pintar();
});

document.querySelector("#quitar").addEventListener("click", () => {
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
  pintar();
});

pintar();`;

const Lecture27Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				El DOM: el puente entre HTML y JavaScript
			</SectionTitle>
			<p className="mb-4">
				Hasta acá tu HTML era una foto y tu JavaScript vivía en la consola. El
				navegador, cuando carga la página, no guarda el HTML como texto:
				construye un <strong>modelo de objetos</strong> en memoria. Ese modelo
				es el DOM (<em>Document Object Model</em>), y es lo que permite que
				JavaScript lea y cambie la página.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<FileCode2 className="h-5 w-5" aria-hidden />}
					title="document"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					El objeto global que representa la página entera. Es el punto de
					entrada: desde <Code>document</Code> llegás a cualquier elemento.
				</ConceptCard>
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Nodo"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cada etiqueta HTML se convierte en un objeto (un nodo) con propiedades
					y métodos. El texto de adentro también es un nodo.
				</ConceptCard>
				<ConceptCard
					icon={<ListTree className="h-5 w-5" aria-hidden />}
					title="Árbol"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					Los nodos cuelgan unos de otros: <Code>html</Code> → <Code>head</Code>
					/<Code>body</Code> → <Code>h1</Code>, <Code>p</Code>, <Code>ul</Code>
					... Esa jerarquía es el árbol del DOM.
				</ConceptCard>
			</div>

			<Subhead>El árbol, de verdad</Subhead>
			<p className="mb-4">
				Este script recorre los hijos del contenedor y escribe el árbol real que
				construyó el navegador. No está escrito a mano: sale de recorrer los
				nodos.
			</p>
			<LivePreview
				label="Vista previa · el árbol del DOM impreso desde JavaScript"
				height={250}
				html={demoArbolHtml}
				css={demoArbolCss}
				js={demoArbolJs}
			/>
			<CodeTabs
				html={demoArbolHtml}
				css={demoArbolCss}
				js={demoArbolJs}
				defaultTab="js"
			/>
			<p className="mb-4">
				La guarda <Code>if (nodo.nodeType !== Node.ELEMENT_NODE)</Code> salta
				todo lo que no sea una etiqueta. <Code>Node.ELEMENT_NODE</Code> es el
				número <Code>1</Code> de la tabla de tipos de nodo: la vas a ver
				completa, con sus demos, en la conferencia 31.
			</p>
			<Callout variant="tip" title="El DOM no es el archivo HTML">
				El HTML es el texto que escribiste. El DOM es el árbol de objetos que el
				navegador construye a partir de ese texto. Si tu JavaScript cambia el
				DOM, el archivo <Code>.html</Code> no cambia: cambia la página en
				memoria.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				El objeto <Code>document</Code>: la puerta de entrada
			</SectionTitle>
			<p className="mb-4">
				<Code>document</Code> es un objeto global, como <Code>console</Code>. No
				se importa ni se declara: existe cuando tu script se ejecuta dentro de
				una página. Todo empieza ahí.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="document.documentElement">
					El nodo raíz, la etiqueta <Code>&lt;html&gt;</Code>. Desde él baja
					todo el árbol.
				</Step>
				<Step number={2} title="document.head y document.body">
					Los dos hijos directos: la cabeza con metadatos y el cuerpo con lo que
					se ve. <Code>document.body</Code> es el <Code>&lt;body&gt;</Code>.
				</Step>
				<Step number={3} title="document.title">
					El título de la pestaña. Se puede leer y también asignar para
					cambiarlo.
				</Step>
				<Step number={4} title="document.querySelector()">
					El método de búsqueda que ya vive en <Code>document</Code>. Lo ves en
					detalle en la sección 4.
				</Step>
			</ol>
			<CodeTabs
				js={`console.log(document.documentElement.tagName); // "HTML"
console.log(document.body.tagName);             // "BODY"
console.log(document.head.tagName);             // "HEAD"
console.log(document.title);                    // el título de la pestaña

document.title = "Nuevo título"; // cambia el texto de la pestaña`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Tu script corre después del HTML">
				Si el <Code>&lt;script&gt;</Code> está en el <Code>&lt;head&gt;</Code>,
				corre antes de que exista el <Code>&lt;body&gt;</Code> y{" "}
				<Code>document.body</Code> vale <Code>null</Code>. Poné el script justo
				antes de <Code>&lt;/body&gt;</Code> o usá el atributo <Code>defer</Code>
				.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Selección Clásica de Elementos</SectionTitle>
			<p className="mb-4">
				Para manipular un elemento primero hay que agarrarlo y guardarlo en una
				variable. Estos son los tres métodos originales, y todavía sirven para
				los casos directos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="getElementById()">
					Busca por <Code>id</Code> y devuelve <strong>un</strong> elemento, o{" "}
					<Code>null</Code> si no existe. Es el más rápido porque el id es
					único.
				</Step>
				<Step number={2} title="getElementsByClassName()">
					Devuelve <strong>todos</strong> los elementos con esa clase, como una{" "}
					<Code>HTMLCollection</Code>. Si no hay ninguno, la colección está
					vacía.
				</Step>
				<Step number={3} title="getElementsByTagName()">
					Devuelve todos los elementos de esa etiqueta, también como{" "}
					<Code>HTMLCollection</Code>. Sirve para barrer, por ejemplo, todos los{" "}
					<Code>&lt;li&gt;</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// HTML: <h1 id="titulo">Mi página</h1>
const titulo = document.getElementById("titulo");

// HTML: <p class="nota">...</p> <p class="nota">...</p>
const notas = document.getElementsByClassName("nota");

// HTML: <li>Uno</li> <li>Dos</li>
const items = document.getElementsByTagName("li");

console.log(titulo.textContent); // el texto del h1
console.log(notas.length);       // 2
console.log(items.length);       // 2`}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="null no es lo mismo que colección vacía"
			>
				<Code>getElementById</Code> devuelve <Code>null</Code> cuando el id no
				existe. Los otros dos devuelven una colección vacía (
				<Code>length = 0</Code>), nunca <Code>null</Code>. Si ves{" "}
				<Code>Cannot read properties of null</Code>, el id está mal escrito o el
				script corre antes de que el elemento exista.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Selección Moderna con Selectores CSS
			</SectionTitle>
			<p className="mb-4">
				Estos dos métodos aceptan <strong>cualquier selector CSS</strong>:{" "}
				<Code>#id</Code>, <Code>.clase</Code>, <Code>etiqueta</Code>,
				combinadores y pseudo-clases. Son los que vas a usar en la práctica.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="querySelector()">
					Devuelve el <strong>primer</strong> elemento que coincide con el
					selector, o <Code>null</Code> si no hay ninguno.
				</Step>
				<Step number={2} title="querySelectorAll()">
					Devuelve <strong>todos</strong> los que coinciden, como una{" "}
					<Code>NodeList</Code>. Si no hay ninguno, la lista está vacía.
				</Step>
				<Step number={3} title="Selectores compuestos">
					Podés combinar: <Code>#menu a</Code> (enlaces dentro del menú),{" "}
					<Code>.item.destacado</Code> (con las dos clases) o{" "}
					<Code>ul &gt; li:first-child</Code> (el primero de la lista).
				</Step>
			</ol>
			<CodeTabs
				js={`const titulo = document.querySelector("#titulo");
const primerNota = document.querySelector(".nota");
const enlacesMenu = document.querySelectorAll("#menu a");

console.log(titulo.tagName);       // "H1"
console.log(primerNota.textContent);
console.log(enlacesMenu.length);   // todos los enlaces del menú`}
				defaultTab="js"
			/>

			<Subhead>Probá tus propios selectores</Subhead>
			<p className="mb-4">
				Escribí un selector y el script corre <Code>querySelector</Code> y{" "}
				<Code>querySelectorAll</Code> sobre la página. Probá <Code>p</Code>,{" "}
				<Code>.destacado</Code>, <Code>li</Code> o <Code>#lista a</Code>.
			</p>
			<LivePreview
				label="Vista previa · buscador de selectores CSS"
				height={290}
				html={demoBuscadorHtml}
				css={demoBuscadorCss}
				js={demoBuscadorJs}
			/>
			<CodeTabs
				html={demoBuscadorHtml}
				css={demoBuscadorCss}
				js={demoBuscadorJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Un selector inválido lanza error">
				<Code>querySelector("##")</Code> no devuelve <Code>null</Code>: lanza un{" "}
				<Code>SyntaxError</Code> en el acto, porque el selector está mal
				formado. Un selector válido que no encuentra nada sí devuelve{" "}
				<Code>null</Code> o una lista vacía.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				<Code>HTMLCollection</Code> vs <Code>NodeList</Code>
			</SectionTitle>
			<p className="mb-4">
				Las dos parecen listas de elementos, pero no son arrays y no se
				comportan igual. La diferencia que importa: una{" "}
				<strong>se actualiza sola</strong> cuando el DOM cambia; la otra es una{" "}
				<strong>foto</strong> del momento en que la pediste.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Colección</th>
							<th className={tableHead}>La devuelve</th>
							<th className={tableHead}>¿Viva o estática?</th>
							<th className={tableHead}>¿Tiene forEach?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>HTMLCollection</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>getElementsByClassName</Code>
								<br />
								<Code>getElementsByTagName</Code>
							</td>
							<td className="px-4 py-3 align-top">Viva</td>
							<td className="px-4 py-3 align-top">No</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>NodeList</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>querySelectorAll</Code>
							</td>
							<td className="px-4 py-3 align-top">Estática</td>
							<td className="px-4 py-3 align-top">Sí</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>NodeList</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>nodo.childNodes</Code>
							</td>
							<td className="px-4 py-3 align-top">Viva</td>
							<td className="px-4 py-3 align-top">Sí</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>Vela en vivo: agregá un li y mirá los contadores</Subhead>
			<p className="mb-4">
				Los dos contadores empiezan en 3. Agregá o quitá elementos y fijate cuál
				se mueve: la colección viva cambia sola, la estática sigue mostrando la
				foto original.
			</p>
			<LivePreview
				label="Vista previa · colección viva vs colección estática"
				height={300}
				html={demoColeccionesHtml}
				css={demoColeccionesCss}
				js={demoColeccionesJs}
			/>
			<CodeTabs
				html={demoColeccionesHtml}
				css={demoColeccionesCss}
				js={demoColeccionesJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Si necesitás métodos de array">
				Ninguna de las dos es un array. Para usar <Code>map</Code>,{" "}
				<Code>filter</Code> o <Code>reduce</Code>, convertí primero:{" "}
				<Code>Array.from(coleccion)</Code> o <Code>[...coleccion]</Code>. La{" "}
				<Code>NodeList</Code> de <Code>querySelectorAll</Code> ya trae{" "}
				<Code>forEach</Code>; la <Code>HTMLCollection</Code>, no.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Selecciona Todo</SectionTitle>
			<p className="mb-4">
				Vas a practicar las selecciones sobre una página chica. Primero creá el
				HTML, después el JavaScript que lo consulta.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá selector_practice.html">
					Creá el archivo y pegá el HTML de abajo tal cual. Tiene ids, clases y
					etiquetas para todos los gustos.
				</Step>
				<Step number={2} title="Creá selector_practice.js y enlazalo">
					Enlazalo justo antes de <Code>&lt;/body&gt;</Code> con{" "}
					<Code>&lt;script src=&quot;selector_practice.js&quot;&gt;</Code>. Así
					el DOM ya existe cuando corre.
				</Step>
				<Step number={3} title="Seleccioná el h1 por su ID">
					Usá <Code>getElementById</Code> con <Code>titulo</Code> y mostralo con{" "}
					<Code>console.log</Code>.
				</Step>
				<Step number={4} title="Seleccioná todos los nav-link">
					Usá <Code>getElementsByClassName</Code> o{" "}
					<Code>querySelectorAll</Code> y mostrá cuántos hay.
				</Step>
				<Step number={5} title="Seleccioná todas las section">
					Con <Code>getElementsByTagName(&quot;section&quot;)</Code> o{" "}
					<Code>querySelectorAll(&quot;section&quot;)</Code>.
				</Step>
				<Step number={6} title="Seleccioná el footer por su ID">
					Con <Code>querySelector</Code> y el selector{" "}
					<Code>#footer-principal</Code>.
				</Step>
				<Step number={7} title="Seleccioná el primer párrafo con clase parrafo">
					Con <Code>querySelector(&quot;.parrafo&quot;)</Code>.
				</Step>
				<Step number={8} title="Seleccioná los enlaces del footer">
					Con <Code>querySelectorAll(&quot;#footer-principal a&quot;)</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Práctica de Selectores</title>
</head>
<body>
    <header id="header-principal">
        <h1 id="titulo">Título de la Página</h1>
        <nav>
            <a href="#" class="nav-link">Inicio</a>
            <a href="#" class="nav-link">Servicios</a>
            <a href="#" class="nav-link">Contacto</a>
        </nav>
    </header>

    <main>
        <section class="seccion-contenido">
            <h2>Noticias</h2>
            <p class="parrafo">Primera noticia importante.</p>
        </section>
        <section class="seccion-contenido">
            <h2>Eventos</h2>
            <p>Próximo evento el viernes.</p>
        </section>
    </main>

    <footer id="footer-principal">
        <p>Copyright 2024</p>
        <ul>
            <li><a href="#">Privacidad</a></li>
            <li><a href="#">Términos</a></li>
        </ul>
    </footer>

    <script src="selector_practice.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="Cómo comprobar que seleccionaste bien">
				<Code>console.log(elemento)</Code> muestra el nodo;{" "}
				<Code>console.log(coleccion.length)</Code> la cantidad;{" "}
				<Code>console.log(elemento.outerHTML)</Code> el HTML del elemento. Si
				ves <Code>null</Code>, el selector no coincide con nada.
			</Callout>
		</section>
	</div>
);

export default Lecture27Es;
