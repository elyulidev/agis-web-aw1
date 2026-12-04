import { Boxes, Route, Variable } from "lucide-react";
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
}`;

const demoSaludoHtml = `<p class="etiqueta">O seu nome</p>
<input id="nome" class="control" type="text" value="Ana" />
<p id="saudacao" class="valor">Olá, Ana!</p>
<p id="retorno" class="resultado"></p>`;

const demoSaludoJs = `const input = document.querySelector("#nome");
const saudacao = document.querySelector("#saudacao");
const retorno = document.querySelector("#retorno");

function saudar(nome) {
  return "Olá, " + nome + "!";
}

function pintar() {
  const nome = input.value || "convidado";
  const resultado = saudar(nome);
  saudacao.textContent = resultado;
  retorno.textContent = "A função devolveu: " + resultado;
}

input.addEventListener("input", pintar);
pintar();`;

const demoParametrosHtml = `<p class="etiqueta">Primeiro número</p>
<input id="a" class="control" type="range" min="1" max="10" value="4" />
<p class="etiqueta">Segundo número</p>
<input id="b" class="control" type="range" min="1" max="10" value="6" />
<p id="soma" class="resultado"></p>
<p id="produto" class="resultado"></p>
<p id="faltante" class="resultado"></p>`;

const demoParametrosJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");
const soma = document.querySelector("#soma");
const produto = document.querySelector("#produto");
const faltante = document.querySelector("#faltante");

function somar(x, y) {
  return x + y;
}

function multiplicar(x, y) {
  return x * y;
}

function pintar() {
  const x = Number(a.value);
  const y = Number(b.value);
  soma.textContent = "somar(" + x + ", " + y + ") = " + somar(x, y);
  produto.textContent =
    "multiplicar(" + x + ", " + y + ") = " + multiplicar(x, y);
  faltante.textContent = "somar(" + x + ") = " + somar(x);
}

a.addEventListener("input", pintar);
b.addEventListener("input", pintar);
pintar();`;

const demoExpressaoHtml = `<p class="etiqueta">Número de onde subtraímos</p>
<input id="a" class="control" type="range" min="10" max="100" value="40" />
<p class="etiqueta">Quanto subtraímos</p>
<input id="b" class="control" type="range" min="1" max="9" value="7" />
<p id="resultado" class="resultado"></p>
<p id="tipo" class="resultado"></p>`;

const demoExpressaoJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");
const resultado = document.querySelector("#resultado");
const tipo = document.querySelector("#tipo");

const subtrair = function (x, y) {
  return x - y;
};

function pintar() {
  const x = Number(a.value);
  const y = Number(b.value);
  resultado.textContent = "subtrair(" + x + ", " + y + ") = " + subtrair(x, y);
  tipo.textContent = "typeof subtrair → " + typeof subtrair;
}

