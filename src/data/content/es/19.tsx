import { MousePointerClick, RefreshCw, Sparkles, Terminal } from "lucide-react";
import {
	Callout,
	ConceptCard,
	SectionTitle,
	Step,
} from "@/components/lecture/lecture-blocks";
import CodeBlock from "@/components/ui/code-block";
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

const demoDinamicoHtml = `<div class="fila">
  <div class="caja">
    <p class="etiqueta">Solo HTML</p>
    <p class="texto">Este bloque nunca cambia.</p>
  </div>
  <div class="caja">
    <p class="etiqueta">HTML + JavaScript</p>
    <p class="texto" id="salida">Todavía no hiciste clic.</p>
    <button class="boton" id="accion" type="button">Haz clic</button>
  </div>
</div>`;

const demoDinamicoCss = `.fila { display: flex; flex-wrap: wrap; gap: 12px; }
.caja {
  flex: 1 1 140px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px;
}
.etiqueta {
  margin: 0 0 6px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.texto { margin: 0 0 8px; font-size: 0.875rem; }
.boton {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}`;

const demoDinamicoJs = `const boton = document.querySelector("#accion");
const salida = document.querySelector("#salida");
let clics = 0;

boton.addEventListener("click", () => {
  clics += 1;
  salida.textContent = "¡El DOM cambió! Clic n.º " + clics;
});`;

const demoOrdenDoc = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <style>
    body {
      margin: 0;
      padding: 12px;
      font-family: system-ui, sans-serif;
      color: #1f2937;
      background-color: #ffffff;
    }
    h4 { margin: 0 0 8px; font-size: 0.9rem; }
    ol { margin: 0; padding-left: 20px; font-size: 0.85rem; }
  </style>
  <script>
    // Script interno en el <head>: el <ol id="registro"> todavía NO existe
    const vistoInline = document.querySelector("#registro"); // null
  </script>
  <script defer>
    // defer en un script interno se IGNORA: corre igual, en el acto
    const vistoDefer = document.querySelector("#registro"); // null también
  </script>
</head>
<body>
  <h4>Registro de ejecución</h4>
  <ol id="registro"></ol>

  <script>
    const registro = document.querySelector("#registro");
    const fila = (texto) => {
      const li = document.createElement("li");
      li.textContent = texto;
      registro.append(li);
    };

    fila("Interno en el head: ve " + vistoInline);
    fila("Interno en el head con defer: ve " + vistoDefer);
    fila("Al final del body: el DOM ya existe");

    document.addEventListener("DOMContentLoaded", () => {
      fila("DOMContentLoaded: el HTML ya se parseó completo");
    });
  </script>
