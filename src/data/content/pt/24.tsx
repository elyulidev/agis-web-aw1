import { ArrowRight, Repeat, Route } from "lucide-react";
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

const demoFuncoesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; margin-bottom: 8px; }
.valor {
  margin: 4px 0 8px;
  font-size: 1rem;
  font-weight: 700;
}
.resultado {
  margin: 0 0 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #1e3a8a;
  font-size: 0.85rem;
}
.lista {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #ecfdf5;
  color: #065f46;
  font-size: 0.85rem;
}
.lista div { margin: 0; }`;

const demoDobrarHtml = `<p class="etiqueta">Número</p>
<input id="numero" class="control" type="range" min="1" max="20" value="6" />
<p id="clasica" class="resultado"></p>
<p id="flecha" class="resultado"></p>
<p id="tipo" class="resultado"></p>`;

const demoDobrarJs = `const control = document.querySelector("#numero");
const clasica = document.querySelector("#clasica");
const flecha = document.querySelector("#flecha");
const tipo = document.querySelector("#tipo");

const dobrarClassica = function (n) {
  return n * 2;
};

const dobrarSeta = (n) => n * 2;

function pintar() {
  const n = Number(control.value);
  clasica.textContent = "função clássica → " + dobrarClassica(n);
  flecha.textContent = "arrow function → " + dobrarSeta(n);
  tipo.textContent = "typeof dobrarSeta → " + typeof dobrarSeta;
}

control.addEventListener("input", pintar);
pintar();`;

const demoCallbackHtml = `<p class="etiqueta">O seu nome</p>
<input id="nombre" class="control" type="text" value="Ana" />
<p id="saludo" class="resultado"></p>
<p id="despedida" class="resultado"></p>
<p id="aclaracion" class="resultado"></p>`;

const demoCallbackJs = `const nombre = document.querySelector("#nombre");
const saludo = document.querySelector("#saludo");
const despedida = document.querySelector("#despedida");
const aclaracion = document.querySelector("#aclaracion");

const saudar = (quem) => "Olá, " + quem + "!";
const despedir = (quem) => "Adeus, " + quem + "!";

function aplicar(valor, transformacao) {
  return transformacao(valor);
}

function pintar() {
  const quem = nombre.value || "convidado";
  saludo.textContent = "aplicar(nome, saudar) → " + aplicar(quem, saudar);
  despedida.textContent =
    "aplicar(nome, despedir) → " + aplicar(quem, despedir);
  aclaracion.textContent = "O callback recebeu: " + quem;
}

nombre.addEventListener("input", pintar);
pintar();`;

const demoMetodosHtml = `<p class="etiqueta">Nota mínima para aprovar</p>
<input id="minimo" class="control" type="range" min="0" max="100" step="5" value="70" />
<p id="minimo-valor" class="valor"></p>
<p id="original" class="resultado"></p>
<p id="aprovados" class="resultado"></p>
<div id="mensajes" class="lista"></div>`;

const demoMetodosJs = `const minimo = document.querySelector("#minimo");
const etiqueta = document.querySelector("#minimo-valor");
const original = document.querySelector("#original");
const aprovados = document.querySelector("#aprovados");
const mensagens = document.querySelector("#mensajes");

const alunos = [
  { nome: "Ana", nota: 90 },
  { nome: "Luís", nota: 65 },
  { nome: "João", nota: 85 },
  { nome: "Elena", nota: 75 },
  { nome: "Carlos", nota: 50 },
];

function pintar() {
  const corte = Number(minimo.value);
  etiqueta.textContent = "Nota mínima: " + corte;
  original.textContent =
    "Notas: " + alunos.map((a) => a.nome + " " + a.nota).join(", ");

  const aprovadosLista = alunos.filter((a) => a.nota >= corte);
  aprovados.textContent =
    "Aprovados (" + aprovadosLista.length + "): " +
    aprovadosLista.map((a) => a.nome).join(", ");

  mensagens.innerHTML = "";
  aprovadosLista.forEach((a) => {
    const linha = document.createElement("div");
    linha.textContent = "Parabéns, " + a.nome + "! Aprovado(a).";
    mensagens.appendChild(linha);
  });
}

