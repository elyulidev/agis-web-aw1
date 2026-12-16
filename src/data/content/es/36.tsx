import { Code2, Palette, ShieldCheck } from "lucide-react";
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
  padding: 7px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}
input {
  display: block;
  width: 100%;
  margin-bottom: 4px;
  padding: 7px 9px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.85rem;
}
.campo-valido {
  border-color: #16a34a;
}
.campo-invalido {
  border-color: #dc2626;
}
.error {
  min-height: 1em;
  margin: 0 0 8px;
  font-size: 0.7rem;
  color: #dc2626;
}
.salida {
  margin: 8px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const atributosHtml = `<form>
  <label for="usuario">Nombre de usuario (mín. 5 caracteres)</label>
  <input id="usuario" type="text" required minlength="5" />

  <label for="correo">Correo electrónico</label>
  <input id="correo" type="email" required />

  <label for="codigo">Código postal (5 dígitos)</label>
  <input id="codigo" type="text" required pattern="[0-9]{5}" />

  <button type="submit">Enviar</button>
</form>`;

const pseudoCss = `input:valid {
  border-color: #16a34a;
}

input:invalid {
  border-color: #dc2626;
}

input:focus {
  outline: 2px solid #2563eb;
}`;

const demoCorreoHtml = `<label for="correo-demo">Correo electrónico</label>
<input id="correo-demo" type="email" placeholder="nombre@ejemplo.com" />
<pre id="salida-correo" class="salida"></pre>`;

const demoCorreoJs = `const campo = document.querySelector('#correo-demo');
const salida = document.querySelector('#salida-correo');
const formatoCorreo = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

const validar = () => {
  const valor = campo.value.trim();
  const valido = formatoCorreo.test(valor);

  campo.classList.toggle('campo-valido', valido);
  campo.classList.toggle('campo-invalido', !valido);

  salida.textContent =
    'valor: ' + valor + '\\n' +
    'formato de correo: ' + (valido ? 'sí' : 'no') + '\\n' +
    'mensaje: ' +
      (valido
        ? 'Listo, el correo tiene un formato válido.'
        : 'Escribí un correo como nombre@ejemplo.com.');
};

campo.addEventListener('input', validar);
validar();`;

const demoClaveHtml = `<label for="clave-demo">Contraseña</label>
<input id="clave-demo" type="password" placeholder="Mínimo 8 caracteres y un número" />
<pre id="salida-clave" class="salida"></pre>`;

const demoClaveJs = `const campo = document.querySelector('#clave-demo');
const salida = document.querySelector('#salida-clave');

const validar = () => {
  const valor = campo.value;
  const suficiente = valor.length >= 8;
  const conNumero = /\\d/.test(valor);
  const valido = suficiente && conNumero;

  campo.classList.toggle('campo-valido', valido);
  campo.classList.toggle('campo-invalido', !valido);

  const avisos = [];
  if (!suficiente) avisos.push('Usá al menos 8 caracteres.');
  if (!conNumero) avisos.push('Incluí al menos un número.');

  salida.textContent =
    'caracteres: ' + valor.length + '\\n' +
    'longitud >= 8: ' + (suficiente ? 'sí' : 'no') + '\\n' +
    'tiene número: ' + (conNumero ? 'sí' : 'no') + '\\n' +
    'mensaje: ' + (valido ? 'Contraseña válida.' : avisos.join(' '));
};

campo.addEventListener('input', validar);
validar();`;

const demoRegistroHtml = `<form id="registro">
  <label for="nombre">Nombre</label>
  <input id="nombre" type="text" name="nombre" />
  <p id="error-nombre" class="error"></p>

  <label for="correo-registro">Correo electrónico</label>
  <input id="correo-registro" type="email" name="correo" />
  <p id="error-correo" class="error"></p>

  <label for="clave-registro">Contraseña</label>
  <input id="clave-registro" type="password" name="clave" />
  <p id="error-clave" class="error"></p>

  <label for="confirmar-clave">Confirmar contraseña</label>
  <input id="confirmar-clave" type="password" name="confirmar" />
  <p id="error-confirmar" class="error"></p>

  <button type="submit">Registrarme</button>
</form>
<pre id="salida-registro" class="salida"></pre>`;

const demoRegistroJs = `const form = document.querySelector('#registro');
const salida = document.querySelector('#salida-registro');

const campos = {
  nombre: document.querySelector('#nombre'),
  correo: document.querySelector('#correo-registro'),
  clave: document.querySelector('#clave-registro'),
  confirmar: document.querySelector('#confirmar-clave')
};

const avisos = {
  nombre: document.querySelector('#error-nombre'),
  correo: document.querySelector('#error-correo'),
  clave: document.querySelector('#error-clave'),
  confirmar: document.querySelector('#error-confirmar')
};

const formatoCorreo = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

const revisar = (detenido) => {
  const errores = [];

  const marcar = (nombre, valido, mensaje) => {
    campos[nombre].classList.toggle('campo-valido', valido);
    campos[nombre].classList.toggle('campo-invalido', !valido);
    avisos[nombre].textContent = valido ? 'Listo.' : mensaje;
    if (!valido) errores.push(nombre + ': ' + mensaje);
  };

  const nombre = campos.nombre.value.trim();
  marcar('nombre', nombre.length >= 2, 'Escribí al menos 2 caracteres.');

  const correo = campos.correo.value.trim();
  marcar('correo', formatoCorreo.test(correo), 'Usá un correo como nombre@ejemplo.com.');

  const clave = campos.clave.value;
  marcar('clave', clave.length >= 8 && /\\d/.test(clave), 'Mínimo 8 caracteres y un número.');

  const confirmar = campos.confirmar.value;
  marcar('confirmar', confirmar.length > 0 && confirmar === clave, 'Las contraseñas deben coincidir.');

  salida.textContent =
    'estado: ' + (detenido ? 'envío detenido' : 'revisión inicial') + '\\n' +
    'errores: ' + (errores.length ? errores.join(' | ') : 'ninguno') + '\\n' +
    'resultado: ' +
      (errores.length ? 'Corregí los campos marcados.' : 'Formulario listo para enviar.');
};

form.addEventListener('submit', function (event) {
  event.preventDefault();
  revisar(true);
});

revisar(false);`;

const Lecture36Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				La primera línea de defensa: validar en el cliente
			</SectionTitle>
			<p className="mb-4">
				Validar un formulario es comprobar que los datos escritos por el usuario
				están completos y tienen el formato esperado antes de procesarlos. Hecho
				en el navegador, el chequeo ocurre sin esperar al servidor y el feedback
				llega en el momento en que el usuario escribe.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<ShieldCheck className="h-5 w-5" aria-hidden />}
					title="HTML5"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Atributos como <Code>required</Code>, <Code>minlength</Code> y{" "}
					<Code>pattern</Code> activan reglas del navegador sin escribir código.
				</ConceptCard>
				<ConceptCard
					icon={<Palette className="h-5 w-5" aria-hidden />}
					title="CSS"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Las pseudo-clases <Code>:valid</Code> y <Code>:invalid</Code> pintan
					el estado del campo con un borde verde o rojo.
				</ConceptCard>
				<ConceptCard
					icon={<Code2 className="h-5 w-5" aria-hidden />}
					title="JavaScript"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Tus propias reglas: comparar contraseñas y escribir mensajes que se
					entiendan con <Code>textContent</Code>.
				</ConceptCard>
			</div>
			<ol className="mt-6 flex flex-col gap-3">
				<Step number={1} title="Comprobar antes de enviar">
					El navegador puede detener un envío vacío o mal formateado antes de
					que el servidor pierda tiempo con esos datos.
				</Step>
				<Step number={2} title="Mostrar el error cerca del campo">
					Un mensaje junto al campo equivocado se lee y se corrige mucho más
					rápido que un aviso genérico al final del formulario.
				</Step>
				<Step number={3} title="Elegir la capa según la regla">
					Usá HTML5 para lo estándar, CSS para el estado visual y JavaScript
					para lo que el navegador no sabe comparar por su cuenta.
				</Step>
			</ol>
			<Callout variant="warning" title="Feedback no es seguridad">
				La validación del cliente ayuda a la experiencia de usuario,{" "}
				<strong>no es una medida de seguridad</strong>. Cualquier persona puede
				abrir las herramientas del navegador y saltársela. Las mismas reglas{" "}
				<strong>siempre</strong> se repiten en el servidor.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Atributos HTML5 y feedback con CSS</SectionTitle>
			<p className="mb-4">
				Antes de escribir JavaScript, aprovechá lo que el navegador ya sabe
				hacer. Estos cuatro atributos cubren la mayor parte de los formularios
				simples.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="required">
					El campo no puede quedar vacío. Es la comprobación más barata y cubre
					nombre, correo y contraseña.
				</Step>
				<Step number={2} title="minlength">
					Fija la cantidad mínima de caracteres. Para una contraseña,{" "}
					<Code>minlength=&quot;8&quot;</Code> describe la regla en el propio
					HTML.
				</Step>
				<Step number={3} title="type=&quot;email&quot;">
					Además de dibujar un teclado adecuado en móviles, el navegador revisa
					que el valor tenga forma de correo electrónico.
				</Step>
				<Step number={4} title="pattern">
					Recibe una expresión regular. Por ejemplo,{" "}
					<Code>{'pattern="[0-9]{5}"'}</Code> exige exactamente cinco dígitos en
					un código postal.
				</Step>
			</ol>

			<Subhead>Atributos que el navegador entiende</Subhead>
			<p className="mb-4">
				Los atributos van en la etiqueta <Code>&lt;input&gt;</Code>. No hace
				falta ningún <Code>&lt;script&gt;</Code> para que el navegador los
				aplique.
			</p>
			<CodeTabs html={atributosHtml} defaultTab="html" />

			<Subhead>Feedback visual con pseudo-clases</Subhead>
			<p className="mb-4">
				El mismo estado que valida el navegador se puede usar desde CSS.{" "}
				<Code>:valid</Code> y <Code>:invalid</Code> seleccionan el campo según
				su comprobación; <Code>:focus</Code> indica dónde está el cursor.
			</p>
			<CodeTabs css={pseudoCss} defaultTab="css" />

			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Capa</th>
							<th className={tableHead}>Se ejecuta en</th>
							<th className={tableHead}>Aporta</th>
							<th className={tableHead}>Límite</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>HTML5</Code>
							</td>
							<td className="px-4 py-3 align-top">El navegador, sin código</td>
							<td className="px-4 py-3 align-top">
								Reglas estándar de formato
							</td>
							<td className="px-4 py-3 align-top">
								El texto del error depende del navegador
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>CSS</Code>
							</td>
							<td className="px-4 py-3 align-top">El navegador, con estilos</td>
							<td className="px-4 py-3 align-top">Estado visual inmediato</td>
							<td className="px-4 py-3 align-top">
								Colorea, pero no explica qué falló
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>JavaScript</Code>
							</td>
							<td className="px-4 py-3 align-top">Tu propio código</td>
							<td className="px-4 py-3 align-top">
								Reglas propias y mensajes legibles
							</td>
							<td className="px-4 py-3 align-top">
								No reemplaza la validación del servidor
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout
				variant="info"
				title="Por qué las dos primeras capas son snippets"
			>
				La validación nativa y las pseudo-clases no se pueden ejecutar en esta
				vista previa: por eso aparecen como bloques de código. Las demos que
				siguen usan JavaScript simple sobre <Code>input.value</Code>, con el
				resultado escrito en un elemento <Code>.salida</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				Demo: validar el formato del correo con una regex
			</SectionTitle>
			<p className="mb-4">
				La comprobación de formato más común es un correo electrónico. La
				hacemos leyendo <Code>input.value</Code> y aplicando una expresión
				regular simple.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Escuchar el evento input">
					<Code>addEventListener(&quot;input&quot;, validar)</Code> ejecuta la
					comprobación en cada tecla, no solo al enviar.
				</Step>
				<Step number={2} title="Probar con una regex corta">
					<Code>/^[^\s@]+@[^\s@]+\.[^\s@]+$/</Code> exige algo antes de la
					arroba, la arroba y un dominio con punto.
				</Step>
				<Step number={3} title="Escribir el resultado">
					<Code>classList.toggle</Code> cambia el borde y{" "}
					<Code>textContent</Code> imprime el valor revisado y el mensaje.
				</Step>
			</ol>

			<Subhead>Demo: correo válido o correo a corregir</Subhead>
			<p className="mb-4">
				Probá con <Code>hola@ejemplo.com</Code> y después con cualquier texto
				que no tenga arroba. La salida muestra siempre el valor que se revisó.
			</p>
			<LivePreview
				label="Vista previa · regex de correo sobre input.value"
				height={170}
				html={demoCorreoHtml}
				css={baseCss}
				js={demoCorreoJs}
			/>
			<CodeTabs
				html={demoCorreoHtml}
				css={baseCss}
				js={demoCorreoJs}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="Una regex de formato no es toda la especificación"
			>
				Esta expresión resuelve el uso cotidiano y produce un mensaje claro. Un
				correo con casos raros puede pasar o fallar: cuando la exactitud
				importa, la comprobación definitiva vive en el servidor.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Demo: longitud y números en la contraseña
			</SectionTitle>
			<p className="mb-4">
				Una contraseña suele tener varias reglas a la vez. En lugar de un solo
				mensaje de &quot;inválida&quot;, contamos qué condición falta y lo
				decimos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Medir la longitud">
					<Code>valor.length &gt;= 8</Code> es la primera condición. El número
					aparece en la salida para que se vea el cambio.
				</Step>
				<Step number={2} title="Buscar un dígito">
					<Code>/\d/.test(valor)</Code> responde si hay al menos un número en el
					texto escrito.
				</Step>
				<Step number={3} title="Juntar los avisos">
					Un arreglo de mensajes se convierte en texto con{" "}
					<Code>avisos.join(&quot; &quot;)</Code>. Si las dos reglas pasan, el
					mensaje es de éxito.
				</Step>
			</ol>

			<Subhead>Demo: dos reglas, dos mensajes posibles</Subhead>
			<p className="mb-4">
				Escribí una contraseña larga sin números y después una que tenga ambos.
				El borde y la salida cambian en el mismo evento.
			</p>
			<LivePreview
				label="Vista previa · longitud y dígitos con classList"
				height={190}
				html={demoClaveHtml}
				css={baseCss}
				js={demoClaveJs}
			/>
			<CodeTabs
				html={demoClaveHtml}
				css={baseCss}
				js={demoClaveJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Decí qué falta, no solo que está mal">
				&quot;Contraseña inválida&quot; obliga al usuario a adivinar. Separar
				las reglas en <Code>suficiente</Code> y <Code>conNumero</Code> permite
				mostrar exactamente lo que falta y reducir los intentos fallidos.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Demo: errores por campo al enviar</SectionTitle>
			<p className="mb-4">
				El evento <Code>submit</Code> es el momento de revisar el formulario
				completo. Cada campo recibe su mensaje y el envío se detiene si algo
				falla.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Interceptar el envío">
					<Code>event.preventDefault()</Code> evita que la página se recargue
					mientras se revisan las reglas.
				</Step>
				<Step number={2} title="Limpiar y volver a marcar">
					Una misma función quita las clases anteriores y escribe el estado
					nuevo de los cuatro campos.
				</Step>
				<Step number={3} title="Resumir en la salida">
					El <Code>.salida</Code> muestra el estado del envío, la lista de
					errores y el resultado final.
				</Step>
			</ol>

			<Subhead>Demo: nombre, correo, contraseña y confirmación</Subhead>
			<p className="mb-4">
				El botón dispara la revisión. Si los cuatro campos pasan, el resultado
				dice que el formulario está listo; si no, enumera los errores por
				nombre.
			</p>
			<LivePreview
				label="Vista previa · submit con errores por campo"
				height={420}
				html={demoRegistroHtml}
				css={baseCss}
				js={demoRegistroJs}
			/>
			<CodeTabs
				html={demoRegistroHtml}
				css={baseCss}
				js={demoRegistroJs}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="textContent, nunca innerHTML para lo que escribe el usuario"
			>
				Los valores llegan tal cual los escribió la persona. Ponerlos con{" "}
				<Code>textContent</Code> los muestra como texto, aunque contengan{" "}
				<Code>&lt;b&gt;</Code>. Con <Code>innerHTML</Code>, ese mismo contenido
				se interpretaría como HTML.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				📝 Tarea: Mejorando el Formulario de Registro
			</SectionTitle>
			<p className="mb-4">
				Vamos a tomar el formulario de registro de la lección anterior y a
				añadirle varias capas de validación.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Validación HTML5:">
					Haz que los campos de nombre, email y contraseña sean obligatorios (
					<Code>required</Code>). Añade una longitud mínima (
					<Code>minlength</Code>) de 8 caracteres al campo de la contraseña.
				</Step>
				<Step number={2} title="Feedback CSS:">
					Crea un archivo CSS y enlázalo a tu HTML. Añade reglas para{" "}
					<Code>input:invalid</Code> para que tengan un borde rojo y para{" "}
					<Code>input:valid</Code> para que tengan un borde verde. Esto dará
					feedback instantáneo.
				</Step>
				<Step number={3} title="Validación con JavaScript:">
					Añade un segundo campo de contraseña para &quot;Confirmar
					Contraseña&quot;. En tu script, dentro del listener del evento{" "}
					<Code>submit</Code>, implementa la lógica para comprobar que las dos
					contraseñas coinciden.
				</Step>
				<Step number={4} title="Mensaje y envío:">
					Si no coinciden, muestra un mensaje de error en un párrafo debajo de
					los campos y no envíes el formulario. Si todas las validaciones pasan,
					muestra un <Code>alert</Code> de &quot;¡Formulario enviado
					correctamente!&quot;.
				</Step>
			</ol>
			<Callout variant="tip" title="Avanzá por capas">
				Primero los atributos, después los estilos y al final el JavaScript.
				Probá cada capa por separado: así sabés qué regla falló antes de sumar
				la siguiente.
			</Callout>
		</section>
	</div>
);

export default Lecture36Es;
