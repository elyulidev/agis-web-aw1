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

const baseCss = `form {
  display: grid;
  gap: 8px;
  max-width: 320px;
}
label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input, select {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
}
button {
  justify-self: start;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.salida {
  margin: 10px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoSubmitCss = baseCss;

const demoSubmitHtml = `<form id="formulario">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@correo.com" />
  <button type="submit">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoSubmitJs = `const formulario = document.querySelector('#formulario');
const salida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const datos = new FormData(formulario);
  const nombre = datos.get('nombre') || document.querySelector('#nombre').value;
  const email = datos.get('email') || document.querySelector('#email').value;
  const objeto = { nombre: nombre, email: email };
  salida.textContent = 'submit capturado\\n' + JSON.stringify(objeto);
});`;

const demoGetCss = baseCss;

const demoGetHtml = `<form id="formulario">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@correo.com" />
  <label for="password">Contraseña</label>
  <input id="password" name="password" type="password" value="secreta123" />
  <button type="submit">Leer campos</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoGetJs = `const formulario = document.querySelector('#formulario');
const salida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const datos = new FormData(formulario);
  const nombre = datos.get('nombre') || document.querySelector('#nombre').value;
  const email = datos.get('email') || document.querySelector('#email').value;
  const tienePassword = datos.has('password') || document.querySelector('#password') !== null;
  const tieneTelefono = datos.has('telefono');

  salida.textContent =
    'nombre: ' + nombre + '\\n' +
    'email: ' + email + '\\n' +
    'has("password"): ' + tienePassword + '\\n' +
    'has("telefono"): ' + tieneTelefono;
});`;

const demoValueCss = `form {
  display: grid;
  gap: 8px;
  max-width: 320px;
}
label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input[type="text"], input[type="email"] {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
}
.fila-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
}
button {
  justify-self: start;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.salida {
  margin: 10px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoValueHtml = `<form id="formulario">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" value="Ana" />
  <label class="fila-check">
    <input id="terminos" name="terminos" type="checkbox" checked />
    Acepto los términos
  </label>
  <button type="submit">Validar y enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoValueJs = `const formulario = document.querySelector('#formulario');
const nombre = document.querySelector('#nombre');
const terminos = document.querySelector('#terminos');
const salida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const valorNombre = nombre.value;
  const acepto = terminos.checked ?? terminos.hasAttribute('checked');

  if (!acepto) {
    salida.textContent =
      'nombre (por id): ' + valorNombre + '\\n' +
      'terminos.checked: ' + acepto + '\\n' +
      'Debés aceptar los términos antes de seguir.';
    return;
  }

  salida.textContent =
    'nombre (por id): ' + valorNombre + '\\n' +
    'terminos.checked: ' + acepto + '\\n' +
    'Formulario listo para enviarse.';
});`;

const Lecture35Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>De la estructura a la acción</SectionTitle>
			<p className="mb-4">
				Un formulario HTML ya sabe pedir datos, pero por sí solo solo recarga la
				página. En esta conferencia le vas a dar vida: vas a interceptar el
				envío, leer lo que escribió la persona y decidir qué hacer con esa
				información usando JavaScript.
			</p>
			<p className="mb-4">
				La idea clave es simple: el formulario sigue siendo la fuente de la
				verdad, y vos agregás una capa de comportamiento encima. Con tres piezas{" "}
				(<Code>submit</Code>, <Code>preventDefault()</Code> y{" "}
				<Code>FormData</Code>) podés capturar datos sin pelearte con cada campo
				por separado.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<span aria-hidden>1</span>}
					title="submit"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					El evento se dispara en el <Code>&lt;form&gt;</Code> cuando la persona
					envía. Es el punto de entrada.
				</ConceptCard>
				<ConceptCard
					icon={<span aria-hidden>2</span>}
					title="preventDefault()"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Frena la recarga automática para que puedas procesar los datos con tu
					propio código.
				</ConceptCard>
				<ConceptCard
					icon={<span aria-hidden>3</span>}
					title="FormData + name"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>FormData</Code> lee los campos por su atributo <Code>name</Code>{" "}
					y te entrega pares clave/valor listos para usar.
				</ConceptCard>
			</div>
			<ol className="mt-6 flex flex-col gap-3">
				<Step number={1} title="Pensá en el formulario como una unidad">
					Escuchá el <Code>submit</Code> en el <Code>&lt;form&gt;</Code>, no en
					el botón. Así también capturás el envío con Enter.
				</Step>
				<Step number={2} title="Dale identidad a cada campo">
					El <Code>id</Code> conecta el <Code>label</Code> con el control. El{" "}
					<Code>name</Code> es la clave con la que el dato viaja y con la que{" "}
					<Code>FormData</Code> lo lee.
				</Step>
			</ol>
			<Callout variant="info" title="id y name no son lo mismo">
				<Code>id</Code> identifica un elemento único en la página (para el
				label, CSS o <Code>querySelector</Code>). <Code>name</Code> nombra el
				dato que se envía. En formularios casi siempre necesitás los dos.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>El evento submit y preventDefault()</SectionTitle>
			<p className="mb-4">
				Cuando alguien hace clic en un botón de tipo <Code>submit</Code> o
				presiona Enter dentro de un campo, el navegador dispara el evento{" "}
				<Code>submit</Code> sobre el formulario. El comportamiento por defecto
				es enviar los datos y recargar la página. Si querés manejarlo vos, tenés
				que frenarlo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Seleccioná el formulario">
					Usá <Code>document.querySelector</Code> con el <Code>id</Code> del
					formulario. Guardalo en una constante.
				</Step>
				<Step number={2} title="Escuchá submit">
					Registrá un <Code>addEventListener('submit', ...)</Code> sobre el
					formulario. El callback recibe el objeto <Code>event</Code>.
				</Step>
				<Step number={3} title="Frená la recarga">
					Llamá a <Code>event.preventDefault()</Code> como primer paso dentro
					del callback. Sin esto, la página se recarga y perdés el estado.
				</Step>
				<Step number={4} title="Escribí tu lógica">
					Después del <Code>preventDefault()</Code> ya podés leer campos,
					mostrar mensajes o enviar los datos a mano.
				</Step>
				<Step number={5} title="Probá el flujo completo">
					Completá el formulario, enviá y confirmá que el mensaje aparece en la
					salida sin recargar la página.
				</Step>
			</ol>
			<Subhead>Demo: interceptar el envío</Subhead>
			<p className="mb-4">
				Este formulario tiene nombre y email. Al enviarlo, el{" "}
				<Code>submit</Code> se captura, se llama a <Code>preventDefault()</Code>{" "}
				y los datos se muestran sin recargar la página.
			</p>
			<LivePreview
				label="Vista previa · submit + preventDefault"
				height={260}
				html={demoSubmitHtml}
				css={demoSubmitCss}
				js={demoSubmitJs}
			/>
			<CodeTabs
				html={demoSubmitHtml}
				css={demoSubmitCss}
				js={demoSubmitJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Escuchá el form, no el botón">
				Si escuchás el <Code>click</Code> del botón, te perdés los envíos por
				teclado. El evento correcto es <Code>submit</Code> en el{" "}
				<Code>&lt;form&gt;</Code>.
			</Callout>
			<Callout variant="info" title="Enter también dispara submit">
				Cuando el foco está en un campo de texto y presionás Enter, el navegador
				intenta enviar el formulario. Por eso manejar <Code>submit</Code> cubre
				más casos que manejar un click.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Capturando datos con FormData</SectionTitle>
			<p className="mb-4">
				Podrías leer cada campo con su propio <Code>querySelector</Code>, pero
				eso no escala. <Code>FormData</Code> es una API del navegador que junta
				todos los campos del formulario en pares clave/valor usando el atributo{" "}
				<Code>name</Code> de cada control.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá la instancia">
					Dentro del handler, hacé{" "}
					<Code>const datos = new FormData(formulario)</Code>. Le pasás el
					formulario completo.
				</Step>
				<Step number={2} title="Leé un campo puntual">
					<Code>datos.get('nombre')</Code> devuelve el valor del campo cuyo{" "}
					<Code>name</Code> es <Code>nombre</Code>. Si no existe, devuelve{" "}
					<Code>null</Code>.
				</Step>
				<Step number={3} title="Preguntá si existe">
					<Code>datos.has('password')</Code> responde <Code>true</Code> o{" "}
					<Code>false</Code>. Sirve para confirmar que un campo está presente.
				</Step>
				<Step number={4} title="Convertí a objeto cuando te convenga">
					<Code>Object.fromEntries(datos)</Code> arma un objeto plano con todas
					las claves y valores. Es cómodo para inspeccionar o enviar.
				</Step>
				<Step number={5} title="Iterá cuando necesitás todas las claves">
					Con <Code>for (const [clave, valor] of datos.entries())</Code> podés
					recorrer cada par y mostrarlo o validarlo.
				</Step>
			</ol>
			<Subhead>Demo: leer campos con get y has</Subhead>
			<p className="mb-4">
				Acá usamos <Code>get()</Code> para leer nombre y email, y{" "}
				<Code>has()</Code> para chequear si existe <Code>password</Code> y un
				campo inventado.
			</p>
			<LivePreview
				label="Vista previa · FormData.get y FormData.has"
				height={290}
				html={demoGetHtml}
				css={demoGetCss}
				js={demoGetJs}
			/>
			<CodeTabs
				html={demoGetHtml}
				css={demoGetCss}
				js={demoGetJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="La clave es el name">
				Si un campo no tiene <Code>name</Code>, <Code>FormData</Code> lo ignora.
				Antes de depurar JavaScript, revisá que cada control tenga su{" "}
				<Code>name</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Acceso a campos específicos</SectionTitle>
			<p className="mb-4">
				<Code>FormData</Code> es genial para recopilar todo de una, pero a veces
				necesitás leer un campo puntual para tomar una decisión. Ahí vas directo
				al elemento y usás la propiedad correcta según el tipo de control.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Texto, email, password: .value">
					La propiedad <Code>value</Code> te da el contenido actual del campo
					como string.
				</Step>
				<Step number={2} title="Checkbox: .checked">
					Para una casilla no importa el valor, importa si está marcada.{" "}
					<Code>checked</Code> devuelve <Code>true</Code> o <Code>false</Code>.
				</Step>
				<Step number={3} title="Select: .value">
					En un <Code>&lt;select&gt;</Code>, <Code>value</Code> te da el{" "}
					<Code>value</Code> del <Code>&lt;option&gt;</Code> elegido.
				</Step>
				<Step number={4} title="Combiná con validaciones simples">
					Podés leer <Code>checked</Code>, cortar el envío con{" "}
					<Code>return</Code> y mostrar un mensaje claro en la pantalla.
				</Step>
				<Step number={5} title="Mostrá el resultado en la interfaz">
					En lugar de depender de la consola, escribí la salida en un elemento
					con clase <Code>salida</Code> para que la persona vea el resultado.
				</Step>
			</ol>
			<Subhead>Demo: leer value y checked antes de enviar</Subhead>
			<p className="mb-4">
				Este ejemplo toma el nombre por <Code>id</Code>, verifica la casilla de
				términos y solo muestra el mensaje de éxito si la casilla está marcada.
			</p>
			<LivePreview
				label="Vista previa · value y checked"
				height={260}
				html={demoValueHtml}
				css={demoValueCss}
				js={demoValueJs}
			/>
			<CodeTabs
				html={demoValueHtml}
				css={demoValueCss}
				js={demoValueJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="No confundas value con checked">
				Un checkbox siempre puede tener <Code>value</Code>, incluso desmarcado.
				La pregunta correcta para una casilla es <Code>checked</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Qué usar en cada caso</SectionTitle>
			<p className="mb-4">
				No hay una sola herramienta: elegí según lo que necesitás hacer. Esta
				tabla te sirve como referencia rápida cuando estés armando un
				formulario.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Herramienta</th>
							<th className={tableHead}>Qué devuelve / hace</th>
							<th className={tableHead}>Cuándo conviene</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>event.preventDefault()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Cancela la recarga por defecto
							</td>
							<td className="px-4 py-3 align-top">
								Siempre que manejes el envío con JS
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>new FormData(form)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Colección clave/valor por <Code>name</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Capturar todo el formulario de una vez
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>datos.get('campo')</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Valor de un campo o <Code>null</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Leer un dato puntual por nombre
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>datos.has('campo')</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>true</Code> / <Code>false</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Confirmar que el campo existe
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>Object.fromEntries(datos)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Objeto plano con todos los campos
							</td>
							<td className="px-4 py-3 align-top">
								Inspeccionar o preparar un envío
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>input.value</Code> / <Code>input.checked</Code>
							</td>
							<td className="px-4 py-3 align-top">Estado actual del control</td>
							<td className="px-4 py-3 align-top">
								Validar o decidir antes de enviar
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="¿Muchos campos? Usá FormData">
					Si necesitás todos los datos, crear <Code>FormData</Code> es más claro
					que leer campo por campo.
				</Step>
				<Step number={2} title="¿Una decisión puntual? Usá el elemento">
					Para habilitar un botón o frenar el envío por una casilla, leer{" "}
					<Code>checked</Code> directo es lo más simple.
				</Step>
				<Step number={3} title="¿Vas a enviar a un servicio? Armá un objeto">
					Convertí con <Code>Object.fromEntries</Code> y ya tenés una estructura
					fácil de revisar y reutilizar.
				</Step>
			</ol>
			<Callout
				variant="tip"
				title="Primero capturá, después validá, después enviá"
			>
				Este orden te salva dolores de cabeza: primero confirmás que leés bien
				los datos, después agregás reglas y recién al final pensás en el envío
				real.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Formulario de Registro Básico
			</SectionTitle>
			<p className="mb-4">
				Vamos a construir un formulario de registro y a capturar todos sus datos
				usando <code>FormData</code>.
			</p>
			<p>
				1. Crea un archivo HTML con un formulario que incluya los siguientes
				campos.{" "}
				<strong>
					No olvides el `label` para cada campo y los atributos `id` y `name`.
				</strong>
			</p>
			<ul className="list-disc list-inside space-y-2 pl-4 mb-4">
				<li>
					Nombre Completo (<code>type="text"</code>,{" "}
					<code>name="nombreCompleto"</code>)
				</li>
				<li>
					Correo Electrónico (<code>type="email"</code>,{" "}
					<code>name="email"</code>)
				</li>
				<li>
					Contraseña (<code>type="password"</code>,{" "}
					<code>name="contrasena"</code>)
				</li>
				<li>
					País (un <code>&lt;select&gt;</code> con al menos 3 opciones,{" "}
					<code>name="pais"</code>)
				</li>
				<li>
					Casilla para "Acepto los términos y condiciones" (
					<code>type="checkbox"</code>, <code>name="aceptaTerminos"</code>)
				</li>
				<li>Un botón de envío.</li>
			</ul>
			<p>2. En tu script de JavaScript:</p>
			<ol className="list-decimal list-inside space-y-2 pl-4 mb-4">
				<li>Selecciona el formulario.</li>
				<li>
					Añade un listener para el evento <code>submit</code>.
				</li>
				<li>Dentro del listener, previene el comportamiento por defecto.</li>
				<li>
					Crea una instancia de <code>FormData</code> a partir del formulario.
				</li>
				<li>
					Usa un bucle <code>for...of</code> para recorrer los datos y
					mostrarlos en la consola.
				</li>
				<li>
					<strong>Reto (Opcional):</strong> Antes de crear el{" "}
					<code>FormData</code>, accede directamente a la casilla de términos y
					condiciones. Si no está marcada (<code>.checked</code> es{" "}
					<code>false</code>), muestra un <code>alert</code> que diga "Debes
					aceptar los términos y condiciones" y detén la ejecución de la función
					(con <code>return;</code>).
				</li>
			</ol>
		</section>
	</div>
);

export default Lecture35Es;