minimo.addEventListener("input", pintar);
pintar();`;

const Lecture24Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Arrow Functions: a Forma Curta de uma Expressão
			</SectionTitle>
			<p className="mb-4">
				Na conferência anterior viu que uma função também é um valor: pode ser
				guardada numa constante. Uma <strong>arrow function</strong> (função de
				seta) é outra forma de escrever essa mesma expressão, mais curta e com
				um detalhe importante no <Code>this</Code> que vê mais abaixo.
			</p>
			<p className="mb-4">
				Não substitui a declaração <Code>function</Code>: é uma sintaxe mais
				breve para o mesmo trabalho. Onde antes escrevia{" "}
				<Code>function (a, b) {"{ }"}</Code>, agora escreve{" "}
				<Code>(a, b) =&gt; {"{ }"}</Code>. A seta <Code>=&gt;</Code> lê-se
				&quot;vai a&quot;: <em>a e b vão devolver isto</em>.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<ArrowRight className="h-5 w-5" aria-hidden />}
					title="Arrow function"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Uma expressão de função escrita com a seta <Code>=&gt;</Code>. É um
					valor, como qualquer outra função.
				</ConceptCard>
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Callback"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Uma função que se passa como argumento a outra, para que a chame
					quando precisar.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Retorno implícito"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Quando o corpo é uma só expressão, a seta devolve-a sem escrever{" "}
					<Code>return</Code> nem chavetas.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista prévia · a mesma função, com e sem seta">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Expressão com function
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"const somar = function (a, b) {"}</li>
								<li className="pl-4">{"return a + b;"}</li>
								<li>{"};"}</li>
								<li>somar(5, 10)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Oito palavras para uma soma.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Arrow function
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"const somar = (a, b) => a + b;"}</li>
								<li>somar(5, 10)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								A mesma função, numa linha.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>Sintaxe e Atalhos</SectionTitle>
			<p className="mb-4">
				A seta admite três atalhos. Os três têm a mesma regra de fundo: se o
				corpo é uma só expressão, pode escrever-se sem chavetas.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Retorno implícito">
					Se o corpo é uma só expressão, tiram-se as chavetas{" "}
					<Code>{"{ }"}</Code> e a palavra <Code>return</Code>. A expressão é
					devolvida sozinha.
				</Step>
				<Step number={2} title="Um só parâmetro">
					Com um único parâmetro, os parênteses são opcionais:{" "}
					<Code>numero =&gt; numero * numero</Code>.
				</Step>
				<Step number={3} title="Sem parâmetros">
					Sem parâmetros, os parênteses são obrigatórios e ficam vazios:{" "}
					<Code>() =&gt; &quot;Olá!&quot;</Code>.
				</Step>
				<Step number={4} title="Corpo com chavetas">
					Se precisar de várias linhas ou de um <Code>return</Code> explícito,
					usa chavetas. Aí não há retorno implícito.
				</Step>
			</ol>
			<CodeTabs
				js={`// Retorno implícito: uma só expressão
const somar = (a, b) => a + b;

// Um só parâmetro: sem parênteses
const quadrado = numero => numero * numero;

// Sem parâmetros: parênteses obrigatórios
const saudar = () => "Olá Mundo!";

// Corpo com chavetas: várias linhas e return explícito
const subtrair = (a, b) => {
  const resultado = a - b;
  return resultado;
};

