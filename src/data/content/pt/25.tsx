import { ArrowUp, Boxes, Rows3 } from "lucide-react";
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

const demoEscopoCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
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
.boton:disabled {
  background-color: #9ca3af;
  cursor: default;
}
.secundario {
  background-color: #e5e7eb;
  color: #1f2937;
}
.lista {
  margin: 0;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #1e3a8a;
  font-size: 0.85rem;
}
.lista div { margin: 0 0 2px; }`;

const demoBlocoHtml = `<p class="etiqueta">Escopo de bloco, passo a passo</p>
<button id="paso" class="boton" type="button">Passo 1 de 3</button>
<button id="reiniciar" class="boton secundario" type="button">Reiniciar</button>
<div id="salida-bloque" class="lista"></div>`;

const demoBlocoJs = `const salida = document.querySelector("#salida-bloque");
const paso = document.querySelector("#paso");
const reiniciar = document.querySelector("#reiniciar");
let visibles = 0;
let lineas = [];

function calcular() {
  const resultado = [];
  {
    var escapa = "var continua vivo fora do bloco";
    let queda = "let morre ao fechar o bloco";
    resultado.push("Dentro do bloco: queda = " + queda);
  }
  resultado.push("Fora do bloco, var: " + escapa);
  try {
    resultado.push("Fora do bloco, let: " + queda);
  } catch (e) {
    resultado.push("Fora do bloco, let → " + e.name + ": " + e.message);
  }
  return resultado;
}

function pintar() {
  salida.innerHTML = "";
  lineas.slice(0, visibles).forEach((texto) => {
    const fila = document.createElement("div");
    fila.textContent = texto;
    salida.appendChild(fila);
  });
}

function avanzar() {
  if (visibles < lineas.length) {
    visibles = visibles + 1;
    if (visibles === lineas.length) {
      paso.textContent = "Pronto";
      paso.disabled = true;
    } else {
      paso.textContent = "Passo " + (visibles + 1) + " de " + lineas.length;
    }
  }
  pintar();
}

function reiniciarDemo() {
  visibles = 0;
  paso.disabled = false;
  paso.textContent = "Passo 1 de " + lineas.length;
  pintar();
}

lineas = calcular();
paso.addEventListener("click", avanzar);
reiniciar.addEventListener("click", reiniciarDemo);
pintar();`;

const demoHoistingHtml = `<p class="etiqueta">Hoisting de var e de funções</p>
<div id="salida-hoisting" class="lista"></div>`;

const demoHoistingJs = `const salida = document.querySelector("#salida-hoisting");

function agregar(texto) {
  const fila = document.createElement("div");
  fila.textContent = texto;
  salida.appendChild(fila);
}

agregar("Antes da linha, typeof nome → " + typeof nome);
agregar("Antes da linha, saudar('Ana') → " + saudar("Ana"));

var nome = "Carlos";

agregar("Depois da linha, nome → " + nome);

function saudar(quem) {
  return "Olá, " + quem;
}`;

const demoTdzHtml = `<p class="etiqueta">Temporal Dead Zone, em ordem de leitura</p>
<div id="salida-tdz" class="lista"></div>`;

const demoTdzJs = `const salida = document.querySelector("#salida-tdz");

function agregar(texto) {
  const fila = document.createElement("div");
  fila.textContent = texto;
  salida.appendChild(fila);
}

try {
  agregar("Antes do let, idade → " + idade);
} catch (e) {
  agregar("Antes do let → " + e.name + ": " + e.message);
}

let idade = 30;
agregar("Depois do let, idade → " + idade);

try {
  agregar("Antes do const, nome → " + nome);
} catch (e) {
  agregar("Antes do const → " + e.name + ": " + e.message);
}

