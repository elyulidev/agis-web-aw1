import { Ban, CircleDashed, Hash, ToggleLeft, Type } from "lucide-react";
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

const demoFichaHtml = `<div class="ficha">
  <p class="titulo">Ficha gerada por JavaScript</p>
  <p>Nome: <strong id="v-nome"></strong></p>
  <p>Idade: <strong id="v-idade"></strong></p>
  <p>Estudante? <strong id="v-estudante"></strong></p>
</div>`;

const demoFichaCss = `.ficha {
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 12px;
  max-width: 260px;
}
.ficha p { margin: 0 0 6px; font-size: 0.875rem; }
.ficha .titulo {
  margin-bottom: 10px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}`;

const demoFichaJs = `const nome = "Ana";
const idade = 30;
const eEstudante = false;

document.querySelector("#v-nome").textContent = nome;
document.querySelector("#v-idade").textContent = idade;
document.querySelector("#v-estudante").textContent = eEstudante;`;

const demoReasignacionHtml = `<div class="linha">
  <div class="painel">
    <button id="btn-let" type="button">Reatribuir com let</button>
    <pre id="log-let">pontuacao = 100</pre>
  </div>
  <div class="painel">
    <button id="btn-const" type="button">Reatribuir uma const</button>
    <pre id="log-const">resposta = "sim"</pre>
  </div>
</div>`;

const demoPanelCss = `.linha { display: flex; flex-wrap: wrap; gap: 12px; }
.painel {
  flex: 1 1 150px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
pre {
  margin: 8px 0 0;
  font-size: 0.78rem;
  white-space: pre-wrap;
  color: #1f2937;
}
pre.error { color: #b91c1c; }`;

const demoReasignacionJs = `let pontuacao = 100;
const resposta = "sim";

document.querySelector("#btn-let").addEventListener("click", () => {
  pontuacao += 50;
  document.querySelector("#log-let").textContent = "pontuacao = " + pontuacao;
});

document.querySelector("#btn-const").addEventListener("click", () => {
  try {
    resposta = "não"; // uma const não pode ser reatribuída
  } catch (error) {
    const log = document.querySelector("#log-const");
    log.textContent = "Erro apanhado: " + error.name;
    log.classList.add("error");
  }
});`;

const demoVarHtml = `<div class="linha">
  <div class="painel">
    <button id="btn-var" type="button">Ler com var</button>
    <pre id="log-var">Sem testar</pre>
  </div>
  <div class="painel">
    <button id="btn-let" type="button">Ler com let</button>
    <pre id="log-let">Sem testar</pre>
  </div>
  <div class="painel">
    <button id="btn-hoisting" type="button">Usar antes de declarar</button>
    <pre id="log-hoisting">Sem testar</pre>
  </div>
</div>`;

const demoVarJs = `document.querySelector("#btn-var").addEventListener("click", () => {
  const log = document.querySelector("#log-var");
  if (true) {
    var mensagem = "declarada dentro";
  }
  log.textContent = "Fora do bloco vale: " + mensagem;
});

document.querySelector("#btn-let").addEventListener("click", () => {
  const log = document.querySelector("#log-let");
  try {
    if (true) {
      let mensagem = "declarada dentro";
    }
    log.textContent = "Fora do bloco vale: " + mensagem;
  } catch (error) {
    log.textContent = "Erro apanhado: " + error.name;
    log.classList.add("error");
  }
});

document.querySelector("#btn-hoisting").addEventListener("click", () => {
  const log = document.querySelector("#log-hoisting");
  log.textContent = "Antes de a declarar vale: " + apelido;
  var apelido = "Silva";
});`;

const demoTiposHtml = `<table class="tabela">
  <thead>
    <tr><th>Valor</th><th>typeof</th></tr>
  </thead>
  <tbody>
    <tr><td>42</td><td id="t-numero"></td></tr>
    <tr><td>"texto"</td><td id="t-string"></td></tr>
    <tr><td>true</td><td id="t-boolean"></td></tr>
    <tr><td>undefined</td><td id="t-undefined"></td></tr>
    <tr><td>null</td><td id="t-null"></td></tr>
  </tbody>
</table>`;

