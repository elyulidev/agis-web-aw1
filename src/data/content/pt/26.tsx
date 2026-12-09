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
<html lang="pt">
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

const demoThisHtml = `<p class="etiqueta">O seu nome</p>
<input id="entrada" class="control" type="text" value="Ana" />
<p id="metodo" class="resultado"></p>
<p id="suelta" class="resultado"></p>
<p id="aviso" class="resultado"></p>`;

const demoThisJs = `const persona = {
  nome: "Ana",
  saudar: function () {
    return "Olá, " + this.nome;
  },
};

const entrada = document.querySelector("#entrada");
const metodo = document.querySelector("#metodo");
const suelta = document.querySelector("#suelta");
const aviso = document.querySelector("#aviso");

const saudarSolta = persona.saudar;

function pintar() {
  persona.nome = entrada.value || "sem nome";
  metodo.textContent = "persona.saudar() → " + persona.saudar();
  try {
    suelta.textContent = "saudarSolta() → " + saudarSolta();
  } catch (e) {
    suelta.textContent = "saudarSolta() → " + e.name + ": " + e.message;
  }
  aviso.textContent =
    "Na chamada solta, this é window: não é persona.";
}

entrada.addEventListener("input", pintar);
pintar();`;

const demoLlamadasHtml = `<p class="etiqueta">Forma de chamada</p>
<select id="forma" class="control">
  <option value="normal">persona.saudar()</option>
  <option value="call">persona.saudar.call(outra)</option>
  <option value="apply">persona.saudar.apply(outra, [])</option>
  <option value="bind">persona.saudar.bind(outra)()</option>
</select>
<p id="salida-call" class="resultado"></p>
<p id="codigo-call" class="resultado"></p>`;

const demoLlamadasJs = `const persona = {
  nome: "Ana",
  saudar: function () {
    return "Olá, " + this.nome;
  },
};

const outra = { nome: "Sofia" };
const forma = document.querySelector("#forma");
const salida = document.querySelector("#salida-call");
const codigo = document.querySelector("#codigo-call");

function pintar() {
  let resultado = "";
  let linha = "";

  if (forma.value === "call") {
    resultado = persona.saudar.call(outra);
    linha = "persona.saudar.call(outra)";
  } else if (forma.value === "apply") {
    resultado = persona.saudar.apply(outra, []);
    linha = "persona.saudar.apply(outra, [])";
  } else if (forma.value === "bind") {
    const ligada = persona.saudar.bind(outra);
    resultado = ligada();
    linha = "const ligada = persona.saudar.bind(outra); ligada()";
  } else {
    resultado = persona.saudar();
    linha = "persona.saudar()";
  }

  salida.textContent = resultado;
  codigo.textContent = linha;
}

forma.addEventListener("change", pintar);
pintar();`;

const demoClasesHtml = `<div class="panel">
  <p class="etiqueta">Primeira instância</p>
  <button id="sumar-a" class="boton" type="button">primeiro.somar()</button>
  <p id="valor-a" class="resultado"></p>
</div>
<div class="panel">
  <p class="etiqueta">Segunda instância</p>
  <button id="sumar-b" class="boton" type="button">segundo.somar()</button>
  <p id="valor-b" class="resultado"></p>
</div>
<button id="reiniciar-c" class="boton secundario" type="button">Reiniciar ambos</button>`;

const demoClasesJs = `class Contador {
  constructor(nome) {
    this.nome = nome;
    this.valor = 0;
  }

  somar() {
    this.valor = this.valor + 1;
    return this.valor;
  }

  reiniciar() {
    this.valor = 0;
    return this.valor;
  }
}

const primeiro = new Contador("Primeiro");
const segundo = new Contador("Segundo");

const valorA = document.querySelector("#valor-a");
const valorB = document.querySelector("#valor-b");
const sumarA = document.querySelector("#sumar-a");
const sumarB = document.querySelector("#sumar-b");
const reiniciar = document.querySelector("#reiniciar-c");

function pintar() {
  valorA.textContent = "primeiro.valor = " + primeiro.valor;
  valorB.textContent = "segundo.valor = " + segundo.valor;
}

sumarA.addEventListener("click", () => {
  primeiro.somar();
  pintar();
});

sumarB.addEventListener("click", () => {
  segundo.somar();
  pintar();
});

reiniciar.addEventListener("click", () => {
  primeiro.reiniciar();
  segundo.reiniciar();
  pintar();
});

pintar();`;