</body>
</html>`;

const tableHead =
	"px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

const Lecture19Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>De lo Estático a lo Dinámico</SectionTitle>
			<p className="mb-4">
				¡Felicidades por llegar al Módulo 5! Hasta ahora construimos la
				estructura de las páginas con HTML y les dimos estilo con CSS en los
				módulos anteriores. El resultado son páginas <strong>estáticas</strong>:
				se ven bien, pero son como un folleto impreso, no reaccionan a lo que
				hace el usuario.
			</p>
			<p className="mb-4">
				Hoy damos el salto al mundo dinámico con{" "}
				<strong>JavaScript (JS)</strong>. Si HTML es el esqueleto y CSS es la
				piel, JavaScript es el sistema nervioso y los músculos: el lenguaje que
				permite añadir interactividad, lógica y movimiento a un sitio web.
			</p>

			<Subhead>La diferencia, en vivo</Subhead>
			<p className="mb-4">
				Los dos bloques tienen el mismo HTML y el mismo CSS. La única diferencia
				es que el segundo tiene unas pocas líneas de JavaScript.
			</p>
			<LivePreview
				label="Vista previa · el bloque de la derecha cambia con JavaScript"
				height={160}
				html={demoDinamicoHtml}
				css={demoDinamicoCss}
				js={demoDinamicoJs}
			/>
			<CodeTabs
				html={demoDinamicoHtml}
				css={demoDinamicoCss}
				js={demoDinamicoJs}
				defaultTab="html"
			/>
		</section>

		<section>
			<SectionTitle index={2}>¿Qué es JavaScript?</SectionTitle>
			<p className="mb-4">
				JavaScript es un lenguaje de programación de alto nivel, interpretado,
				multi-paradigma y con objetos que se ejecuta directamente en el
				navegador del usuario (el "lado del cliente"). No necesitas un paso de
				compilación manual: escribes el archivo, lo enlazas y el navegador lo
				ejecuta.
			</p>

			<Subhead>¿Qué podemos hacer con él?</Subhead>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<Terminal className="h-5 w-5" aria-hidden />}
					title="Probar ideas al instante"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					La consola del navegador ejecuta JavaScript línea por línea, sin
					recargar nada.
				</ConceptCard>
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="Reaccionar al usuario"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Validar formularios antes de enviarlos, responder a clics, mostrar u
					ocultar contenido.
				</ConceptCard>
				<ConceptCard
					icon={<RefreshCw className="h-5 w-5" aria-hidden />}
					title="Contenido sin recargar"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Traer datos nuevos y actualizar la página sin que el usuario pierda el
					scroll ni el estado (AJAX).
				</ConceptCard>
				<ConceptCard
					icon={<Sparkles className="h-5 w-5" aria-hidden />}
					title="Animaciones, juegos y apps"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Manipular el HTML y el CSS en tiempo real: animaciones, juegos y
					aplicaciones web complejas.
				</ConceptCard>
			</div>
		</section>

		<section>
			<SectionTitle index={3}>
				Nuestro Entorno: la Consola del Navegador
			</SectionTitle>
			<p className="mb-4">
				La buena noticia es que no necesitas instalar nada. Tu navegador ya trae
				un conjunto de herramientas para desarrolladores, y la más importante
				para empezar es la <strong>Consola</strong>.
			</p>
			<ol className="mb-4 flex flex-col gap-3">
				<Step number={1} title="Abre tu navegador">
					Chrome, Firefox, Edge o Safari: cualquiera sirve.
				</Step>
				<Step number={2} title="Clic derecho → Inspeccionar">
					Sobre cualquier parte de la página, elige "Inspeccionar" (o
					"Inspect").
				</Step>
				<Step number={3} title="Pestaña Consola">
					En el panel que se abre, busca y haz clic en la pestaña "Consola" (o
					"Console").
				</Step>
			</ol>
			<p className="mb-4">
				La consola es un entorno interactivo: escribes código, presionas Enter y
				ves el resultado en el acto. Así se ve una sesión típica:
			</p>
			<div className="mb-4">
				<Preview label="Simulación · una consola con dos entradas">
					<div className="rounded-xl bg-gray-900 p-4 font-mono text-sm text-gray-100">
						<p className="text-gray-400">
							&gt; console.log("¡Hola, Mundo desde la Consola!");
						</p>
						<p>¡Hola, Mundo desde la Consola!</p>
						<p className="mt-3 text-gray-400">&gt; 2 + 2;</p>
						<p>4</p>
					</div>
				</Preview>
			</div>
			<CodeTabs
				js={`console.log("¡Hola, Mundo desde la Consola!");

