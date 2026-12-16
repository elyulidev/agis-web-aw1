import { Globe, Send, ShieldAlert } from "lucide-react";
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

const baseCss = `label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input, textarea {
  width: 100%;
  margin-bottom: 8px;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
  font-size: 0.85rem;
  background-color: #ffffff;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 8px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.grupo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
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

const demoFormDataCss = baseCss;

const demoFormDataHtml = `<form id="form-contacto" class="grupo">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@ejemplo.com" />
  <label for="mensaje">Mensaje</label>
  <textarea id="mensaje" name="mensaje" rows="2">Hola, quiero más info.</textarea>
  <button id="ver-body" type="button">Ver body</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoFormDataJs = `const form = document.querySelector('#form-contacto');
const formObject = {
  entries: () => {
    const pares = [];
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name) pares.push([campo.name, campo.value]);
    });
    return pares[Symbol.iterator]();
  },
  forEach: (fn) => {
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name) fn(campo.value, campo.name);
    });
  },
  get: (clave) => {
    let valor = null;
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name === clave) valor = campo.value;
    });
    return valor;
  }
};
const salida = document.querySelector('#salida');

const mostrarBody = () => {
  const formData = Object.fromEntries(formObject.entries());
  const objeto = formData;
  salida.textContent = 'Campos del FormData:' + '\\n' + JSON.stringify(objeto);
};

document.querySelector('#ver-body').addEventListener('click', mostrarBody);

mostrarBody();`;

const demoFetchCss = baseCss;

const demoFetchHtml = `<div class="grupo">
  <p style="margin:0 0 8px;font-size:0.85rem;">Probá una URL de éxito y una que contiene "fallo".</p>
  <button id="probar" type="button">Probar envío</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoFetchJs = `const fetch = (url) => {
  const ok = String(url).indexOf('fallo') === -1;
  const response = {
    ok: ok,
    status: ok ? 200 : 400,
    json: () => {
      const data = ok ? { ok: true, mensaje: 'Recibido' } : { ok: false, mensaje: 'Error' };
      return { then: (fn) => fn(data) };
    }
  };
  return { then: (fn) => fn(response) };
};

const salida = document.querySelector('#salida');

const pedir = (url) => {
  fetch(url).then((response) => {
    const linea = 'url: ' + url + '\\n' + 'ok: ' + response.ok + ' | status: ' + response.status;
    salida.textContent = salida.textContent + linea + '\\n';
  });
};

const probar = () => {
  salida.textContent = '';
  pedir('https://formspree.io/f/mi-formulario');
  pedir('https://formspree.io/f/fallo-demo');
};

document.querySelector('#probar').addEventListener('click', probar);

probar();`;

const demoSubmitCss = baseCss;

const demoSubmitHtml = `<form id="contact-form" class="grupo">
  <label for="email">Tu email</label>
  <input id="email" name="email" type="email" value="ana@ejemplo.com" required />
  <label for="mensaje">Mensaje</label>
  <textarea id="mensaje" name="mensaje" rows="2" required>Hola desde el formulario.</textarea>
  <p style="margin:0 0 8px;font-size:0.75rem;color:#6b7280;">Tip: escribí "fallo" en el email para ver el error.</p>
  <button type="submit">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoSubmitJs = `const fetch = (url) => {
  const ok = String(url).indexOf('fallo') === -1;
  const response = {
    ok: ok,
    status: ok ? 200 : 400,
    json: () => {
      const data = ok ? { ok: true, mensaje: 'Recibido' } : { ok: false, mensaje: 'Error' };
      return { then: (fn) => fn(data) };
    }
  };
  return { then: (fn) => fn(response) };
};

const form = document.querySelector('#contact-form');
const salida = document.querySelector('#salida');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const email = String(data.get('email') || '');
  const endpoint = email.indexOf('fallo') > -1 ? 'https://formspree.io/f/fallo' : 'https://formspree.io/f/mi-formulario';
  salida.textContent = 'Enviando...';

  fetch(endpoint).then((response) => {
    if (response.ok) {
      salida.textContent = '¡Gracias por tu mensaje!';
      form.reset();
    } else {
      salida.textContent = 'Oops! Hubo un problema al enviar tu formulario.';
    }
  });
});

salida.textContent = 'Completá el formulario y presioná Enviar.';`;