a.addEventListener("input", pintar);
b.addEventListener("input", pintar);
pintar();`;

const Lecture23Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				O Que É uma Função? Empacotando o Código
			</SectionTitle>
			<p className="mb-4">
				Até agora o seu código executa de cima para baixo, uma linha depois da
				outra. O que acontece se a mesma tarefa aparecer três vezes? Copiar e
				colar vai contra o princípio mais importante da programação:{" "}
				<strong>DRY (Don&apos;t Repeat Yourself, não se repita)</strong>.
			</p>
			<p className="mb-4">
				Uma <strong>função</strong> é um bloco de código com nome, criado para
				fazer uma tarefa concreta. Pense nela como uma receita de cozinha: tem
				um nome (&quot;fazer uma omelete&quot;), aceita ingredientes (os
				parâmetros) e segue passos para produzir um resultado (o valor de
				retorno). Escreve-se uma vez e usa-se quantas vezes quiser.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Função"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					O bloco reutilizável. Define-se uma vez e executa-se cada vez que for
					chamado.
				</ConceptCard>
				<ConceptCard
					icon={<Variable className="h-5 w-5" aria-hidden />}
					title="Parâmetro"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					A variável que a função recebe entre parênteses. É o dado de que ela
					precisa para trabalhar.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Return"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					O valor que a função devolve a quem a chamou. É a saída da receita.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Vista prévia · a mesma saudação, copiada e dentro de uma função">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Copiando e colando
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>console.log(&quot;Olá, Ana!&quot;)</li>
								<li>console.log(&quot;Olá, Luís!&quot;)</li>
								<li>console.log(&quot;Olá, Marta!&quot;)</li>
								<li className="text-gray-500">... uma linha por pessoa</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Se o formato da saudação mudar, há que tocar em todas as linhas.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Com uma função
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>{"function saudar(nome) {"}</li>
								<li className="pl-4">
									return &quot;Olá, &quot; + nome + &quot;!&quot;
								</li>
								<li>{"}"}</li>
								<li>saudar(&quot;Ana&quot;)</li>
								<li>saudar(&quot;Luís&quot;)</li>
								<li>saudar(&quot;Marta&quot;)</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								O formato vive num só lugar: no corpo da função.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>Declaração de Função</SectionTitle>
			<p className="mb-4">
				É a forma mais clássica e direta de criar uma função. A sua estrutura
				tem quatro partes:
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="A palavra-chave function">
					Toda declaração começa com <Code>function</Code>, em minúsculas. É ela
					que diz ao JavaScript que vem uma função.
				</Step>
				<Step number={2} title="O nome">
					Depois vem o nome, em camelCase: <Code>saudar</Code>,{" "}
					<Code>calcularTotal</Code>. Com esse nome vai chamá-la mais tarde.
				</Step>
				<Step number={3} title="Os parênteses com parâmetros">
					Entre parênteses vão os dados de que a função precisa, separados por
					vírgulas. Se não precisa de nenhum, os parênteses ficam vazios:{" "}
					<Code>()</Code>.
				</Step>
				<Step number={4} title="O corpo entre chavetas">
					Entre <Code>{"{ }"}</Code> vai o código que executa em cada chamada, e
					lá dentro vive o <Code>return</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// 1. Declaração da função
function somar(numeroA, numeroB) {
  const resultado = numeroA + numeroB;
  return resultado; // Devolve o valor calculado
}

// 2. Chamada (ou invocação) da função
const resultadoSoma = somar(5, 10); // Passamos 5 e 10 como argumentos

console.log(resultadoSoma); // 15`}
				defaultTab="js"
			/>

			<Subhead>O return</Subhead>
			<p className="mb-4">
				<Code>return</Code> faz duas coisas ao mesmo tempo: corta a função nesse
				ponto e devolve o valor a quem a chamou. Se uma função não tem{" "}
				<Code>return</Code>, devolve <Code>undefined</Code>.
			</p>
			<CodeTabs
				js={`function somar(a, b) {
  return a + b; // Devolve o resultado
}

console.log(somar(5, 10)); // 15

function saudar(nome) {
  console.log("Olá, " + nome + "!");
  // Sem return: devolve undefined
}

const resultado = saudar("Ana"); // Imprime "Olá, Ana!"
console.log(resultado); // undefined`}
				defaultTab="js"
			/>

			<Subhead>A mesma função, em direto</Subhead>
			<p className="mb-4">
				Escreva o seu nome e veja as duas saídas: o valor que a página mostra e
				o valor que a função devolveu.
			</p>
			<LivePreview
				label="Vista prévia · uma declaração que recebe um nome"
				height={190}
				html={demoSaludoHtml}
				css={demoFuncoesCss}
				js={demoSaludoJs}
			/>
			<CodeTabs
				html={demoSaludoHtml}
				css={demoFuncoesCss}
				js={demoSaludoJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>Parâmetros e Argumentos</SectionTitle>
			<p className="mb-4">
				Não são a mesma coisa, apesar de se confundirem todo o tempo. O{" "}
				<strong>parâmetro</strong> é a variável que se declara na definição; o{" "}
				<strong>argumento</strong> é o valor real que se passa na chamada.
			</p>
			<CodeTabs
				js={`// a e b são os PARÂMETROS
function somar(a, b) {
  return a + b;
}

// 5 e 10 são os ARGUMENTOS
console.log(somar(5, 10)); // 15`}
				defaultTab="js"
			/>

			<Subhead>Se faltar um argumento</Subhead>
			<p className="mb-4">
				O JavaScript não reclama: o parâmetro que sobra fica em{" "}
				<Code>undefined</Code> e a operação dá <Code>NaN</Code>.
			</p>
			<CodeTabs
				js={`function somar(a, b) {
  return a + b;
}

console.log(somar(5)); // NaN: b vale undefined, e 5 + undefined é NaN`}
				defaultTab="js"
			/>

			<Subhead>Valores por omissão</Subhead>
			<p className="mb-4">
				Pode dar um valor ao parâmetro com <Code>=</Code>. Esse valor só é usado
				se o argumento faltar ou chegar como <Code>undefined</Code>.
			</p>
			<CodeTabs
				js={`function saudar(nome = "convidado") {
  return "Olá, " + nome + "!";
}

console.log(saudar()); // "Olá, convidado!"
console.log(saudar("Ana")); // "Olá, Ana!"`}
				defaultTab="js"
			/>

			<Subhead>Dois parâmetros, em direto</Subhead>
			<p className="mb-4">
				Mova os dois controlos e veja três resultados: a soma, o produto e o que
				acontece quando chama a função com um só argumento.
			</p>
			<LivePreview
				label="Vista prévia · a mesma função com um e com dois argumentos"
				height={220}
				html={demoParametrosHtml}
				css={demoFuncoesCss}
				js={demoParametrosJs}
			/>
			<CodeTabs
				html={demoParametrosHtml}
				css={demoFuncoesCss}
				js={demoParametrosJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Expressão de Função</SectionTitle>
			<p className="mb-4">
				Em JavaScript as funções são valores como um número ou um texto: podem
				ser guardadas numa variável, passadas como argumento e devolvidas por
				outra função. Uma <strong>expressão de função</strong> é exatamente
				isso: criar a função e atribuí-la a uma constante.
			</p>
			<CodeTabs
				js={`// A função fica guardada na constante "subtrair"
const subtrair = function (a, b) {
  return a - b;
};

console.log(subtrair(20, 7)); // 13
console.log(typeof subtrair); // "function"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Mesmo trabalho, outra sintaxe">
				A função faz o mesmo que uma declaração. Muda onde vive: agora é o valor
				de uma constante, e por isso é chamada com o nome da constante,{" "}
				<Code>subtrair(20, 7)</Code>.
			</Callout>

			<Subhead>A expressão também é um valor, em direto</Subhead>
			<p className="mb-4">
				Aqui não há nenhuma declaração <Code>function</Code> com nome: a função
				existe porque a atribuímos a <Code>subtrair</Code>. Repare no{" "}
				<Code>typeof</Code>.
			</p>
			<LivePreview
				label="Vista prévia · uma função guardada numa constante"
				height={210}
				html={demoExpressaoHtml}
				css={demoFuncoesCss}
				js={demoExpressaoJs}
			/>
			<CodeTabs
				html={demoExpressaoHtml}
				css={demoFuncoesCss}
				js={demoExpressaoJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>
				Declaração vs. Expressão: a Diferença Principal
			</SectionTitle>
			<p className="mb-4">
				As duas criam funções, mas não se comportam da mesma forma quando o
				ficheiro carrega. A diferença tem nome: <strong>hoisting</strong>.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Aspecto</th>
							<th className={tableHead}>Declaração</th>
							<th className={tableHead}>Expressão</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top font-semibold">Sintaxe</td>
							<td className="px-4 py-3 align-top">
								<Code>function nome() {"{ }"}</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>const nome = function () {"{ }"}</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">
								Pode ser chamada antes de ser definida?
							</td>
							<td className="px-4 py-3 align-top">
								Sim: o hoisting eleva-a ao início do ficheiro.
							</td>
							<td className="px-4 py-3 align-top">
								Não: a constante ainda não tem a função atribuída.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top font-semibold">Quando usar</td>
							<td className="px-4 py-3 align-top">
								Utilitários que quer chamar de qualquer parte.
							</td>
							<td className="px-4 py-3 align-top">
								Quando a função é mais um valor e não quer que mude.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`// Funciona: a declaração é elevada
console.log(saudar("Ana")); // "Olá, Ana!"

function saudar(nome) {
  return "Olá, " + nome + "!";
}

// Falha: a constante ainda não tem a função atribuída
// console.log(despedir("Ana")); // ReferenceError

const despedir = function (nome) {
  return "Adeus, " + nome + "!";
};

console.log(despedir("Ana")); // "Adeus, Ana!"`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Não é magia: é hoisting">
				Antes de executar o ficheiro, o JavaScript move as declarações de função
				para o início do seu âmbito. As expressões não viajam: ficam na linha
				onde as escreveu. Na conferência 25 vai ver o escopo e o hoisting em
				detalhe.
			</Callout>
			<Callout variant="tip" title="Regra prática">
				Use declaração quando quer chamar a função de qualquer ponto do
				ficheiro. Use expressão quando quer deixar explícito que a função é um
				valor e que não é reatribuída. Escolha um estilo por ficheiro e
				mantenha-o.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: A Calculadora Universal</SectionTitle>
			<p className="mb-4">
				Vai construir o seu próprio conjunto de ferramentas matemáticas. Nesta
				tarefa pratica as duas formas de criar funções com o mesmo trabalho.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Parta do seu main.js">
					Abra o seu ficheiro <Code>main.js</Code> e apague o conteúdo anterior.
					Tudo o que é desta tarefa vive lá.
				</Step>
				<Step number={2} title="Quatro declarações">
					Crie quatro funções com <Code>function</Code>:{" "}
					<Code>somar(a, b)</Code>, <Code>subtrair(a, b)</Code>,{" "}
					<Code>multiplicar(a, b)</Code> e <Code>dividir(a, b)</Code>. Cada uma
					tem de devolver o resultado com <Code>return</Code>.
				</Step>
				<Step number={3} title="As mesmas quatro como expressão">
					Agora crie as mesmas quatro com expressão, em constantes com outro
					nome: <Code>somarExpressao</Code>, <Code>subtrairExpressao</Code>,{" "}
					<Code>multiplicarExpressao</Code> e <Code>dividirExpressao</Code>.
				</Step>
				<Step number={4} title="Teste as oito">
					Chame cada função com números diferentes e mostre o resultado com{" "}
					<Code>console.log</Code> descritivos, um por linha.
				</Step>
				<Step number={5} title="Desafio: dividir por zero">
					Em <Code>dividir</Code>, verifique se o divisor é <Code>0</Code> com
					um <Code>if</Code> e, nesse caso, devolva o texto{" "}
					<Code>&quot;Erro: não se pode dividir por zero&quot;</Code> em vez da
					divisão.
				</Step>
			</ol>
			<Callout variant="warning" title="Sem return não há valor">
				Se se esquecer do <Code>return</Code>, a função devolve{" "}
				<Code>undefined</Code> e o <Code>console.log</Code> mostra isso. Não é
				um erro de sintaxe: é o valor por omissão.
			</Callout>
			<Callout
				variant="tip"
				title="Como confirmar que devolve e não só imprime"
			>
				Um <Code>console.log</Code> dentro da função imprime mas não devolve.
				Guarde a chamada numa constante e mostre-a: se valer{" "}
				<Code>undefined</Code>, falta o <Code>return</Code>.
			</Callout>
		</section>
	</div>
);

export default Lecture23Pt;
