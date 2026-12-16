import { Database, FileJson, HardDrive } from "lucide-react";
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
label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.85rem;
  font-weight: 600;
}
input, select {
  width: 100%;
  margin-bottom: 8px;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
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

const demoJsonCss = baseCss;

const demoJsonHtml = `<div class="fila">
  <button id="convertir" type="button">Convertir</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoJsonJs = `const salida = document.querySelector('#salida');

const convertir = () => {
  const usuario = { nombre: 'Elena', tema: 'oscuro', edad: 28 };
  const textoJson = JSON.stringify(usuario);
  const recuperado = JSON.parse(textoJson);

  salida.textContent =
    'objeto.nombre: ' + usuario.nombre + '\\n' +
    'JSON.stringify: ' + textoJson + '\\n' +
    'typeof JSON.stringify: ' + typeof textoJson + '\\n' +
    'JSON.parse(...).tema: ' + recuperado.tema + '\\n' +
    'JSON.parse(...).edad: ' + recuperado.edad;
};

document.querySelector('#convertir').addEventListener('click', convertir);

convertir();`;

const demoGuardarCss = baseCss;

const demoGuardarHtml = `<label for="nombre">Nombre</label>
<input id="nombre" type="text" value="Ana" />
<label for="tema">Tema</label>
<select id="tema">
  <option value="claro">Claro</option>
  <option value="oscuro" selected>Oscuro</option>
</select>
<div class="fila">
  <button id="guardar" type="button">Guardar</button>
  <button id="cargar" type="button">Cargar</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoGuardarJs = `const preferencias = (() => {
  const m = new Map();
  return {
    getItem: (clave) => (m.has(clave) ? m.get(clave) : null),
    setItem: (clave, valor) => { m.set(clave, String(valor)); },
    removeItem: (clave) => { m.delete(clave); },
    clear: () => { m.clear(); }
  };
})();

const salida = document.querySelector('#salida');
const campoNombre = document.querySelector('#nombre');
const campoTema = document.querySelector('#tema');
campoTema.value = 'oscuro';

const guardar = () => {
  const datos = {
    nombre: document.querySelector('#nombre').value,
    tema: document.querySelector('#tema').value
  };
  preferencias.setItem('configUsuario', JSON.stringify(datos));
  salida.textContent = 'Guardado: ' + JSON.stringify(datos);
};

const cargar = () => {
  const texto = preferencias.getItem('configUsuario');
  if (texto === null) {
    salida.textContent = 'No hay configuración guardada.';
    return;
  }
  const datos = JSON.parse(texto);
  document.querySelector('#nombre').value = datos.nombre;
  document.querySelector('#tema').value = datos.tema;
  salida.textContent = 'Cargado: nombre=' + datos.nombre + ', tema=' + datos.tema;
};

document.querySelector('#guardar').addEventListener('click', guardar);
document.querySelector('#cargar').addEventListener('click', cargar);

guardar();
cargar();`;

const demoLimpiarCss = baseCss;

const demoLimpiarHtml = `<form id="form-config">
  <label for="usuario">Usuario</label>
  <input id="usuario" name="usuario" type="text" value="Luna" />
  <button type="submit">Guardar y limpiar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoLimpiarJs = `const preferencias = (() => {
  const m = new Map();
  return {
    getItem: (clave) => (m.has(clave) ? m.get(clave) : null),
    setItem: (clave, valor) => { m.set(clave, String(valor)); },
    removeItem: (clave) => { m.delete(clave); },
    clear: () => { m.clear(); }
  };
})();

const salida = document.querySelector('#salida');
const form = document.querySelector('#form-config');
const limpiar = () => {

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const datos = { usuario: document.querySelector('#usuario').value };
  preferencias.setItem('configUsuario', JSON.stringify(datos));
  const antes = preferencias.getItem('configUsuario');
  preferencias.removeItem('configUsuario');
  const despuesRemove = preferencias.getItem('configUsuario');
  preferencias.setItem('otraClave', 'temporal');
  preferencias.clear();
  const despuesClear = preferencias.getItem('otraClave');
  salida.textContent =
    'antes: ' + antes + '\\n' +
    'después de removeItem: ' + despuesRemove + '\\n' +
    'después de clear: ' + despuesClear;
});

};