console.log(somar(5, 3));     // 8
console.log(quadrado(4));     // 16
console.log(saudar());        // "Olá Mundo!"
console.log(subtrair(10, 4)); // 6`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="O atalho só vale para uma expressão">
				Se tirar as chavetas, o corpo tem de ser uma só expressão. Assim que
				precisar de uma variável intermédia ou de duas linhas, volte às chavetas
				e ao <Code>return</Code> explícito.
			</Callout>

			<Subhead>A mesma função, em direto</Subhead>
			<p className="mb-4">
				Mova o controlo e compare as duas versões: a clássica com{" "}
				<Code>function</Code> e a seta com retorno implícito. O resultado é
				idêntico.
			</p>
			<LivePreview
				label="Vista prévia · uma expressão e uma seta que dobram um número"
				height={220}
				html={demoDobrarHtml}
				css={demoFuncoesCss}
				js={demoDobrarJs}
			/>
			<CodeTabs
				html={demoDobrarHtml}
				css={demoFuncoesCss}
				js={demoDobrarJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>Callbacks: Funções como Argumentos</SectionTitle>
			<p className="mb-4">
				Em JavaScript as funções são valores: guardam-se em variáveis, passam-se
				como argumento e devolvem-se de outra função. Um{" "}
				<strong>callback</strong> é uma função que se passa a outra função para
				que a chame &quot;de volta&quot; quando precisar.
			</p>
			<Callout variant="info" title="Analogia: pedir uma pizza">
				Dá ao entregador a sua morada e diz-lhe: &quot;quando a pizza estiver
				pronta, leve-a a esta morada&quot;. Não fica à espera na porta. O
				entregador executa a entrega (chama o seu callback) quando a tarefa
				principal termina. Isso é um callback: o trabalho delega-se e avisa-se
				depois.
			</Callout>
			<CodeTabs
				js={`// 'saudar' é uma função normal
function saudar(nome) {
  console.log("Olá, " + nome);
}

// 'processarEntrada' recebe um callback e chama-o
function processarEntrada(callback) {
  const nome = "Ana";
  callback(nome); // Executa o callback que lhe passaram
}

// Passamos 'saudar' como callback
processarEntrada(saudar); // "Olá, Ana"`}
				defaultTab="js"
			/>

			<Subhead>O callback, em direto</Subhead>
			<p className="mb-4">
				Escreva o seu nome e veja como uma só função, <Code>aplicar</Code>, faz
				dois trabalhos diferentes conforme o callback que recebe.
			</p>
			<LivePreview
				label="Vista prévia · a mesma função com dois callbacks"
				height={230}
				html={demoCallbackHtml}
				css={demoFuncoesCss}
				js={demoCallbackJs}
			/>
			<CodeTabs
				html={demoCallbackHtml}
				css={demoFuncoesCss}
				js={demoCallbackJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Arrow Functions como Callbacks</SectionTitle>
			<p className="mb-4">
				A sintaxe curta da seta torna-a ideal para callbacks de uma linha. Os
				métodos de array são o exemplo mais claro: recebem uma função e
				aplicam-na a cada elemento.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>O que faz</th>
							<th className={tableHead}>O que devolve</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>forEach</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Percorre o array e executa o callback uma vez por elemento.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>undefined</Code>: não se pode encadear.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>map</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Transforma cada elemento com o callback.
							</td>
							<td className="px-4 py-3 align-top">
								Um array novo, do mesmo tamanho.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>filter</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Deixa passar os elementos para os quais o callback devolve{" "}
								<Code>true</Code>.
							</td>
							<td className="px-4 py-3 align-top">
								Um array novo, igual ou mais curto.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const alunos = [
  { nome: "Ana", nota: 90 },
  { nome: "Luís", nota: 65 },
  { nome: "João", nota: 85 },
  { nome: "Elena", nota: 75 },
];

// filter deixa só os aprovados
const aprovados = alunos.filter((a) => a.nota >= 70);

// map fica com os nomes do resultado anterior
const nomes = aprovados.map((a) => a.nome);

console.log(nomes); // ["Ana", "João", "Elena"]`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Arrays novos, não mutação">
				<Code>map</Code> e <Code>filter</Code> não tocam no array original:
				devolvem um novo. <Code>forEach</Code> não devolve nada, por isso não
				pode encadear um <Code>map</Code> depois dele.
			</Callout>

			<Subhead>Os três métodos, em direto</Subhead>
			<p className="mb-4">
				Mova a nota mínima e veja os três métodos em ação sobre o mesmo grupo:{" "}
				<Code>map</Code> para as notas, <Code>filter</Code> para os aprovados e{" "}
				<Code>forEach</Code> para as mensagens.
			</p>
			<LivePreview
				label="Vista prévia · filter, map e forEach sobre os mesmos alunos"
				height={250}
				html={demoMetodosHtml}
				css={demoFuncoesCss}
				js={demoMetodosJs}
			/>
			<CodeTabs
				html={demoMetodosHtml}
				css={demoFuncoesCss}
				js={demoMetodosJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>O this das Arrow Functions</SectionTitle>
			<p className="mb-4">
				Uma arrow function não cria o seu próprio <Code>this</Code>: herda o do
				âmbito onde é definida. Isso torna-a perfeita para callbacks, mas
				descarta-a para outras coisas onde precisa mesmo do contexto do objeto.
			</p>
			<Subhead>Quando serve e quando não</Subhead>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Aspeto</th>
							<th className={tableHead}>
								<Code>function</Code>
							</th>
							<th className={tableHead}>Arrow function</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>this</Code>
							</td>
							<td className="px-4 py-3 align-top">
								É próprio e depende de como é chamada.
							</td>
							<td className="px-4 py-3 align-top">
								Herda-se do âmbito onde é definida.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>new</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Pode ser usada como construtor.
							</td>
							<td className="px-4 py-3 align-top">
								Não: lança um <Code>TypeError</Code>.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								<Code>arguments</Code>
							</td>
							<td className="px-4 py-3 align-top">Tem o seu.</td>
							<td className="px-4 py-3 align-top">
								Não tem um próprio; usa o do âmbito que a rodeia.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`const pessoa = {
  nome: "Ana",
  saudarNormal: function () {
    return "Olá, " + this.nome;
  },
  saudarSeta: () => "Olá, " + this.nome,
};

console.log(pessoa.saudarNormal()); // "Olá, Ana"
console.log(pessoa.saudarSeta());   // "Olá, undefined"`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Não são intercambiáveis">
				Use <Code>function</Code> para métodos de um objeto que precisam de{" "}
				<Code>this</Code> e para construtores. Use seta para callbacks curtos e
				para funções que não dependem do contexto. Na conferência 26 vê{" "}
				<Code>this</Code> a fundo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Processador de Dados de Alunos
			</SectionTitle>
			<p className="mb-4">
				Vai aplicar setas e callbacks sobre uma lista real. No fim terá
				filtragem, transformação e percurso do mesmo grupo de dados.
			</p>
			<p className="mb-4">
				Copie este array para o início do seu <Code>main.js</Code>:
			</p>
			<CodeTabs
				js={`const alunos = [
  { nome: "Ana", nota: 90, curso: "Matemática" },
  { nome: "Luís", nota: 65, curso: "História" },
  { nome: "João", nota: 85, curso: "Matemática" },
  { nome: "Elena", nota: 75, curso: "Ciências" },
  { nome: "Carlos", nota: 50, curso: "Matemática" },
];`}
				defaultTab="js"
			/>
			<ol className="mt-4 flex flex-col gap-3">
				<Step number={1} title="Filtre os aprovados">
					Com <Code>filter</Code> e uma arrow function, crie{" "}
					<Code>alunosAprovados</Code> com os que têm uma <Code>nota</Code> de{" "}
					<Code>70</Code> ou mais. Imprima o resultado com{" "}
					<Code>console.log</Code>.
				</Step>
				<Step number={2} title="Mapeie os nomes">
					Com <Code>map</Code> e uma arrow function, crie{" "}
					<Code>nomesAlunos</Code> com só os nomes do array original. Imprima o
					resultado.
				</Step>
				<Step number={3} title="Mensagem aos aprovados">
					Com <Code>forEach</Code> sobre <Code>alunosAprovados</Code>, imprima
					uma mensagem por cada um:{" "}
					<Code>&quot;Parabéns, Ana! Aprovado(a) a Matemática&quot;</Code>.
				</Step>
				<Step number={4} title="Desafio: encadeie filter e map">
					Numa só linha, filtre os de <Code>&quot;Matemática&quot;</Code> que
					aprovaram e mapeie os seus nomes. Guarde o resultado e imprima-o.
				</Step>
			</ol>
			<Callout variant="warning" title="forEach não devolve um array">
				Se tentar <Code>alunos.forEach(...).map(...)</Code>, o segundo método
				falha: <Code>forEach</Code> devolve <Code>undefined</Code>. Para
				transformar dados use <Code>map</Code>; <Code>forEach</Code> é só para
				percorrer e mostrar.
			</Callout>
			<Callout variant="tip" title="Leia a seta da esquerda para a direita">
				<Code>(a) =&gt; a.nome</Code> lê-se: &quot;recebe um elemento e devolve
				o seu nome&quot;. Se precisar de dois dados do elemento, use{" "}
				<Code>(a) =&gt; a.nome + &quot; &quot; + a.nota</Code>. E se precisar de
				várias linhas, volte às chavetas.
			</Callout>
		</section>
	</div>
);

export default Lecture24Pt;
