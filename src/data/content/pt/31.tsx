import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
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

const baseCss = `button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
.tarjeta {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
}
.tarjeta-header {
  font-weight: 700;
}
.tarjeta-cuerpo {
  margin: 6px 0;
}
.tarjeta-footer {
  font-size: 0.8rem;
  color: #4b5563;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.caja {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f3f4f6;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 4px;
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

const demoSubirCss = baseCss;

const demoSubirHtml = `<article id="tarjeta" class="tarjeta">
  <header class="tarjeta-header"><h2>Produto</h2></header>
  <div class="tarjeta-cuerpo">
    <p class="precio">Preço: <span id="valor">$99.99</span></p>
    <button id="subir" type="button">Subir a partir do valor</button>
  </div>
  <footer class="tarjeta-footer">Stock limitado</footer>
</article>
<pre id="salida" class="salida"></pre>`;

const demoSubirJs = `const valor = document.querySelector('#valor');
const salida = document.querySelector('#salida');

const subir = () => {
  const pai = valor.parentElement;
  const corpo = valor.closest('.tarjeta-cuerpo');
  const cartao = valor.closest('.tarjeta');
  const nada = valor.closest('.inexistente');

  salida.textContent =
    'parentElement: ' + pai.tagName.toLowerCase() + '\\n' +
    'closest(".tarjeta-cuerpo"): ' + corpo.className + '\\n' +
    'closest(".tarjeta"): ' + cartao.className + '\\n' +
    'closest(".inexistente"): ' + (nada === null ? 'null' : nada.className);
};

document.querySelector('#subir').addEventListener('click', subir);

subir();`;

const demoBajarCss = baseCss;

const demoBajarHtml = `<ul id="frutas" class="lista">
  <li>Maçã</li>
  <li>Laranja</li>
  <li>Banana</li>
</ul>
<button id="percorrer" type="button">Percorrer os filhos</button>
<pre id="salida" class="salida"></pre>`;

const demoBajarJs = `const frutas = document.querySelector('#frutas');
const salida = document.querySelector('#salida');

const percorrer = () => {
  const linhas = [];
  linhas.push('children.length: ' + frutas.children.length);
  linhas.push('childNodes.length: ' + frutas.childNodes.length);
  linhas.push('firstElementChild: ' + frutas.firstElementChild.textContent);
  linhas.push('lastElementChild: ' + frutas.lastElementChild.textContent);

  for (const item of frutas.children) {
    item.textContent = item.textContent + ' (fruta)';
  }

  linhas.push('depois do for: ' + frutas.children[1].textContent);
  salida.textContent = linhas.join('\\n');
};

document.querySelector('#percorrer').addEventListener('click', percorrer);

percorrer();`;

const demoHermanosCss = baseCss;

const demoHermanosHtml = `<div id="fila" class="fila">
  <div class="caja">Caixa um</div>
  <div id="caixa-central" class="caja">Caixa dois</div>
  <div class="caja">Caixa três</div>
</div>
<button id="mover" type="button">Ler os irmãos</button>
<pre id="salida" class="salida"></pre>`;

const demoHermanosJs = `const central = document.querySelector('#caixa-central');
const salida = document.querySelector('#salida');

const mover = () => {
  const anterior = central.previousElementSibling;
  const seguinte = central.nextElementSibling;
  const cru = central.nextSibling;

  salida.textContent =
    'previousElementSibling: ' + anterior.textContent + '\\n' +
    'nextElementSibling: ' + seguinte.textContent + '\\n' +
    'nextSibling: ' +
    (cru === null ? 'null' : cru.nodeType === 3 ? 'nó de texto' : cru.tagName);
};

document.querySelector('#mover').addEventListener('click', mover);