const nome = "Ana";
agregar("Depois do const, nome → " + nome);`;

const Lecture25Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Escopo: o Mapa das suas Variáveis</SectionTitle>
			<p className="mb-4">
				Até agora escreveu variáveis e funções sem se perguntar onde vivem. O{" "}
				<strong>escopo</strong> responde exatamente a isso:{" "}
				<em>a partir de que linhas posso usar este nome?</em>. É a regra que
				decide que variável pode ler em cada ponto do programa.
			</p>
			<p className="mb-4">
				O <strong>hoisting</strong> é a outra face da moeda: antes de executar,
				o JavaScript registra as declarações do seu escopo. Esse registro prévio
				explica porque <Code>var</Code> vale <Code>undefined</Code> antes da sua
				linha e porque <Code>let</Code> e <Code>const</Code> lançam um erro.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Escopo"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					A zona do programa onde um nome existe. Decide-se no lugar onde o
					declara, não onde o usa.
				</ConceptCard>
				<ConceptCard
					icon={<Rows3 className="h-5 w-5" aria-hidden />}
					title="Bloco"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Qualquer par de chavetas: o corpo de um <Code>if</Code>, de um{" "}
					<Code>for</Code> ou de uma função.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowUp className="h-5 w-5" aria-hidden />}
					title="Hoisting"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					O registro prévio das declarações no início do seu escopo, antes de
					executar a primeira linha.
				</ConceptCard>
			</div>

			<Subhead>Como o JavaScript procura um nome</Subhead>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Olha no bloco atual">
					Se o nome está declarado no bloco onde escreveu a linha, usa-o. Esse é
					o seu escopo mais próximo.
				</Step>
				<Step number={2} title="Se não está, sobe um nível">
					Procura no bloco que contém o anterior, e assim para fora, até chegar
					ao escopo global.
				</Step>
				<Step number={3} title="Se não aparece em nenhum, erro">
					Se nenhum escopo o declara, obtém um <Code>ReferenceError</Code>: o
					nome não existe para essa linha.
				</Step>
			</ol>
			<CodeTabs
				js={`const planeta = "Terra"; // escopo global

function mostrar() {
  const lua = "Lua"; // escopo da função

  function aninhada() {
    console.log(lua);     // "Lua": sobe um nível e encontra
    console.log(planeta); // "Terra": sobe até o global
  }

  aninhada();
}

mostrar();
// console.log(lua); // ReferenceError: lua is not defined

