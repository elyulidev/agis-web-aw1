import { GitBranch, Route } from "lucide-react";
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

const demoControlesCss = `.etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.control { width: 100%; max-width: 320px; }
.valor {
  margin: 4px 0 10px;
  font-size: 1.1rem;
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
.fila {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
  font-size: 0.875rem;
}`;

const demoNotaHtml = `<p class="etiqueta">Nota</p>
<input id="nota" class="control" type="range" min="0" max="100" value="75" />
<p id="valor" class="valor">75 pontos</p>
<p id="mensagem" class="resultado"></p>`;

const demoNotaJs = `const input = document.querySelector("#nota");
const valor = document.querySelector("#valor");
const mensagem = document.querySelector("#mensagem");

function pintar() {
  const nota = Number(input.value);
  valor.textContent = nota + " pontos";

  if (nota >= 90) {
    mensagem.textContent = "Excelente (A)";
  } else if (nota >= 80) {
    mensagem.textContent = "Muito bom (B)";
  } else if (nota >= 70) {
    mensagem.textContent = "Bom (C)";
  } else {
    mensagem.textContent = "Precisa de melhorar (F)";
  }
}

input.addEventListener("input", pintar);
pintar();`;

const demoLogicaHtml = `<label class="fila"><input id="carta" type="checkbox" checked /> Tenho carta de condução</label>
<label class="fila"><input id="carro" type="checkbox" /> Tenho carro</label>
<label class="fila"><input id="premium" type="checkbox" checked /> Sou membro premium</label>
<label class="fila"><input id="cupao" type="checkbox" /> Tenho cupão</label>
<p id="r-and" class="resultado"></p>
<p id="r-or" class="resultado"></p>
<p id="r-not" class="resultado"></p>`;

const demoLogicaJs = `const carta = document.querySelector("#carta");
const carro = document.querySelector("#carro");
const premium = document.querySelector("#premium");
const cupao = document.querySelector("#cupao");
const rAnd = document.querySelector("#r-and");
const rOr = document.querySelector("#r-or");
const rNot = document.querySelector("#r-not");

function pintar() {
  const podeConduzir = carta.checked && carro.checked;
  const temDesconto = premium.checked || cupao.checked;
  const chove = false;

  rAnd.textContent = "carta && carro → " + podeConduzir;
  rOr.textContent = "premium || cupão → " + temDesconto;
  rNot.textContent = "!chove → " + !chove;
}

document.querySelectorAll("input").forEach((caixa) => {
  caixa.addEventListener("change", pintar);
});
pintar();`;

const demoSwitchHtml = `<p class="etiqueta">Dia da semana</p>
<select id="dia" class="control">
  <option value="segunda">segunda</option>
  <option value="terça">terça</option>
  <option value="quarta">quarta</option>
  <option value="quinta">quinta</option>
  <option value="sexta">sexta</option>
  <option value="sábado">sábado</option>
  <option value="domingo">domingo</option>
</select>
<p id="mensagem" class="resultado"></p>`;

const demoSwitchJs = `const select = document.querySelector("#dia");
const mensagem = document.querySelector("#mensagem");

function pintar() {
  switch (select.value) {
    case "segunda":
      mensagem.textContent = "Começa a semana!";
      break;
    case "sexta":
      mensagem.textContent = "Quase fim de semana!";
      break;
    case "sábado": // sem break: cai de propósito no case seguinte
    case "domingo":
      mensagem.textContent = "Aproveite o fim de semana!";
      break;
    default:
      mensagem.textContent = "É um dia normal de trabalho.";
  }
}

select.addEventListener("change", pintar);
pintar();`;