mover();`;

const Lecture31Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Ver a árvore, não só o elemento</SectionTitle>
			<p className="mb-4">
				Já sabes selecionar qualquer nó com um seletor, e também criar, inserir
				e remover. Mas há um caso que os seletores não resolvem: tens um
				elemento na mão e precisas de saber <strong>onde está</strong> dentro da
				árvore. A partir dele podes subir ao seu contentor, descer aos seus
				filhos ou olhar para os lados. Isso chama-se{" "}
				<strong>percorrer o DOM</strong> (DOM Traversing).
			</p>
			<p className="mb-4">
				A utilidade é concreta: um botão solto não sabe de que produto é, mas o
				seu pai sabe. Em vez de repetires ids em cada cartão, escreves a lógica
				uma vez e deixas que ela navegue pelas relações.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<ArrowUp className="h-5 w-5" aria-hidden />}
					title="Subir"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>parentElement</Code> e <Code>closest</Code> levam-te de um nó
					aos seus antepassados.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowDown className="h-5 w-5" aria-hidden />}
					title="Descer"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>children</Code>, <Code>firstElementChild</Code> e{" "}
					<Code>lastElementChild</Code> entram nos filhos de um contentor.
				</ConceptCard>
				<ConceptCard
					icon={<ArrowRight className="h-5 w-5" aria-hidden />}
					title="Olhar para o lado"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					<Code>nextElementSibling</Code> e <Code>previousElementSibling</Code>{" "}
					vão ao irmão do lado, sem subir nem descer.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Percorrer não é o mesmo que procurar">
				Um seletor responde &quot;onde está o elemento que tem esta
				forma?&quot;. Percorrer responde &quot;o que há à volta do elemento que
				já tenho?&quot;. Os dois complementam-se: selecionas uma vez e depois
				navegas.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				Subir: <Code>parentElement</Code> e <Code>closest</Code>
			</SectionTitle>
			<p className="mb-4">
				Subir é o movimento mais usado, porque o evento acontece quase sempre
				num nó pequeno e a informação de que precisas está num contentor maior.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="parentElement">
					Devolve o <strong>pai elemento</strong> do nó. É um só degrau, não
					dois.
				</Step>
				<Step number={2} title="parentNode">
					Parecido, mas devolve um <strong>nó</strong>: pode ser o{" "}
					<Code>document</Code> ou um fragmento, que não são elementos. Se
					precisas de um elemento, <Code>parentElement</Code>.
				</Step>
				<Step number={3} title="closest(&quot;seletor&quot;)">
					sobe até ao primeiro antepassado que coincide com o seletor. Se nenhum
					coincide devolve <Code>null</Code>. É o que resolve &quot;estou dentro
					de quê&quot;.
				</Step>
				<Step number={4} title="Subir a partir do desencontro">
					Com <Code>closest</Code> não precisas de saber quantos níveis há:
					pedes a classe e o navegador sobe o que for preciso.
				</Step>
			</ol>

			<Subhead>Demo: subir do preço até ao cartão</Subhead>
			<p className="mb-4">
				O nó de partida é um <Code>&lt;span&gt;</Code> com o valor. A partir
				dele: um degrau com <Code>parentElement</Code>, duas procuras com{" "}
				<Code>closest</Code> e uma que não encontra nada.
			</p>
			<LivePreview
				label="Vista previa · parentElement e closest a partir de um nó pequeno"
				height={260}
				html={demoSubirHtml}
				css={demoSubirCss}
				js={demoSubirJs}
			/>
			<CodeTabs
				html={demoSubirHtml}
				css={demoSubirCss}
				js={demoSubirJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="closest começa pelo próprio nó">
				<Code>nó.closest(&quot;.tarjeta&quot;)</Code> testa-se primeiro a si
				mesmo. Se o nó já tem essa classe, devolve o nó, não o pai. Para subir
				mesmo um degrau, <Code>parentElement</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				Descer: <Code>children</Code> e os seus atalhos
			</SectionTitle>
			<p className="mb-4">
				Descer é entrar no conteúdo de um contentor. Aqui aparece a primeira
				armadilha do DOM: as quebras de linha e a indentação do HTML também são
				nós.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="children">
					Devolve uma <Code>HTMLCollection</Code> com os{" "}
					<strong>filhos elemento</strong> diretos. Ignora texto e comentários,
					e não desce aos netos.
				</Step>
				<Step number={2} title="childNodes">
					Devolve <strong>todos</strong> os nós filhos, texto incluído. Por
					isso, num HTML indentado, o seu <Code>length</Code> é maior do que o
					de <Code>children</Code>.
				</Step>
				<Step number={3} title="firstElementChild e lastElementChild">
					Atalhos para a primeira e a última posição. São o mesmo que{" "}
					<Code>children[0]</Code> e <Code>children[length - 1]</Code>, mas
					leem-se melhor.
				</Step>
				<Step number={4} title="Percorrer com for...of">
					<Code>for (const filho of pai.children)</Code> funciona: a coleção é
					iterável e a ordem é a do documento.
				</Step>
			</ol>

			<Subhead>Demo: contar e percorrer os filhos de uma lista</Subhead>
			<p className="mb-4">
				A lista tem três itens, mas está escrita com quebras de linha. Vê a
				diferença entre <Code>children.length</Code> e{" "}
				<Code>childNodes.length</Code>, e o que acontece quando o ciclo toca em
				cada item.
			</p>
			<LivePreview
				label="Vista previa · children frente a childNodes"
				height={280}
				html={demoBajarHtml}
				css={demoBajarCss}
				js={demoBajarJs}
			/>
			<CodeTabs
				html={demoBajarHtml}
				css={demoBajarCss}
				js={demoBajarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="childNodes conta o texto invisível">
				Entre um <Code>&lt;li&gt;</Code> e o seguinte há um nó de texto com a
				quebra de linha e os espaços. Se a tua lógica conta{" "}
				<Code>childNodes</Code> à espera de três itens, vai obter sete. Para
				elementos, <Code>children</Code>.
				<p className="mt-3 mb-1">
					Esse «tipo» é o número de <Code>nodeType</Code> de cada nó. Não
					precisas da tabela completa: bastam estes quatro valores.
				</p>
				<ul className="space-y-1 text-sm">
					<li>
						<Code>1</Code> — elemento, uma etiqueta como <Code>&lt;li&gt;</Code>{" "}
						(<Code>Node.ELEMENT_NODE</Code>)
					</li>
					<li>
						<Code>3</Code> — texto, a quebra de linha e os espaços (
						<Code>Node.TEXT_NODE</Code>)
					</li>
					<li>
						<Code>8</Code> — comentário, <Code>&lt;!-- --&gt;</Code>
					</li>
					<li>
						<Code>9</Code> — o documento inteiro, quando o nó é{" "}
						<Code>document</Code>
					</li>
				</ul>
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Lateral: irmãos e a armadilha do texto
			</SectionTitle>
			<p className="mb-4">
				Os irmãos partilham o pai. Servem para responder &quot;o que vem depois
				disto?&quot; sem voltar a procurar a partir do documento.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="nextElementSibling / previousElementSibling">
					Devolvem o irmão <strong>elemento</strong> seguinte ou anterior. Nos
					extremos devolvem <Code>null</Code>.
				</Step>
				<Step number={2} title="nextSibling / previousSibling">
					Devolvem o nó seguinte ou anterior, seja elemento, texto ou
					comentário. Num HTML formatado, quase sempre é texto.
				</Step>
				<Step number={3} title="Quando convém">
					Para percorrer passos de um wizard, linhas de uma tabela ou cartões de
					uma fila. Se a ordem pode mudar por HTML, melhor um seletor.
				</Step>
			</ol>

			<Subhead>Demo: os vizinhos da caixa do meio</Subhead>
			<p className="mb-4">
				Três caixas seguidas. A partir da do meio lemos o irmão anterior, o
				seguinte e o <Code>nextSibling</Code> cru para ver a diferença.
			</p>
			<LivePreview
				label="Vista previa · nextElementSibling frente a nextSibling"
				height={240}
				html={demoHermanosHtml}
				css={demoHermanosCss}
				js={demoHermanosJs}
			/>
			<CodeTabs
				html={demoHermanosHtml}
				css={demoHermanosCss}
				js={demoHermanosJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="nextSibling pode ser uma quebra de linha"
			>
				Se escreveres <Code>nó.nextSibling.textContent</Code> à espera do
				elemento seguinte, pode calhar-te um nó de texto vazio. Quando queres
				elementos, usa sempre a versão com <Code>Element</Code> no nome.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Que método usar em cada caso</SectionTitle>
			<p className="mb-4">
				Percorrer tem seis ferramentas e escolhem-se pela direção. Esta é a
				tabela que convém ter à mão.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método ou propriedade</th>
							<th className={tableHead}>Vai para</th>
							<th className={tableHead}>Devolve</th>
							<th className={tableHead}>Quando usar</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>parentElement</Code>
							</td>
							<td className="px-4 py-3 align-top">Cima</td>
							<td className="px-4 py-3 align-top">O pai elemento</td>
							<td className="px-4 py-3 align-top">
								Subir exatamente um degrau
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>closest(sel)</Code>
							</td>
							<td className="px-4 py-3 align-top">Cima</td>
							<td className="px-4 py-3 align-top">
								O primeiro antepassado que coincide, ou o próprio nó
							</td>
							<td className="px-4 py-3 align-top">
								Encontrar o contentor sem saber quantos níveis há
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>children</Code>
							</td>
							<td className="px-4 py-3 align-top">Baixo</td>
							<td className="px-4 py-3 align-top">
								HTMLCollection de filhos elemento
							</td>
							<td className="px-4 py-3 align-top">Percorrer todos os filhos</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>firstElementChild</Code> / <Code>lastElementChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Baixo</td>
							<td className="px-4 py-3 align-top">O primeiro ou o último</td>
							<td className="px-4 py-3 align-top">Ir direto a uma ponta</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>nextElementSibling</Code> /{" "}
								<Code>previousElementSibling</Code>
							</td>
							<td className="px-4 py-3 align-top">Ao lado</td>
							<td className="px-4 py-3 align-top">O irmão elemento</td>
							<td className="px-4 py-3 align-top">
								Mover entre vizinhos de uma fila
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>childNodes</Code>
							</td>
							<td className="px-4 py-3 align-top">Baixo</td>
							<td className="px-4 py-3 align-top">
								NodeList com texto incluído
							</td>
							<td className="px-4 py-3 align-top">
								Quando o texto também importa
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Procuras um contentor? → closest">
					Se sabes a classe ou o atributo do contentor e não quantos níveis há
					pelo meio, <Code>closest</Code> é o que ganha.
				</Step>
				<Step number={2} title="Tens de passar por todos os filhos? → children">
					Percorre com um ciclo. Se só te interessam os elementos, não uses{" "}
					<Code>childNodes</Code>.
				</Step>
				<Step number={3} title="A ordem do HTML pode mudar? → selector">
					Percorrer quebra-se se alguém acrescentar um nó no meio. Aí voltas ao{" "}
					<Code>querySelector</Code>.
				</Step>
			</ol>
			<Callout
				variant="tip"
				title="Combina: seleciona uma vez, percorre depois"
			>
				O saudável é um seletor para entrar no componente e percorrer para te
				moveres dentro dele. Se todo o teu código é uma cadeia de{" "}
				<Code>parentElement</Code>, qualquer mudança de HTML quebra-o.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Desconstruindo um Cartão</SectionTitle>
			<p className="mb-4">
				Vais navegar a estrutura de um cartão de produto usando apenas percurso,
				sem acrescentar ids que não estão lá.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Copia o HTML">
					Cola este cartão em <Code>index.html</Code> e liga o{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Seleciona o botão">
					Guarda numa constante o botão com id <Code>boton-compra</Code>.
				</Step>
				<Step number={3} title="Sobe um degrau">
					A partir do botão, usa <Code>parentElement</Code> para chegar ao{" "}
					<Code>div.tarjeta-cuerpo</Code> e mostra-o na consola.
				</Step>
				<Step number={4} title="Sobe outro degrau">
					A partir desse div, volta a usar <Code>parentElement</Code> para
					chegar ao <Code>div.tarjeta-producto</Code>.
				</Step>
				<Step number={5} title="Desce ao cabeçalho">
					A partir do cartão, usa <Code>firstElementChild</Code> para obter o{" "}
					<Code>header</Code>.
				</Step>
				<Step number={6} title="Move-te para o rodapé">
					A partir do corpo, usa <Code>nextElementSibling</Code> para chegar ao{" "}
					<Code>footer</Code> e confirma na consola que o percurso fecha.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Desconstruindo um cartão</title>
</head>
<body>
  <div class="tarjeta-producto">
    <header class="tarjeta-header">
      <h2>Produto Incrível</h2>
    </header>
    <div class="tarjeta-cuerpo">
      <p>Uma descrição fascinante do produto.</p>
      <button id="boton-compra">Comprar Agora</button>
    </div>
    <footer class="tarjeta-footer">
      <p>Preço: $99.99</p>
    </footer>
  </div>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const botao = document.querySelector('#boton-compra');

// 1) Um degrau para cima: o corpo
const corpo = botao.parentElement;
console.log(corpo.className); // tarjeta-cuerpo

// 2) Outro degrau: o cartão completo
const cartao = corpo.parentElement;
console.log(cartao.className); // tarjeta-producto

// 3) Descer ao cabeçalho
const cabecalho = cartao.firstElementChild;
console.log(cabecalho.tagName); // HEADER

// 4) Mover para o lado: o rodapé
const rodape = corpo.nextElementSibling;
console.log(rodape.className); // tarjeta-footer`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por que percorrer e não encher de ids">
				Com ids em cada nó, o cartão torna-se um mapa de âncoras e copiar o
				componente obriga a renumerar tudo. Com percurso, a mesma lógica serve
				para os dez cartões que renderizares e sobrevive a que o conteúdo
				interno mude.
			</Callout>
		</section>
	</div>
);

export default Lecture31Pt;
