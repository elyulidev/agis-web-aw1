import { Paintbrush, Palette, Tag } from "lucide-react";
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

const botonBase = `button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
button:disabled {
  background-color: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
}
.salida {
  margin: 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoAtributosCss = `.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
${botonBase}`;

const demoAtributosHtml = `<div class="fila">
  <button id="alternar" type="button">Alternar disabled</button>
  <button id="objetivo" type="button">Botão objetivo</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoAtributosJs = `const objetivo = document.querySelector("#objetivo");
const salida = document.querySelector("#salida");

const pintar = () => {
  salida.textContent =
    "getAttribute(\\"disabled\\"): " +
    JSON.stringify(objetivo.getAttribute("disabled")) + "\\n" +
    "objetivo.disabled: " + objetivo.disabled + "\\n" +
    "hasAttribute(\\"disabled\\"): " + objetivo.hasAttribute("disabled");
};

document.querySelector("#alternar").addEventListener("click", () => {
  if (objetivo.hasAttribute("disabled")) {
    objetivo.removeAttribute("disabled");
  } else {
    objetivo.setAttribute("disabled", "");
  }
  pintar();
});

pintar();`;

const demoClasesCss = `.tarjeta {
  margin-bottom: 10px;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  transition: background-color 0.2s, color 0.2s;
}
.tarjeta .etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.tarjeta .estado {
  margin: 0;
  font-size: 0.9rem;
}
${botonBase}`;

const demoClasesHtml = `<div id="tarjeta" class="tarjeta">
  <p class="etiqueta">classList</p>
  <p id="estado" class="estado">Sem a classe ativo</p>
</div>
<button id="alternar" type="button">toggle(&quot;ativo&quot;)</button>
<pre id="salida" class="salida"></pre>`;

const demoClasesJs = `const tarjeta = document.querySelector("#tarjeta");
const estado = document.querySelector("#estado");
const salida = document.querySelector("#salida");

const pintar = () => {
  const tem = tarjeta.classList.contains("ativo");
  estado.textContent = tem ? "Com a classe ativo" : "Sem a classe ativo";
  salida.textContent =
    "contains(\\"ativo\\"): " + tem + "\\n" +
    "className: " + JSON.stringify(tarjeta.className) + "\\n" +
    "classList.length: " + tarjeta.classList.length;
};

document.querySelector("#alternar").addEventListener("click", () => {
  tarjeta.classList.toggle("ativo");
  pintar();
});

pintar();`;

const demoEstilosCss = `#caja {
  margin-bottom: 10px;
  padding: 12px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
}
#texto { margin: 0; }
label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.78rem;
  color: #6b7280;
}
input[type="range"] { width: 100%; }
${botonBase}`;

const demoEstilosHtml = `<div id="caja"><p id="texto">Ajuste o tamanho e veja o estilo em linha.</p></div>
<label>font-size: <input id="rango" type="range" min="10" max="28" value="16" /></label>
<button id="reset" type="button">Remover o estilo</button>
<pre id="salida" class="salida"></pre>`;

const demoEstilosJs = `const caja = document.querySelector("#caja");
const rango = document.querySelector("#rango");
const salida = document.querySelector("#salida");

const pintar = () => {
  salida.textContent =
    "style.fontSize: " + JSON.stringify(caja.style.fontSize) + "\\n" +
    "style.color: " + JSON.stringify(caja.style.color);
};

rango.addEventListener("input", () => {
  caja.style.fontSize = rango.value + "px";
  caja.style.color = "#b45309";
  pintar();
});

document.querySelector("#reset").addEventListener("click", () => {
  caja.style.fontSize = "";
  caja.style.color = "";
  pintar();
});

pintar();`;

