import { CornerDownRight, Plus, Trash2 } from "lucide-react";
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
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 4px;
}
.lista li.nueva {
  color: #b45309;
  font-weight: 600;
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

const demoCrearCss = botonBase;

const demoCrearHtml = `<button id="crear" type="button">Crear una tarjeta</button>
<ul id="pizarra" class="lista"></ul>
<pre id="salida" class="salida"></pre>`;

const demoCrearJs = `const pizarra = document.querySelector('#pizarra');
const salida = document.querySelector('#salida');

const crear = () => {
  const antes = pizarra.children.length;
  const tarjeta = document.createElement('li');
  tarjeta.className = 'nueva';
  tarjeta.textContent = 'Tarjeta ' + (antes + 1);
  const trasCrear = pizarra.children.length;
  pizarra.append(tarjeta);
  salida.textContent =
    'En la lista antes de crear: ' + antes + '\\n' +
    'Después de createElement: ' + trasCrear + '\\n' +
    'Después de append: ' + pizarra.children.length;
};

document.querySelector('#crear').addEventListener('click', crear);

crear();`;

const demoInsertarCss = botonBase;

const demoInsertarHtml = `<ul id="cola" class="lista">
  <li>A</li>
  <li>B</li>
  <li>C</li>
</ul>
<div class="fila">
  <button id="al-final" type="button">append()</button>
  <button id="al-principio" type="button">prepend()</button>
  <button id="antes-del-tercero" type="button">insertBefore()</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoInsertarJs = `const cola = document.querySelector('#cola');
const salida = document.querySelector('#salida');
let contador = 0;

const pintar = () => {
  const textos = [...cola.children].map((item) => item.textContent);
  salida.textContent = 'Orden real: ' + textos.join(' | ');
};

const crearItem = () => {
  contador += 1;
  const item = document.createElement('li');
  item.textContent = 'Nuevo ' + contador;
  return item;
};

document.querySelector('#al-final').addEventListener('click', () => {
  cola.append(crearItem());
  pintar();
});

document.querySelector('#al-principio').addEventListener('click', () => {
  cola.prepend(crearItem());
  pintar();
});

document.querySelector('#antes-del-tercero').addEventListener('click', () => {
  cola.insertBefore(crearItem(), cola.children[2]);
  pintar();
});

pintar();`;

const demoEliminarCss = botonBase;

const demoEliminarHtml = `<ul id="tareas" class="lista">
  <li>Estudiar DOM</li>
  <li>Hacer el laboratorio</li>
  <li>Repasar eventos</li>
</ul>
<div class="fila">
  <button id="quitar" type="button">remove()</button>
  <button id="reemplazar" type="button">replaceWith()</button>
  <button id="vaciar" type="button">replaceChildren()</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoEliminarJs = `const tareas = document.querySelector('#tareas');
const salida = document.querySelector('#salida');

const pintar = (accion) => {
  const textos = [...tareas.children].map((item) => item.textContent);
  salida.textContent =
    accion + '\\n' +
    'En la lista: ' + (textos.length ? textos.join(' | ') : '(vacía)');
};

const crearTarea = (texto) => {
  const item = document.createElement('li');
  item.textContent = texto;
  return item;
};

document.querySelector('#quitar').addEventListener('click', () => {
  const segunda = tareas.children[1];
  if (segunda) segunda.remove();
  pintar('quitar: segunda.remove()');
});

document.querySelector('#reemplazar').addEventListener('click', () => {
  const segunda = tareas.children[1];
  if (segunda) segunda.replaceWith(crearTarea('Tarea reemplazada'));
  pintar('reemplazar: segunda.replaceWith(nueva)');
});

document.querySelector('#vaciar').addEventListener('click', () => {
  tareas.replaceChildren();
  pintar('vaciar: replaceChildren()');
});

pintar('lista inicial');`;

const Lecture30Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Del árbol que lees al árbol que construyes
			</SectionTitle>
			<p className="mb-4">
				Ya sabés seleccionar, leer contenido y cambiar atributos, clases y
				estilos. Con eso modificás lo que ya existe. Pero las aplicaciones
				reales <strong>crean y destruyen</strong> nodos todo el tiempo: cada
				tarea nueva de una lista, cada comentario de un feed, cada fila de un
				carrito es un nodo que no estaba y ahora está.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Plus className="h-5 w-5" aria-hidden />}
					title="Crear"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>document.createElement</Code> fabrica un elemento en memoria,
					con todas sus propiedades y clases, pero todavía fuera de la página.
				</ConceptCard>
				<ConceptCard
					icon={<CornerDownRight className="h-5 w-5" aria-hidden />}
					title="Insertar"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>append</Code>, <Code>prepend</Code> e <Code>insertBefore</Code>{" "}
					deciden <strong>dónde</strong> entra el nodo dentro de un padre.
				</ConceptCard>
				<ConceptCard
					icon={<Trash2 className="h-5 w-5" aria-hidden />}
					title="Quitar y reemplazar"
					iconClassName="bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
				>
					<Code>remove</Code> saca el nodo del árbol y <Code>replaceWith</Code>{" "}
					lo cambia por otro en un solo paso.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Crear no es insertar">
				Son dos momentos distintos y hay que tenerlos separados en la cabeza:{" "}
				<Code>createElement</Code> devuelve el nodo suelto, y hasta que no lo
				insertás en un padre no aparece en la página. Todo lo que le configures
				antes de insertarlo se aplica de una sola vez.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				Creación de nodos con <Code>createElement</Code>
			</SectionTitle>
			<p className="mb-4">
				El punto de partida siempre es el mismo: pedirle al{" "}
				<Code>document</Code> un elemento nuevo con el nombre de la etiqueta.
				Recibe un solo argumento y devuelve un nodo que podés configurar como
				cualquier otro.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="createElement()">
					<Code>document.createElement(&quot;li&quot;)</Code> devuelve un{" "}
					<Code>&lt;li&gt;</Code> vacío. La etiqueta va sin ángulos y en
					minúsculas.
				</Step>
				<Step number={2} title="Darle contenido">
					El nodo recién creado no tiene texto. Se lo das con{" "}
					<Code>textContent</Code> o insertando un nodo de texto con{" "}
					<Code>document.createTextNode</Code>.
				</Step>
				<Step number={3} title="Configurarlo antes de insertarlo">
					En este momento podés usar todo lo de las conferencias anteriores:{" "}
					<Code>classList.add</Code>, <Code>setAttribute</Code>,{" "}
					<Code>style</Code>, <Code>dataset</Code>. Nada de eso se ve todavía.
				</Step>
				<Step number={4} title="Clonar una plantilla">
					<Code>nodo.cloneNode(true)</Code> copia un elemento con todos sus
					hijos. El <Code>true</Code> significa &quot;copiá también el
					contenido&quot;; con <Code>false</Code> viene pelado.
				</Step>
			</ol>

			<Subhead>Demo: crear en memoria y recién después insertar</Subhead>
			<p className="mb-4">
				Cada clic crea una tarjeta y muestra el conteo real de hijos en tres
				momentos: antes de crear, después de <Code>createElement</Code> y
				después de <Code>append</Code>. Ahí se ve que crear solo no cambia la
				página.
			</p>
			<LivePreview
				label="Vista previa · createElement no modifica la lista hasta el append"
				height={230}
				html={demoCrearHtml}
				css={demoCrearCss}
				js={demoCrearJs}
			/>
			<CodeTabs
				html={demoCrearHtml}
				css={demoCrearCss}
				js={demoCrearJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Un nodo creado no está en el documento">
				Si creás un elemento y no lo insertás en ningún padre, no existe en la
				página: no se dibuja, no se puede estilizar por CSS y{" "}
				<Code>document.querySelector</Code> nunca lo va a encontrar. Solo vive
				en tu variable hasta que lo insertás.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Insertar nodos en un lugar concreto</SectionTitle>
			<p className="mb-4">
				Insertar es decirle a un padre que adopte un hijo. Hay cuatro métodos y
				cada uno apunta a una posición distinta de su lista de hijos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="append()">
					Agrega el nodo al <strong>final</strong> del padre. Acepta varios
					nodos y también texto, en el orden en que los recibe.
				</Step>
				<Step number={2} title="prepend()">
					Agrega al <strong>principio</strong>, como primer hijo. Igual que{" "}
					<Code>append</Code>, acepta varios nodos.
				</Step>
				<Step number={3} title="appendChild()">
					El clásico: agrega al final y recibe <strong>un solo</strong> nodo.
					Devuelve el nodo insertado.
				</Step>
				<Step number={4} title="insertBefore(nuevo, referencia)">
					Inserta <Code>nuevo</Code> justo antes de <Code>referencia</Code>, que
					tiene que ser hijo del mismo padre. Con <Code>null</Code> como
					referencia se comporta como <Code>append</Code>.
				</Step>
			</ol>

			<Subhead>Demo: las tres posiciones sobre la misma lista</Subhead>
			<p className="mb-4">
				La lista arranca con A, B y C. Cada botón crea un ítem y lo mete en un
				lugar distinto: al final, al principio o antes del tercer elemento. La
				salida muestra el orden real después de cada inserción.
			</p>
			<LivePreview
				label="Vista previa · append, prepend e insertBefore sobre la misma lista"
				height={260}
				html={demoInsertarHtml}
				css={demoInsertarCss}
				js={demoInsertarJs}
			/>
			<CodeTabs
				html={demoInsertarHtml}
				css={demoInsertarCss}
				js={demoInsertarJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="Insertar un nodo que ya existe lo mueve"
			>
				Un nodo solo puede tener un padre. Si insertás un elemento que ya está
				en el documento, el navegador lo <strong>mueve</strong>: no se duplica.
				Para tener dos copias necesitás dos <Code>createElement</Code> o un{" "}
				<Code>cloneNode</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Eliminar nodos con <Code>remove</Code>
			</SectionTitle>
			<p className="mb-4">
				Quitar es tan importante como poner: una lista de tareas sin botón de
				borrar no sirve. El nodo sabe quién es su padre, así que ya no hace
				falta pedirlo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="remove()">
					Llama al método sobre el nodo que querés sacar y se va del árbol con
					todos sus hijos. Si ya no estaba, no pasa nada.
				</Step>
				<Step number={2} title="removeChild()">
					El clásico: lo llama <strong>el padre</strong> y recibe el hijo. Si el
					nodo no es hijo de ese padre, lanza un error.
				</Step>
				<Step number={3} title="replaceChildren(...)">
					Vacía el padre y, si le pasás argumentos, los inserta en su lugar. Es
					la forma limpia de reiniciar un contenedor.
				</Step>
				<Step number={4} title="isConnected">
					La propiedad que te dice si el nodo está o no en el documento. Útil
					después de quitar algo y confirmar que se fue.
				</Step>
			</ol>

			<Subhead>Demo: quitar, reemplazar y vaciar la misma lista</Subhead>
			<p className="mb-4">
				Tres botones sobre la misma lista: el primero quita el segundo ítem con{" "}
				<Code>remove</Code>, el segundo lo reemplaza con{" "}
				<Code>replaceWith</Code> y el tercero vacía todo con{" "}
				<Code>replaceChildren</Code>. La salida siempre muestra el estado real.
			</p>
			<LivePreview
				label="Vista previa · remove, replaceWith y replaceChildren"
				height={260}
				html={demoEliminarHtml}
				css={demoEliminarCss}
				js={demoEliminarJs}
			/>
			<CodeTabs
				html={demoEliminarHtml}
				css={demoEliminarCss}
				js={demoEliminarJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="replaceChildren() antes que innerHTML">
				Para vaciar un contenedor,{" "}
				<Code>contenedor.innerHTML = &quot;&quot;</Code> también funciona, pero
				pasa por el parser de HTML y arrastra ese costo.
				<Code>replaceChildren()</Code> trabaja con nodos directamente: es más
				directo, más rápido y no interpreta nada como markup.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				Reemplazar, clonar y qué método usar
			</SectionTitle>
			<p className="mb-4">
				Reemplazar es quitar e insertar en un solo paso.{" "}
				<Code>nodo.replaceWith(otro)</Code> pone <Code>otro</Code> en el lugar
				de <Code>nodo</Code>, y <Code>padre.replaceChild(nuevo, viejo)</Code>{" "}
				hace lo mismo desde el padre, que es la forma clásica.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Operación</th>
							<th className={tableHead}>API moderna</th>
							<th className={tableHead}>API clásica</th>
							<th className={tableHead}>Qué hace</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Crear</td>
							<td className="px-4 py-3 align-top">
								<Code>createElement</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>createElement</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Fabrica un nodo fuera del documento
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Insertar</td>
							<td className="px-4 py-3 align-top">
								<Code>append</Code>, <Code>prepend</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>appendChild</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Suma el nodo como hijo, al final o al principio
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Eliminar</td>
							<td className="px-4 py-3 align-top">
								<Code>remove</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>removeChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Saca el nodo del árbol</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Reemplazar</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceWith</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Cambia un hijo por otro</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Vaciar</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceChildren()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>innerHTML = &quot;&quot;</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Deja el contenedor sin hijos
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="¿Sumar un nodo? → append o prepend">
					Si va al final, <Code>append</Code>. Si va primero,{" "}
					<Code>prepend</Code>. Si va en una posición concreta,{" "}
					<Code>insertBefore</Code> con el nodo de referencia.
				</Step>
				<Step number={2} title="¿Quitarlo? → remove">
					Sobre el nodo, sin pedir el padre. Para vaciar un contenedor entero,{" "}
					<Code>replaceChildren()</Code>.
				</Step>
				<Step number={3} title="¿Cambiarlo por otro? → replaceWith">
					Con el nodo nuevo ya configurado. Si el contenido cambia muchas veces,
					creá el nodo una vez y actualizá su <Code>textContent</Code> en vez de
					reemplazarlo.
				</Step>
			</ol>
			<Callout variant="info" title="Los métodos clásicos siguen vivos">
				<Code>appendChild</Code>, <Code>removeChild</Code> y{" "}
				<Code>replaceChild</Code> funcionan en todos los navegadores y aparecen
				en código viejo y en librerías. Conocelos: no es que estén mal, es que
				los modernos son más cortos y no necesitan el padre.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarea: Lista de Tareas Interactiva</SectionTitle>
			<p className="mb-4">
				El proyecto que une todo el módulo: una lista de tareas que agrega ítems
				nuevos a partir de lo que escribís y, como reto, deja que cada ítem se
				elimine.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá el HTML">
					Copiá la estructura de abajo en <Code>index.html</Code>. Tiene un
					input, un botón y una lista vacía con id <Code>lista-tareas</Code>,
					además de <Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Seleccioná los tres elementos">
					En <Code>main.js</Code>, guardá en variables el input{" "}
					<Code>#nueva-tarea-input</Code>, el botón <Code>#agregar-btn</Code> y
					la lista <Code>#lista-tareas</Code>.
				</Step>
				<Step number={3} title="Escuchá el clic del botón">
					Con <Code>addEventListener(&quot;click&quot;, ...)</Code>. La lógica
					de agregar va dentro de esa función.
				</Step>
				<Step number={4} title="Creá el li y insertalo">
					Leé <Code>input.value</Code>, comprobá que no esté vacío y usá{" "}
					<Code>document.createElement(&quot;li&quot;)</Code> más{" "}
					<Code>lista.append(nuevoLi)</Code>. Después limpiá el campo con{" "}
					<Code>input.value = &quot;&quot;</Code>.
				</Step>
				<Step number={5} title="Verificá con la consola y a ojo">
					Agregá tres tareas y comprobá que aparecen en orden. Después recargá:
					la lista vuelve vacía, porque vive solo en memoria.
				</Step>
				<Step number={6} title="Reto: eliminar una tarea">
					Dentro del clic, creá también un <Code>&lt;button&gt;</Code> con{" "}
					<Code>createElement(&quot;button&quot;)</Code>, agregalo al{" "}
					<Code>li</Code> y dale un listener que ejecute{" "}
					<Code>nuevoLi.remove()</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Lista de Tareas</title>
</head>
<body>
  <h1>Mi Lista de Tareas</h1>

  <div>
    <input type="text" id="nueva-tarea-input" placeholder="Añadir una nueva tarea">
    <button id="agregar-btn">Agregar</button>
  </div>

  <ul id="lista-tareas">
    <!-- Las tareas se añadirán aquí -->
  </ul>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const input = document.querySelector('#nueva-tarea-input');
const boton = document.querySelector('#agregar-btn');
const lista = document.querySelector('#lista-tareas');

boton.addEventListener('click', () => {
  const textoTarea = input.value.trim();

  if (textoTarea === '') {
    return;
  }

  const nuevoLi = document.createElement('li');
  nuevoLi.textContent = textoTarea;

  // Reto: botón de eliminar dentro del propio li
  const botonEliminar = document.createElement('button');
  botonEliminar.textContent = 'Eliminar';
  botonEliminar.addEventListener('click', () => {
    nuevoLi.remove();
  });

  nuevoLi.append(botonEliminar);
  lista.append(nuevoLi);
  input.value = '';
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por qué createElement y no innerHTML">
				Con <Code>innerHTML</Code> podrías pegar un <Code>&lt;li&gt;</Code> como
				string, pero perderías la referencia al nodo: no podrías engancharle el
				listener del reto ni consultar su <Code>textContent</Code> después.
				<Code>createElement</Code> te devuelve el nodo en la mano, y encima
				evita el peligro de interpretar como HTML lo que escribió el usuario.
			</Callout>
		</section>
	</div>
);

export default Lecture30Es;
