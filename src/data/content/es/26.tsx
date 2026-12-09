import { Boxes, Hash, SquareFunction } from "lucide-react";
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

const demoObjetosCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; margin-bottom: 8px; }
.boton {
  margin: 0 8px 8px 0;
  padding: 6px 12px;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.secundario {
  background-color: #e5e7eb;
  color: #1f2937;
}
.resultado {
  margin: 0 0 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #1e3a8a;
  font-size: 0.85rem;
}
.panel {
  margin-bottom: 8px;
  padding: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}`;

const demoThisHtml = `<p class="etiqueta">Tu nombre</p>
<input id="entrada" class="control" type="text" value="Ana" />
<p id="metodo" class="resultado"></p>
<p id="suelta" class="resultado"></p>
<p id="aviso" class="resultado"></p>`;

const demoThisJs = `const persona = {
  nombre: "Ana",
  saludar: function () {
    return "Hola, " + this.nombre;
  },
};

const entrada = document.querySelector("#entrada");
const metodo = document.querySelector("#metodo");
const suelta = document.querySelector("#suelta");
const aviso = document.querySelector("#aviso");

const saludarSuelta = persona.saludar;

function pintar() {
  persona.nombre = entrada.value || "sin nombre";
  metodo.textContent = "persona.saludar() → " + persona.saludar();
  try {
    suelta.textContent = "saludarSuelta() → " + saludarSuelta();
  } catch (e) {
    suelta.textContent = "saludarSuelta() → " + e.name + ": " + e.message;
  }
  aviso.textContent =
    "En la llamada suelta, this es window: no es persona.";
}

entrada.addEventListener("input", pintar);
pintar();`;

const demoLlamadasHtml = `<p class="etiqueta">Forma de llamada</p>
<select id="forma" class="control">
  <option value="normal">persona.saludar()</option>
  <option value="call">persona.saludar.call(otra)</option>
  <option value="apply">persona.saludar.apply(otra, [])</option>
  <option value="bind">persona.saludar.bind(otra)()</option>
</select>
<p id="salida-call" class="resultado"></p>
<p id="codigo-call" class="resultado"></p>`;

const demoLlamadasJs = `const persona = {
  nombre: "Ana",
  saludar: function () {
    return "Hola, " + this.nombre;
  },
};

const otra = { nombre: "Sofía" };
const forma = document.querySelector("#forma");
const salida = document.querySelector("#salida-call");
const codigo = document.querySelector("#codigo-call");

function pintar() {
  let resultado = "";
  let linea = "";

  if (forma.value === "call") {
    resultado = persona.saludar.call(otra);
    linea = "persona.saludar.call(otra)";
  } else if (forma.value === "apply") {
    resultado = persona.saludar.apply(otra, []);
    linea = "persona.saludar.apply(otra, [])";
  } else if (forma.value === "bind") {
    const atada = persona.saludar.bind(otra);
    resultado = atada();
    linea = "const atada = persona.saludar.bind(otra); atada()";
  } else {
    resultado = persona.saludar();
    linea = "persona.saludar()";
  }

  salida.textContent = resultado;
  codigo.textContent = linea;
}

forma.addEventListener("change", pintar);
pintar();`;

const demoClasesHtml = `<div class="panel">
  <p class="etiqueta">Primera instancia</p>
  <button id="sumar-a" class="boton" type="button">primero.sumar()</button>
  <p id="valor-a" class="resultado"></p>
</div>
<div class="panel">
  <p class="etiqueta">Segunda instancia</p>
  <button id="sumar-b" class="boton" type="button">segundo.sumar()</button>
  <p id="valor-b" class="resultado"></p>
</div>
<button id="reiniciar-c" class="boton secundario" type="button">Reiniciar ambas</button>`;

const demoClasesJs = `class Contador {
  constructor(nombre) {
    this.nombre = nombre;
    this.valor = 0;
  }

  sumar() {
    this.valor = this.valor + 1;
    return this.valor;
  }

  reiniciar() {
    this.valor = 0;
    return this.valor;
  }
}

const primero = new Contador("Primero");
const segundo = new Contador("Segundo");

const valorA = document.querySelector("#valor-a");
const valorB = document.querySelector("#valor-b");
const sumarA = document.querySelector("#sumar-a");
const sumarB = document.querySelector("#sumar-b");
const reiniciar = document.querySelector("#reiniciar-c");

function pintar() {
  valorA.textContent = "primero.valor = " + primero.valor;
  valorB.textContent = "segundo.valor = " + segundo.valor;
}

sumarA.addEventListener("click", () => {
  primero.sumar();
  pintar();
});

sumarB.addEventListener("click", () => {
  segundo.sumar();
  pintar();
});

reiniciar.addEventListener("click", () => {
  primero.reiniciar();
  segundo.reiniciar();
  pintar();
});

pintar();`;

const Lecture26Es = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Objetos: Propiedades y Métodos</SectionTitle>
			<p className="mb-4">
				Hasta ahora organizaste el código en variables y funciones sueltas. La{" "}
				<strong>programación orientada a objetos</strong> (POO) agrupa datos y
				comportamiento en una sola unidad: el <strong>objeto</strong>. Un
				usuario, un producto o un carro se modelan con sus propiedades y las
				acciones que puede hacer.
			</p>
			<p className="mb-4">
				En JavaScript un objeto es una colección de pares clave-valor. Cuando el
				valor es una función, se llama <strong>método</strong>. Las propiedades
				se leen con punto (<Code>objeto.propiedad</Code>) o con corchetes (
				<Code>objeto[&quot;propiedad&quot;]</Code>).
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Objeto"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Una unidad con datos y comportamiento. Se crea con llaves y pares
					clave-valor.
				</ConceptCard>
				<ConceptCard
					icon={<Hash className="h-5 w-5" aria-hidden />}
					title="Propiedad"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Un dato del objeto: una clave con su valor, como <Code>nombre</Code> o{" "}
					<Code>precio</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<SquareFunction className="h-5 w-5" aria-hidden />}
					title="Método"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Una propiedad cuyo valor es una función. Es lo que el objeto sabe
					hacer.
				</ConceptCard>
			</div>
			<CodeTabs
				js={`const producto = {
  nombre: "Teclado",
  precio: 25,
  disponible: true,
  describir: function () {
    return this.nombre + " cuesta $" + this.precio;
  },
};

console.log(producto.nombre);      // "Teclado"
console.log(producto["precio"]);   // 25
console.log(producto.describir()); // "Teclado cuesta $25"`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>this: el Contexto de la Llamada</SectionTitle>
			<p className="mb-4">
				Dentro de un método, <Code>this</Code> apunta al objeto desde el que se
				llamó. Es la pieza que permite que el mismo método funcione con muchos
				objetos distintos. La clave: <Code>this</Code> se decide en la{" "}
				<strong>llamada</strong>, no en la definición.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Llamada como método">
					En <Code>persona.saludar()</Code>, el objeto que está antes del punto
					es el <Code>this</Code> de la función. Aquí, <Code>persona</Code>.
				</Step>
				<Step number={2} title="Llamada suelta">
					Si guardas la función en una constante y la llamas sola, el objeto se
					pierde: en un script normal <Code>this</Code> es <Code>window</Code>;
					en modo estricto es <Code>undefined</Code>.
				</Step>
				<Step number={3} title="Arrow function">
					Una flecha no tiene <Code>this</Code> propio: usa el del ámbito donde
					se escribió. Por eso no sirve como método que dependa del objeto.
				</Step>
			</ol>
			<CodeTabs
				js={`const persona = {
  nombre: "Maria",
  saludar: function () {
    return "Hola, " + this.nombre;
  },
};

console.log(persona.saludar()); // "Hola, Maria"

const saludarSuelta = persona.saludar;
console.log(saludarSuelta()); // "Hola, undefined": this ya no es persona`}
				defaultTab="js"
			/>

			<Subhead>El método y la función suelta, en vivo</Subhead>
			<p className="mb-4">
				Escribe un nombre y mira las dos salidas: la llamada como método usa{" "}
				<Code>this.nombre</Code>; la llamada suelta perdió el objeto y{" "}
				<Code>this</Code> apunta a <Code>window</Code>.
			</p>
			<LivePreview
				label="Vista previa · el mismo método llamado de dos formas"
				height={250}
				html={demoThisHtml}
				css={demoObjetosCss}
				js={demoThisJs}
			/>
			<CodeTabs
				html={demoThisHtml}
				css={demoObjetosCss}
				js={demoThisJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="La función no recuerda el objeto">
				<Code>this</Code> no viaja guardado dentro de la función: se inyecta en
				cada llamada. Si pasas un método como callback suelto, pierde su objeto.
				La solución es <Code>bind</Code> o una arrow function, que ves abajo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>call, apply y bind</SectionTitle>
			<p className="mb-4">
				Cuando necesitas decidir tú a qué objeto apunta <Code>this</Code>, todas
				las funciones tienen tres métodos: <Code>call</Code>, <Code>apply</Code>{" "}
				y <Code>bind</Code>. Los tres reciben el objeto que será{" "}
				<Code>this</Code>; cambia cómo pasan los argumentos y si ejecutan ya o
				no.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>¿Ejecuta ya?</th>
							<th className={tableHead}>¿Cómo recibe los argumentos?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>call</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí.</td>
							<td className="px-4 py-3 align-top">
								Uno por uno, separados por comas.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>apply</Code>
							</td>
							<td className="px-4 py-3 align-top">Sí.</td>
							<td className="px-4 py-3 align-top">
								En un array, como segundo argumento.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>bind</Code>
							</td>
							<td className="px-4 py-3 align-top">
								No: devuelve una función nueva.
							</td>
							<td className="px-4 py-3 align-top">
								Se pasan al llamar a la función atada.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const presentador = {
  nombre: "Alex",
  saludar: function (evento) {
    return "Soy " + this.nombre + " y estoy en " + evento;
  },
};

const otra = { nombre: "Sofía" };

presentador.saludar.call(otra, "WebConf");  // "Soy Sofía y estoy en WebConf"
presentador.saludar.apply(otra, ["MusicFest"]); // "Soy Sofía y estoy en MusicFest"

const atada = presentador.saludar.bind(otra);
console.log(atada("CodeCamp")); // "Soy Sofía y estoy en CodeCamp"`}
				defaultTab="js"
			/>

			<Subhead>Las tres formas, en vivo</Subhead>
			<p className="mb-4">
				Elige la forma de llamada y compara el resultado con la línea de código
				que se ejecutó. <Code>otra</Code> tiene su propio <Code>nombre</Code>.
			</p>
			<LivePreview
				label="Vista previa · call, apply y bind sobre el mismo método"
				height={220}
				html={demoLlamadasHtml}
				css={demoObjetosCss}
				js={demoLlamadasJs}
			/>
			<CodeTabs
				html={demoLlamadasHtml}
				css={demoObjetosCss}
				js={demoLlamadasJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="bind no ejecuta">
				<Code>bind</Code> solo fabrica una función nueva con el{" "}
				<Code>this</Code> fijo. No llama a nada hasta que tú la llamas. Es lo
				que necesitas cuando entregas un método a un evento o a un callback.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Clases: el Molde para Crear Objetos</SectionTitle>
			<p className="mb-4">
				Escribir objetos literales uno por uno no escala. Una{" "}
				<strong>clase</strong> es el molde: define qué propiedades y métodos
				tendrá cada objeto creado con <Code>new</Code>. Es azúcar sintáctico
				sobre los prototipos de JavaScript, con una sintaxis mucho más clara.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Término</th>
							<th className={tableHead}>Qué es</th>
							<th className={tableHead}>Ejemplo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Clase</td>
							<td className="px-4 py-3 align-top">
								El molde que define propiedades y métodos.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>class Contador {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Constructor</td>
							<td className="px-4 py-3 align-top">
								El método que se ejecuta al crear la instancia.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>constructor(nombre) {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Instancia</td>
							<td className="px-4 py-3 align-top">
								Un objeto concreto creado a partir de la clase.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>new Contador(&quot;A&quot;)</Code>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`class Contador {
  constructor(nombre) {
    // 'this' es la instancia que se está creando
    this.nombre = nombre;
    this.valor = 0;
  }

  sumar() {
    this.valor = this.valor + 1;
    return this.valor;
  }
}

const primero = new Contador("Primero");
const segundo = new Contador("Segundo");

console.log(primero.sumar()); // 1
console.log(segundo.sumar()); // 1: cada instancia tiene su valor`}
				defaultTab="js"
			/>

			<Subhead>Dos instancias, en vivo</Subhead>
			<p className="mb-4">
				Suma en una instancia y en la otra: cada objeto guarda su propio{" "}
				<Code>valor</Code>. Comparten el molde, no los datos.
			</p>
			<LivePreview
				label="Vista previa · dos contadores creados con new"
				height={280}
				html={demoClasesHtml}
				css={demoObjetosCss}
				js={demoClasesJs}
			/>
			<CodeTabs
				html={demoClasesHtml}
				css={demoObjetosCss}
				js={demoClasesJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Sin new no hay instancia">
				Una clase no se llama como una función:{" "}
				<Code>Contador(&quot;A&quot;)</Code> lanza <Code>TypeError</Code>.
				Siempre se crea con <Code>new Contador(&quot;A&quot;)</Code>, que
				ejecuta el constructor y te devuelve el objeto.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Herencia: extends y super</SectionTitle>
			<p className="mb-4">
				Una clase puede heredar de otra: la hija recibe los métodos del padre y
				agrega o cambia los suyos. Eso evita repetir código y modela
				especializaciones, como un <Code>Libro</Code> que es un{" "}
				<Code>Producto</Code> con autor.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="extends">
					<Code>class Libro extends Producto</Code> declara que{" "}
					<Code>Libro</Code> hereda de <Code>Producto</Code>. Hereda sus métodos
					sin copiarlos.
				</Step>
				<Step number={2} title="super()">
					En el constructor de la hija, <Code>super(...)</Code> llama al
					constructor del padre. Es obligatorio antes de usar <Code>this</Code>:
					si lo usas antes, obtienes un <Code>ReferenceError</Code>.
				</Step>
				<Step number={3} title="Sobrescribir un método">
					Si la hija define un método con el mismo nombre, el suyo gana. Puedes
					llamar al del padre con <Code>super.metodo()</Code> y agregar lo
					propio.
				</Step>
			</ol>
			<CodeTabs
				js={`class Vehiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidad = 0;
  }

  acelerar(cantidad) {
    this.velocidad = this.velocidad + cantidad;
    return this.marca + " va a " + this.velocidad + " km/h";
  }
}

class CocheElectrico extends Vehiculo {
  constructor(marca, modelo, autonomia) {
    super(marca, modelo); // primero el padre
    this.autonomia = autonomia;
  }

  acelerar(cantidad) {
    const base = super.acelerar(cantidad); // reutiliza el método del padre
    return base + " en silencio";
  }
}

const tesla = new CocheElectrico("Tesla", "Model S", 500);
console.log(tesla.acelerar(100));
// "Tesla va a 100 km/h en silencio"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="super() va primero">
				Si una clase hija tiene constructor, la primera sentencia debe ser{" "}
				<Code>super(...)</Code>. El padre inicializa las propiedades heredadas;
				recién después puedes tocar <Code>this</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarea: Modelando Productos de una Tienda
			</SectionTitle>
			<p className="mb-4">
				Vas a modelar una tienda online con una clase base y una subclase. Todo
				el trabajo va en tu <Code>main.js</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crea la clase Producto">
					Con <Code>class Producto</Code>, un <Code>constructor</Code> que
					reciba <Code>nombre</Code>, <Code>precio</Code> y <Code>stock</Code>,
					y un método <Code>getInfo()</Code> que <strong>devuelva</strong> un
					texto como{" "}
					<Code>&quot;Producto: Teclado, Precio: 25, Stock: 10&quot;</Code>.
				</Step>
				<Step number={2} title="Crea la subclase Libro">
					Con <Code>class Libro extends Producto</Code>, un constructor que
					reciba además <Code>autor</Code>, y{" "}
					<Code>super(nombre, precio, stock)</Code> como primera sentencia.
				</Step>
				<Step number={3} title="Sobrescribe getInfo">
					En <Code>Libro</Code>, define <Code>getInfo()</Code> que empiece con{" "}
					<Code>super.getInfo()</Code> y le agregue el autor. Por ejemplo:{" "}
					<Code>&quot;... Stock: 50, Autor: Cervantes&quot;</Code>.
				</Step>
				<Step number={4} title="Crea instancias y prueba">
					Crea un <Code>Producto</Code> (un teclado) y un <Code>Libro</Code>, y
					muestra con <Code>console.log</Code> lo que devuelve{" "}
					<Code>getInfo()</Code> en cada uno.
				</Step>
			</ol>
			<Callout variant="warning" title="getInfo devuelve, no imprime">
				Si <Code>getInfo()</Code> hace <Code>console.log</Code> en lugar de{" "}
				<Code>return</Code>, devuelve <Code>undefined</Code> y el{" "}
				<Code>super.getInfo()</Code> de la subclase concatena nada. El método
				construye y devuelve el texto; el <Code>console.log</Code> va afuera.
			</Callout>
		</section>
	</div>
);

export default Lecture26Es;