const demoTiposCss = `.tabela { border-collapse: collapse; width: 100%; font-size: 0.85rem; }
.tabela th, .tabela td {
  border-bottom: 1px solid #e5e7eb;
  padding: 6px 8px;
  text-align: left;
}
.tabela th {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.tabela td:last-child { font-family: ui-monospace, monospace; color: #7c3aed; }`;

const demoTiposJs = `document.querySelector("#t-numero").textContent = typeof 42;
document.querySelector("#t-string").textContent = typeof "texto";
document.querySelector("#t-boolean").textContent = typeof true;
document.querySelector("#t-undefined").textContent = typeof undefined;
document.querySelector("#t-null").textContent = typeof null;`;

const demoOperadoresHtml = `<div class="controlos">
  <label>a <input id="a" type="number" value="10" /></label>
  <label>b <input id="b" type="number" value="5" /></label>
</div>
<table class="tabela">
  <tbody>
    <tr><td>a + b</td><td id="r-soma"></td></tr>
    <tr><td>a - b</td><td id="r-subtracao"></td></tr>
    <tr><td>a * b</td><td id="r-multiplicacao"></td></tr>
    <tr><td>a / b</td><td id="r-divisao"></td></tr>
    <tr><td>a % b</td><td id="r-resto"></td></tr>
    <tr><td>a ** b</td><td id="r-potencia"></td></tr>
  </tbody>
</table>`;

const demoOperadoresCss = `.controlos { display: flex; gap: 12px; margin-bottom: 10px; font-size: 0.85rem; }
.controlos input {
  width: 64px;
  margin-left: 4px;
  padding: 4px 6px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #1f2937;
  background-color: #ffffff;
}
.tabela { border-collapse: collapse; width: 100%; font-size: 0.85rem; }
.tabela td {
  border-bottom: 1px solid #e5e7eb;
  padding: 5px 8px;
  font-family: ui-monospace, monospace;
}
.tabela td:last-child { text-align: right; color: #2563eb; }`;

const demoOperadoresJs = `const a = document.querySelector("#a");
const b = document.querySelector("#b");

const atualizar = () => {
  const x = Number(a.value);
  const y = Number(b.value);
  document.querySelector("#r-soma").textContent = x + y;
  document.querySelector("#r-subtracao").textContent = x - y;
  document.querySelector("#r-multiplicacao").textContent = x * y;
  document.querySelector("#r-divisao").textContent = x / y;
  document.querySelector("#r-resto").textContent = x % y;
  document.querySelector("#r-potencia").textContent = x ** y;
};

a.addEventListener("input", atualizar);
b.addEventListener("input", atualizar);
atualizar();`;