const Lecture29Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Para além do conteúdo: atributos, classes e estilos
			</SectionTitle>
			<p className="mb-4">
				Já sabe selecionar elementos e alterar o seu conteúdo. Mas um elemento
				não é só o seu texto: também tem <strong>atributos</strong> (
				<Code>href</Code>, <Code>src</Code>, <Code>disabled</Code>),{" "}
				<strong>classes CSS</strong> que decidem como se vê, e{" "}
				<strong>estilos em linha</strong>. Essas três camadas são as que lhe
				permitem construir interação de verdade: um botão que se desativa, um
				cartão que se destaca, uma barra que cresce.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Tag className="h-5 w-5" aria-hidden />}
					title="Atributos"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Dados e estado do HTML: <Code>href</Code>, <Code>src</Code>,{" "}
					<Code>disabled</Code>, <Code>aria-*</Code>. Leem-se e escrevem-se com{" "}
					<Code>getAttribute</Code>, <Code>setAttribute</Code> e{" "}
					<Code>removeAttribute</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<Palette className="h-5 w-5" aria-hidden />}
					title="Classes"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					A aparência por estados. <Code>classList</Code> acrescenta, remove e
					alterna classes sem pisar as outras.
				</ConceptCard>
				<ConceptCard
					icon={<Paintbrush className="h-5 w-5" aria-hidden />}
					title="Estilos em linha"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					A exceção pontual: um valor calculado em tempo de execução, como a
					largura de uma barra ou o tamanho que segue um slider.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Três camadas, uma regra">
				Atributos = dados. Classes = aparência. <Code>style</Code> = exceção. Se
				respeitar essa separação, o seu código torna-se previsível e o seu CSS
				continua a servir. Misturar as três para tudo é o caminho para um
				projeto impossível de manter.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Manipulação de atributos</SectionTitle>
			<p className="mb-4">
				Os atributos são o que está escrito dentro da tag: <Code>href</Code>,{" "}
				<Code>src</Code>, <Code>alt</Code>, <Code>disabled</Code>,{" "}
				<Code>data-*</Code>, <Code>aria-*</Code>. Cada elemento dá-lhe quatro
				formas de os trabalhar.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="getAttribute()">
					Devolve o valor do atributo como string, ou <Code>null</Code> se não
					existir. É a leitura fiel: o que está escrito, sem normalizar.
				</Step>
				<Step number={2} title="setAttribute()">
					Altera o valor ou cria o atributo se não existia. Recebe duas strings:
					nome e valor.
				</Step>
				<Step number={3} title="removeAttribute()">
					Borra o atributo por completo. É diferente de lhe atribuir um valor
					vazio.
				</Step>
				<Step number={4} title="Acesso direto">
					Muitos atributos comuns também existem como propriedades:{" "}
					<Code>link.href</Code>, <Code>imagem.src</Code>,{" "}
					<Code>botao.disabled</Code>. São mais cómodos, mas alguns devolvem o
					valor normalizado.
				</Step>
			</ol>

			<Subhead>Demo: desativar um botão com um atributo</Subhead>
			<p className="mb-4">
				O botão da esquerda acrescenta ou remove o atributo{" "}
				<Code>disabled</Code> do botão da direita. Em baixo vê as três leituras
				possíveis: o atributo, a propriedade e <Code>hasAttribute</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · ativar e remover o atributo disabled"
				height={220}
				html={demoAtributosHtml}
				css={demoAtributosCss}
				js={demoAtributosJs}
			/>
			<CodeTabs
				html={demoAtributosHtml}
				css={demoAtributosCss}
				js={demoAtributosJs}
				defaultTab="js"
			/>
			<p className="mt-4">
				Cuidado com uma diferença que morde:{" "}
				<Code>getAttribute(&quot;href&quot;)</Code> dá-lhe exatamente o que está
				escrito (<Code>/contato</Code>), enquanto <Code>link.href</Code> devolve
				a URL absoluta já resolvida (<Code>https://…/contato</Code>). Se quiser
				o valor tal como está, use o método.
			</p>
			<Callout variant="warning" title="Os atributos booleanos não são strings">
				<Code>setAttribute(&quot;disabled&quot;, &quot;false&quot;)</Code>{" "}
				<strong>desativa</strong> o botão, porque o atributo existe. Quando
				existe, <Code>getAttribute</Code> devolve a string vazia, não{" "}
				<Code>true</Code>. Para perguntar use <Code>hasAttribute</Code> ou a
				propriedade <Code>el.disabled</Code>; para ativar,{" "}
				<Code>removeAttribute</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>classList</Code>: a forma correta de estilizar
			</SectionTitle>
			<p className="mb-4">
				Alterar a aparência atribuindo classes é a{" "}
				<strong>prática recomendada</strong>: o estilo vive no CSS e o
				JavaScript apenas decide que classe vai. Cada elemento tem uma
				propriedade <Code>classList</Code> com métodos para isso.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="add()">
					Acrescenta uma ou várias classes. Se já estava, não faz nada.
				</Step>
				<Step number={2} title="remove()">
					Remove uma ou várias classes. Se não estava, não faz nada.
				</Step>
				<Step number={3} title="toggle()">
					Se a classe está, remove-a; se não está, acrescenta-a. Devolve{" "}
					<Code>true</Code> se ficou posta. É a ferramenta natural para um
					interruptor.
				</Step>
				<Step number={4} title="contains()">
					Devolve <Code>true</Code> ou <Code>false</Code>. Serve para decidir
					sem adivinhar: ler o estado antes de agir.
				</Step>
			</ol>
			<p className="mb-4">
				Também existem <Code>replace(antiga, nova)</Code> para trocar uma classe
				por outra, e <Code>item(i)</Code> para ler por posição. E{" "}
				<Code>classList.length</Code> diz-lhe quantas há.
			</p>

			<Subhead>Demo: alternar uma classe e ler o estado</Subhead>
			<p className="mb-4">
				O botão aplica <Code>toggle(&quot;ativo&quot;)</Code> sobre o cartão. Em
				baixo, o estado real: se a classe está, quantas há e como ficou{" "}
				<Code>className</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · classList.toggle e as suas leituras"
				height={230}
				html={demoClasesHtml}
				css={demoClasesCss}
				js={demoClasesJs}
			/>
			<CodeTabs
				html={demoClasesHtml}
				css={demoClasesCss}
				js={demoClasesJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Não use className para acrescentar">
				<Code>el.className = &quot;ativo&quot;</Code> pisa todas as classes
				existentes. <Code>classList.add(&quot;ativo&quot;)</Code> acrescenta a
				nova e deixa as outras intactas. Essa diferença parte maquetes inteiras
				quando se descobre tarde.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Estilos em linha com a propriedade <Code>style</Code>
			</SectionTitle>
			<p className="mb-4">
				Às vezes o valor não é um estado mas um número que muda em tempo de
				execução: a largura de uma barra de progresso, a posição de um elemento,
				o tamanho de um texto que segue um slider. Para isso está{" "}
				<Code>element.style</Code>, que escreve diretamente no atributo{" "}
				<Code>style</Code>.
			</p>

			<Subhead>Demo: um valor contínuo que segue o slider</Subhead>
			<p className="mb-4">
				Move o slider e o script escreve <Code>fontSize</Code> e{" "}
				<Code>color</Code> no estilo em linha. Em baixo vê os valores reais que
				ficaram guardados no elemento.
			</p>
			<LivePreview
				label="Pré-visualização · estilos em linha calculados em tempo de execução"
				height={260}
				html={demoEstilosHtml}
				css={demoEstilosCss}
				js={demoEstilosJs}
			/>
			<CodeTabs
				html={demoEstilosHtml}
				css={demoEstilosCss}
				js={demoEstilosJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="camelCase obrigatório">
				As propriedades CSS com hífen escrevem-se em camelCase ao atribuí-las
				desde JavaScript: <Code>background-color</Code> é{" "}
				<Code>backgroundColor</Code>, <Code>font-size</Code> é{" "}
				<Code>fontSize</Code>. Se escrever{" "}
				<Code>style[&quot;font-size&quot;]</Code> também funciona, mas o acesso
				com ponto é o que vai ver em todos os lados.
			</Callout>
			<Callout variant="info" title="element.style só vê o que está em linha">
				Se a cor vem de uma classe CSS, <Code>el.style.color</Code> devolve uma
				string vazia: não lê o CSS aplicado. Para o valor efetivo use{" "}
				<Code>getComputedStyle(el).color</Code>. E lembre-se de que o estilo em
				linha ganha sobre as classes: se o usar para tudo, o seu CSS fica
				inútil.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>O que usar para quê</SectionTitle>
			<p className="mb-4">
				As três camadas servem para coisas distintas. A tabela resume onde vive
				cada valor e quem o lê.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Camada</th>
							<th className={tableHead}>Escreve-se com</th>
							<th className={tableHead}>Vive em</th>
							<th className={tableHead}>O CSS lê</th>
							<th className={tableHead}>Para quê</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Atributo</td>
							<td className="px-4 py-3 align-top">
								<Code>setAttribute</Code>
							</td>
							<td className="px-4 py-3 align-top">A tag HTML</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Dados e estado</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Classe</td>
							<td className="px-4 py-3 align-top">
								<Code>classList</Code>
							</td>
							<td className="px-4 py-3 align-top">O atributo class</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">Aparência por estados</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Estilo em linha</td>
							<td className="px-4 py-3 align-top">
								<Code>style.propriedade</Code>
							</td>
							<td className="px-4 py-3 align-top">O atributo style</td>
							<td className="px-4 py-3 align-top">Sim, ganha a tudo</td>
							<td className="px-4 py-3 align-top">Valores calculados</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="É um dado ou um estado? → atributo">
					<Code>href</Code>, <Code>src</Code>, <Code>alt</Code>,{" "}
					<Code>disabled</Code>, <Code>aria-*</Code>. Leem-se e escrevem-se com
					os métodos de atributo.
				</Step>
				<Step number={2} title="É aparência? → classe">
					Hover, ativo, tema escuro, erro. Todo o estilo fica no CSS e o JS só
					move a classe.
				</Step>
				<Step number={3} title="É um valor contínuo? → style">
					Uma largura, uma posição, um tamanho que depende de um cálculo ao
					vivo. Todo o resto, em CSS.
				</Step>
			</ol>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Interruptor de Luz (Modo Escuro)
			</SectionTitle>
			<p className="mb-4">
				Um clássico que usa tudo desta conferência: um botão que alterna a
				classe <Code>modo-escuro</Code> no <Code>body</Code> e muda toda a
				página.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie o HTML">
					Um botão com id <Code>interruptor</Code>, um título e um parágrafo.
					Ligue <Code>styles.css</Code> no <Code>&lt;head&gt;</Code> e{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Escreva os estilos">
					Em <Code>styles.css</Code>, defina <Code>body.modo-escuro</Code> com
					fundo escuro e texto claro, e uma transição para que a mudança não
					seja brusca.
				</Step>
				<Step number={3} title="Selecione o botão e o body">
					Guarde <Code>document.querySelector(&quot;#interruptor&quot;)</Code>{" "}
					numa variável e <Code>document.body</Code> noutra.
				</Step>
				<Step number={4} title="Escute o clique">
					Com <Code>addEventListener(&quot;click&quot;, ...)</Code> no botão. É
					um adiantamento da próxima conferência: por agora copie a estrutura.
				</Step>
				<Step number={5} title="Alterne a classe do body">
					Dentro do listener,{" "}
					<Code>body.classList.toggle(&quot;modo-escuro&quot;)</Code>. Um clique
					ativa o modo; outro desativa-o.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <title>Modo Escuro</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <button id="interruptor">Alterar Modo</button>
    </header>
    <main>
        <h1>Bem-vindo à Página</h1>
        <p>Use o botão para alternar entre o modo claro e escuro.</p>
    </main>

    <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				css={`body {
  padding: 2rem;
  transition: background-color 0.3s, color 0.3s;
}

/* Estilos para o modo escuro */
body.modo-escuro {
  background-color: #1a202c;
  color: #e2e8f0;
}`}
				defaultTab="css"
			/>
			<CodeTabs
				js={`const interruptor = document.querySelector("#interruptor");
const body = document.body;

interruptor.addEventListener("click", () => {
  // Cada clique acrescenta ou remove a classe
  body.classList.toggle("modo-escuro");
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por que com classe e não com style">
				Com uma classe, a mudança fica no CSS, a transição funciona e pode
				acrescentar mais regras ao tema sem tocar em JavaScript. Se o fizesse
				com <Code>body.style.backgroundColor</Code>, teria de repetir cada
				propriedade à mão e o CSS perderia o controlo.
			</Callout>
		</section>
	</div>
);

export default Lecture29Pt;
