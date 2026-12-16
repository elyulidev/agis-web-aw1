import { RefreshCw, Repeat, Route } from "lucide-react";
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
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.caja {
  margin: 6px 0;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 6px;
}
.item-boton {
  padding: 4px 8px;
  font-size: 0.75rem;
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

const demoBurbujeoCss = baseCss;

const demoBurbujeoHtml = `<div id="abuelo" class="caja">abuelo
  <div id="padre" class="caja">padre
    <button id="boton" type="button">botón</button>
  </div>
</div>
<pre id="salida" class="salida"></pre>`;

const demoBurbujeoJs = `const salida = document.querySelector('#salida');
const orden = [];

const anotar = (etiqueta) => {
  orden.push(etiqueta);
  salida.textContent = 'orden del burbujeo: ' + orden.join(' → ');
};

document.querySelector('#boton').addEventListener('click', () => {
  orden.length = 0;
  anotar('boton');
});

document.querySelector('#padre').addEventListener('click', () => {
  anotar('padre');
});

document.querySelector('#abuelo').addEventListener('click', () => {
  anotar('abuelo');
});

document.addEventListener('click', () => {
  anotar('document');
});`;

const demoObjetivoCss = baseCss;

const demoObjetivoHtml = `<ul id="lista" class="lista">
  <li><button class="item item-boton" type="button">Ítem 1</button></li>
  <li><button class="item item-boton" type="button">Ítem 2</button></li>
  <li><button class="item item-boton" type="button">Ítem 3</button></li>
</ul>
<pre id="salida" class="salida"></pre>`;

const demoObjetivoJs = `const lista = document.querySelector('#lista');
const salida = document.querySelector('#salida');

lista.addEventListener('click', (event) => {
  salida.textContent =
    'target: ' + event.target.tagName.toLowerCase() + ' · ' + event.target.textContent + '\\n' +
    'currentTarget: ' + event.currentTarget.id + ' (' + event.currentTarget.tagName.toLowerCase() + ')\\n' +
    '¿es el mismo nodo? ' + (event.target === event.currentTarget) + '\\n' +
    '¿tiene la clase .item? ' + event.target.matches('.item');
});`;

const demoDelegacionCss = baseCss;

const demoDelegacionHtml = `<ul id="lista-tareas" class="lista"></ul>
<div class="fila">
  <button id="agregar" type="button">Agregar tarea</button>
  <button id="eliminar" type="button">Eliminar la primera</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoDelegacionJs = `const lista = document.querySelector('#lista-tareas');
const salida = document.querySelector('#salida');
const historial = [];
let numero = 0;

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'tareas en la lista: ' + lista.children.length + '\\n' +
    'historial: ' + historial.join(' | ');
};

const agregarTarea = () => {
  numero = numero + 1;

  const li = document.createElement('li');

  const texto = document.createElement('span');
  texto.textContent = 'Tarea ' + numero + ' ';

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'btn-eliminar';
  boton.setAttribute('data-tarea', 'Tarea ' + numero);
  boton.textContent = 'Eliminar';

  li.appendChild(texto);
  li.appendChild(boton);
  lista.appendChild(li);

  historial.push('agregada Tarea ' + numero);
  pintar('lista después de agregar');
};

lista.addEventListener('click', (event) => {
  if (!event.target.matches('.btn-eliminar')) return;

  const tarea = event.target.getAttribute('data-tarea');
  event.target.closest('li').remove();

  historial.push('eliminada ' + tarea);
  pintar('un solo listener en el ul eliminó la tarea');
});

document.querySelector('#agregar').addEventListener('click', agregarTarea);

document.querySelector('#eliminar').addEventListener('click', () => {
  const primero = lista.querySelector('.btn-eliminar');

  if (primero === null) {
    pintar('no quedan tareas');
    return;
  }

  primero.click();
});

