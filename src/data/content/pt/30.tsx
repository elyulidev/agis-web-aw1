import { CornerDownRight, Plus, Trash2 } from "lucide-react";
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
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.lista {
  margin: 0 0 10px;
  padding-left: 20px;
}
.lista li {
  margin-bottom: 4px;
}
.lista li.nova {
  color: #b45309;
  font-weight: 600;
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

const demoCrearCss = botonBase;

const demoCrearHtml = `<button id="crear" type="button">Criar um cartão</button>
<ul id="pizarra" class="lista"></ul>
<pre id="salida" class="salida"></pre>`;

const demoCrearJs = `const pizarra = document.querySelector('#pizarra');
const salida = document.querySelector('#salida');

const criar = () => {
  const antes = pizarra.children.length;
  const cartao = document.createElement('li');
  cartao.className = 'nova';
  cartao.textContent = 'Cartão ' + (antes + 1);
  const aposCriar = pizarra.children.length;
  pizarra.append(cartao);
  salida.textContent =
    'Na lista antes de criar: ' + antes + '\\n' +
    'Depois de createElement: ' + aposCriar + '\\n' +
    'Depois de append: ' + pizarra.children.length;
};

document.querySelector('#crear').addEventListener('click', criar);

criar();`;

const demoInsertarCss = botonBase;

const demoInsertarHtml = `<ul id="cola" class="lista">
  <li>A</li>
  <li>B</li>
  <li>C</li>
</ul>
<div class="fila">
  <button id="al-final" type="button">append()</button>
  <button id="al-principio" type="button">prepend()</button>
  <button id="antes-del-tercero" type="button">insertBefore()</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoInsertarJs = `const cola = document.querySelector('#cola');
const salida = document.querySelector('#salida');
let contador = 0;

const pintar = () => {
  const textos = [...cola.children].map((item) => item.textContent);
  salida.textContent = 'Ordem real: ' + textos.join(' | ');
};

const criarItem = () => {
  contador += 1;
  const item = document.createElement('li');
  item.textContent = 'Novo ' + contador;
  return item;
};

document.querySelector('#al-final').addEventListener('click', () => {
  cola.append(criarItem());
  pintar();
});

document.querySelector('#al-principio').addEventListener('click', () => {
  cola.prepend(criarItem());
  pintar();
});

document.querySelector('#antes-del-tercero').addEventListener('click', () => {
  cola.insertBefore(criarItem(), cola.children[2]);
  pintar();
});

pintar();`;

const demoEliminarCss = botonBase;

const demoEliminarHtml = `<ul id="tareas" class="lista">
  <li>Estudar o DOM</li>
  <li>Fazer o laboratório</li>
  <li>Rever eventos</li>
</ul>
<div class="fila">
  <button id="quitar" type="button">remove()</button>
  <button id="reemplazar" type="button">replaceWith()</button>
  <button id="vaciar" type="button">replaceChildren()</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoEliminarJs = `const tareas = document.querySelector('#tareas');
const salida = document.querySelector('#salida');

const pintar = (acao) => {
  const textos = [...tareas.children].map((item) => item.textContent);
  salida.textContent =
    acao + '\\n' +
    'Na lista: ' + (textos.length ? textos.join(' | ') : '(vazia)');
};

const criarTarefa = (texto) => {
  const item = document.createElement('li');
  item.textContent = texto;
  return item;
};

document.querySelector('#quitar').addEventListener('click', () => {
  const segunda = tareas.children[1];
  if (segunda) segunda.remove();
  pintar('remover: segunda.remove()');
});

document.querySelector('#reemplazar').addEventListener('click', () => {
  const segunda = tareas.children[1];
  if (segunda) segunda.replaceWith(criarTarefa('Tarefa substituída'));
  pintar('substituir: segunda.replaceWith(nova)');
});

document.querySelector('#vaciar').addEventListener('click', () => {
  tareas.replaceChildren();
  pintar('esvaziar: replaceChildren()');
});

pintar('lista inicial');`;

const Lecture30Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				Da árvore que lês à árvore que constróis
			</SectionTitle>
			<p className="mb-4">
				Já sabes selecionar, ler conteúdo e alterar atributos, classes e
				estilos. Com isso modificas o que já existe. Mas as aplicações reais{" "}
				<strong>criam e destroem</strong> nós a todo o momento: cada tarefa nova
				de uma lista, cada comentário de um feed, cada linha de um carrinho é um
				nó que não estava e agora está.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Plus className="h-5 w-5" aria-hidden />}
					title="Criar"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>document.createElement</Code> fabrica um elemento em memória,
					com todas as suas propriedades e classes, mas ainda fora da página.
				</ConceptCard>
				<ConceptCard
					icon={<CornerDownRight className="h-5 w-5" aria-hidden />}
					title="Inserir"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>append</Code>, <Code>prepend</Code> e <Code>insertBefore</Code>{" "}
					decidem <strong>onde</strong> entra o nó dentro de um pai.
				</ConceptCard>
				<ConceptCard
					icon={<Trash2 className="h-5 w-5" aria-hidden />}
					title="Remover e substituir"
					iconClassName="bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
				>
					<Code>remove</Code> tira o nó da árvore e <Code>replaceWith</Code>{" "}
					troca-o por outro num só passo.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Criar não é inserir">
				São dois momentos distintos e é preciso tê-los separados na cabeça:{" "}
				<Code>createElement</Code> devolve o nó solto, e enquanto não o inseres
				num pai não aparece na página. Tudo o que configurares antes de inserir
				aplica-se de uma só vez.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				Criação de nós com <Code>createElement</Code>
			</SectionTitle>
			<p className="mb-4">
				O ponto de partida é sempre o mesmo: pedir ao <Code>document</Code> um
				elemento novo com o nome da etiqueta. Recebe um único argumento e
				devolve um nó que podes configurar como qualquer outro.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="createElement()">
					<Code>document.createElement(&quot;li&quot;)</Code> devolve um{" "}
					<Code>&lt;li&gt;</Code> vazio. A etiqueta vai sem os sinais de menor e
					maior e em minúsculas.
				</Step>
				<Step number={2} title="Dar-lhe conteúdo">
					O nó recém-criado não tem texto. Dás-lho com <Code>textContent</Code>{" "}
					ou inserindo um nó de texto com <Code>document.createTextNode</Code>.
				</Step>
				<Step number={3} title="Configurá-lo antes de inserir">
					Neste momento podes usar tudo o das conferências anteriores:{" "}
					<Code>classList.add</Code>, <Code>setAttribute</Code>,{" "}
					<Code>style</Code>, <Code>dataset</Code>. Nada disso se vê ainda.
				</Step>
				<Step number={4} title="Clonar um modelo">
					<Code>nodo.cloneNode(true)</Code> copia um elemento com todos os seus
					filhos. O <Code>true</Code> significa &quot;copia também o
					conteúdo&quot;; com <Code>false</Code> vem vazio.
				</Step>
			</ol>

			<Subhead>Demo: criar em memória e só depois inserir</Subhead>
			<p className="mb-4">
				Cada clique cria um cartão e mostra a contagem real de filhos em três
				momentos: antes de criar, depois de <Code>createElement</Code> e depois
				de <Code>append</Code>. Aí vês que criar sozinho não muda a página.
			</p>
			<LivePreview
				label="Vista previa · createElement não altera a lista até ao append"
				height={230}
				html={demoCrearHtml}
				css={demoCrearCss}
				js={demoCrearJs}
			/>
			<CodeTabs
				html={demoCrearHtml}
				css={demoCrearCss}
				js={demoCrearJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Um nó criado não está no documento">
				Se criares um elemento e não o inseres em nenhum pai, não existe na
				página: não se desenha, não pode ser estilizado por CSS e{" "}
				<Code>document.querySelector</Code> nunca o vai encontrar. Só vive na
				tua variável até o inserires.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Inserir nós num lugar concreto</SectionTitle>
			<p className="mb-4">
				Inserir é dizer a um pai que adote um filho. Há quatro métodos e cada um
				aponta para uma posição diferente da sua lista de filhos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="append()">
					Acrescenta o nó ao <strong>fim</strong> do pai. Aceita vários nós e
					também texto, na ordem em que os recebe.
				</Step>
				<Step number={2} title="prepend()">
					Acrescenta ao <strong>início</strong>, como primeiro filho. Tal como o{" "}
					<Code>append</Code>, aceita vários nós.
				</Step>
				<Step number={3} title="appendChild()">
					O clássico: acrescenta ao fim e recebe <strong>um único</strong> nó.
					Devolve o nó inserido.
				</Step>
				<Step number={4} title="insertBefore(novo, referência)">
					Insere <Code>novo</Code> imediatamente antes de{" "}
					<Code>referência</Code>, que tem de ser filho do mesmo pai. Com{" "}
					<Code>null</Code> como referência comporta-se como <Code>append</Code>
					.
				</Step>
			</ol>

			<Subhead>Demo: as três posições sobre a mesma lista</Subhead>
			<p className="mb-4">
				A lista começa com A, B e C. Cada botão cria um item e coloca-o num
				lugar diferente: no fim, no início ou antes do terceiro elemento. A
				saída mostra a ordem real depois de cada inserção.
			</p>
			<LivePreview
				label="Vista previa · append, prepend e insertBefore sobre a mesma lista"
				height={260}
				html={demoInsertarHtml}
				css={demoInsertarCss}
				js={demoInsertarJs}
			/>
			<CodeTabs
				html={demoInsertarHtml}
				css={demoInsertarCss}
				js={demoInsertarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Inserir um nó que já existe move-o">
				Um nó só pode ter um pai. Se inseres um elemento que já está no
				documento, o navegador <strong>move-o</strong>: não o duplica. Para
				teres duas cópias precisas de dois <Code>createElement</Code> ou de um{" "}
				<Code>cloneNode</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Remover nós com <Code>remove</Code>
			</SectionTitle>
			<p className="mb-4">
				Tirar é tão importante como pôr: uma lista de tarefas sem botão de
				apagar não serve. O nó sabe quem é o seu pai, por isso já não é preciso
				pedi-lo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="remove()">
					Chama o método sobre o nó que queres tirar e ele sai da árvore com
					todos os seus filhos. Se já não estava, não acontece nada.
				</Step>
				<Step number={2} title="removeChild()">
					O clássico: chama-o o <strong>pai</strong> e recebe o filho. Se o nó
					não for filho desse pai, lança um erro.
				</Step>
				<Step number={3} title="replaceChildren(...)">
					Esvazia o pai e, se lhe passares argumentos, insere-os no lugar. É a
					forma limpa de reiniciar um contentor.
				</Step>
				<Step number={4} title="isConnected">
					A propriedade que te diz se o nó está ou não no documento. Útil depois
					de remover algo e confirmar que saiu.
				</Step>
			</ol>

			<Subhead>Demo: remover, substituir e esvaziar a mesma lista</Subhead>
			<p className="mb-4">
				Três botões sobre a mesma lista: o primeiro remove o segundo item com{" "}
				<Code>remove</Code>, o segundo substitui-o com <Code>replaceWith</Code>{" "}
				e o terceiro esvazia tudo com <Code>replaceChildren</Code>. A saída
				mostra sempre o estado real.
			</p>
			<LivePreview
				label="Vista previa · remove, replaceWith e replaceChildren"
				height={260}
				html={demoEliminarHtml}
				css={demoEliminarCss}
				js={demoEliminarJs}
			/>
			<CodeTabs
				html={demoEliminarHtml}
				css={demoEliminarCss}
				js={demoEliminarJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="replaceChildren() antes de innerHTML">
				Para esvaziar um contentor,{" "}
				<Code>contentor.innerHTML = &quot;&quot;</Code> também funciona, mas
				passa pelo parser de HTML e arrasta esse custo.{" "}
				<Code>replaceChildren()</Code> trabalha com nós diretamente: é mais
				direto, mais rápido e não interpreta nada como markup.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				Substituir, clonar e que método usar
			</SectionTitle>
			<p className="mb-4">
				Substituir é remover e inserir num só passo.{" "}
				<Code>nodo.replaceWith(outro)</Code> põe <Code>outro</Code> no lugar de{" "}
				<Code>nodo</Code>, e <Code>pai.replaceChild(novo, velho)</Code> faz o
				mesmo a partir do pai, que é a forma clássica.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Operação</th>
							<th className={tableHead}>API moderna</th>
							<th className={tableHead}>API clássica</th>
							<th className={tableHead}>O que faz</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Criar</td>
							<td className="px-4 py-3 align-top">
								<Code>createElement</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>createElement</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Fabrica um nó fora do documento
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Inserir</td>
							<td className="px-4 py-3 align-top">
								<Code>append</Code>, <Code>prepend</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>appendChild</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Acrescenta o nó como filho, no fim ou no início
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Remover</td>
							<td className="px-4 py-3 align-top">
								<Code>remove</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>removeChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Tira o nó da árvore</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Substituir</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceWith</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceChild</Code>
							</td>
							<td className="px-4 py-3 align-top">Troca um filho por outro</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Esvaziar</td>
							<td className="px-4 py-3 align-top">
								<Code>replaceChildren()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>innerHTML = &quot;&quot;</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Deixa o contentor sem filhos
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Acrescentar um nó? → append ou prepend">
					Se vai no fim, <Code>append</Code>. Se vai primeiro,{" "}
					<Code>prepend</Code>. Se vai numa posição concreta,{" "}
					<Code>insertBefore</Code> com o nó de referência.
				</Step>
				<Step number={2} title="Removê-lo? → remove">
					Sobre o nó, sem pedir o pai. Para esvaziar um contentor inteiro,{" "}
					<Code>replaceChildren()</Code>.
				</Step>
				<Step number={3} title="Trocá-lo por outro? → replaceWith">
					Com o nó novo já configurado. Se o conteúdo muda muitas vezes, cria o
					nó uma vez e atualiza o seu <Code>textContent</Code> em vez de o
					substituir.
				</Step>
			</ol>
			<Callout variant="info" title="Os métodos clássicos continuam vivos">
				<Code>appendChild</Code>, <Code>removeChild</Code> e{" "}
				<Code>replaceChild</Code> funcionam em todos os navegadores e aparecem
				em código antigo e em bibliotecas. Conhece-os: não é que estejam mal, é
				que os modernos são mais curtos e não precisam do pai.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Lista de Tarefas Interativa</SectionTitle>
			<p className="mb-4">
				O projeto que une todo o módulo: uma lista de tarefas que acrescenta
				itens novos a partir do que escreves e, como desafio, deixa que cada
				item seja removido.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie o HTML">
					Copie a estrutura de baixo para <Code>index.html</Code>. Tem um input,
					um botão e uma lista vazia com id <Code>lista-tarefas</Code>, além de{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Selecione os três elementos">
					Em <Code>main.js</Code>, guarde em variáveis o input{" "}
					<Code>#nova-tarefa-input</Code>, o botão <Code>#adicionar-btn</Code> e
					a lista <Code>#lista-tarefas</Code>.
				</Step>
				<Step number={3} title="Escute o clique do botão">
					Com <Code>addEventListener(&quot;click&quot;, ...)</Code>. A lógica de
					acrescentar vai dentro dessa função.
				</Step>
				<Step number={4} title="Crie o li e insira-o">
					Leia <Code>input.value</Code>, confirme que não está vazio e use{" "}
					<Code>document.createElement(&quot;li&quot;)</Code> mais{" "}
					<Code>lista.append(novoLi)</Code>. Depois limpe o campo com{" "}
					<Code>input.value = &quot;&quot;</Code>.
				</Step>
				<Step number={5} title="Verifique com a consola e a olho">
					Acrescente três tarefas e confirme que aparecem por ordem. Depois
					recarregue: a lista volta vazia, porque vive só em memória.
				</Step>
				<Step number={6} title="Desafio: remover uma tarefa">
					Dentro do clique, crie também um <Code>&lt;button&gt;</Code> com{" "}
					<Code>createElement(&quot;button&quot;)</Code>, acrescente-o ao{" "}
					<Code>li</Code> e dê-lhe um listener que execute{" "}
					<Code>novoLi.remove()</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Lista de Tarefas</title>
</head>
<body>
  <h1>A Minha Lista de Tarefas</h1>

  <div>
    <input type="text" id="nova-tarefa-input" placeholder="Adicionar uma nova tarefa">
    <button id="adicionar-btn">Adicionar</button>
  </div>

  <ul id="lista-tarefas">
    <!-- As tarefas serão adicionadas aqui -->
  </ul>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const input = document.querySelector('#nova-tarefa-input');
const botao = document.querySelector('#adicionar-btn');
const lista = document.querySelector('#lista-tarefas');

botao.addEventListener('click', () => {
  const textoTarefa = input.value.trim();

  if (textoTarefa === '') {
    return;
  }

  const novoLi = document.createElement('li');
  novoLi.textContent = textoTarefa;

  // Desafio: botão de remover dentro do próprio li
  const botaoRemover = document.createElement('button');
  botaoRemover.textContent = 'Remover';
  botaoRemover.addEventListener('click', () => {
    novoLi.remove();
  });

  novoLi.append(botaoRemover);
  lista.append(novoLi);
  input.value = '';
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Por que createElement e não innerHTML">
				Com <Code>innerHTML</Code> poderias colar um <Code>&lt;li&gt;</Code>{" "}
				como string, mas perderias a referência ao nó: não poderias ligar-lhe o
				listener do desafio nem consultar o seu <Code>textContent</Code> depois.{" "}
				<Code>createElement</Code> devolve-te o nó na mão e, além disso, evita o
				perigo de interpretar como HTML o que o utilizador escreveu.
			</Callout>
		</section>
	</div>
);

export default Lecture30Pt;