limpiar();`;

const Lecture38Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Recordando datos entre visitas</SectionTitle>
			<p className="mb-4">
				Cada vez que recargás la página, las variables de JavaScript vuelven a
				cero. Eso está bien para un cálculo rápido, pero no alcanza cuando
				querés recordar el nombre de quien usa tu sitio, el tema elegido o si
				una configuración ya fue guardada. Para ese problema existe el{" "}
				<strong>almacenamiento del lado del cliente</strong>: datos que viven en
				el navegador y siguen ahí cuando la página se vuelve a abrir.
			</p>
			<p className="mb-4">
				La idea es simple: convertís un dato a texto, lo guardás con una clave,
				y más tarde lo leés y lo convertís de nuevo a un valor de JavaScript. En
				esta conferencia vas a ver el formato <Code>JSON</Code> y la API de{" "}
				<Code>localStorage</Code> para hacer exactamente eso.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<FileJson className="h-5 w-5" aria-hidden />}
					title="JSON"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					Un formato de texto para representar datos. <Code>stringify</Code> lo
					crea y <Code>parse</Code> lo vuelve a convertir.
				</ConceptCard>
				<ConceptCard
					icon={<Database className="h-5 w-5" aria-hidden />}
					title="localStorage"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Un almacén clave-valor del navegador. Guarda texto de forma
					persistente para un mismo sitio.
				</ConceptCard>
				<ConceptCard
					icon={<HardDrive className="h-5 w-5" aria-hidden />}
					title="Preferencias"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					El caso típico: guardar una configuración y cargarla cuando la persona
					vuelve a visitar la página.
				</ConceptCard>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>JSON: texto con forma de dato</SectionTitle>
			<p className="mb-4">
				<strong>JSON</strong> significa <em>JavaScript Object Notation</em>. Es
				un formato de texto para intercambiar datos. Se parece mucho a un objeto
				de JavaScript, pero tiene una regla estricta: las claves van entre
				comillas dobles y los valores solo pueden ser texto, números, booleanos,{" "}
				<Code>null</Code>, arreglos u otros objetos JSON.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Pensá en JSON como una caja de texto">
					Un objeto vive en memoria. JSON es la versión en texto de ese objeto,
					lista para guardarse o enviarse.
				</Step>
				<Step number={2} title="stringify: objeto a texto">
					<Code>JSON.stringify(objeto)</Code> toma un valor de JavaScript y
					devuelve una cadena JSON.
				</Step>
				<Step number={3} title="parse: texto a objeto">
					<Code>JSON.parse(cadena)</Code> hace el camino inverso: recibe una
					cadena JSON válida y devuelve un valor de JavaScript.
				</Step>
				<Step number={4} title="La forma importa">
					Si el texto no es JSON válido, <Code>JSON.parse</Code> lanza un error.
					Por eso conviene guardar datos con <Code>stringify</Code> en lugar de
					armar el texto a mano.
				</Step>
			</ol>
			<Subhead>Demo: convertir un objeto a JSON y volver</Subhead>
			<p className="mb-4">
				La demo crea un objeto, lo convierte a texto JSON y luego recupera sus
				datos con <Code>parse</Code>. Fijate que el resultado de{" "}
				<Code>stringify</Code> es texto, no un objeto.
			</p>
			<LivePreview
				label="Vista previa · JSON.stringify y JSON.parse"
				height={220}
				html={demoJsonHtml}
				css={demoJsonCss}
				js={demoJsonJs}
			/>
			<CodeTabs
				html={demoJsonHtml}
				css={demoJsonCss}
				js={demoJsonJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Guardá objetos, no piezas sueltas">
				Si tenés nombre, tema y edad, guardalos juntos en un solo objeto. Un
				objeto con claves claras es más fácil de leer, ampliar y corregir que
				tres valores separados sin relación.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>La API de localStorage</SectionTitle>
			<p className="mb-4">
				<Code>localStorage</Code> es un objeto del navegador que guarda pares
				clave-valor. La clave identifica el dato y el valor es siempre una
				cadena de texto. Los datos quedan disponibles para el mismo origen y no
				vencen solos.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>Qué hace</th>
							<th className={tableHead}>Qué devuelve</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>setItem(clave, valor)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Guarda o reemplaza el valor asociado a la clave.
							</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>getItem(clave)</Code>
							</td>
							<td className="px-4 py-3 align-top">Lee el valor guardado.</td>
							<td className="px-4 py-3 align-top">
								La cadena guardada, o <Code>null</Code> si no existe.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>removeItem(clave)</Code>
							</td>
							<td className="px-4 py-3 align-top">Borra solo esa clave.</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>clear()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Borra todas las claves guardadas para ese origen.
							</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Elegí una clave estable">
					La clave es el nombre con el que vas a recuperar el dato. Usá nombres
					claros como <Code>'configUsuario'</Code>.
				</Step>
				<Step number={2} title="Guardá texto">
					<Code>localStorage</Code> guarda cadenas. Si querés guardar un objeto,
					primero usá <Code>JSON.stringify</Code>.
				</Step>
				<Step number={3} title="Leé con cuidado">
					<Code>getItem</Code> puede devolver <Code>null</Code>. Revisalo antes
					de hacer <Code>JSON.parse</Code>.
				</Step>
				<Step number={4} title="Borrá solo lo necesario">
					<Code>removeItem</Code> elimina una clave. <Code>clear()</Code> borra
					todo el almacén del origen.
				</Step>
			</ol>
			<Callout variant="warning" title="Solo texto: el punto que más confunde">
				Si guardás un objeto sin convertirlo, el navegador guarda una cadena
				poco útil como <Code>[object Object]</Code>. La regla práctica es: antes
				de guardar, <Code>JSON.stringify</Code>; después de leer,{" "}
				<Code>JSON.parse</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Guardar y cargar preferencias</SectionTitle>
			<p className="mb-4">
				El flujo completo tiene dos momentos. Al guardar, tomás los valores del
				formulario, armás un objeto y lo persistís como JSON. Al cargar, leés la
				clave, verificás que exista, hacés <Code>JSON.parse</Code> y volvés a
				poner los valores en la interfaz.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Capturá los valores actuales">
					Leé los campos con <Code>value</Code> o con los datos del formulario.
				</Step>
				<Step number={2} title="Armá un objeto">
					Juntá los datos en una estructura con nombres claros, por ejemplo{" "}
					<Code>{`{ nombre, tema }`}</Code>.
				</Step>
				<Step number={3} title="Convertí y guardá">
					Ejecutá{" "}
					<Code>
						preferencias.setItem('configUsuario', JSON.stringify(datos))
					</Code>
					.
				</Step>
				<Step number={4} title="Cargá al iniciar">
					Si <Code>getItem</Code> devuelve texto, parsealo y rellená el
					formulario con esos valores.
				</Step>
			</ol>
			<Subhead>Demo: guardar y recuperar una preferencia</Subhead>
			<p className="mb-4">
				Esta demo usa un store en memoria con la misma API que{" "}
				<Code>localStorage</Code>. Al guardar, convierte el objeto a JSON. Al
				cargar, lee la clave y vuelve a mostrar los datos.
			</p>
			<LivePreview
				label="Vista previa · guardar y cargar preferencias"
				height={300}
				html={demoGuardarHtml}
				css={demoGuardarCss}
				js={demoGuardarJs}
			/>
			<CodeTabs
				html={demoGuardarHtml}
				css={demoGuardarCss}
				js={demoGuardarJs}
				defaultTab="js"
			/>
			<Callout
				variant="info"
				title="Por qué la preview usa un store en memoria"
			>
				Esta vista previa corre en un <Code>iframe</Code> con{" "}
				<Code>sandbox="allow-scripts"</Code> y origen opaco. En ese contexto,{" "}
				<Code>window.localStorage</Code> lanza <Code>SecurityError</Code>. Por
				eso la demo define <Code>preferencias</Code>, un objeto en memoria con
				la misma API (<Code>getItem</Code>, <Code>setItem</Code>,{" "}
				<Code>removeItem</Code>, <Code>clear</Code>). En una página real
				reemplazás <Code>preferencias</Code> por{" "}
				<Code>window.localStorage</Code> y el flujo es el mismo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Límites, errores y limpieza</SectionTitle>
			<p className="mb-4">
				<Code>localStorage</Code> es útil, pero no es una base de datos
				completa. Conviene conocer sus límites para usarlo en el lugar correcto.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Solo guarda texto">
					Los números, booleanos y objetos se guardan como cadena. Por eso el
					par JSON + parse es parte del flujo normal.
				</Step>
				<Step number={2} title="Tiene cuota">
					El espacio no es infinito. Cada navegador define un límite y guardar
					datos grandes puede fallar.
				</Step>
				<Step number={3} title="Puede lanzar errores">
					Además de la cuota, el acceso puede fallar por políticas del navegador
					o por contextos restringidos. En código real conviene envolver la
					lectura y escritura con manejo de errores.
				</Step>
				<Step number={4} title="No es para secretos">
					Los datos quedan en el navegador. No guardes contraseñas, tokens
					sensibles ni información que no debería vivir en el dispositivo.
				</Step>
			</ol>
			<Subhead>Demo: guardar, eliminar una clave y limpiar todo</Subhead>
			<p className="mb-4">
				Esta demo guarda una configuración, la lee, usa <Code>removeItem</Code>{" "}
				para borrar una clave puntual y luego <Code>clear</Code> para vaciar el
				store. Observá que después de borrar, <Code>getItem</Code> devuelve{" "}
				<Code>null</Code>.
			</p>
			<LivePreview
				label="Vista previa · removeItem y clear"
				height={260}
				html={demoLimpiarHtml}
				css={demoLimpiarCss}
				js={demoLimpiarJs}
			/>
			<CodeTabs
				html={demoLimpiarHtml}
				css={demoLimpiarCss}
				js={demoLimpiarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="removeItem no es lo mismo que clear">
				<Code>removeItem('configUsuario')</Code> borra una clave.{" "}
				<Code>clear()</Code> borra todas las claves del origen. Usá{" "}
				<Code>clear()</Code> solo cuando realmente querés vaciar todo.
			</Callout>
			<Callout variant="tip" title="En una página real es window.localStorage">
				Las demos usan <Code>preferencias</Code> para funcionar dentro del
				iframe aislado del preview. En tu proyecto real, usá{" "}
				<Code>window.localStorage</Code> con los mismos métodos:{" "}
				<Code>getItem</Code>, <Code>setItem</Code>, <Code>removeItem</Code> y{" "}
				<Code>clear</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Guardando las Preferencias del Usuario
			</SectionTitle>
			<p className="mb-4">
				Vamos a crear un pequeño formulario de configuración que guarde las
				preferencias del usuario en <Code>localStorage</Code> y las cargue cada
				vez que se visita la página.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá el formulario">
					Prepará un HTML con un campo de nombre de usuario, un selector de tema
					y un botón para guardar.
				</Step>
				<Step number={2} title="Guardá al enviar">
					Escuchá el evento <Code>submit</Code>, prevení el comportamiento por
					defecto, armá un objeto con los valores y guardalo como JSON en{" "}
					<Code>localStorage</Code> con la clave <Code>'configUsuario'</Code>.
				</Step>
				<Step number={3} title="Mostrá la confirmación">
					Después de guardar, mostrá un <Code>alert</Code> que diga
					&quot;Configuración guardada&quot;.
				</Step>
				<Step number={4} title="Cargá al iniciar">
					Al cargar el script, leé <Code>'configUsuario'</Code> desde{" "}
					<Code>localStorage</Code>. Si existe, parsealo y rellená los campos
					del formulario.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="es">
<head><title>Configuración</title></head>
<body>
  <h1>Configuración</h1>
  <form id="config-form">
    <label for="username">Nombre de Usuario:</label>
    <input type="text" id="username" name="username">
    <br><br>
    <label for="theme">Tema:</label>
    <select id="theme" name="theme">
      <option value="claro">Claro</option>
      <option value="oscuro">Oscuro</option>
    </select>
    <br><br>
    <button type="submit">Guardar</button>
  </form>
  <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const form = document.querySelector('#config-form');
const nombre = document.querySelector('#username');
const tema = document.querySelector('#theme');

const guardada = localStorage.getItem('configUsuario');
if (guardada !== null) {
  const config = JSON.parse(guardada);
  nombre.value = config.nombre;
  tema.value = config.tema;
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const config = { nombre: nombre.value, tema: tema.value };
  localStorage.setItem('configUsuario', JSON.stringify(config));
  alert('Configuración guardada');
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Probalo recargando la página">
				Guardá una preferencia, recargá y confirmá que el formulario aparece
				completo. Ese es el signo de que <Code>getItem</Code> y{" "}
				<Code>JSON.parse</Code> hicieron su trabajo.
			</Callout>
		</section>
	</div>
);

export default Lecture38Es;