const Lecture26Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Objetos: Propriedades e Métodos</SectionTitle>
			<p className="mb-4">
				Até agora organizou o código em variáveis e funções soltas. A{" "}
				<strong>programação orientada a objetos</strong> (POO) agrupa dados e
				comportamento numa única unidade: o <strong>objeto</strong>. Um
				utilizador, um produto ou um carro modelam-se com as suas propriedades e
				as ações que pode realizar.
			</p>
			<p className="mb-4">
				Em JavaScript, um objeto é uma coleção de pares chave-valor. Quando o
				valor é uma função, chama-se <strong>método</strong>. As propriedades
				leem-se com ponto (<Code>objeto.propriedade</Code>) ou com parênteses
				retos (<Code>objeto[&quot;propriedade&quot;]</Code>).
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Objeto"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Uma unidade com dados e comportamento. Cria-se com chavetas e pares
					chave-valor.
				</ConceptCard>
				<ConceptCard
					icon={<Hash className="h-5 w-5" aria-hidden />}
					title="Propriedade"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Um dado do objeto: uma chave com o seu valor, como <Code>nome</Code>{" "}
					ou <Code>preco</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<SquareFunction className="h-5 w-5" aria-hidden />}
					title="Método"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Uma propriedade cujo valor é uma função. É o que o objeto sabe fazer.
				</ConceptCard>
			</div>
			<CodeTabs
				js={`const produto = {
  nome: "Teclado",
  preco: 25,
  disponivel: true,
  descrever: function () {
    return this.nome + " custa $" + this.preco;
  },
};

console.log(produto.nome);        // "Teclado"
console.log(produto["preco"]);    // 25
console.log(produto.descrever()); // "Teclado custa $25"`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>this: o Contexto da Chamada</SectionTitle>
			<p className="mb-4">
				Dentro de um método, <Code>this</Code> aponta para o objeto a partir do
				qual foi chamado. É a peça que permite que o mesmo método funcione com
				muitos objetos diferentes. A chave: <Code>this</Code> decide-se na{" "}
				<strong>chamada</strong>, não na definição.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Chamada como método">
					Em <Code>persona.saudar()</Code>, o objeto que está antes do ponto é o{" "}
					<Code>this</Code> da função. Aqui, <Code>persona</Code>.
				</Step>
				<Step number={2} title="Chamada solta">
					Se guardar a função numa constante e a chamar sozinha, o objeto
					perde-se: num script normal <Code>this</Code> é <Code>window</Code>;
					em modo estrito é <Code>undefined</Code>.
				</Step>
				<Step number={3} title="Arrow function">
					Uma arrow não tem <Code>this</Code> próprio: usa o do escopo onde foi
					escrita. Por isso não serve como método que dependa do objeto.
				</Step>
			</ol>
			<CodeTabs
				js={`const persona = {
  nome: "Maria",
  saudar: function () {
    return "Olá, " + this.nome;
  },
};

console.log(persona.saudar()); // "Olá, Maria"

const saudarSolta = persona.saudar;
console.log(saudarSolta()); // "Olá, undefined": this já não é persona`}
				defaultTab="js"
			/>

			<Subhead>O método e a função solta, em direto</Subhead>
			<p className="mb-4">
				Escreva um nome e veja as duas saídas: a chamada como método usa{" "}
				<Code>this.nome</Code>; a chamada solta perdeu o objeto e{" "}
				<Code>this</Code> aponta para <Code>window</Code>.
			</p>
			<LivePreview
				label="Vista prévia · o mesmo método chamado de duas formas"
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
			<Callout variant="warning" title="A função não se lembra do objeto">
				<Code>this</Code> não viaja guardado dentro da função: é injetado em
				cada chamada. Se passar um método como callback solto, perde o seu
				objeto. A solução é <Code>bind</Code> ou uma arrow function, que vê
				abaixo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>call, apply e bind</SectionTitle>
			<p className="mb-4">
				Quando precisa de decidir você mesmo a que objeto <Code>this</Code>{" "}
				aponta, todas as funções têm três métodos: <Code>call</Code>,{" "}
				<Code>apply</Code> e <Code>bind</Code>. Os três recebem o objeto que
				será <Code>this</Code>; muda a forma como passam os argumentos e se
				executam já ou não.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>Executa já?</th>
							<th className={tableHead}>Como recebe os argumentos?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>call</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim.</td>
							<td className="px-4 py-3 align-top">
								Um a um, separados por vírgulas.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>apply</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim.</td>
							<td className="px-4 py-3 align-top">
								Num array, como segundo argumento.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>bind</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Não: devolve uma função nova.
							</td>
							<td className="px-4 py-3 align-top">
								Passam-se ao chamar a função ligada.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const apresentador = {
  nome: "Alex",
  saudar: function (evento) {
    return "Sou " + this.nome + " e estou em " + evento;
  },
};

const outra = { nome: "Sofia" };

apresentador.saudar.call(outra, "WebConf");   // "Sou Sofia e estou em WebConf"
apresentador.saudar.apply(outra, ["MusicFest"]); // "Sou Sofia e estou em MusicFest"

const ligada = apresentador.saudar.bind(outra);
console.log(ligada("CodeCamp")); // "Sou Sofia e estou em CodeCamp"`}
				defaultTab="js"
			/>

			<Subhead>As três formas, em direto</Subhead>
			<p className="mb-4">
				Escolha a forma de chamada e compare o resultado com a linha de código
				que foi executada. <Code>outra</Code> tem o seu próprio{" "}
				<Code>nome</Code>.
			</p>
			<LivePreview
				label="Vista prévia · call, apply e bind sobre o mesmo método"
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
			<Callout variant="tip" title="bind não executa">
				<Code>bind</Code> só fabrica uma função nova com o <Code>this</Code>{" "}
				fixo. Não chama nada até você a chamar. É o que precisa quando entrega
				um método a um evento ou a um callback.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Classes: o Molde para Criar Objetos</SectionTitle>
			<p className="mb-4">
				Escrever objetos literais um a um não escala. Uma{" "}
				<strong>classe</strong> é o molde: define que propriedades e métodos
				terá cada objeto criado com <Code>new</Code>. É açúcar sintático sobre
				os protótipos de JavaScript, com uma sintaxe muito mais clara.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Termo</th>
							<th className={tableHead}>O que é</th>
							<th className={tableHead}>Exemplo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Classe</td>
							<td className="px-4 py-3 align-top">
								O molde que define propriedades e métodos.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>class Contador {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Construtor</td>
							<td className="px-4 py-3 align-top">
								O método que se executa ao criar a instância.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>constructor(nome) {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Instância</td>
							<td className="px-4 py-3 align-top">
								Um objeto concreto criado a partir da classe.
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
  constructor(nome) {
    // 'this' é a instância que está a ser criada
    this.nome = nome;
    this.valor = 0;
  }

  somar() {
    this.valor = this.valor + 1;
    return this.valor;
  }
}

const primeiro = new Contador("Primeiro");
const segundo = new Contador("Segundo");

console.log(primeiro.somar()); // 1
console.log(segundo.somar()); // 1: cada instância tem o seu valor`}
				defaultTab="js"
			/>

			<Subhead>Duas instâncias, em direto</Subhead>
			<p className="mb-4">
				Some numa instância e na outra: cada objeto guarda o seu próprio{" "}
				<Code>valor</Code>. Partilham o molde, não os dados.
			</p>
			<LivePreview
				label="Vista prévia · dois contadores criados com new"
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
			<Callout variant="warning" title="Sem new não há instância">
				Uma classe não se chama como uma função:{" "}
				<Code>Contador(&quot;A&quot;)</Code> lança <Code>TypeError</Code>.
				Cria-se sempre com <Code>new Contador(&quot;A&quot;)</Code>, que executa
				o construtor e devolve o objeto.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Herança: extends e super</SectionTitle>
			<p className="mb-4">
				Uma classe pode herdar de outra: a filha recebe os métodos do pai e
				acrescenta ou muda os seus. Isso evita repetir código e modela
				especializações, como um <Code>Livro</Code> que é um{" "}
				<Code>Produto</Code> com autor.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="extends">
					<Code>class Livro extends Produto</Code> declara que{" "}
					<Code>Livro</Code> herda de <Code>Produto</Code>. Herda os seus
					métodos sem os copiar.
				</Step>
				<Step number={2} title="super()">
					No construtor da filha, <Code>super(...)</Code> chama o construtor do
					pai. É obrigatório antes de usar <Code>this</Code>: se o usar antes,
					obtém um <Code>ReferenceError</Code>.
				</Step>
				<Step number={3} title="Substituir um método">
					Se a filha define um método com o mesmo nome, o dela ganha. Pode
					chamar o do pai com <Code>super.metodo()</Code> e acrescentar o que é
					próprio.
				</Step>
			</ol>
			<CodeTabs
				js={`class Veiculo {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = 0;
  }

  acelerar(quantidade) {
    this.velocidade = this.velocidade + quantidade;
    return this.marca + " vai a " + this.velocidade + " km/h";
  }
}

class CarroEletrico extends Veiculo {
  constructor(marca, modelo, autonomia) {
    super(marca, modelo); // primeiro o pai
    this.autonomia = autonomia;
  }

  acelerar(quantidade) {
    const base = super.acelerar(quantidade); // reutiliza o método do pai
    return base + " em silêncio";
  }
}

const tesla = new CarroEletrico("Tesla", "Model S", 500);
console.log(tesla.acelerar(100));
// "Tesla vai a 100 km/h em silêncio"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="super() vem primeiro">
				Se uma classe filha tem construtor, a primeira instrução deve ser{" "}
				<Code>super(...)</Code>. O pai inicializa as propriedades herdadas; só
				depois pode tocar em <Code>this</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Modelar Produtos de uma Loja
			</SectionTitle>
			<p className="mb-4">
				Vai modelar uma loja online com uma classe base e uma subclasse. Todo o
				trabalho vai no seu <Code>main.js</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie a classe Produto">
					Com <Code>class Produto</Code>, um <Code>constructor</Code> que receba{" "}
					<Code>nome</Code>, <Code>preco</Code> e <Code>stock</Code>, e um
					método <Code>getInfo()</Code> que <strong>devolva</strong> um texto
					como <Code>&quot;Produto: Teclado, Preço: 25, Stock: 10&quot;</Code>.
				</Step>
				<Step number={2} title="Crie a subclasse Livro">
					Com <Code>class Livro extends Produto</Code>, um construtor que receba
					ainda <Code>autor</Code>, e <Code>super(nome, preco, stock)</Code>{" "}
					como primeira instrução.
				</Step>
				<Step number={3} title="Substitua o getInfo">
					Em <Code>Livro</Code>, defina <Code>getInfo()</Code> que comece com{" "}
					<Code>super.getInfo()</Code> e lhe acrescente o autor. Por exemplo:{" "}
					<Code>&quot;... Stock: 50, Autor: Cervantes&quot;</Code>.
				</Step>
				<Step number={4} title="Crie instâncias e teste">
					Crie um <Code>Produto</Code> (um teclado) e um <Code>Livro</Code>, e
					mostre com <Code>console.log</Code> o que <Code>getInfo()</Code>{" "}
					devolve em cada um.
				</Step>
			</ol>
			<Callout variant="warning" title="O getInfo devolve, não imprime">
				Se <Code>getInfo()</Code> fizer <Code>console.log</Code> em vez de{" "}
				<Code>return</Code>, devolve <Code>undefined</Code> e o{" "}
				<Code>super.getInfo()</Code> da subclasse concatena nada. O método
				constrói e devolve o texto; o <Code>console.log</Code> fica fora.
			</Callout>
		</section>
	</div>
);

export default Lecture26Pt;