const Lecture21Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Tomando Decisões no Código</SectionTitle>
			<p className="mb-4">
				Até agora, o seu código é executado de forma linear, uma instrução após
				a outra. Mas os programas interessantes precisam de tomar decisões e
				seguir caminhos diferentes de acordo com certas condições. O utilizador
				está registado? A palavra-passe está correta? O produto tem stock? Para
				lidar com estas situações, usamos as estruturas de controlo
				condicionais.
			</p>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<GitBranch className="h-5 w-5" aria-hidden />}
					title="Condição"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Uma expressão que é avaliada como um booleano: <Code>true</Code> ou{" "}
					<Code>false</Code>. Quase sempre é uma comparação (
					<Code>idade &gt;= 18</Code>) combinada com operadores lógicos.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Ramo"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cada caminho que o programa pode tomar. Só é executado o ramo da
					primeira condição verdadeira; os restantes são ignorados.
				</ConceptCard>
			</div>
			<div className="mt-6">
				<Preview label="Pré-visualização · o mesmo programa, com e sem decisões">
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Sem decisões
							</p>
							<ol className="space-y-1 text-sm">
								<li>1. Pedir a idade</li>
								<li>2. Mostrar &quot;pode entrar&quot;</li>
								<li>3. Despedir-se</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								As três linhas são executadas sempre.
							</p>
						</div>
						<div>
							<p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
								Com decisões
							</p>
							<ol className="space-y-1 text-sm">
								<li>1. Pedir a idade</li>
								<li>2. Idade &gt;= 18?</li>
								<li className="pl-4">2a. Sim → &quot;pode entrar&quot;</li>
								<li className="pl-4">2b. Não → &quot;não pode entrar&quot;</li>
								<li>3. Despedir-se</li>
							</ol>
							<p className="mt-2 text-xs text-gray-500">
								O passo 2 escolhe um ramo e descarta o outro.
							</p>
						</div>
					</div>
				</Preview>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>
				A Declaração <Code>if...else</Code>
			</SectionTitle>
			<p className="mb-4">
				A estrutura condicional mais fundamental é o <Code>if</Code> (se).
				Permite executar um bloco de código apenas se uma condição específica
				for verdadeira (<Code>true</Code>).
			</p>

			<Subhead>
				<Code>if</Code> básico
			</Subhead>
			<p className="mb-4">
				A condição vai entre parênteses e o bloco entre chaves. Se a condição
				for <Code>false</Code>, o bloco é ignorado por completo.
			</p>
			<CodeTabs
				js={`const idade = 20;

if (idade >= 18) {
  console.log("É maior de idade. Pode entrar.");
}
// Se a idade fosse 15, este bloco nunca seria executado.`}
				defaultTab="js"
			/>

			<Subhead>
				Adicionando o <Code>else</Code>
			</Subhead>
			<p className="mb-4">
				Muitas vezes, queremos que algo diferente aconteça se a condição for
				falsa (<Code>false</Code>). Para isso, adicionamos um bloco{" "}
				<Code>else</Code> (senão).
			</p>
			<CodeTabs
				js={`const temperatura = 15;

if (temperatura > 25) {
  console.log("Está calor. Vista roupa leve!");
} else {
  console.log("Não está calor. É melhor levar um casaco.");
}`}
				defaultTab="js"
			/>

			<Subhead>
				Encadeando com <Code>else if</Code>
			</Subhead>
			<p className="mb-4">
				Para lidar com múltiplas condições, pode encadear blocos com{" "}
				<Code>else if</Code>. O JavaScript avalia cada condição por ordem e
				executa o primeiro bloco cujo resultado seja <Code>true</Code>. Se
				nenhum o for, executa o bloco <Code>else</Code> final (se existir).
			</p>
			<CodeTabs
				js={`const nota = 75;

if (nota >= 90) {
  console.log("Excelente (A)");
} else if (nota >= 80) {
  console.log("Muito bom (B)");
} else if (nota >= 70) {
  console.log("Bom (C)");
} else {
  console.log("Precisa de melhorar (F)");
}`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="A ordem das condições decide">
				As condições são verificadas de cima para baixo e{" "}
				<strong>
					a primeira que dá <Code>true</Code> ganha
				</strong>
				. Se colocasse <Code>nota &gt;= 70</Code> antes de{" "}
				<Code>nota &gt;= 90</Code>, um 95 entraria em &quot;Bom (C)&quot; e
				nunca chegaria a &quot;Excelente (A)&quot;. Ordene da condição mais
				exigente para a mais abrangente.
			</Callout>

			<Subhead>A cadeia completa, em direto</Subhead>
			<p className="mb-4">
				Mova a nota e veja qual dos ramos é executado em cada caso. Repare que
				só aparece uma mensagem, nunca duas:
			</p>
			<LivePreview
				label="Pré-visualização · classificar uma nota com else if"
				height={165}
				html={demoNotaHtml}
				css={demoControlesCss}
				js={demoNotaJs}
			/>
			<CodeTabs
				html={demoNotaHtml}
				css={demoControlesCss}
				js={demoNotaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={3}>
				Operadores Lógicos: <Code>&&</Code>, <Code>||</Code>, <Code>!</Code>
			</SectionTitle>
			<p className="mb-4">
				Para criar condições mais complexas, combina condições mais simples com
				operadores lógicos. Os três devolvem sempre um booleano.
			</p>
			<div className="grid gap-4 sm:grid-cols-3">
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"&&"}</span>}
					title="&& (AND, e)"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Devolve <Code>true</Code> apenas se <strong>ambas</strong> as
					condições forem verdadeiras. Se uma falhar, tudo falha.
				</ConceptCard>
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"||"}</span>}
					title="|| (OR, ou)"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Devolve <Code>true</Code> se <strong>pelo menos uma</strong> condição
					for verdadeira. Basta que uma se cumpra.
				</ConceptCard>
				<ConceptCard
					icon={<span className="font-mono text-sm font-bold">{"!"}</span>}
					title="! (NOT, não)"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Inverte o booleano: converte <Code>true</Code> em <Code>false</Code> e
					vice-versa.
				</ConceptCard>
			</div>

			<Subhead>Os três, em código</Subhead>
			<CodeTabs
				js={`const temCartaDeConducao = true;
const temCarro = false;

if (temCartaDeConducao && temCarro) {
  console.log("Pode conduzir."); // Não é executado
}

const eMembroPremium = true;
const temCupao = false;

if (eMembroPremium || temCupao) {
  console.log("Tem acesso a desconto."); // É executado
}

const estaChovendo = false;

if (!estaChovendo) {
  console.log("Está um bom dia para sair."); // É executado
}`}
				defaultTab="js"
			/>

			<Subhead>Combinando condições, em direto</Subhead>
			<p className="mb-4">
				Marque e desmarque as caixas: cada linha mostra o resultado da condição,
				não o de um <Code>if</Code>. O operador lógico produz um booleano, e é
				esse booleano que o <Code>if</Code> consumiria a seguir.
			</p>
			<LivePreview
				label="Pré-visualização · && , || e ! com valores reais"
				height={245}
				html={demoLogicaHtml}
				css={demoControlesCss}
				js={demoLogicaJs}
			/>
			<CodeTabs
				html={demoLogicaHtml}
				css={demoControlesCss}
				js={demoLogicaJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>
				O Operador Ternário: um atalho para <Code>if...else</Code>
			</SectionTitle>
			<p className="mb-4">
				Para condicionais simples que atribuem um valor a uma variável, o
				operador ternário é uma alternativa mais curta. A sua sintaxe é:{" "}
				<Code>condição ? valor_se_true : valor_se_false</Code>.
			</p>
			<CodeTabs
				js={`const idade = 19;

// Usando if...else
let tipoEntrada;
if (idade >= 18) {
  tipoEntrada = "Adulto";
} else {
  tipoEntrada = "Menor";
}

// Usando o operador ternário (mais conciso)
const tipoEntradaTernario = idade >= 18 ? "Adulto" : "Menor";

console.log(tipoEntrada); // "Adulto"
console.log(tipoEntradaTernario); // "Adulto"`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="O ternário devolve um valor">
				Um <Code>if</Code> é uma declaração: faz algo. O ternário é uma
				expressão: <strong>produz</strong> um valor, por isso pode ser usado
				dentro de uma atribuição, de um <Code>console.log()</Code> ou de um
				template literal. Use-o quando escolhe entre dois valores; se precisar
				de várias instruções por ramo, volte ao <Code>if</Code>.
			</Callout>
			<Callout variant="warning" title="Não os aninhe">
				Um ternário dentro de outro ternário torna-se ilegível em dois segundos.
				Se precisar de três ou mais casos, use <Code>else if</Code> ou{" "}
				<Code>switch</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				A Declaração <Code>switch</Code>
			</SectionTitle>
			<p className="mb-4">
				Quando precisa de comparar uma única variável com muitos valores
				possíveis, uma longa cadeia de <Code>if...else if</Code> torna-se
				difícil de ler. A declaração <Code>switch</Code> é uma alternativa mais
				limpa nesses casos.
			</p>
			<p className="mb-4">
				Compara uma expressão com diferentes <Code>case</Code> (casos). Quando
				encontra uma correspondência, executa o código e a declaração{" "}
				<Code>break</Code> pára a execução. O bloco <Code>default</Code> é
				opcional e é executado se não houver nenhuma correspondência.
			</p>
			<Callout variant="warning" title="Não se esqueça do break">
				Se o omitir, o código continua a ser executado nos <Code>case</Code>{" "}
				seguintes até encontrar um <Code>break</Code> ou terminar o{" "}
				<Code>switch</Code>. Isso chama-se <em>fallthrough</em> e quase sempre é
				um erro. A exceção útil é agrupar vários <Code>case</Code> vazios para
				partilhar um mesmo bloco, como <Code>sábado</Code> e{" "}
				<Code>domingo</Code> no exemplo.
			</Callout>
			<CodeTabs
				js={`const diaDaSemana = "terça";

switch (diaDaSemana) {
  case "segunda":
    console.log("Começa a semana!");
    break;
  case "sexta":
    console.log("Quase fim de semana!");
    break;
  case "sábado": // sem break: cai de propósito no case seguinte
  case "domingo":
    console.log("Aproveite o fim de semana!");
    break;
  default:
    console.log("É um dia normal de trabalho.");
}`}
				defaultTab="js"
			/>

			<Subhead>O switch, em direto</Subhead>
			<p className="mb-4">
				Escolha um dia e observe qual das quatro mensagens aparece. Experimente{" "}
				<Code>sábado</Code>: entra pelo <Code>case</Code> vazio e executa o
				bloco que partilha com <Code>domingo</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · um switch com quatro saídas possíveis"
				height={150}
				html={demoSwitchHtml}
				css={demoControlesCss}
				js={demoSwitchJs}
			/>
			<CodeTabs
				html={demoSwitchHtml}
				css={demoControlesCss}
				js={demoSwitchJs}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Classificador de Idades</SectionTitle>
			<p className="mb-4">
				Vai criar um script que pergunta a idade ao utilizador e lhe diz em que
				categoria de vida se encontra.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Peça a idade">
					No seu ficheiro <Code>main.js</Code>, use <Code>prompt()</Code> para
					pedir a idade e guarde o resultado numa variável:{" "}
					<Code>let idadeInput = prompt(&quot;Qual é a sua idade?&quot;);</Code>
				</Step>
				<Step number={2} title="Converta o texto em número">
					O <Code>prompt()</Code> devolve sempre uma string. Converta-a com{" "}
					<Code>parseInt()</Code>:{" "}
					<Code>let idade = parseInt(idadeInput);</Code>
				</Step>
				<Step number={3} title="Valide o que chegou">
					Antes de classificar, verifique se o utilizador escreveu um número. Se
					o <Code>parseInt</Code> não conseguiu converter nada, devolve{" "}
					<Code>NaN</Code> (Not a Number) e deteta-o com{" "}
					<Code>isNaN(idade)</Code>. Nesse caso, mostre com <Code>alert()</Code>{" "}
					a mensagem{" "}
					<Code>&quot;Por favor, introduza um número válido&quot;</Code> e não
					continue.
				</Step>
				<Step
					number={4}
					title="Classifique com uma cadeia de if...else if...else"
				>
					Escreva a estrutura que mostra uma mensagem conforme a idade:
					<ul className="mt-2 list-disc space-y-1 pl-5">
						<li>Menor que 0 → alerta &quot;Idade inválida&quot;.</li>
						<li>Entre 0 e 12 → &quot;É uma criança&quot;.</li>
						<li>Entre 13 e 18 → &quot;É um adolescente&quot;.</li>
						<li>Entre 19 e 64 → &quot;É um adulto/a&quot;.</li>
						<li>65 ou mais → &quot;É um idoso/a&quot;.</li>
					</ul>
				</Step>
			</ol>
			<Callout variant="tip" title="Um só estilo de limites">
				Com números inteiros, <Code>idade &lt;= 12</Code> e{" "}
				<Code>idade &lt; 13</Code> dão o mesmo. Escolha um e seja consistente:
				se misturar os dois estilos, mais cedo ou mais tarde dois ramos
				sobrepõem-se ou fica um intervalo de fora.
			</Callout>
			<Callout variant="warning" title="Se cancelar o prompt">
				O <Code>prompt()</Code> devolve <Code>null</Code> quando o utilizador
				carrega em Cancelar, e <Code>parseInt(null)</Code> também é{" "}
				<Code>NaN</Code>. A validação do passo 3 já cobre esse caso.
			</Callout>
		</section>
	</div>
);

export default Lecture21Pt;
