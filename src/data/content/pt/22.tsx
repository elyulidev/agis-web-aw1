import { DoorOpen, Repeat } from "lucide-react";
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

const demoBuclesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; }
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
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px 12px;
  font-size: 0.85rem;
}`;

const demoTabuaHtml = `<p class="etiqueta">Tabuada do número</p>
<input id="numero" class="control" type="range" min="1" max="10" value="7" />
<p id="titulo" class="valor">Tabuada do 7</p>
<ul id="lista" class="lista"></ul>`;

const demoTabuaJs = `const input = document.querySelector("#numero");
const titulo = document.querySelector("#titulo");
const lista = document.querySelector("#lista");

function pintar() {
  const numero = Number(input.value);
  titulo.textContent = "Tabuada do " + numero;
  lista.innerHTML = "";

  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("li");
    fila.textContent = numero + " x " + i + " = " + numero * i;
    lista.append(fila);
  }
}

input.addEventListener("input", pintar);
pintar();`;

const demoVoltasHtml = `<p class="etiqueta">Vidas ao começar</p>
<input id="vidas" class="control" type="range" min="0" max="4" value="0" />
<p id="com-while" class="resultado"></p>
<p id="com-do" class="resultado"></p>`;

const demoVoltasJs = `const input = document.querySelector("#vidas");
const comWhile = document.querySelector("#com-while");
const comDo = document.querySelector("#com-do");

function pintar() {
  const vidas = Number(input.value);

  let voltasWhile = 0;
  let i = vidas;
  while (i > 0) {
    voltasWhile++;
    i--;
  }

  let voltasDo = 0;
  let j = vidas;
  do {
    voltasDo++;
    j--;
  } while (j > 0);

  comWhile.textContent = "while (vidas > 0) → " + voltasWhile + " voltas";
  comDo.textContent = "do...while (vidas > 0) → " + voltasDo + " voltas";
}

input.addEventListener("input", pintar);
pintar();`;

const demoFluxoHtml = `<p class="etiqueta">Percorrer de 1 a</p>
<input id="ate" class="control" type="range" min="5" max="20" value="10" />
<p id="impares" class="resultado"></p>
<p id="primeiro" class="resultado"></p>`;

const demoFluxoJs = `const input = document.querySelector("#ate");
const impares = document.querySelector("#impares");
const primeiro = document.querySelector("#primeiro");

function pintar() {
  const ate = Number(input.value);

  const impressos = [];
  for (let i = 1; i <= ate; i++) {
    if (i % 2 === 0) {
      continue;
    }
    impressos.push(i);
  }

  let encontrado = null;
  for (let i = 101; i < 200; i++) {
    if (i % 7 === 0) {
      encontrado = i;
      break;
    }
  }

  impares.textContent =
    "continue → ímpares de 1 a " + ate + ": " + impressos.join(", ");
  primeiro.textContent =
    "break → primeiro múltiplo de 7 depois de 100: " + encontrado;
}

