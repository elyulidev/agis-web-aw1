import { RefreshCw, Repeat, Route } from "lucide-react";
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
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.caja {
  margin: 6px 0;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 6px;
}
.item-boton {
  padding: 4px 8px;
  font-size: 0.75rem;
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

const demoBurbujeoCss = baseCss;

const demoBurbujeoHtml = `<div id="abuelo" class="caja">avô
  <div id="padre" class="caja">pai
    <button id="boton" type="button">botão</button>
  </div>
</div>
<pre id="salida" class="salida"></pre>`;

const demoBurbujeoJs = `const salida = document.querySelector('#salida');
const orden = [];

const anotar = (etiqueta) => {
  orden.push(etiqueta);
  salida.textContent = 'ordem do borbulho: ' + orden.join(' → ');
};

document.querySelector('#boton').addEventListener('click', () => {
  orden.length = 0;
  anotar('boton');
});

document.querySelector('#padre').addEventListener('click', () => {
  anotar('padre');
});

document.querySelector('#abuelo').addEventListener('click', () => {
  anotar('abuelo');
});

document.addEventListener('click', () => {
  anotar('document');
});`;

const demoObjetivoCss = baseCss;

const demoObjetivoHtml = `<ul id="lista" class="lista">
  <li><button class="item item-boton" type="button">Item 1</button></li>
  <li><button class="item item-boton" type="button">Item 2</button></li>
  <li><button class="item item-boton" type="button">Item 3</button></li>
</ul>
<pre id="salida" class="salida"></pre>`;

const demoObjetivoJs = `const lista = document.querySelector('#lista');
const salida = document.querySelector('#salida');

lista.addEventListener('click', (event) => {
  salida.textContent =
    'target: ' + event.target.tagName.toLowerCase() + ' · ' + event.target.textContent + '\\n' +
    'currentTarget: ' + event.currentTarget.id + ' (' + event.currentTarget.tagName.toLowerCase() + ')\\n' +
    'é o mesmo nó? ' + (event.target === event.currentTarget) + '\\n' +
    'tem a classe .item? ' + event.target.matches('.item');
});`;

const demoDelegacionCss = baseCss;

const demoDelegacionHtml = `<ul id="lista-tareas" class="lista"></ul>
<div class="fila">
  <button id="agregar" type="button">Adicionar tarefa</button>
  <button id="eliminar" type="button">Eliminar a primeira</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoDelegacionJs = `const lista = document.querySelector('#lista-tareas');
const salida = document.querySelector('#salida');
const historial = [];
let numero = 0;

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'tarefas na lista: ' + lista.children.length + '\\n' +
    'histórico: ' + historial.join(' | ');
};

const agregarTarea = () => {
  numero = numero + 1;

  const li = document.createElement('li');

  const texto = document.createElement('span');
  texto.textContent = 'Tarefa ' + numero + ' ';

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'btn-eliminar';
  boton.setAttribute('data-tarea', 'Tarefa ' + numero);
  boton.textContent = 'Eliminar';

  li.appendChild(texto);
  li.appendChild(boton);
  lista.appendChild(li);

  historial.push('adicionada Tarefa ' + numero);
  pintar('lista depois de adicionar');
};

lista.addEventListener('click', (event) => {
  if (!event.target.matches('.btn-eliminar')) return;

  const tarea = event.target.getAttribute('data-tarea');
  event.target.closest('li').remove();

  historial.push('eliminada ' + tarea);
  pintar('um só listener no ul eliminou a tarefa');
});

document.querySelector('#agregar').addEventListener('click', agregarTarea);

document.querySelector('#eliminar').addEventListener('click', () => {
  const primero = lista.querySelector('.btn-eliminar');

  if (primero === null) {
    pintar('já não há tarefas');
    return;
  }

  primero.click();
});