2 + 2; // La consola te muestra el resultado: 4`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Cómo Conectar JavaScript a tu HTML</SectionTitle>
			<p className="mb-4">
				Hay dos formas de incluir JavaScript en un HTML. Las dos usan la misma
				etiqueta, <Code>&lt;script&gt;</Code>, pero solo una escala bien.
			</p>

			<Subhead>Método 1: script interno</Subhead>
			<p className="mb-4">
				Puedes escribir el código JS directamente dentro de una etiqueta{" "}
				<Code>&lt;script&gt;</Code> en el HTML.
			</p>
			<CodeTabs
				html={`<body>
  <h1>Mi Página</h1>

  <script>
    console.log("Este código está dentro del HTML.");
  </script>
</body>`}
				defaultTab="html"
			/>
			<Callout variant="warning" title="Sirve para probar, no para producir">
				Mezclar estructura y comportamiento en el mismo archivo hace que el HTML
				crezca y que el código no se pueda reutilizar en otra página.
			</Callout>

			<Subhead>Método 2: script externo (la práctica recomendada)</Subhead>
			<p className="mb-4">
				Creas un archivo aparte con extensión <Code>.js</Code> —por ejemplo{" "}
				<Code>script.js</Code>— y lo enlazas desde el HTML con el atributo{" "}
				<Code>src</Code>.
			</p>
			<CodeBlock
				language="javascript"
				codeString={`// Dentro de script.js
console.log("¡Hola desde un archivo externo!");`}
			/>
			<p className="mt-4 mb-4">
				Y en el HTML, justo antes de cerrar <Code>&lt;/body&gt;</Code>:
			</p>
			<CodeTabs
				html={`<body>
  <!-- Todo el contenido de tu página va aquí -->
  <h1>Mi Título</h1>
  <p>Un párrafo de ejemplo.</p>

  <script src="script.js"></script>
</body>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="¿Por qué un archivo externo es mejor?">
				Mantiene la separación de responsabilidades (HTML estructura, JS
				comportamiento), permite reutilizar el mismo archivo en varias páginas y
				deja que el navegador lo guarde en caché, así la segunda visita carga
				más rápido.
			</Callout>
			<p className="mb-4">
				<strong>
					¿Por qué al final del <Code>body</Code>?
				</strong>{" "}
				Porque el navegador lee el HTML de arriba hacia abajo y, cuando
				encuentra un <Code>&lt;script&gt;</Code> sin atributos especiales,
				interrumpe la lectura de la página, descarga el archivo y lo ejecuta
				antes de continuar. Si el script está en el <Code>&lt;head&gt;</Code>,
				el usuario mira una página en blanco mientras tanto. Al final del{" "}
				<Code>body</Code>, el contenido visible ya se mostró. En la próxima
				sección vas a ver que <Code>defer</Code> resuelve lo mismo sin mover el
				script.
			</p>
		</section>

		<section>
			<SectionTitle index={5}>Los Atributos de la Etiqueta script</SectionTitle>
			<p className="mb-4">
				La etiqueta <Code>&lt;script&gt;</Code> tiene pocos atributos, pero cada
				uno cambia cuándo y cómo se ejecuta tu código. Estos son los que vas a
				usar de verdad:
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Atributo</th>
							<th className={tableHead}>Qué hace</th>
							<th className={tableHead}>Cuándo usarlo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>src</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Indica la ruta del archivo externo con el código.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Siempre que puedas: mantiene el HTML limpio.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>defer</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Descarga en paralelo y ejecuta después de parsear el HTML,{" "}
								<strong>en orden</strong>.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts en el <Code>&lt;head&gt;</Code> que necesitan el DOM.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>async</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Descarga en paralelo y ejecuta en cuanto llega,{" "}
								<strong>sin orden</strong>.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts independientes: analytics, widgets sueltos.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>type="module"</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Carga el script como módulo ES: alcance propio,{" "}
								<Code>import</Code>/<Code>export</Code> y <Code>defer</Code> de
								fábrica.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Código moderno dividido en varios archivos.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>integrity</Code> + <Code>crossorigin</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Verifican el hash del archivo descargado y habilitan la
								comprobación entre dominios.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts de terceros servidos desde un CDN.
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>El orden de ejecución</Subhead>
			<p className="mb-4">
				El navegador lee el HTML de arriba hacia abajo. Según los atributos, el
				script se ejecuta en un momento distinto:
			</p>
			<ol className="mb-4 list-decimal list-outside space-y-2 pl-5 marker:font-bold marker:text-blue-600 dark:marker:text-blue-400">
				<li>
					<Code>&lt;script&gt;</Code> sin atributos: se descarga y ejecuta{" "}
					<strong>en el acto</strong>, y bloquea el resto del parseo.
				</li>
				<li>
					<Code>&lt;script defer&gt;</Code>: se descarga en paralelo y se
					ejecuta <strong>en orden</strong>, después de parsear todo el HTML. Es
					el que hace seguro poner scripts en el <Code>&lt;head&gt;</Code>.
				</li>
				<li>
					<Code>&lt;script async&gt;</Code>: se descarga en paralelo y se
					ejecuta <strong>en cuanto llega</strong>, sin respetar el orden de los
					demás.
				</li>
				<li>
					<Code>&lt;script type="module"&gt;</Code>: se comporta como{" "}
					<Code>defer</Code> de fábrica y además aísla las variables del resto
					de los scripts.
				</li>
				<li>
					<Code>DOMContentLoaded</Code>: evento que se dispara{" "}
					<strong>después</strong> de parsear el HTML y de ejecutar todos los{" "}
					<Code>defer</Code>.
				</li>
			</ol>
			<Callout variant="info" title="defer y async solo funcionan con src">
				En la demo que viene ahora, el script interno con <Code>defer</Code>{" "}
				sigue viendo <Code>null</Code>. En un script <strong>interno</strong>{" "}
				(código escrito dentro de la etiqueta) el atributo se ignora, porque no
				hay nada que descargar. Solo tiene efecto cuando el script viene de un
				archivo con <Code>src</Code>:
			</Callout>
			<CodeTabs
				html={`<!-- Con un archivo externo, defer sí espera al HTML -->
<head>
  <script src="registro.js" defer></script>
</head>`}
				defaultTab="html"
			/>
			<p className="mb-4">
				Ese caso no se puede simular en esta vista previa: hace falta un archivo
				aparte que el navegador descargue.
			</p>

			<Subhead>¿El DOM ya existe cuando corre mi script?</Subhead>
			<p className="mb-4">
				Esta es la consecuencia práctica de todo lo anterior. Mira lo que ve
				cada script cuando busca el elemento: los dos primeros corren en el{" "}
				<Code>&lt;head&gt;</Code>, el tercero al final del <Code>body</Code>.
			</p>
			<LivePreview
				label="Vista previa · qué ve cada script al buscar el DOM"
				height={170}
				doc={demoOrdenDoc}
			/>
			<CodeTabs html={demoOrdenDoc} defaultTab="html" />
			<Callout variant="warning" title="El error número uno">
				Si tu script hace <Code>document.querySelector(...)</Code> y obtiene{" "}
				<Code>null</Code>, casi siempre es lo mismo: corrió antes de que ese
				elemento existiera. Soluciones, en orden: mover el script al final del{" "}
				<Code>body</Code>, agregar <Code>defer</Code> (a un script con{" "}
				<Code>src</Code>), o envolver el código en <Code>DOMContentLoaded</Code>
				.
			</Callout>

			<Subhead>Atributos para scripts de terceros</Subhead>
			<p className="mb-4">
				Cuando el script viene de otra persona (un CDN, una librería, un
				widget), no puedes leer el archivo antes de ejecutarlo. Para eso hay dos
				atributos de seguridad:
			</p>
			<CodeTabs
				html={`<script
  src="https://cdn.ejemplo.com/libreria.min.js"
  integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/ux..."
  crossorigin="anonymous"
></script>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="Qué hace cada uno">
				<Code>integrity</Code> guarda el hash del archivo: el navegador calcula
				el hash de lo que descargó y, si no coincide, se niega a ejecutarlo.{" "}
				<Code>crossorigin</Code> activa la petición CORS, que es lo que permite
				hacer esa comprobación entre dominios.
			</Callout>

			<Subhead>crossorigin: solo dos valores</Subhead>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Valor</th>
							<th className={tableHead}>Qué envía</th>
							<th className={tableHead}>Cuándo usarlo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>anonymous</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Petición CORS sin cookies ni credenciales.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Casi siempre: scripts públicos de un CDN.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>use-credentials</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Petición CORS con cookies, certificados y cabeceras de
								autenticación.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Solo si el servidor exige una sesión iniciada.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p className="mb-4">
				<Code>crossorigin</Code> o <Code>crossorigin=""</Code> significan lo
				mismo que <Code>anonymous</Code>, y cualquier otro valor también se
				trata como <Code>anonymous</Code>. Si no pones el atributo, el script
				carga en modo <Code>no-cors</Code> y el navegador no puede leer la
				respuesta, así que <Code>integrity</Code> ni se comprueba.
			</p>

			<Subhead>De dónde sale el hash de integrity</Subhead>
			<p className="mb-4">
				No lo inventas: se calcula a partir de los bytes exactos del archivo. Lo
				genera quien tiene el archivo delante, y hay tres vías:
			</p>
			<ol className="mb-4 list-decimal list-outside space-y-2 pl-5 marker:font-bold marker:text-blue-600 dark:marker:text-blue-400">
				<li>
					El CDN ya te lo da: cdnjs y jsDelivr muestran el atributo{" "}
					<Code>integrity</Code> listo para copiar. Es la vía normal.
				</li>
				<li>Si descargaste el archivo, lo calculas tú con un comando.</li>
				<li>
					Si tu proyecto se empaqueta con Vite o webpack, un plugin lo inserta
					al compilar.
				</li>
			</ol>
			<CodeBlock
				language="bash"
				codeString={`# Hash sha384 del archivo, codificado en base64
cat libreria.min.js | openssl dgst -sha384 -binary | openssl base64 -A`}
			/>
			<p className="mb-4">
				El resultado se pega con el prefijo del algoritmo:{" "}
				<Code>sha384-oqVuAfXRKap7...</Code>. Los algoritmos válidos son{" "}
				<Code>sha256</Code>, <Code>sha384</Code> y <Code>sha512</Code>; se
				recomienda <Code>sha384</Code>.
			</p>
			<Callout variant="warning" title="Si cambia un solo byte, el hash cambia">
				El hash es del contenido exacto. Cuando la librería publica una versión
				nueva, tu hash viejo deja de coincidir y el navegador bloquea el script.
				Por eso se fija una versión concreta (<Code>libreria@2.1.0</Code>) y no{" "}
				<Code>latest</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Sintaxis Básica: Comentarios y Sentencias
			</SectionTitle>
			<ul className="mb-4 list-none space-y-4 pl-0 [&>li]:relative [&>li]:pl-7 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.5em] [&>li]:before:h-2.5 [&>li]:before:w-2.5 [&>li]:before:rounded-full [&>li]:before:bg-blue-500">
				<li>
					<strong>Sentencias (statements):</strong> son las instrucciones que le
					damos al programa. Cada una termina, en general, con un punto y coma (
					<Code>;</Code>). En JavaScript moderno suele ser opcional, pero
					incluirlo evita errores inesperados.
				</li>
				<li>
					<strong>Comentarios:</strong> son notas para nosotros o para otros
					desarrolladores. El intérprete los ignora por completo.
				</li>
			</ul>
			<CodeTabs
				js={`// Este es un comentario de una sola línea.

/*
  Este es un comentario
  de múltiples líneas.
  Es útil para explicaciones más largas.
*/

let miVariable = "Hola"; // Esto es una sentencia.`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={7}>Tarea: Tu Primer Script</SectionTitle>
			<p className="mb-4">
				Es hora de poner la teoría en práctica: una página que salude en la
				consola y muestre una alerta.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crea practica-js.html">
					Un archivo nuevo en tu proyecto, en la misma carpeta de trabajo.
				</Step>
				<Step number={2} title="Genera el esqueleto con Emmet">
					Escribe <Code>!</Code> y presiona Tab para obtener la estructura HTML
					básica.
				</Step>
				<Step number={3} title="Crea main.js en la misma carpeta">
					Ahí va el comportamiento, separado del HTML.
				</Step>
				<Step number={4} title="Escribe dos líneas en main.js">
					Una con <Code>console.log()</Code> que imprima un saludo, y otra con{" "}
					<Code>alert()</Code> que muestre un mensaje:{" "}
					<Code>alert("¡Mi primer script está funcionando!");</Code>
				</Step>
				<Step number={5} title="Enlaza main.js desde el HTML">
					Añade un <Code>&lt;h1&gt;</Code> con un título y, justo antes de
					cerrar <Code>&lt;/body&gt;</Code>, la etiqueta{" "}
					<Code>&lt;script src="main.js"&gt;&lt;/script&gt;</Code>.
				</Step>
				<Step number={6} title="Abre practica-js.html con Live Server">
					Deberías ver la ventana del <Code>alert</Code> y, al abrir la consola,
					tu mensaje de <Code>console.log</Code>.
				</Step>
			</ol>
			<Callout variant="tip" title="Si no ves nada, revisa en este orden">
				Primero la ruta del <Code>src</Code> (¿el nombre coincide?), después el
				orden (¿el script está después del elemento que usa?), y por último
				errores de sintaxis en la pestaña "Consola" del navegador.
			</Callout>
		</section>
	</div>
);

export default Lecture19Es;