// A sombra: o nome local cobre o global
const mensagem = "global";
function falar() {
  const mensagem = "local";
  console.log(mensagem); // "local"
}
falar();
console.log(mensagem); // "global"`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>Escopo Global e de Função</SectionTitle>
			<p className="mb-4">
				Uma variável declarada fora de toda função e de todo bloco vive no{" "}
				<strong>escopo global</strong>: qualquer parte do ficheiro pode lê-la.
				Uma declarada com <Code>var</Code> dentro de uma função vive no{" "}
				<strong>escopo dessa função</strong> e não pode ser tocada de fora.
			</p>
			<CodeTabs
				js={`const planeta = "Terra"; // global

function mostrarPlaneta() {
  var segredo = "123"; // de função
  console.log(planeta); // "Terra": vê-o pela cadeia
  console.log(segredo); // "123"
}

mostrarPlaneta();
console.log(planeta); // "Terra"
// console.log(segredo); // ReferenceError: segredo is not defined`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Cuidado com o escopo global">
				Abusar de variáveis globais traz colisões de nomes: qualquer parte do
				programa pode pisar o mesmo nome. Declare dentro do escopo mais pequeno
				de que precisa e deixe o global para o que é mesmo de todo o ficheiro.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Escopo de Bloco</SectionTitle>
			<p className="mb-4">
				Um <strong>bloco</strong> é qualquer par de chavetas: o corpo de um{" "}
				<Code>if</Code>, de um <Code>for</Code> ou até um par de chavetas
				sozinho. <Code>let</Code> e <Code>const</Code> respeitam esse limite;{" "}
				<Code>var</Code> ignora-o e fica na função (ou no global).
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Declaração</th>
							<th className={tableHead}>Escopo</th>
							<th className={tableHead}>Pode ser reatribuída?</th>
							<th className={tableHead}>Pode ser redeclarada?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>var</Code>
							</td>
							<td className="px-4 py-3 align-top">Função ou global.</td>
							<td className="px-4 py-3 align-top">Sim.</td>
							<td className="px-4 py-3 align-top">Sim, no mesmo escopo.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>let</Code>
							</td>
							<td className="px-4 py-3 align-top">Bloco.</td>
							<td className="px-4 py-3 align-top">Sim.</td>
							<td className="px-4 py-3 align-top">Não.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>const</Code>
							</td>
							<td className="px-4 py-3 align-top">Bloco.</td>
							<td className="px-4 py-3 align-top">Não.</td>
							<td className="px-4 py-3 align-top">Não.</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`if (true) {
  let poder = "Voar";
  const fraqueza = "Kriptonita";
  var cor = "Vermelho";
}

console.log(cor);         // "Vermelho": var ignora o bloco
// console.log(poder);    // ReferenceError: poder is not defined
// console.log(fraqueza); // ReferenceError: fraqueza is not defined`}
				defaultTab="js"
			/>

			<Subhead>O bloco, em direto</Subhead>
			<p className="mb-4">
				Clique nos passos e veja o que sobrevive ao bloco e o que não. A
				terceira linha é a tentativa de ler <Code>let</Code> de fora: o
				resultado é um erro, e mostramos o seu nome e a sua mensagem.
			</p>
			<LivePreview
				label="Vista prévia · var escapa do bloco, let não"
				height={250}
				html={demoBlocoHtml}
				css={demoEscopoCss}
				js={demoBlocoJs}
			/>
			<CodeTabs
				html={demoBlocoHtml}
				css={demoEscopoCss}
				js={demoBlocoJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Prefira let e const">
				O escopo de bloco é a razão principal para não usar <Code>var</Code> em
				código novo: <Code>let</Code> e <Code>const</Code> dão um limite
				previsível e evitam que uma variável escape de onde não devia.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Hoisting de Variáveis</SectionTitle>
			<p className="mb-4">
				Antes de executar o ficheiro, o JavaScript registra as declarações de
				cada escopo. Com <Code>var</Code> eleva-se apenas a{" "}
				<strong>declaração</strong>, não a atribuição: a variável existe desde o
				início do escopo, mas vale <Code>undefined</Code> até o código chegar à
				sua linha.
			</p>
			<CodeTabs
				js={`console.log(meuNome); // undefined: não é um erro
var meuNome = "Carlos";
console.log(meuNome); // "Carlos"

// O que o JavaScript executa, na prática:
// var meuNome;
// console.log(meuNome);
// meuNome = "Carlos";
// console.log(meuNome);`}
				defaultTab="js"
			/>

			<Subhead>O hoisting, em direto</Subhead>
			<p className="mb-4">
				Este trecho executa tal como está: primeiro consulta o tipo de{" "}
				<Code>nome</Code> e chama <Code>saudar</Code> antes das suas linhas de
				declaração. Veja as três saídas.
			</p>
			<LivePreview
				label="Vista prévia · var e função usados antes da sua linha"
				height={170}
				html={demoHoistingHtml}
				css={demoEscopoCss}
				js={demoHoistingJs}
			/>
			<CodeTabs
				html={demoHoistingHtml}
				css={demoEscopoCss}
				js={demoHoistingJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="undefined não é um valor">
				Que o <Code>console.log</Code> não falhe não significa que esteja bem.{" "}
				<Code>undefined</Code> é a ausência de valor: se operar com ele, obtém{" "}
				<Code>NaN</Code> ou resultados estranhos. Declare antes de usar.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				Temporal Dead Zone e Hoisting de Funções
			</SectionTitle>
			<p className="mb-4">
				<Code>let</Code> e <Code>const</Code> também são içadas, mas não são
				inicializadas: ficam na <strong>Temporal Dead Zone</strong> (TDZ) até à
				sua linha. Tocar na variável dentro dessa zona lança um{" "}
				<Code>ReferenceError</Code>, mesmo que o nome exista no escopo.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Tipo</th>
							<th className={tableHead}>É içada?</th>
							<th className={tableHead}>Antes da sua linha</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>var</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim, só a declaração.</td>
							<td className="px-4 py-3 align-top">
								Vale <Code>undefined</Code>.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>let</Code> / <Code>const</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Sim, para o início do bloco.
							</td>
							<td className="px-4 py-3 align-top">
								<Code>ReferenceError</Code> (TDZ).
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>function nome()</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim, completa.</td>
							<td className="px-4 py-3 align-top">Pode ser chamada.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>const nome = function ()</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim, só a variável.</td>
							<td className="px-4 py-3 align-top">
								<Code>ReferenceError</Code> (TDZ).
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<CodeTabs
				js={`// console.log(idade); // ReferenceError: Cannot access 'idade' before initialization
let idade = 30;
console.log(idade); // 30

// console.log(nome); // ReferenceError: Cannot access 'nome' before initialization
const nome = "Ana";
console.log(nome); // "Ana"

// As declarações de função estão completas antes da sua linha
console.log(saudar("Ana")); // "Olá, Ana"

function saudar(quem) {
  return "Olá, " + quem;
}`}
				defaultTab="js"
			/>

			<Subhead>A TDZ, em direto</Subhead>
			<p className="mb-4">
				O código tenta ler <Code>idade</Code> e <Code>nome</Code> antes das suas
				declarações, captura o erro e mostra-o. Repare na mensagem: não diz
				&quot;não existe&quot;, diz que não se pode aceder antes de a
				inicializar.
			</p>
			<LivePreview
				label="Vista prévia · let e const antes da sua linha"
				height={230}
				html={demoTdzHtml}
				css={demoEscopoCss}
				js={demoTdzJs}
			/>
			<CodeTabs
				html={demoTdzHtml}
				css={demoEscopoCss}
				js={demoTdzJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="A TDZ é sua amiga">
				A TDZ obriga-o a declarar antes de usar. Esse erro cedo é melhor do que
				um <Code>undefined</Code> silencioso que se propaga por todo o programa
				e aparece tarde, longe da sua causa.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Preveja o Resultado</SectionTitle>
			<p className="mb-4">
				Analise os três trechos. Sem os executar, anote o que cada{" "}
				<Code>console.log</Code> mostra: um valor, <Code>undefined</Code> ou um
				erro. Depois confirme as suas previsões na consola do navegador.
			</p>
			<p className="mt-4 mb-2 font-semibold">
				Trecho 1: duas consolas, uma função
			</p>
			<CodeTabs
				js={`var a = 1;

function minhaFuncao() {
  console.log(a);
  var a = 2;
  console.log(a);
}

minhaFuncao();`}
				defaultTab="js"
			/>
			<p className="mt-4 mb-2 font-semibold">
				Trecho 2: o mesmo nome, dois blocos
			</p>
			<CodeTabs
				js={`let b = "global";

if (true) {
  let b = "bloco";
  console.log(b);
}

console.log(b);`}
				defaultTab="js"
			/>
			<p className="mt-4 mb-2 font-semibold">Trecho 3: antes da declaração</p>
			<CodeTabs
				js={`console.log(c);
let c = 10;`}
				defaultTab="js"
			/>
			<ol className="mt-4 flex flex-col gap-3">
				<Step number={1} title="Preveja com lápis e papel">
					Escreva uma linha por <Code>console.log</Code> com o que acha que
					mostra. Não execute ainda.
				</Step>
				<Step number={2} title="Execute os três trechos">
					Abra a consola do navegador e cole cada trecho em separado. Copie a
					saída real.
				</Step>
				<Step number={3} title="Explique cada diferença">
					Se falhou, identifique a causa: hoisting de <Code>var</Code>, um bloco
					que esconde o nome ou a TDZ de <Code>let</Code>.
				</Step>
				<Step number={4} title="Escreva os seus próprios casos">
					Invente um trecho que mostre <Code>undefined</Code> e outro que lance{" "}
					<Code>ReferenceError</Code>. Explique porque cada um faz o que faz.
				</Step>
			</ol>
			<Callout variant="tip" title="A regra que resolve quase tudo">
				Pergunte-se sempre duas coisas:{" "}
				<em>em que bloco está declarado este nome?</em> e{" "}
				<em>a linha atual está antes ou depois dessa declaração?</em>. Com essas
				duas respostas prevê o resultado sem executar nada.
			</Callout>
		</section>
	</div>
);

export default Lecture25Pt;