input.addEventListener("input", pintar);
pintar();`;

const Lecture22Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Repetindo Tarefas sem Repetir Código
			</SectionTitle>
			<p className="mb-4">
				Imagine que precisa de mostrar uma lista de 100 produtos ou saudar 50
				utilizadores. Copiaria e colaria o mesmo código 100 ou 50 vezes? Claro
				que não! A programação baseia-se na eficiência. Para realizar tarefas
				repetitivas, utilizamos <strong>laços</strong> (ou <em>loops</em> em
				inglês). Um laço é uma estrutura de controlo que repete um bloco de
				código várias vezes até que uma condição de saída seja cumprida.
			</p>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Iteração"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Cada volta completa do bloco. Um laço de 10 voltas tem 10 iterações, e
					o contador diz em qual vai.
				</ConceptCard>
				<ConceptCard
					icon={<DoorOpen className="h-5 w-5" aria-hidden />}
					title="Condição de saída"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					O que decide quando o laço pára. Se nunca se tornar <Code>false</Code>
					, o laço nunca termina.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Pré-visualização · o mesmo trabalho, copiado e com laço">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								A copiar e colar
							</p>
							<ol className="space-y-1 text-sm">
								<li>console.log(&quot;Produto 1&quot;)</li>
								<li>console.log(&quot;Produto 2&quot;)</li>
								<li>console.log(&quot;Produto 3&quot;)</li>
								<li className="text-gray-500">... mais 97 linhas</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								Se o formato mudar, há 100 linhas para alterar.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Com um laço
							</p>
							<ol className="space-y-1 font-mono text-sm">
								<li>for (let i = 1; i &lt;= 100; i++) {"{"}</li>
								<li className="pl-4">console.log(&quot;Produto &quot; + i)</li>
								<li>{"}"}</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								São sempre três linhas, para 100 ou para um milhão.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>
				O Laço <Code>for</Code>
			</SectionTitle>
			<p className="mb-4">
				O laço <Code>for</Code> é o mais comum e estruturado. É ideal quando
				sabe de antemão quantas vezes quer que o código se repita. A sua sintaxe
				tem três partes separadas por ponto e vírgula:
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Inicialização">
					É executada uma única vez, no início. Normalmente declara o contador,
					chamado <Code>i</Code> de &quot;índice&quot;.
				</Step>
				<Step number={2} title="Condição">
					É avaliada antes de cada repetição. Enquanto for <Code>true</Code>, o
					laço continua; quando é <Code>false</Code>, termina.
				</Step>
				<Step number={3} title="Incremento ou decremento">
					É executado no final de cada repetição. Atualiza o contador:{" "}
					<Code>i++</Code> é um atalho para <Code>i = i + 1</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// Sintaxe: for (inicialização; condição; incremento)

// Exemplo: imprimir os números de 1 a 5
for (let i = 1; i <= 5; i++) {
  console.log("O número é: " + i);
}

// i++ é um atalho para i = i + 1`}
				defaultTab="js"
			/>

			<Subhead>A tabuada do 7, gerada por um for</Subhead>
			<p className="mb-4">
				Um único <Code>for</Code> percorre de 1 a 10 e reescreve a lista inteira
				de cada vez. Mude o número e repare que o código não muda: só o valor
				que o laço lê.
			</p>
			<LivePreview
				label="Pré-visualização · dez iterações geram dez linhas"
				height={200}
				html={demoTabuaHtml}
				css={demoBuclesCss}
				js={demoTabuaJs}
			/>
			<CodeTabs
				html={demoTabuaHtml}
				css={demoBuclesCss}
				js={demoTabuaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>
				O Laço <Code>while</Code>
			</SectionTitle>
			<p className="mb-4">
				O laço <Code>while</Code> (enquanto) é mais simples: repete um bloco
				enquanto uma condição for verdadeira. É útil quando não sabe exatamente
				quantas iterações precisará, mas sabe quando o laço deve parar.
			</p>
			<Callout variant="warning" title="Cuidado com os laços infinitos">
				Com o <Code>while</Code> é da sua responsabilidade garantir que a
				condição chega a ser <Code>false</Code>. Se se esquecer de atualizar a
				variável de controlo dentro do laço, cria um laço infinito que bloqueia
				o navegador. Com o <Code>for</Code> esse risco é menor, porque o
				incremento está no cabeçalho.
			</Callout>
			<CodeTabs
				js={`let contador = 0; // 1. Inicialização, fora do laço

while (contador < 3) { // 2. Condição
  console.log("Olá!");
  contador++; // 3. Incremento DENTRO do laço. Sem isto, nunca termina.
}`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>
				O Laço <Code>do...while</Code>
			</SectionTitle>
			<p className="mb-4">
				Este laço é uma variante do <Code>while</Code>. A diferença é que a
				condição é avaliada <strong>depois</strong> de executar o bloco. Isso
				garante que o código é executado <strong>pelo menos uma vez</strong>,
				mesmo que a condição seja falsa desde o início.
			</p>
			<CodeTabs
				js={`let i = 5;

do {
  console.log("Esta mensagem é mostrada uma vez.");
  i++;
} while (i < 5); // A condição (5 < 5) é falsa, mas o bloco já foi executado.`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>while</Code> contra <Code>do...while</Code>
			</Subhead>
			<p className="mb-4">
				Os dois laços têm a mesma condição e o mesmo contador. A única diferença
				é quando a condição é verificada. Comece com zero vidas e veja o
				resultado:
			</p>
			<LivePreview
				label="Pré-visualização · a mesma condição, diferente número de voltas"
				height={160}
				html={demoVoltasHtml}
				css={demoBuclesCss}
				js={demoVoltasJs}
			/>
			<CodeTabs
				html={demoVoltasHtml}
				css={demoBuclesCss}
				js={demoVoltasJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>
				Controlando o Fluxo: <Code>break</Code> e <Code>continue</Code>
			</SectionTitle>
			<p className="mb-4">
				Às vezes precisa de mais controlo sobre o laço do que a condição sozinha
				dá.
			</p>

			<Subhead>
				<Code>break</Code>
			</Subhead>
			<p className="mb-4">
				<Code>break</Code> (quebrar) sai do laço imediatamente, mesmo que a
				condição continue verdadeira. Usa-se quando já encontrou o que procurava
				e não vale a pena continuar a percorrer.
			</p>
			<CodeTabs
				js={`// Encontrar o primeiro número divisível por 7 depois de 100
for (let i = 101; i < 200; i++) {
  if (i % 7 === 0) {
    console.log("O primeiro é: " + i);
    break; // Saímos do laço assim que o encontramos
  }
}`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>continue</Code>
			</Subhead>
			<p className="mb-4">
				<Code>continue</Code> (continuar) não quebra o laço: salta o resto do
				código <strong>dessa</strong> iteração e passa à seguinte.
			</p>
			<CodeTabs
				js={`// Imprimir apenas os números ímpares de 1 a 10
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; // É par: salta esta volta e não executa o console.log
  }
  console.log(i);
}`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="A diferença numa frase">
				<Code>break</Code> abandona o laço para sempre. <Code>continue</Code>{" "}
				abandona apenas a volta atual e segue para a seguinte.
			</Callout>

			<Subhead>Os dois, em direto</Subhead>
			<p className="mb-4">
				A primeira linha usa <Code>continue</Code> e depende do controlo; a
				segunda usa <Code>break</Code> e começa sempre em 101:
			</p>
			<LivePreview
				label="Pré-visualização · continue filtra, break corta"
				height={190}
				html={demoFluxoHtml}
				css={demoBuclesCss}
				js={demoFluxoJs}
			/>
			<CodeTabs
				html={demoFluxoHtml}
				css={demoBuclesCss}
				js={demoFluxoJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Tabuada e FizzBuzz</SectionTitle>
			<p className="mb-4">
				Dois exercícios para praticar os laços, do mais simples ao mais difícil.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="A tabuada do 7">
					Com um <Code>for</Code> de 1 a 10, imprima uma linha por cada volta no
					formato <Code>&quot;7 x 1 = 7&quot;</Code>,{" "}
					<Code>&quot;7 x 2 = 14&quot;</Code> e assim até 10.
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>
							O número da tabuada (<Code>7</Code>) é fixo; o que muda em cada
							volta é o contador.
						</li>
						<li>
							O resultado é calculado, não escrito à mão: <Code>7 * i</Code>.
						</li>
					</ul>
				</Step>
				<Step number={2} title="FizzBuzz">
					Percorra de 1 a 100 e imprima:
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>&quot;Fizz&quot; se o número for múltiplo de 3.</li>
						<li>&quot;Buzz&quot; se for múltiplo de 5.</li>
						<li>&quot;FizzBuzz&quot; se for múltiplo de 3 e de 5.</li>
						<li>O número tal como está em qualquer outro caso.</li>
					</ul>
					Dica: dentro do <Code>for</Code> vai uma cadeia{" "}
					<Code>if...else if...else</Code>, e o operador módulo <Code>%</Code>{" "}
					diz se um número é divisível por outro (<Code>i % 3 === 0</Code>).
				</Step>
			</ol>
			<Callout variant="warning" title="No FizzBuzz, o caso de 15 vem primeiro">
				Se verificar <Code>i % 3 === 0</Code> antes de <Code>i % 15 === 0</Code>
				, o 15 entra em &quot;Fizz&quot; e nunca chega a &quot;FizzBuzz&quot;. É
				a mesma armadilha da ordem das condições que viu na conferência
				anterior: comece pelo caso mais específico.
			</Callout>
		</section>
	</div>
);

export default Lecture22Pt;