agregarTarea();
agregarTarea();
pintar('arranque con dos tareas');`;

const Lecture34Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>El costo de un listener por ítem</SectionTitle>
			<p className="mb-4">
				Imaginá una lista con cien ítems y que cada uno tenga que reaccionar al
				click. El camino directo es recorrer la lista y registrar cien
				listeners: uno por <Code>&lt;li&gt;</Code>. Funciona, pero trae dos
				problemas.
			</p>
			<p className="mb-4">
				El primero es memoria y trabajo: cien funciones guardadas, cien
				referencias que el navegador mantiene vivas. El segundo es más grave: si
				después agregás un ítem nuevo con JavaScript, ese ítem{" "}
				<strong>no tiene listener</strong>, porque nunca pasó por tu bucle.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Un listener por ítem"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Cien nodos, cien registros, cien referencias que hay que quitar a mano
					si la lista cambia.
				</ConceptCard>
				<ConceptCard
					icon={<RefreshCw className="h-5 w-5" aria-hidden />}
					title="El ítem nuevo"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Lo que creás con <Code>createElement</Code> no hereda listeners: hay
					que acordarse de registrarlo cada vez.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Una sola puerta"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Un listener en el contenedor atiende a todos los hijos, incluidos los
					que todavía no existen.
				</ConceptCard>
			</div>
			<Callout variant="info" title="El síntoma no aparece con cinco ítems">
				Con una lista corta, cien listeners y uno solo se sienten igual. El
				costo aparece cuando la lista crece, cuando se vuelve a renderizar o
				cuando el usuario agrega y borra todo el tiempo: ahí quedan listeners
				huérfanos sobre nodos que ya no están en el documento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Burbujeo: el evento sube</SectionTitle>
			<p className="mb-4">
				Cuando un evento ocurre en un nodo, no se queda ahí. El navegador lo
				entrega primero al nodo que lo originó y después lo sube por toda la
				cadena de ancestros hasta <Code>document</Code>. Ese recorrido hacia
				arriba es el <strong>burbujeo</strong> (bubbling).
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Se dispara en el origen">
					El primer nodo que corre sus listeners es el que recibió la acción: el
					botón apretado, el campo donde se escribió.
				</Step>
				<Step number={2} title="Sube por los padres">
					Después se ejecuta en el padre, luego en el abuelo, y así hasta{" "}
					<Code>&lt;html&gt;</Code> y <Code>document</Code>. En todos ellos{" "}
					<Code>event.target</Code> sigue siendo el mismo nodo original.
				</Step>
				<Step number={3} title="Se puede frenar">
					<Code>event.stopPropagation()</Code> corta el recorrido en ese punto:
					los ancestros no se enteran. Úsalo con cuidado, porque rompe las
					delegaciones que dependen de que el evento llegue arriba.
				</Step>
				<Step number={4} title="Existe una fase previa: captura">
					Con <Code>{"{ capture: true }"}</Code> el listener corre al revés, de{" "}
					<Code>document</Code> hacia el origen, antes del burbujeo. Casi nunca
					lo necesitás; basta con saber que existe.
				</Step>
			</ol>

			<Subhead>Demo: el orden en que corre cada nivel</Subhead>
			<p className="mb-4">
				Tres cajas anidadas con un botón adentro. Hay un listener por nivel y
				también en <Code>document</Code>: un solo click dispara los cuatro, en
				orden.
			</p>
			<LivePreview
				label="Vista previa · orden del burbujeo a través de los ancestros"
				height={260}
				html={demoBurbujeoHtml}
				css={demoBurbujeoCss}
				js={demoBurbujeoJs}
			/>
			<CodeTabs
				html={demoBurbujeoHtml}
				css={demoBurbujeoCss}
				js={demoBurbujeoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="No todos los eventos burbujean">
				<Code>click</Code>, <Code>input</Code> y <Code>submit</Code> burbujean.{" "}
				<Code>focus</Code>, <Code>blur</Code>, <Code>mouseenter</Code> y{" "}
				<Code>mouseleave</Code> no. Para esos hay variantes que sí suben:{" "}
				<Code>focusin</Code>, <Code>focusout</Code>, <Code>mouseover</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>target</Code> y <Code>currentTarget</Code> no son lo mismo
			</SectionTitle>
			<p className="mb-4">
				Esta es la confusión número uno del burbujeo, y la que hace que la
				delegación funcione o falle. Dentro de un mismo handler,{" "}
				<Code>event.target</Code> es el nodo donde nació el evento y{" "}
				<Code>event.currentTarget</Code> es el nodo donde está registrado el
				listener.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="target: el origen">
					No cambia mientras el evento sube. Si el click fue en el botón,{" "}
					<Code>target</Code> es ese botón en los cuatro niveles.
				</Step>
				<Step number={2} title="currentTarget: la parada actual">
					Cambia en cada escalón: es el nodo cuyos listeners están corriendo
					justo ahora. Es el que te dice &quot;estoy en el <Code>ul</Code>
					&quot;.
				</Step>
				<Step number={3} title="Se igualan solo en el origen">
					Si el click cae directo sobre el nodo que tiene el listener, los dos
					apuntan al mismo elemento. Cuando difieren, hay un hijo en el medio.
				</Step>
			</ol>

			<Subhead>Demo: qué nodo originó y dónde vive el listener</Subhead>
			<p className="mb-4">
				Un <Code>ul</Code> con tres botones adentro y un solo listener en el{" "}
				<Code>ul</Code>. Cada click muestra los dos nodos y si son el mismo.
			</p>
			<LivePreview
				label="Vista previa · target frente a currentTarget"
				height={280}
				html={demoObjetivoHtml}
				css={demoObjetivoCss}
				js={demoObjetivoJs}
			/>
			<CodeTabs
				html={demoObjetivoHtml}
				css={demoObjetivoCss}
				js={demoObjetivoJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="currentTarget caduca al salir del handler"
			>
				Dentro del handler vale el nodo del listener; si lo guardás y lo usás
				después (en un <Code>setTimeout</Code>, por ejemplo), vale{" "}
				<Code>null</Code>. Si lo necesitás más tarde, guardalo en una constante
				antes de salir.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Delegar: un listener en el padre</SectionTitle>
			<p className="mb-4">
				Con el burbujeo entendido, la delegación es casi obvia: en lugar de
				escuchar en cada hijo, escuchás una vez en el contenedor y dejás que el
				evento suba hasta él. El contenedor averigua en qué hijo nació y actúa.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Un listener en el contenedor">
					Elegí el ancestro estable: el <Code>ul</Code>, la tabla, el
					formulario. Ese nodo no se reemplaza cuando cambian los ítems.
				</Step>
				<Step number={2} title="Filtrá con matches">
					<Code>event.target.matches(&apos;.btn-eliminar&apos;)</Code> responde
					si lo que se clickeó es lo que te interesa. Si no coincide, salís con{" "}
					<Code>return</Code>.
				</Step>
				<Step number={3} title="Resolvé el ítem con closest">
					<Code>event.target.closest(&apos;li&apos;)</Code> te da el contenedor
					del ítem, aunque el click haya caído en un ícono o en un{" "}
					<Code>span</Code> adentro del botón.
				</Step>
				<Step number={4} title="Los ítems nuevos funcionan solos">
					Como el listener vive en el padre, un <Code>&lt;li&gt;</Code> creado
					después hereda el comportamiento sin registrar nada. Ese es el
					beneficio que buscabas.
				</Step>
			</ol>

			<Subhead>Demo: agregar y eliminar con un solo listener</Subhead>
			<p className="mb-4">
				La lista arranca con dos tareas y el <Code>ul</Code> tiene un solo
				listener. Agregá tareas y eliminalas: las nuevas también responden.
			</p>
			<LivePreview
				label="Vista previa · delegación sobre la lista de tareas"
				height={300}
				html={demoDelegacionHtml}
				css={demoDelegacionCss}
				js={demoDelegacionJs}
			/>
			<CodeTabs
				html={demoDelegacionHtml}
				css={demoDelegacionCss}
				js={demoDelegacionJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="matches pregunta, closest sube">
				Las dos reciben un selector CSS. <Code>matches</Code> contesta por el
				nodo actual; <Code>closest</Code> sube hasta encontrar uno que coincida.
				Con las dos, un handler resuelve el ítem desde cualquier hijo, sin
				importar cuántos niveles haya en el medio.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Cuándo delegar y cuándo no</SectionTitle>
			<p className="mb-4">
				La delegación no es una regla religiosa: es una herramienta con
				condiciones. Sirve cuando hay muchos ítems parecidos dentro de un
				contenedor estable, y estorba cuando cada ítem tiene una lógica distinta
				o cuando el evento no sube.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Delegá cuando la lista crece o cambia">
					Tablas, listas de tareas, grillas de productos, menús. Muchos ítems,
					misma acción, contenedor fijo.
				</Step>
				<Step number={2} title="No delegues eventos que no burbujean">
					<Code>focus</Code> y <Code>blur</Code> no suben: usá{" "}
					<Code>focusin</Code> y <Code>focusout</Code>. Para hover,{" "}
					<Code>mouseover</Code> en lugar de <Code>mouseenter</Code>.
				</Step>
				<Step number={3} title="No delegues lógica distinta por ítem">
					Si cada botón abre una pantalla diferente con validaciones propias, un
					solo handler se llena de condicionales. Ahí conviene registrar por
					ítem o partir el contenedor.
				</Step>
				<Step number={4} title="No delegues por moda con dos ítems">
					Con dos botones fijos, dos listeners son más claros que un handler con{" "}
					<Code>matches</Code>. La delegación paga cuando el contenedor es
					dinámico o grande.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Evento</th>
							<th className={tableHead}>¿Burbujea?</th>
							<th className={tableHead}>¿Se puede delegar?</th>
							<th className={tableHead}>Alternativa</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>click</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">Sí, el caso típico</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>input</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">
								Sí, útil en formularios repetidos
							</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>submit</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">Sí, en varios formularios</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>focus</Code> / <Code>blur</Code>
							</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">No directamente</td>
							<td className="px-4 py-3 align-top">
								<Code>focusin</Code> / <Code>focusout</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>mouseenter</Code> / <Code>mouseleave</Code>
							</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">No directamente</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseover</Code> / <Code>mouseout</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>scroll</Code>
							</td>
							<td className="px-4 py-3 align-top">No en elementos</td>
							<td className="px-4 py-3 align-top">Para eso existe capture</td>
							<td className="px-4 py-3 align-top">
								<Code>{"{ capture: true }"}</Code> o listener en{" "}
								<Code>window</Code>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout variant="warning" title="stopPropagation rompe la delegación">
				Si un hijo cancela la propagación, el listener del padre nunca se
				entera. Pasa con widgets y librerías de terceros: antes de delegar sobre
				un contenedor ajeno, comprobá que nadie adentro esté cortando el evento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Lista de Tareas con Eliminación Delegada
			</SectionTitle>
			<p className="mb-4">
				Vas a retomar la lista de tareas de la conferencia 30. Agregar sigue
				igual; lo nuevo es que cada tarea nace con su botón de eliminar y que la
				eliminación se resuelve con un solo listener en el <Code>ul</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Partí del HTML de la conferencia 30">
					La lista <Code>#lista-tareas</Code>, el campo{" "}
					<Code>#entrada-tarea</Code> y el botón <Code>#boton-agregar</Code>.
				</Step>
				<Step number={2} title="Cada tarea nace con su botón">
					Al crear el <Code>&lt;li&gt;</Code>, creá también un{" "}
					<Code>&lt;button&gt;</Code> con la clase <Code>btn-eliminar</Code> y
					agregalo adentro del <Code>li</Code>.
				</Step>
				<Step number={3} title="Un solo listener en la lista">
					Registrá <Code>click</Code> una única vez sobre{" "}
					<Code>#lista-tareas</Code>, nunca por ítem.
				</Step>
				<Step number={4} title="Filtrá por clase">
					Si <Code>event.target</Code> no tiene la clase{" "}
					<Code>btn-eliminar</Code>, salí del handler con <Code>return</Code>.
				</Step>
				<Step number={5} title="Eliminá el li, no el botón">
					Desde el botón, <Code>event.target.closest(&apos;li&apos;)</Code> te
					da la tarea entera; llamá a <Code>.remove()</Code> sobre ese{" "}
					<Code>li</Code>.
				</Step>
				<Step number={6} title="Probá con tareas nuevas">
					Agregá tres tareas después de cargar la página y eliminá la del medio.
					Tiene que funcionar sin registrar nada nuevo.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de tareas</title>
</head>
<body>
  <input type="text" id="entrada-tarea" placeholder="Nueva tarea">
  <button id="boton-agregar">Agregar</button>

  <ul id="lista-tareas"></ul>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const lista = document.querySelector('#lista-tareas');
const entrada = document.querySelector('#entrada-tarea');
const botonAgregar = document.querySelector('#boton-agregar');

botonAgregar.addEventListener('click', () => {
  const texto = entrada.value.trim();
  if (texto === '') return;

  const li = document.createElement('li');
  li.textContent = texto + ' ';

  const boton = document.createElement('button');
  boton.className = 'btn-eliminar';
  boton.textContent = 'Eliminar';

  li.append(boton);
  lista.append(li);
  entrada.value = '';
  entrada.focus();
});

lista.addEventListener('click', (event) => {
  if (!event.target.matches('.btn-eliminar')) return;

  event.target.closest('li').remove();
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Contá los listeners, no los ítems">
				La prueba de que la delegación está bien hecha es que podés agregar
				veinte tareas y el número de listeners sigue siendo uno. Si te encontrás
				registrando dentro del bucle que crea ítems, volviste al problema del
				principio.
			</Callout>
		</section>
	</div>
);

export default Lecture34Es;