const Lecture20Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Armazenando Informação: O que são as Variáveis?
			</SectionTitle>
			<p className="mb-4">
				Imagine que está a cozinhar. Precisa de recipientes para guardar os seus
				ingredientes: uma tigela para a farinha, uma chávena para o açúcar. Em
				programação, esses recipientes chamam-se <strong>variáveis</strong>: um
				contentor com um nome onde guardamos um dado para o usar e modificar
				mais tarde no programa.
			</p>

			<Subhead>Uma variável, um dado guardado</Subhead>
			<p className="mb-4">
				O código declara três variáveis e escreve-as na página. Nada está
				escrito à mão no HTML: sai tudo das variáveis.
			</p>
			<LivePreview
				label="Pré-visualização · a ficha é preenchida a partir do JavaScript"
				height={150}
				html={demoFichaHtml}
				css={demoFichaCss}
				js={demoFichaJs}
			/>
			<CodeTabs
				html={demoFichaHtml}
				css={demoFichaCss}
				js={demoFichaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={2}>
				Declarando Variáveis: <Code>let</Code>, <Code>const</Code> e o porquê de
				não usar <Code>var</Code>
			</SectionTitle>
			<p className="mb-4">
				No JavaScript moderno há duas formas principais de declarar variáveis:{" "}
				<Code>let</Code> e <Code>const</Code>.
			</p>

			<Subhead>
				<Code>let</Code>: o valor pode mudar
			</Subhead>
			<p className="mb-4">
				Usa-se para variáveis cujo valor vai ser reatribuído ao longo do
				programa.
			</p>
			<CodeTabs
				js={`let pontuacao = 100;
console.log(pontuacao); // Mostra 100

pontuacao = 150; // O valor pode ser atualizado
console.log(pontuacao); // Mostra 150`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>const</Code>: o valor não é reatribuído
			</Subhead>
			<p className="mb-4">
				Usa-se para valores que não mudam depois de atribuídos. Se tentar
				reatribuir uma <Code>const</Code>, o JavaScript lança um erro no momento
				em que essa linha é executada.
			</p>
			<CodeTabs
				js={`const nome = "Ana";
console.log(nome); // Mostra "Ana"

// Se descomentar a linha seguinte, o navegador lança um erro:
// nome = "Carlos"; // TypeError: Assignment to constant variable.`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Prática recomendada">
				Use <Code>const</Code> por defeito. Só mude para <Code>let</Code> se
				souber que vai reatribuir a variável. O seu código fica mais seguro e
				mais fácil de ler.
			</Callout>

			<Subhead>Veja ao vivo: let reatribui-se, const não</Subhead>
			<p className="mb-4">
				Cada botão tenta reatribuir a sua variável. A segunda tentativa falha, e
				o erro é apanhado com <Code>try</Code>/<Code>catch</Code> para o
				podermos mostrar no ecrã.
			</p>
			<LivePreview
				label="Pré-visualização · reatribuir com let e com const"
				height={170}
				html={demoReasignacionHtml}
				css={demoPanelCss}
				js={demoReasignacionJs}
			/>
			<CodeTabs
				html={demoReasignacionHtml}
				css={demoPanelCss}
				js={demoReasignacionJs}
				defaultTab="js"
			/>

			<Subhead>O problema real: var não respeita os blocos</Subhead>
			<p className="mb-4">
				<Code>var</Code> era a forma original de declarar variáveis, e arrasta
				dois comportamentos que provocam erros difíceis de encontrar. Um: a
				variável vive em toda a função, não no bloco onde foi escrita, portanto
				o que se declara dentro de um <Code>if</Code> ou de um <Code>for</Code>{" "}
				continua a existir fora. Dois: pode ser lida antes da declaração e o
				JavaScript não avisa, devolve <Code>undefined</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · var escapa do bloco e pode ser lida antes de ser declarada"
				height={210}
				html={demoVarHtml}
				css={demoPanelCss}
				js={demoVarJs}
			/>
			<CodeTabs
				html={demoVarHtml}
				css={demoPanelCss}
				js={demoVarJs}
				defaultTab="js"
			/>
			<p className="mb-4">
				O primeiro botão não falha: imprime o valor que devia estar encerrado no{" "}
				<Code>if</Code>. O segundo tenta o mesmo com <Code>let</Code> e o
				navegador detém-no com um <Code>ReferenceError</Code>. O terceiro usa{" "}
				<Code>var</Code> antes de a declarar e obtém <Code>undefined</Code> em
				vez de um erro.
			</p>

			<Subhead>E ainda pode ser redeclarada sem aviso</Subhead>
			<p className="mb-4">
				Outra armadilha: declarar duas vezes a mesma variável com{" "}
				<Code>var</Code> não gera nenhum erro. O segundo valor sobrepõe-se ao
				primeiro em silêncio.
			</p>
			<CodeTabs
				js={`var estado = "ativo";
var estado = "inativo"; // sem erro: a segunda declaração sobrepõe-se à primeira
console.log(estado); // "inativo"

// Com let ou const o mesmo código nem sequer compila:
// let outro = "ativo";
// let outro = "inativo"; // SyntaxError: Identifier 'outro' has already been declared`}
				defaultTab="js"
			/>

			<Callout variant="warning" title="Por que não se deve usar var">
				<ul className="list-disc space-y-1 pl-5">
					<li>
						Não respeita os blocos <Code>{"{}"}</Code>: o que se declara dentro
						de um <Code>if</Code> ou de um <Code>for</Code> fica vivo fora.
					</li>
					<li>
						Pode ser usada antes de ser declarada e devolve{" "}
						<Code>undefined</Code> em vez de um erro.
					</li>
					<li>Pode ser redeclarada sem aviso, e o valor anterior perde-se.</li>
				</ul>
				<p className="mt-2">
					Em código novo usa-se <Code>const</Code> por defeito e{" "}
					<Code>let</Code> só quando o valor vai mudar. <Code>var</Code> ficou
					como relíquia: aparece em tutoriais antigos e em código legado, e é
					uma fonte típica de bugs.
				</p>
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Tipos de Dados Primitivos</SectionTitle>
			<p className="mb-4">
				O JavaScript tem vários tipos de dados fundamentais que podemos guardar
				em variáveis. Cada um comporta-se de forma diferente.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Type className="h-5 w-5" aria-hidden />}
					title="String (texto)"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Texto entre aspas simples, aspas duplas ou crases. Com crases pode
					incorporar variáveis (<Code>{"${nome}"}</Code>).
				</ConceptCard>
				<ConceptCard
					icon={<Hash className="h-5 w-5" aria-hidden />}
					title="Number (número)"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Qualquer número, inteiro ou com casas decimais. Não se escreve entre
					aspas.
				</ConceptCard>
				<ConceptCard
					icon={<ToggleLeft className="h-5 w-5" aria-hidden />}
					title="Boolean (booleano)"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Só <Code>true</Code> ou <Code>false</Code>. É a base de toda a decisão
					no código.
				</ConceptCard>
				<ConceptCard
					icon={<CircleDashed className="h-5 w-5" aria-hidden />}
					title="undefined"
					iconClassName="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
				>
					A variável existe mas ainda não tem valor atribuído.
				</ConceptCard>
				<ConceptCard
					icon={<Ban className="h-5 w-5" aria-hidden />}
					title="null"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Ausência intencional de valor: somos nós que decidimos que "não há
					nada".
				</ConceptCard>
			</div>

			<Subhead>Cada tipo, em código</Subhead>
			<CodeTabs
				js={`// String e template literals (crases)
const saudacao = "Olá";
const pessoa = "Mundo";
const saudacaoCompleta = \`\${saudacao}, \${pessoa}!\`; // "Olá, Mundo!"
console.log("saudacaoCompleta", saudacaoCompleta);

// Number: inteiros e decimais
const idade = 30;
const preco = 19.99;
console.log("idade, preco", idade, preco);

// Boolean: só true ou false
const eMaiorDeIdade = true;
const temDesconto = false;
console.log(eMaiorDeIdade, temDesconto);

// undefined: declarada sem valor
let proximoPasso;
console.log(proximoPasso); // undefined

// null: ausência intencional de valor
const vencedor = null; // Ainda não há vencedor
console.log(vencedor);`}
				defaultTab="js"
			/>

			<Subhead>
				<Code>typeof</Code>: perguntar ao JavaScript que tipo é
			</Subhead>
			<CodeTabs
				js={`const nome = "João";
console.log(typeof nome); // "string"

const idade = 25;
console.log(typeof idade); // "number"

console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (raridade histórica, ver abaixo)`}
				defaultTab="js"
			/>
			<p className="mb-4">
				E aqui o vê a funcionar, com os valores reais calculados na página:
			</p>
			<LivePreview
				label="Pré-visualização · typeof aplicado a cinco valores"
				height={210}
				html={demoTiposHtml}
				css={demoTiposCss}
				js={demoTiposJs}
			/>
			<CodeTabs
				html={demoTiposHtml}
				css={demoTiposCss}
				js={demoTiposJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="A armadilha clássica: typeof null">
				<Code>typeof null</Code> devolve <Code>"object"</Code>, não{" "}
				<Code>"null"</Code>. É um bug histórico do JavaScript que nunca foi
				corrigido para não quebrar a web. Para saber se um valor é{" "}
				<Code>null</Code>, compare-o diretamente: <Code>valor === null</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Operadores: Realizando Ações</SectionTitle>
			<p className="mb-4">
				Os operadores são símbolos que operam sobre valores e variáveis. O
				resultado, em geral, é um valor novo.
			</p>

			<Subhead>Operadores aritméticos</Subhead>
			<p className="mb-4">Para fazer matemática.</p>
			<CodeTabs
				js={`const a = 10;
const b = 5;

console.log(a + b); // Soma: 15
console.log(a - b); // Subtração: 5
console.log(a * b); // Multiplicação: 50
console.log(a / b); // Divisão: 2
console.log(a % b); // Módulo (resto): 0
console.log(a ** b); // Exponenciação: 100000`}
				defaultTab="js"
			/>

			<Subhead>Operadores de atribuição</Subhead>
			<p className="mb-4">
				Atribuem um valor a uma variável; os combinados fazem a operação e a
				atribuição num só passo.
			</p>
			<CodeTabs
				js={`let x = 10;
x += 5; // x = x + 5  → 15
x -= 3; // x = x - 3  → 12
x *= 2; // x = x * 2  → 24
console.log(x); // 24`}
				defaultTab="js"
			/>

			<Subhead>Operadores de comparação</Subhead>
			<p className="mb-4">
				Comparam dois valores e devolvem sempre um booleano (<Code>true</Code>{" "}
				ou <Code>false</Code>).
			</p>
			<Callout variant="warning" title="Use === e !== sempre">
				<Code>==</Code> compara apenas o valor e converte tipos por sua conta, o
				que produz resultados inesperados. <Code>===</Code> compara valor{" "}
				<strong>e</strong> tipo. O mesmo se aplica a <Code>!=</Code> e{" "}
				<Code>!==</Code>.
			</Callout>
			<CodeTabs
				js={`const num = 5;
const str = "5";

console.log(num == str);  // true  → compara só o valor. Evitar!
console.log(num === str); // false → compara valor E tipo. Usar sempre!

console.log(num > 3);    // true
console.log(num <= 5);   // true
console.log(num !== 10); // true`}
				defaultTab="js"
			/>

			<Subhead>A calculadora, ao vivo</Subhead>
			<p className="mb-4">
				Mude os dois números e veja os seis resultados recalculados com esses
				mesmos operadores:
			</p>
			<LivePreview
				label="Pré-visualização · operadores aritméticos com dois valores"
				height={250}
				html={demoOperadoresHtml}
				css={demoOperadoresCss}
				js={demoOperadoresJs}
			/>
			<CodeTabs
				html={demoOperadoresHtml}
				css={demoOperadoresCss}
				js={demoOperadoresJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={5}>Tarefa: Mini Perfil de Utilizador</SectionTitle>
			<p className="mb-4">
				Vai criar um script que define as variáveis de um perfil e as mostra na
				consola, combinando variáveis, tipos e operadores.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Parta do seu main.js">
					Abra o <Code>main.js</Code> (ou crie um novo) e apague o conteúdo
					anterior.
				</Step>
				<Step number={2} title="Declare três const">
					<Code>nomeUtilizador</Code> com o seu nome (string),{" "}
					<Code>anoNascimento</Code> com o seu ano de nascimento (number) e{" "}
					<Code>eEstudante</Code> com um booleano.
				</Step>
				<Step number={3} title="Declare um let">
					Uma variável <Code>idadeAtual</Code> com <Code>let</Code>, porque o
					valor vai ser calculado.
				</Step>
				<Step number={4} title="Calcule a idade">
					Subtraia <Code>anoNascimento</Code> ao ano atual (pode fixar 2024) e
					guarde o resultado em <Code>idadeAtual</Code>.
				</Step>
				<Step number={5} title="Imprima o perfil com um template literal">
					Use <Code>console.log()</Code> e crases para uma mensagem como:
					&quot;Bem-vindo [nomeUtilizador], tem [idadeAtual] anos e o seu estado
					de estudante é [eEstudante]&quot;.
				</Step>
				<Step number={6} title="Imprima os tipos">
					Use <Code>typeof</Code> dentro de outro <Code>console.log()</Code>{" "}
					para mostrar o tipo de cada variável que criou.
				</Step>
			</ol>
			<Callout variant="tip" title="Se a mensagem sair com ${...} literal">
				Verifique se o string está delimitado por crases, não por aspas duplas.
				Só os template literals interpolam variáveis.
			</Callout>
		</section>
	</div>
);

export default Lecture20Pt;
