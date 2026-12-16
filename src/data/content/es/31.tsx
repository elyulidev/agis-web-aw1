import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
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
.tarjeta {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
}
.tarjeta-header {
  font-weight: 700;
}
.tarjeta-cuerpo {
  margin: 6px 0;
}
.tarjeta-footer {
  font-size: 0.8rem;
  color: #4b5563;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.caja {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f3f4f6;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 4px;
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

const demoSubirCss = baseCss;

const demoSubirHtml = `<article id="tarjeta" class="tarjeta">
  <header class="tarjeta-header"><h2>Producto</h2></header>
  <div class="tarjeta-cuerpo">
    <p class="precio">Precio: <span id="monto">$99.99</span></p>
    <button id="subir" type="button">Subir desde el monto</button>
  </div>
  <footer class="tarjeta-footer">Stock limitado</footer>
</article>
<pre id="salida" class="salida"></pre>`;

const demoSubirJs = `const monto = document.querySelector('#monto');
const salida = document.querySelector('#salida');

const subir = () => {
  const padre = monto.parentElement;
  const cuerpo = monto.closest('.tarjeta-cuerpo');
  const tarjeta = monto.closest('.tarjeta');
  const nada = monto.closest('.inexistente');

  salida.textContent =
    'parentElement: ' + padre.tagName.toLowerCase() + '\\n' +
    'closest(".tarjeta-cuerpo"): ' + cuerpo.className + '\\n' +
    'closest(".tarjeta"): ' + tarjeta.className + '\\n' +
    'closest(".inexistente"): ' + (nada === null ? 'null' : nada.className);
};

document.querySelector('#subir').addEventListener('click', subir);

subir();`;

const demoBajarCss = baseCss;

const demoBajarHtml = `<ul id="frutas" class="lista">
  <li>Manzana</li>
  <li>Naranja</li>
  <li>Plátano</li>
</ul>
<button id="recorrer" type="button">Recorrer los hijos</button>
<pre id="salida" class="salida"></pre>`;

const demoBajarJs = `const frutas = document.querySelector('#frutas');
const salida = document.querySelector('#salida');

const recorrer = () => {
  const lineas = [];
  lineas.push('children.length: ' + frutas.children.length);
  lineas.push('childNodes.length: ' + frutas.childNodes.length);
  lineas.push('firstElementChild: ' + frutas.firstElementChild.textContent);
  lineas.push('lastElementChild: ' + frutas.lastElementChild.textContent);

  for (const item of frutas.children) {
    item.textContent = item.textContent + ' (fruta)';
  }

  lineas.push('después del for: ' + frutas.children[1].textContent);
  salida.textContent = lineas.join('\\n');
};

document.querySelector('#recorrer').addEventListener('click', recorrer);

recorrer();`;

const demoHermanosCss = baseCss;

const demoHermanosHtml = `<div id="fila" class="fila">
  <div class="caja">Caja uno</div>
  <div id="caja-central" class="caja">Caja dos</div>
  <div class="caja">Caja tres</div>
</div>
<button id="mover" type="button">Leer los hermanos</button>
<pre id="salida" class="salida"></pre>`;

const demoHermanosJs = `const central = document.querySelector('#caja-central');
const salida = document.querySelector('#salida');

const mover = () => {
  const anterior = central.previousElementSibling;
  const siguiente = central.nextElementSibling;
  const crudo = central.nextSibling;

  salida.textContent =
    'previousElementSibling: ' + anterior.textContent + '\\n' +
    'nextElementSibling: ' + siguiente.textContent + '\\n' +
    'nextSibling: ' +
    (crudo === null ? 'null' : crudo.nodeType === 3 ? 'nodo de texto' : crudo.tagName);
};

document.querySelector('#mover').addEventListener('click', mover);

mover();`;

const Lecture31Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Ver el árbol, no solo el elemento</SectionTitle>
			<p className="mb-4">
				Ya sabés seleccionar cualquier nodo con un selector, y también crear,
				insertar y quitar. Pero hay un caso que los selectores no resuelven:
				tenés un elemento en la mano y necesitás saber{" "}
				<strong>dónde está</strong> dentro del árbol. A partir de él podés subir
				a su contenedor, bajar a sus hijos o mirar a los costados. Eso se llama{" "}
				<strong>recorrido del DOM</strong> (DOM Traversing).
			</p>
			<p className="mb-4">
				La utilidad es concreta: un botón suelto no sabe de qué producto es,
				pero su padre sí. En lugar de repetir ids en cada tarjeta, escribís una
				vez la lógica y la dejás navegar por relaciones.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<ArrowUp className="h-5 w-5" aria-hidden />}
					title="Subir"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>parentElement</Code> y <Code>closest</Code> te llevan de un nodo
					a sus ancestros.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowDown className="h-5 w-5" aria-hidden />}
					title="Bajar"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>children</Code>, <Code>firstElementChild</Code> y{" "}
					<Code>lastElementChild</Code> entran a los hijos de un contenedor.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowRight className="h-5 w-5" aria-hidden />}
					title="Mirar al costado"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					<Code>nextElementSibling</Code> y <Code>previousElementSibling</Code>{" "}
					van al hermano de al lado, sin subir ni bajar.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Recorrer no es lo mismo que buscar">
				Un selector responde &quot;¿dónde está el elemento que tiene esta
				forma?&quot;. El recorrido responde &quot;¿qué hay alrededor del
				elemento que ya tengo?&quot;. Los dos se complementan: seleccionás una
				vez y después navegás.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				Subir: <Code>parentElement</Code> y <Code>closest</Code>
			</SectionTitle>
			<p className="mb-4">
				Subir es el movimiento más usado, porque el evento casi siempre pasa en
				un nodo chico y la información que necesitás está en un contenedor más
				grande.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="parentElement">
					Devuelve el <strong>padre elemento</strong> del nodo. Es un solo
					escalón, no dos.
				</Step>
				<Step number={2} title="parentNode">
					Parecido, pero devuelve un <strong>nodo</strong>: puede ser el{" "}
					<Code>document</Code> o un fragmento, que no son elementos. Si
					necesitás un elemento, <Code>parentElement</Code>.
				</Step>
				<Step number={3} title="closest(&quot;selector&quot;)">
					Sube hasta el primer ancestro que coincida con el selector. Si ninguno
					coincide devuelve <Code>null</Code>. Es el que resuelve &quot;estoy
					dentro de qué&quot;.
				</Step>
				<Step number={4} title="Subir desde el mismatch">
					Con <Code>closest</Code> no necesitás saber cuántos niveles hay: pedís
					la clase y el navegador sube lo que haga falta.
				</Step>
			</ol>

			<Subhead>Demo: subir desde el precio hasta la tarjeta</Subhead>
			<p className="mb-4">
				El nodo de partida es un <Code>&lt;span&gt;</Code> con el monto. Desde
				ahí: un escalón con <Code>parentElement</Code>, dos búsquedas con{" "}
				<Code>closest</Code> y una que no encuentra nada.
			</p>
			<LivePreview
				label="Vista previa · parentElement y closest desde un nodo chico"
				height={260}
				html={demoSubirHtml}
				css={demoSubirCss}
				js={demoSubirJs}
			/>
			<CodeTabs
				html={demoSubirHtml}
				css={demoSubirCss}
				js={demoSubirJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="closest empieza por el propio nodo">
				<Code>nodo.closest(&quot;.tarjeta&quot;)</Code> primero se prueba a sí
				mismo. Si el nodo ya tiene esa clase, te devuelve el nodo, no su padre.
				Para subir un escalón de verdad, <Code>parentElement</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				Bajar: <Code>children</Code> y sus atajos
			</SectionTitle>
			<p className="mb-4">
				Bajar es entrar al contenido de un contenedor. Acá aparece la primera
				trampa del DOM: los saltos de línea e indentación del HTML también son
				nodos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="children">
					Devuelve una <Code>HTMLCollection</Code> con los{" "}
					<strong>hijos elemento</strong> directos. Ignora texto y comentarios,
					y no baja a los nietos.
				</Step>
				<Step number={2} title="childNodes">
					Devuelve <strong>todos</strong> los nodos hijos, texto incluido. Por
					eso en un HTML indentado su <Code>length</Code> es mayor que el de{" "}
					<Code>children</Code>.
				</Step>
				<Step number={3} title="firstElementChild y lastElementChild">
					Atajos para la primera y la última posición. Son lo mismo que{" "}
					<Code>children[0]</Code> y <Code>children[length - 1]</Code>, pero se
					leen mejor.
				</Step>
				<Step number={4} title="Recorrer con for...of">
					<Code>for (const hijo of padre.children)</Code> funciona: la colección
					es iterable y el orden es el del documento.
				</Step>
			</ol>

			<Subhead>Demo: contar y recorrer los hijos de una lista</Subhead>
			<p className="mb-4">
				La lista tiene tres ítems, pero está escrita con saltos de línea. Mirá
				la diferencia entre <Code>children.length</Code> y{" "}
				<Code>childNodes.length</Code>, y qué pasa cuando el bucle toca cada
				ítem.
			</p>
			<LivePreview
				label="Vista previa · children frente a childNodes"
				height={280}
				html={demoBajarHtml}
				css={demoBajarCss}
				js={demoBajarJs}
			/>
			<CodeTabs
				html={demoBajarHtml}
				css={demoBajarCss}
				js={demoBajarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="childNodes cuenta el texto invisible">
				Entre un <Code>&lt;li&gt;</Code> y el siguiente hay un nodo de texto con
				el salto de línea y los espacios. Si tu lógica cuenta{" "}
				<Code>childNodes</Code> esperando tres ítems, vas a obtener siete. Para
				elementos, <Code>children</Code>.
				<p className="mt-3 mb-1">
					Ese «tipo» es el número de <Code>nodeType</Code> de cada nodo. No hace
					falta la tabla completa: alcanza con estos cuatro valores.
				</p>
				<ul className="space-y-1 text-sm">
					<li>
						<Code>1</Code> — elemento, una etiqueta como <Code>&lt;li&gt;</Code>{" "}
						(<Code>Node.ELEMENT_NODE</Code>)
					</li>
					<li>
						<Code>3</Code> — texto, el salto de línea y los espacios (
						<Code>Node.TEXT_NODE</Code>)
					</li>
					<li>
						<Code>8</Code> — comentario, <Code>&lt;!-- --&gt;</Code>
					</li>
					<li>
						<Code>9</Code> — el documento entero, cuando el nodo es{" "}
						<Code>document</Code>
					</li>
				</ul>
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Lateral: hermanos y la trampa del texto
			</SectionTitle>
			<p className="mb-4">
				Los hermanos comparten padre. Sirven para responder &quot;¿qué viene
				después de esto?&quot; sin volver a buscar desde el documento.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="nextElementSibling / previousElementSibling">
					Devuelven el hermano <strong>elemento</strong> siguiente o anterior.
					En los extremos devuelven <Code>null</Code>.
				</Step>
				<Step number={2} title="nextSibling / previousSibling">
					Devuelven el nodo siguiente o anterior, sea elemento, texto o
					comentario. En un HTML formateado, casi siempre es texto.
				</Step>
				<Step number={3} title="Cuándo conviene">
					Para recorrer pasos de un wizard, filas de una tabla o tarjetas de una
					fila. Si el orden puede cambiar por HTML, mejor un selector.
				</Step>
			</ol>

			<Subhead>Demo: vecinos de la caja del medio</Subhead>
			<p className="mb-4">
				Tres cajas seguidas. Desde la del medio leemos el hermano anterior, el
				siguiente y el <Code>nextSibling</Code> crudo para ver la diferencia.
			</p>
			<LivePreview
				label="Vista previa · nextElementSibling frente a nextSibling"
				height={240}
				html={demoHermanosHtml}
				css={demoHermanosCss}
				js={demoHermanosJs}
			/>
			<CodeTabs
				html={demoHermanosHtml}
				css={demoHermanosCss}
				js={demoHermanosJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="nextSibling puede ser un salto de línea"
			>
				Si escribís <Code>nodo.nextSibling.textContent</Code> esperando el
				siguiente elemento, te puede tocar un nodo de texto vacío. Cuando querés
				elementos, usá siempre la versión con <Code>Element</Code> en el nombre.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Qué método usar en cada caso</SectionTitle>
			<p className="mb-4">
				El recorrido tiene seis herramientas y se eligen por dirección. Esta es
				la tabla que conviene tener a mano.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método o propiedad</th>
							<th className={tableHead}>Va hacia</th>
							<th className={tableHead}>Devuelve</th>
							<th className={tableHead}>Cuándo usarlo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>parentElement</Code>
							</td>
							<td className="px-4 py-3 align-top">Arriba</td>
							<td className="px-4 py-3 align-top">El padre elemento</td>
							<td className="px-4 py-3 align-top">
								Subir exactamente un escalón
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>closest(sel)</Code>
							</td>
							<td className="px-4 py-3 align-top">Arriba</td>
							<td className="px-4 py-3 align-top">
								El primer ancestro que coincide, o el propio nodo
							</td>
							<td className="px-4 py-3 align-top">
								Encontrar el contenedor sin saber cuántos niveles hay
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>children</Code>
							</td>
							<td className="px-4 py-3 align-top">Abajo</td>
							<td className="px-4 py-3 align-top">
								HTMLCollection de hijos elemento
							</td>
							<td className="px-4 py-3 align-top">Recorrer todos los hijos</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>firstElementChild</Code> / <Code>lastElementChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Abajo</td>
							<td className="px-4 py-3 align-top">El primero o el último</td>
							<td className="px-4 py-3 align-top">Ir directo a una punta</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>nextElementSibling</Code> /{" "}
								<Code>previousElementSibling</Code>
							</td>
							<td className="px-4 py-3 align-top">Al costado</td>
							<td className="px-4 py-3 align-top">El hermano elemento</td>
							<td className="px-4 py-3 align-top">
								Moverse entre vecinos de una fila
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>childNodes</Code>
							</td>
							<td className="px-4 py-3 align-top">Abajo</td>
							<td className="px-4 py-3 align-top">
								NodeList con texto incluido
							</td>
							<td className="px-4 py-3 align-top">
								Cuando el texto también importa
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="¿Buscás un contenedor? → closest">
					Si sabés la clase o el atributo del contenedor y no cuántos niveles
					hay en el medio, <Code>closest</Code> es el que gana.
				</Step>
				<Step
					number={2}
					title="¿Tenés que pasar por todos los hijos? → children"
				>
					Recorré con un bucle. Si solo te interesan los elementos, no uses{" "}
					<Code>childNodes</Code>.
				</Step>
				<Step number={3} title="¿El orden del HTML puede cambiar? → selector">
					El recorrido se rompe si alguien agrega un nodo en el medio. Ahí
					volvés a <Code>querySelector</Code>.
				</Step>
			</ol>
			<Callout
				variant="tip"
				title="Combiná: seleccioná una vez, recorré después"
			>
				Lo sano es un selector para entrar al componente y recorrido para
				moverte adentro. Si todo tu código es un encadenado de{" "}
				<Code>parentElement</Code>, cualquier cambio de HTML te lo rompe.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Deconstruyendo una Tarjeta</SectionTitle>
			<p className="mb-4">
				Vas a navegar la estructura de una tarjeta de producto usando solo
				recorrido, sin agregar ids que no están.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Copiá el HTML">
					Pegá esta tarjeta en <Code>index.html</Code> y enlazá{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Seleccioná el botón">
					Guardá en una constante el botón con id <Code>boton-compra</Code>.
				</Step>
				<Step number={3} title="Subí un escalón">
					Desde el botón, usá <Code>parentElement</Code> para llegar al{" "}
					<Code>div.tarjeta-cuerpo</Code> y mostralo en la consola.
				</Step>
				<Step number={4} title="Subí otro escalón">
					Desde ese div, volvé a usar <Code>parentElement</Code> para llegar al{" "}
					<Code>div.tarjeta-producto</Code>.
				</Step>
				<Step number={5} title="Bajá al encabezado">
					Desde la tarjeta, usá <Code>firstElementChild</Code> para obtener el{" "}
					<Code>header</Code>.
				</Step>
				<Step number={6} title="Movete al pie">
					Desde el cuerpo, usá <Code>nextElementSibling</Code> para llegar al{" "}
					<Code>footer</Code> y comprobá en la consola que el recorrido cierra.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Deconstruyendo una tarjeta</title>
</head>
<body>
  <div class="tarjeta-producto">
    <header class="tarjeta-header">
      <h2>Producto Increíble</h2>
    </header>
    <div class="tarjeta-cuerpo">
      <p>Una descripción fascinante del producto.</p>
      <button id="boton-compra">Comprar Ahora</button>
    </div>
    <footer class="tarjeta-footer">
      <p>Precio: $99.99</p>
    </footer>
  </div>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const boton = document.querySelector('#boton-compra');

// 1) Un escalón hacia arriba: el cuerpo
const cuerpo = boton.parentElement;
console.log(cuerpo.className); // tarjeta-cuerpo

// 2) Otro escalón: la tarjeta completa
const tarjeta = cuerpo.parentElement;
console.log(tarjeta.className); // tarjeta-producto

// 3) Bajar al encabezado
const encabezado = tarjeta.firstElementChild;
console.log(encabezado.tagName); // HEADER

// 4) Moverse al costado: el pie
const pie = cuerpo.nextElementSibling;
console.log(pie.className); // tarjeta-footer`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por qué recorrer y no llenar de ids">
				Con ids en cada nodo, la tarjeta se vuelve un mapa de anclas y copiar el
				componente obliga a renumerar todo. Con recorrido, la misma lógica sirve
				para las diez tarjetas que renderices y sobrevive a que cambie el
				contenido interno.
			</Callout>
		</section>
	</div>
);

export default Lecture31Es;