agregarTarea();
agregarTarea();
pintar('arranque com duas tarefas');`;

const Lecture34Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>O custo de um listener por item</SectionTitle>
			<p className="mb-4">
				Imagina uma lista com cem itens e que cada um tenha de reagir ao clique.
				O caminho direto é percorrer a lista e registar cem listeners: um por{" "}
				<Code>&lt;li&gt;</Code>. Funciona, mas traz dois problemas.
			</p>
			<p className="mb-4">
				O primeiro é memória e trabalho: cem funções guardadas, cem referências
				que o navegador mantém vivas. O segundo é mais grave: se depois
				acrescentas um item novo com JavaScript, esse item{" "}
				<strong>não tem listener</strong>, porque nunca passou pelo teu ciclo.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Repeat className="h-5 w-5" aria-hidden />}
					title="Um listener por item"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Cem nós, cem registos, cem referências que tens de remover à mão se a
					lista mudar.
				</ConceptCard>
				<ConceptCard
					icon={<RefreshCw className="h-5 w-5" aria-hidden />}
					title="O item novo"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					O que crias com <Code>createElement</Code> não herda listeners: tens
					de te lembrar de o registar de cada vez.
				</ConceptCard>
				<ConceptCard
					icon={<Route className="h-5 w-5" aria-hidden />}
					title="Uma só porta"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Um listener no contentor atende todos os filhos, incluindo os que
					ainda não existem.
				</ConceptCard>
			</div>
			<Callout variant="info" title="O sintoma não aparece com cinco itens">
				Com uma lista curta, cem listeners e um só sentem-se iguais. O custo
				aparece quando a lista cresce, quando volta a ser renderizada ou quando
				a pessoa acrescenta e apaga o tempo todo: aí ficam listeners órfãos
				sobre nós que já não estão no documento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Borbulho: o evento sobe</SectionTitle>
			<p className="mb-4">
				Quando um evento acontece num nó, não fica lá. O navegador entrega-o
				primeiro ao nó que o originou e depois sobe-o por toda a cadeia de
				antepassados até <Code>document</Code>. Esse percurso para cima é o{" "}
				<strong>borbulho</strong> (bubbling).
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Dispara na origem">
					O primeiro nó que executa os seus listeners é o que recebeu a ação: o
					botão premido, o campo onde se escreveu.
				</Step>
				<Step number={2} title="Sobe pelos pais">
					Depois executa-se no pai, logo no avô, e assim até{" "}
					<Code>&lt;html&gt;</Code> e <Code>document</Code>. Em todos eles{" "}
					<Code>event.target</Code> continua a ser o mesmo nó original.
				</Step>
				<Step number={3} title="Pode ser travado">
					<Code>event.stopPropagation()</Code> corta o percurso nesse ponto: os
					antepassados não se inteiram. Usa-o com cuidado, porque quebra as
					delegações que dependem de o evento chegar acima.
				</Step>
				<Step number={4} title="Existe uma fase anterior: captura">
					Com <Code>{"{ capture: true }"}</Code> o listener corre ao contrário,
					de <Code>document</Code> para a origem, antes do borbulho. Quase nunca
					precisas disso; basta saberes que existe.
				</Step>
			</ol>

			<Subhead>Demo: a ordem em que cada nível corre</Subhead>
			<p className="mb-4">
				Três caixas aninhadas com um botão dentro. Há um listener por nível e
				também em <Code>document</Code>: um só clique dispara os quatro, por
				ordem.
			</p>
			<LivePreview
				label="Vista previa · ordem do borbulho através dos antepassados"
				height={260}
				html={demoBurbujeoHtml}
				css={demoBurbujeoCss}
				js={demoBurbujeoJs}
			/>
			<CodeTabs
				html={demoBurbujeoHtml}
				css={demoBurbujeoCss}
				js={demoBurbujeoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Nem todos os eventos borbulham">
				<Code>click</Code>, <Code>input</Code> e <Code>submit</Code> borbulham.{" "}
				<Code>focus</Code>, <Code>blur</Code>, <Code>mouseenter</Code> e{" "}
				<Code>mouseleave</Code> não. Para esses há variantes que sobem:{" "}
				<Code>focusin</Code>, <Code>focusout</Code>, <Code>mouseover</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>target</Code> e <Code>currentTarget</Code> não são o mesmo
			</SectionTitle>
			<p className="mb-4">
				Esta é a confusão número um do borbulho, e a que faz a delegação
				funcionar ou falhar. Dentro de um mesmo handler,{" "}
				<Code>event.target</Code> é o nó onde o evento nasceu e{" "}
				<Code>event.currentTarget</Code> é o nó onde o listener está registado.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="target: a origem">
					Não muda enquanto o evento sobe. Se o clique foi no botão,{" "}
					<Code>target</Code> é esse botão nos quatro níveis.
				</Step>
				<Step number={2} title="currentTarget: a paragem atual">
					Muda em cada degrau: é o nó cujos listeners estão a correr agora. É o
					que te diz «estou no <Code>ul</Code>».
				</Step>
				<Step number={3} title="Igualam-se só na origem">
					Se o clique cai diretamente sobre o nó que tem o listener, os dois
					apontam para o mesmo elemento. Quando diferem, há um filho no meio.
				</Step>
			</ol>

			<Subhead>Demo: que nó originou e onde vive o listener</Subhead>
			<p className="mb-4">
				Um <Code>ul</Code> com três botões dentro e um só listener no{" "}
				<Code>ul</Code>. Cada clique mostra os dois nós e se são o mesmo.
			</p>
			<LivePreview
				label="Vista previa · target frente a currentTarget"
				height={280}
				html={demoObjetivoHtml}
				css={demoObjetivoCss}
				js={demoObjetivoJs}
			/>
			<CodeTabs
				html={demoObjetivoHtml}
				css={demoObjetivoCss}
				js={demoObjetivoJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="currentTarget caduca ao sair do handler"
			>
				Dentro do handler vale o nó do listener; se o guardares e o usares
				depois (num <Code>setTimeout</Code>, por exemplo), vale{" "}
				<Code>null</Code>. Se precisares dele mais tarde, guarda-o numa
				constante antes de sair.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Delegar: um listener no pai</SectionTitle>
			<p className="mb-4">
				Com o borbulho entendido, a delegação é quase óbvia: em vez de escutar
				em cada filho, escutas uma vez no contentor e deixas que o evento suba
				até ele. O contentor descobre em que filho nasceu e age.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Um listener no contentor">
					Escolhe o antepassado estável: o <Code>ul</Code>, a tabela, o
					formulário. Esse nó não é substituído quando os itens mudam.
				</Step>
				<Step number={2} title="Filtra com matches">
					<Code>event.target.matches(&apos;.btn-eliminar&apos;)</Code> responde
					se o que foi clicado é o que te interessa. Se não coincide, sais com{" "}
					<Code>return</Code>.
				</Step>
				<Step number={3} title="Resolve o item com closest">
					<Code>event.target.closest(&apos;li&apos;)</Code> dá-te o contentor do
					item, mesmo que o clique tenha caído num ícone ou num{" "}
					<Code>span</Code> dentro do botão.
				</Step>
				<Step number={4} title="Os itens novos funcionam sozinhos">
					Como o listener vive no pai, um <Code>&lt;li&gt;</Code> criado depois
					herda o comportamento sem registar nada. Esse é o benefício que
					procuravas.
				</Step>
			</ol>

			<Subhead>Demo: adicionar e eliminar com um só listener</Subhead>
			<p className="mb-4">
				A lista arranca com duas tarefas e o <Code>ul</Code> tem um só listener.
				Adiciona tarefas e elimina-as: as novas também respondem.
			</p>
			<LivePreview
				label="Vista previa · delegação sobre a lista de tarefas"
				height={300}
				html={demoDelegacionHtml}
				css={demoDelegacionCss}
				js={demoDelegacionJs}
			/>
			<CodeTabs
				html={demoDelegacionHtml}
				css={demoDelegacionCss}
				js={demoDelegacionJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="matches pergunta, closest sobe">
				As duas recebem um seletor CSS. <Code>matches</Code> responde pelo nó
				atual; <Code>closest</Code> sobe até encontrar um que coincida. Com as
				duas, um handler resolve o item a partir de qualquer filho, sem importar
				quantos níveis há no meio.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Quando delegar e quando não</SectionTitle>
			<p className="mb-4">
				A delegação não é uma regra religiosa: é uma ferramenta com condições.
				Serve quando há muitos itens parecidos dentro de um contentor estável, e
				atrapalha quando cada item tem uma lógica distinta ou quando o evento
				não sobe.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Delega quando a lista cresce ou muda">
					Tabelas, listas de tarefas, grelhas de produtos, menus. Muitos itens,
					mesma ação, contentor fixo.
				</Step>
				<Step number={2} title="Não delegues eventos que não borbulham">
					<Code>focus</Code> e <Code>blur</Code> não sobem: usa{" "}
					<Code>focusin</Code> e <Code>focusout</Code>. Para hover,{" "}
					<Code>mouseover</Code> em vez de <Code>mouseenter</Code>.
				</Step>
				<Step number={3} title="Não delegues lógica distinta por item">
					Se cada botão abre um ecrã diferente com validações próprias, um só
					handler enche-se de condicionais. Aí convém registar por item ou
					dividir o contentor.
				</Step>
				<Step number={4} title="Não delegues por moda com dois itens">
					Com dois botões fixos, dois listeners são mais claros do que um
					handler com <Code>matches</Code>. A delegação compensa quando o
					contentor é dinâmico ou grande.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Evento</th>
							<th className={tableHead}>Borbulha?</th>
							<th className={tableHead}>Pode-se delegar?</th>
							<th className={tableHead}>Alternativa</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>click</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">Sim, o caso típico</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>input</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">
								Sim, útil em formulários repetidos
							</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>submit</Code>
							</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">
								Sim, em vários formulários
							</td>
							<td className="px-4 py-3 align-top">—</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>focus</Code> / <Code>blur</Code>
							</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Não diretamente</td>
							<td className="px-4 py-3 align-top">
								<Code>focusin</Code> / <Code>focusout</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>mouseenter</Code> / <Code>mouseleave</Code>
							</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Não diretamente</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseover</Code> / <Code>mouseout</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>scroll</Code>
							</td>
							<td className="px-4 py-3 align-top">Não em elementos</td>
							<td className="px-4 py-3 align-top">Para isso existe capture</td>
							<td className="px-4 py-3 align-top">
								<Code>{"{ capture: true }"}</Code> ou listener em{" "}
								<Code>window</Code>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout variant="warning" title="stopPropagation quebra a delegação">
				Se um filho cancela a propagação, o listener do pai nunca se inteira.
				Acontece com widgets e bibliotecas de terceiros: antes de delegar sobre
				um contentor alheio, confirma que ninguém lá dentro está a cortar o
				evento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Lista de Tarefas com Eliminação Delegada
			</SectionTitle>
			<p className="mb-4">
				Vais retomar a lista de tarefas da conferência 30. Adicionar continua
				igual; o novo é que cada tarefa nasce com o seu botão de eliminar e que
				a eliminação se resolve com um só listener no <Code>ul</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Parte do HTML da conferência 30">
					A lista <Code>#lista-tareas</Code>, o campo{" "}
					<Code>#entrada-tarea</Code> e o botão <Code>#boton-agregar</Code>.
				</Step>
				<Step number={2} title="Cada tarefa nasce com o seu botão">
					Ao criar o <Code>&lt;li&gt;</Code>, cria também um{" "}
					<Code>&lt;button&gt;</Code> com a classe <Code>btn-eliminar</Code> e
					acrescenta-o dentro do <Code>li</Code>.
				</Step>
				<Step number={3} title="Um só listener na lista">
					Regista <Code>click</Code> uma única vez sobre{" "}
					<Code>#lista-tareas</Code>, nunca por item.
				</Step>
				<Step number={4} title="Filtra pela classe">
					Se <Code>event.target</Code> não tiver a classe{" "}
					<Code>btn-eliminar</Code>, sai do handler com <Code>return</Code>.
				</Step>
				<Step number={5} title="Elimina o li, não o botão">
					A partir do botão, <Code>event.target.closest(&apos;li&apos;)</Code>{" "}
					dá-te a tarefa inteira; chama <Code>.remove()</Code> sobre esse{" "}
					<Code>li</Code>.
				</Step>
				<Step number={6} title="Testa com tarefas novas">
					Adiciona três tarefas depois de carregar a página e elimina a do meio.
					Tem de funcionar sem registares nada novo.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Lista de tarefas</title>
</head>
<body>
  <input type="text" id="entrada-tarea" placeholder="Nova tarefa">
  <button id="boton-agregar">Adicionar</button>

  <ul id="lista-tareas"></ul>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const lista = document.querySelector('#lista-tareas');
const entrada = document.querySelector('#entrada-tarea');
const botonAgregar = document.querySelector('#boton-agregar');

botonAgregar.addEventListener('click', () => {
  const texto = entrada.value.trim();
  if (texto === '') return;

  const li = document.createElement('li');
  li.textContent = texto + ' ';

  const boton = document.createElement('button');
  boton.className = 'btn-eliminar';
  boton.textContent = 'Eliminar';

  li.append(boton);
  lista.append(li);
  entrada.value = '';
  entrada.focus();
});

lista.addEventListener('click', (event) => {
  if (!event.target.matches('.btn-eliminar')) return;

  event.target.closest('li').remove();
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Conta os listeners, não os itens">
				A prova de que a delegação está bem feita é que podes acrescentar vinte
				tarefas e o número de listeners continua a ser um. Se te encontrares a
				registar dentro do ciclo que cria itens, voltaste ao problema do
				princípio.
			</Callout>
		</section>
	</div>
);

export default Lecture34Pt;