const Lecture37Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				¿Qué es una API y por qué tu formulario la necesita?
			</SectionTitle>
			<p className="mb-4">
				Tus formularios ya capturan y validan datos. El siguiente paso es
				enviarlos a algún lugar: un servicio de correo, una base de datos o una
				aplicación. Ahí entra una <strong>API</strong> (Interfaz de Programación
				de Aplicaciones): un punto de contacto que recibe un pedido y devuelve
				una respuesta.
			</p>
			<p className="mb-4">
				La idea es simple: tu página (front-end) no entra directo al servidor.
				Le manda un mensaje con datos a una URL, y el servicio responde si lo
				recibió bien o si hubo un problema. Esa conversación es el contrato que
				vamos a practicar.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Globe className="h-5 w-5" aria-hidden />}
					title="API"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Una URL con reglas claras: qué datos acepta, cómo los recibe y qué
					respuesta devuelve.
				</ConceptCard>
				<ConceptCard
					icon={<Send className="h-5 w-5" aria-hidden />}
					title="Request"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					El pedido que sale de tu formulario. Lleva método, dirección y un body
					con los datos.
				</ConceptCard>
				<ConceptCard
					icon={<ShieldAlert className="h-5 w-5" aria-hidden />}
					title="Response"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					La respuesta del servicio. Tu interfaz decide qué mostrar según si
					salió bien o mal.
				</ConceptCard>
			</div>
			<Subhead>El contrato en cuatro partes</Subhead>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Endpoint">
					Es la URL del servicio. En Formspree se parece a{" "}
					<Code>https://formspree.io/f/xxxxxxx</Code>.
				</Step>
				<Step number={2} title="Método">
					Para enviar datos de un formulario se usa <Code>POST</Code>. Estás
					pidiendo al servicio que reciba algo nuevo.
				</Step>
				<Step number={3} title="Body">
					Es el contenido del pedido. Acá van los campos del formulario, por
					ejemplo dentro de un <Code>FormData</Code>.
				</Step>
				<Step number={4} title="Estado">
					La respuesta indica si salió bien (<Code>ok</Code>, status 200) o si
					hubo un problema (por ejemplo 400). Tu UI tiene que reaccionar a ambos
					casos.
				</Step>
			</ol>
			<Callout variant="info" title="Front-end y servicio">
				El front-end arma el pedido y muestra el resultado. El servicio recibe,
				procesa y responde. Separar estos roles te permite cambiar uno sin
				reescribir el otro.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>FormData</Code>: el paquete listo para enviar
			</SectionTitle>
			<p className="mb-4">
				Antes de enviar, necesitás empaquetar los datos. <Code>FormData</Code>{" "}
				lee los campos de un formulario usando sus atributos <Code>name</Code> y
				los deja listos para viajar en el body del pedido.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Creá el objeto">
					<Code>const formData = new FormData(form)</Code> toma el formulario y
					recolecta sus campos.
				</Step>
				<Step number={2} title="Los name son la clave">
					Cada campo viaja con su <Code>name</Code>. Si un input no tiene{" "}
					<Code>name</Code>, no entra en el paquete.
				</Step>
				<Step number={3} title="Inspeccioná el contenido">
					Con <Code>Object.fromEntries(formData)</Code> podés ver un objeto
					plano y confirmar qué se va a enviar.
				</Step>
				<Step number={4} title="El body viaja aparte">
					El body no es la URL. La URL dice a dónde va el pedido; el body lleva
					los datos.
				</Step>
			</ol>
			<Subhead>Demo: ver el body antes de enviarlo</Subhead>
			<p className="mb-4">
				Esta demo arma el <Code>FormData</Code> y muestra su contenido en la
				salida. Así comprobás el paquete antes de tocar ningún servicio.
			</p>
			<LivePreview
				label="Vista previa · FormData y Object.fromEntries"
				height={320}
				html={demoFormDataHtml}
				css={demoFormDataCss}
				js={demoFormDataJs}
			/>
			<CodeTabs
				html={demoFormDataHtml}
				css={demoFormDataCss}
				js={demoFormDataJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Mirar antes de enviar">
				Cuando algo falla, el primer chequeo es ver qué datos estás enviando. Un{" "}
				<Code>name</Code> mal escrito o un campo vacío se detecta acá.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>fetch</Code> a nivel contrato: enviar y leer la respuesta
			</SectionTitle>
			<p className="mb-4">
				<Code>fetch</Code> es la herramienta del navegador para hacer el pedido.
				Acá la usamos como una caja negra: le das una URL y opciones, y después
				leés la respuesta. La mecánica completa de Promises y{" "}
				<Code>async/await</Code> la vas a ver en las conferencias 39-42 del
				módulo 10.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Decí a dónde y cómo">
					Pasás la URL del endpoint y un objeto con <Code>method: 'POST'</Code>{" "}
					y <Code>body</Code>.
				</Step>
				<Step number={2} title="Recibí la respuesta">
					Usamos <Code>.then(response =&gt; ...)</Code> como herramienta opaca:
					"cuando llegue la respuesta, ejecutá esto". No hace falta entender
					Promises ahora.
				</Step>
				<Step number={3} title="Revisá ok y status">
					<Code>response.ok</Code> y <Code>response.status</Code> te dicen si el
					servicio aceptó el pedido.
				</Step>
				<Step number={4} title="Decidí qué mostrar">
					El código de UI muestra éxito o error. La respuesta manda; la interfaz
					traduce.
				</Step>
			</ol>
			<Subhead>Demo: respuesta exitosa y respuesta con error</Subhead>
			<p className="mb-4">
				La demo hace dos pedidos a un servicio simulado. La URL con{" "}
				<Code>fallo</Code> devuelve error para que veas los dos caminos.
			</p>
			<LivePreview
				label="Vista previa · ok y status con un servicio simulado"
				height={260}
				html={demoFetchHtml}
				css={demoFetchCss}
				js={demoFetchJs}
			/>
			<CodeTabs
				html={demoFetchHtml}
				css={demoFetchCss}
				js={demoFetchJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Preview sin red: servicio simulado">
				No hay endpoint real ni red en este preview. El <Code>fetch</Code> de la
				demo está definido dentro del propio JavaScript y responde de forma
				determinista (una URL con <Code>fallo</Code> devuelve error). En un
				proyecto real usás tu endpoint de Formspree y el <Code>fetch</Code> del
				navegador.
			</Callout>
			<Callout variant="info" title="Límite de esta conferencia">
				Acá solo vemos el contrato: enviar datos y reaccionar al resultado. No
				vamos a estudiar Promises, <Code>async/await</Code> ni la API completa
				de <Code>fetch</Code>; eso llega en las conferencias 39-42 del módulo
				10.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Conectar el submit con el servicio</SectionTitle>
			<p className="mb-4">
				Ahora unimos todo: escuchás <Code>submit</Code>, frenás el envío por
				defecto, armás el <Code>FormData</Code> y llamás al servicio. Según la
				respuesta, mostrás un mensaje y decidís si limpiar el formulario.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Escuchá el submit">
					El evento correcto es <Code>submit</Code> del formulario, no el click
					del botón.
				</Step>
				<Step number={2} title="Frená el envío por defecto">
					<Code>event.preventDefault()</Code> evita la recarga y te deja
					controlar el envío con JavaScript.
				</Step>
				<Step number={3} title="Armá y enviá el body">
					Creás el <Code>FormData</Code> y lo pasás como <Code>body</Code> en la
					opción del pedido.
				</Step>
				<Step number={4} title="Mostrá éxito o error">
					Si <Code>response.ok</Code> es verdadero, mostrás un mensaje y podés
					limpiar con <Code>form.reset()</Code>. Si no, mostrás un error y dejás
					los datos para que la persona pueda reintentar.
				</Step>
			</ol>
			<Subhead>Demo: formulario conectado a un servicio simulado</Subhead>
			<p className="mb-4">
				Probá el envío normal y también escribí <Code>fallo</Code> en el email
				para forzar la respuesta de error.
			</p>
			<LivePreview
				label="Vista previa · submit, envío y mensaje de estado"
				height={360}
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
			<Callout variant="tip" title="El mensaje va en la UI">
				No dejes al usuario sin respuesta. Un texto de estado visible vale más
				que un <Code>console.log</Code> que nadie ve.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Seguridad y buenas prácticas</SectionTitle>
			<p className="mb-4">
				Conectar un formulario con un servicio también implica decidir qué datos
				exponés. El front-end es público: todo lo que escribís en el navegador
				puede ser leído por quien visita la página.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Dato o práctica</th>
							<th className={tableHead}>¿Va en el front-end?</th>
							<th className={tableHead}>Por qué</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								Endpoint público de Formspree
							</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">
								Es la URL pensada para recibir el formulario.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								Campos que completa la persona
							</td>
							<td className="px-4 py-3 align-top">Sí</td>
							<td className="px-4 py-3 align-top">
								Son los datos que el usuario decide enviar.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								API key privada o token secreto
							</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">
								Cualquiera podría copiarla y usar tu servicio.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								Contraseña de base de datos
							</td>
							<td className="px-4 py-3 align-top">No</td>
							<td className="px-4 py-3 align-top">
								Expondría datos y permisos que nunca deben ser públicos.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Nunca pongas secretos en el front-end">
					Claves privadas, tokens y contraseñas no van en HTML, JS ni en el
					repositorio público.
				</Step>
				<Step number={2} title="Usá endpoints pensados para el cliente">
					Formspree te da una URL pública para formularios. Ese es el tipo de
					endpoint que sí puede vivir en el front.
				</Step>
				<Step number={3} title="Validá y avisá">
					La validación del cliente mejora la experiencia, pero el servicio
					también debe validar. Y tu UI siempre debe mostrar el resultado.
				</Step>
			</ol>
			<Callout variant="warning" title="Regla de oro">
				Si un dato da acceso a una cuenta, a una base de datos o a cobros, no lo
				pongas en el front-end. El navegador es un lugar público.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				📝 Tarea: Conecta tu Formulario de Contacto
			</SectionTitle>
			<p className="mb-4">
				Es hora de hacer que tu formulario de contacto funcione de verdad.
			</p>
			<ol className="list-decimal list-inside space-y-2 pl-4 mb-4">
				<li>
					Si aún no lo has hecho, ve a <strong>Formspree</strong>, regístrate y
					crea un nuevo endpoint para tu formulario.
				</li>
				<li>
					Toma el formulario de contacto que creaste en lecciones anteriores.
				</li>
				<li>
					Implementa el script de JavaScript que vimos en el ejemplo. Asegúrate
					de:
					<ul className="list-disc list-inside space-y-1 pl-6 my-2">
						<li>
							Seleccionar el formulario y un elemento para mostrar el estado.
						</li>
						<li>
							Añadir el listener para el evento <Code>submit</Code>.
						</li>
						<li>Prevenir el comportamiento por defecto.</li>
						<li>
							Usar <Code>fetch</Code> para enviar los datos a{" "}
							<strong>tu URL de Formspree</strong>.
						</li>
						<li>
							Manejar la respuesta para mostrar un mensaje de éxito o error al
							usuario en el elemento de estado.
						</li>
						<li>
							Si el envío es exitoso, limpia los campos del formulario con el
							método <Code>.reset()</Code>.
						</li>
					</ul>
				</li>
				<li>
					Prueba tu formulario. Rellénalo y envíalo. Deberías recibir un correo
					electrónico con los datos que introdujiste.
				</li>
			</ol>
		</section>
	</div>
);

export default Lecture37Es;
