import { Boxes, FileCode2, ListTree } from "lucide-react";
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

const demoArbolCss = `#demo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
}
#demo h1 { margin: 0 0 6px; font-size: 1rem; }
#demo p { margin: 0 0 6px; font-size: 0.85rem; }
#demo ul { margin: 0; padding-left: 18px; font-size: 0.85rem; }
.arbol {
  margin: 0;
  padding: 10px;
  border-radius: 10px;
  background-color: #f3f4f6;
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
  line-height: 1.6;
}`;

const demoArbolHtml = `<div id="demo">
  <h1>Título principal</h1>
  <p>Um parágrafo com <a href="#">um link</a>.</p>
  <ul>
    <li>Um</li>
    <li>Dois</li>
  </ul>
</div>
<pre id="arbol" class="arbol"></pre>`;

const demoArbolJs = `const raiz = document.querySelector("#demo");
const salida = document.querySelector("#arbol");

const recorrer = (nodo, nivel) => {
  if (nodo.nodeType !== Node.ELEMENT_NODE) {
    return;
  }
  salida.textContent += "  ".repeat(nivel) + "<" + nodo.tagName.toLowerCase() + ">\\n";
  for (const hijo of nodo.children) {
    recorrer(hijo, nivel + 1);
  }
};

recorrer(raiz, 0);`;

const demoBuscadorCss = `.campos {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
.campos input {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
  color: #1f2937;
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
.objetivo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}
.objetivo .destacado { color: #b45309; font-weight: 600; }
.objetivo ul { margin: 6px 0 0; padding-left: 18px; }
.salida {
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 0.78rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoBuscadorHtml = `<div class="campos">
  <input id="selector" type="text" value="#lista a" />
  <button id="buscar" type="button">Buscar</button>
</div>
<div id="objetivo" class="objetivo">
  <p>Um parágrafo normal.</p>
  <p class="destacado">Um parágrafo destacado.</p>
  <ul id="lista">
    <li><a href="#">Primeiro link</a></li>
    <li><a href="#">Segundo link</a></li>
  </ul>
</div>
<pre id="salida" class="salida"></pre>`;

const demoBuscadorJs = `const campo = document.querySelector("#selector");
const salida = document.querySelector("#salida");

const buscar = () => {
  const selector = campo.value.trim();
  if (selector === "") {
    salida.textContent = "Escreva um seletor CSS para testar.";
    return;
  }
  try {
    const primero = document.querySelector(selector);
    const todos = document.querySelectorAll(selector);
    const etiquetas = Array.from(todos).map((el) => el.tagName.toLowerCase());
    const primeraEtiqueta = primero ? "<" + primero.tagName.toLowerCase() + ">" : "null";
    salida.textContent =
      "querySelector: " + primeraEtiqueta + "\\n" +
      "querySelectorAll: " + todos.length + " elemento(s)" +
      (etiquetas.length > 0 ? " → " + etiquetas.join(", ") : "");
  } catch (error) {
    salida.textContent = "Seletor inválido: " + error.name;
  }
};

document.querySelector("#buscar").addEventListener("click", buscar);
campo.addEventListener("input", buscar);
buscar();`;

const demoColeccionesCss = `.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}
.panel {
  flex: 1 1 140px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
.panel .etiqueta {
  margin: 0 0 4px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.contador {
  margin: 0;
  font-family: ui-monospace, monospace;
  font-size: 1.2rem;
  font-weight: 700;
  color: #2563eb;
}
.panel .detalhe {
  margin: 2px 0 0;
  font-size: 0.72rem;
  color: #6b7280;
}
button {
  margin: 0 8px 10px 0;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.8rem;
  cursor: pointer;
}
button.secundario { background-color: #e5e7eb; color: #1f2937; }
#lista-demo {
  margin: 0;
  padding: 8px 8px 8px 26px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}`;

const demoColeccionesHtml = `<button id="agregar" type="button">Adicionar um &lt;li&gt;</button>
<button id="quitar" type="button" class="secundario">Remover o último</button>
<div class="fila">
  <div class="panel">
    <p class="etiqueta">getElementsByTagName</p>
    <p class="contador" id="viva">3</p>
    <p class="detalhe">viva: atualiza-se sozinha</p>
  </div>
  <div class="panel">
    <p class="etiqueta">querySelectorAll</p>
    <p class="contador" id="estatica">3</p>
    <p class="detalhe">estática: é uma fotografia</p>
  </div>
</div>
<ul id="lista-demo">
  <li>Um</li>
  <li>Dois</li>
  <li>Três</li>
</ul>`;

const demoColeccionesJs = `const lista = document.querySelector("#lista-demo");
const viva = document.getElementsByTagName("li");
const estatica = document.querySelectorAll("#lista-demo li");

const pintar = () => {
  document.querySelector("#viva").textContent = viva.length;
  document.querySelector("#estatica").textContent = estatica.length;
};

document.querySelector("#agregar").addEventListener("click", () => {
  const nuevo = document.createElement("li");
  nuevo.textContent = "Novo " + (lista.children.length + 1);
  lista.appendChild(nuevo);
  pintar();
});

document.querySelector("#quitar").addEventListener("click", () => {
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
  pintar();
});

pintar();`;

const Lecture27Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				O DOM: a ponte entre HTML e JavaScript
			</SectionTitle>
			<p className="mb-4">
				Até agora o seu HTML era uma fotografia e o seu JavaScript vivia na
				consola. Quando carrega a página, o navegador não guarda o HTML como
				texto: constrói um <strong>modelo de objetos</strong> em memória. Esse
				modelo é o DOM (<em>Document Object Model</em>), e é o que permite ao
				JavaScript ler e alterar a página.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<FileCode2 className="h-5 w-5" aria-hidden />}
					title="document"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					O objeto global que representa a página inteira. É o ponto de entrada:
					a partir de <Code>document</Code> chega a qualquer elemento.
				</ConceptCard>
				<ConceptCard
					icon={<Boxes className="h-5 w-5" aria-hidden />}
					title="Nó"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Cada tag HTML transforma-se num objeto (um nó) com propriedades e
					métodos. O texto lá dentro também é um nó.
				</ConceptCard>
				<ConceptCard
					icon={<ListTree className="h-5 w-5" aria-hidden />}
					title="Árvore"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					Os nós dependem uns dos outros: <Code>html</Code> → <Code>head</Code>/
					<Code>body</Code> → <Code>h1</Code>, <Code>p</Code>, <Code>ul</Code>
					... Essa hierarquia é a árvore do DOM.
				</ConceptCard>
			</div>

			<Subhead>A árvore, de verdade</Subhead>
			<p className="mb-4">
				Este script percorre os filhos do contentor e escreve a árvore real que
				o navegador construiu. Não está escrita à mão: sai de percorrer os nós.
			</p>
			<LivePreview
				label="Pré-visualização · a árvore do DOM impressa a partir do JavaScript"
				height={250}
				html={demoArbolHtml}
				css={demoArbolCss}
				js={demoArbolJs}
			/>
			<CodeTabs
				html={demoArbolHtml}
				css={demoArbolCss}
				js={demoArbolJs}
				defaultTab="js"
			/>
			<p className="mb-4">
				A guarda <Code>if (nodo.nodeType !== Node.ELEMENT_NODE)</Code> salta
				tudo o que não seja uma etiqueta. <Code>Node.ELEMENT_NODE</Code> é o
				número <Code>1</Code> da tabela de tipos de nó: vais vê-la completa, com
				as suas demos, na conferência 31.
			</p>
			<Callout variant="tip" title="O DOM não é o ficheiro HTML">
				O HTML é o texto que escreveu. O DOM é a árvore de objetos que o
				navegador constrói a partir desse texto. Se o seu JavaScript altera o
				DOM, o ficheiro <Code>.html</Code> não muda: muda a página em memória.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				O objeto <Code>document</Code>: a porta de entrada
			</SectionTitle>
			<p className="mb-4">
				<Code>document</Code> é um objeto global, como <Code>console</Code>. Não
				se importa nem se declara: existe quando o seu script corre dentro de
				uma página. Tudo começa aí.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="document.documentElement">
					O nó raiz, a tag <Code>&lt;html&gt;</Code>. A partir dele desce toda a
					árvore.
				</Step>
				<Step number={2} title="document.head e document.body">
					Os dois filhos diretos: a cabeça com metadados e o corpo com o que se
					vê. <Code>document.body</Code> é o <Code>&lt;body&gt;</Code>.
				</Step>
				<Step number={3} title="document.title">
					O título do separador. Pode ser lido e também atribuído para o
					alterar.
				</Step>
				<Step number={4} title="document.querySelector()">
					O método de busca que já vive em <Code>document</Code>. Vê-lo em
					detalhe na secção 4.
				</Step>
			</ol>
			<CodeTabs
				js={`console.log(document.documentElement.tagName); // "HTML"
console.log(document.body.tagName);             // "BODY"
console.log(document.head.tagName);             // "HEAD"
console.log(document.title);                    // o título do separador

document.title = "Novo título"; // muda o texto do separador`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="O seu script corre depois do HTML">
				Se o <Code>&lt;script&gt;</Code> estiver no <Code>&lt;head&gt;</Code>,
				corre antes de existir o <Code>&lt;body&gt;</Code> e{" "}
				<Code>document.body</Code> vale <Code>null</Code>. Coloque o script logo
				antes de <Code>&lt;/body&gt;</Code> ou use o atributo <Code>defer</Code>
				.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Seleção Clássica de Elementos</SectionTitle>
			<p className="mb-4">
				Para manipular um elemento primeiro é preciso apanhá-lo e guardá-lo numa
				variável. Estes são os três métodos originais, e ainda servem para os
				casos diretos.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="getElementById()">
					Procura por <Code>id</Code> e devolve <strong>um</strong> elemento, ou{" "}
					<Code>null</Code> se não existir. É o mais rápido porque o id é único.
				</Step>
				<Step number={2} title="getElementsByClassName()">
					Devolve <strong>todos</strong> os elementos com essa classe, como uma{" "}
					<Code>HTMLCollection</Code>. Se não houver nenhum, a coleção está
					vazia.
				</Step>
				<Step number={3} title="getElementsByTagName()">
					Devolve todos os elementos dessa tag, também como{" "}
					<Code>HTMLCollection</Code>. Serve para varrer, por exemplo, todos os{" "}
					<Code>&lt;li&gt;</Code>.
				</Step>
			</ol>
			<CodeTabs
				js={`// HTML: <h1 id="titulo">A minha página</h1>
const titulo = document.getElementById("titulo");

// HTML: <p class="nota">...</p> <p class="nota">...</p>
const notas = document.getElementsByClassName("nota");

// HTML: <li>Um</li> <li>Dois</li>
const items = document.getElementsByTagName("li");

console.log(titulo.textContent); // o texto do h1
console.log(notas.length);       // 2
console.log(items.length);       // 2`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="null não é o mesmo que coleção vazia">
				<Code>getElementById</Code> devolve <Code>null</Code> quando o id não
				existe. Os outros dois devolvem uma coleção vazia (
				<Code>length = 0</Code>), nunca <Code>null</Code>. Se vir{" "}
				<Code>Cannot read properties of null</Code>, o id está mal escrito ou o
				script corre antes de o elemento existir.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Seleção Moderna com Seletores CSS</SectionTitle>
			<p className="mb-4">
				Estes dois métodos aceitam <strong>qualquer seletor CSS</strong>:{" "}
				<Code>#id</Code>, <Code>.classe</Code>, <Code>tag</Code>, combinadores e
				pseudo-classes. São os que vai usar na prática.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="querySelector()">
					Devolve o <strong>primeiro</strong> elemento que corresponde ao
					seletor, ou <Code>null</Code> se não houver nenhum.
				</Step>
				<Step number={2} title="querySelectorAll()">
					Devolve <strong>todos</strong> os que correspondem, como uma{" "}
					<Code>NodeList</Code>. Se não houver nenhum, a lista está vazia.
				</Step>
				<Step number={3} title="Seletores compostos">
					Pode combinar: <Code>#menu a</Code> (links dentro do menu),{" "}
					<Code>.item.destacado</Code> (com as duas classes) ou{" "}
					<Code>ul &gt; li:first-child</Code> (o primeiro da lista).
				</Step>
			</ol>
			<CodeTabs
				js={`const titulo = document.querySelector("#titulo");
const primeiroNota = document.querySelector(".nota");
const linksMenu = document.querySelectorAll("#menu a");

console.log(titulo.tagName);       // "H1"
console.log(primeiroNota.textContent);
console.log(linksMenu.length);     // todos os links do menu`}
				defaultTab="js"
			/>

			<Subhead>Teste os seus próprios seletores</Subhead>
			<p className="mb-4">
				Escreva um seletor e o script corre <Code>querySelector</Code> e{" "}
				<Code>querySelectorAll</Code> sobre a página. Teste <Code>p</Code>,{" "}
				<Code>.destacado</Code>, <Code>li</Code> ou <Code>#lista a</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · buscador de seletores CSS"
				height={290}
				html={demoBuscadorHtml}
				css={demoBuscadorCss}
				js={demoBuscadorJs}
			/>
			<CodeTabs
				html={demoBuscadorHtml}
				css={demoBuscadorCss}
				js={demoBuscadorJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Um seletor inválido lança erro">
				<Code>querySelector(&quot;##&quot;)</Code> não devolve <Code>null</Code>
				: lança um <Code>SyntaxError</Code> no momento, porque o seletor está
				mal formado. Um seletor válido que não encontra nada devolve{" "}
				<Code>null</Code> ou uma lista vazia.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				<Code>HTMLCollection</Code> vs <Code>NodeList</Code>
			</SectionTitle>
			<p className="mb-4">
				As duas parecem listas de elementos, mas não são arrays e não se
				comportam da mesma forma. A diferença que importa: uma{" "}
				<strong>atualiza-se sozinha</strong> quando o DOM muda; a outra é uma{" "}
				<strong>fotografia</strong> do momento em que a pediu.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Coleção</th>
							<th className={tableHead}>Quem a devolve</th>
							<th className={tableHead}>Viva ou estática?</th>
							<th className={tableHead}>Tem forEach?</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>HTMLCollection</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>getElementsByClassName</Code>
								<br />
								<Code>getElementsByTagName</Code>
							</td>
							<td className="px-4 py-3 align-top">Viva</td>
							<td className="px-4 py-3 align-top">Não</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>NodeList</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>querySelectorAll</Code>
							</td>
							<td className="px-4 py-3 align-top">Estática</td>
							<td className="px-4 py-3 align-top">Sim</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>NodeList</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>nodo.childNodes</Code>
							</td>
							<td className="px-4 py-3 align-top">Viva</td>
							<td className="px-4 py-3 align-top">Sim</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>Veja ao vivo: adicione um li e olhe os contadores</Subhead>
			<p className="mb-4">
				Os dois contadores começam em 3. Adicione ou remova elementos e repare
				qual se move: a coleção viva muda sozinha, a estática continua a mostrar
				a fotografia original.
			</p>
			<LivePreview
				label="Pré-visualização · coleção viva vs coleção estática"
				height={300}
				html={demoColeccionesHtml}
				css={demoColeccionesCss}
				js={demoColeccionesJs}
			/>
			<CodeTabs
				html={demoColeccionesHtml}
				css={demoColeccionesCss}
				js={demoColeccionesJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Se precisar de métodos de array">
				Nenhuma das duas é um array. Para usar <Code>map</Code>,{" "}
				<Code>filter</Code> ou <Code>reduce</Code>, converta primeiro:{" "}
				<Code>Array.from(colecao)</Code> ou <Code>[...colecao]</Code>. A{" "}
				<Code>NodeList</Code> de <Code>querySelectorAll</Code> já traz{" "}
				<Code>forEach</Code>; a <Code>HTMLCollection</Code>, não.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Selecione Tudo</SectionTitle>
			<p className="mb-4">
				Vai praticar as seleções sobre uma página pequena. Primeiro crie o HTML,
				depois o JavaScript que o consulta.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie pratica_seletores.html">
					Crie o ficheiro e cole o HTML de baixo tal como está. Tem ids, classes
					e tags para todos os gostos.
				</Step>
				<Step number={2} title="Crie pratica_seletores.js e ligue-o">
					Ligue-o logo antes de <Code>&lt;/body&gt;</Code> com{" "}
					<Code>&lt;script src=&quot;pratica_seletores.js&quot;&gt;</Code>.
					Assim o DOM já existe quando corre.
				</Step>
				<Step number={3} title="Selecione o h1 pelo seu ID">
					Use <Code>getElementById</Code> com <Code>titulo</Code> e mostre-o com{" "}
					<Code>console.log</Code>.
				</Step>
				<Step number={4} title="Selecione todos os nav-link">
					Use <Code>getElementsByClassName</Code> ou{" "}
					<Code>querySelectorAll</Code> e mostre quantos há.
				</Step>
				<Step number={5} title="Selecione todas as section">
					Com <Code>getElementsByTagName(&quot;section&quot;)</Code> ou{" "}
					<Code>querySelectorAll(&quot;section&quot;)</Code>.
				</Step>
				<Step number={6} title="Selecione o footer pelo seu ID">
					Com <Code>querySelector</Code> e o seletor{" "}
					<Code>#footer-principal</Code>.
				</Step>
				<Step
					number={7}
					title="Selecione o primeiro parágrafo com classe paragrafo"
				>
					Com <Code>querySelector(&quot;.paragrafo&quot;)</Code>.
				</Step>
				<Step number={8} title="Selecione os links do footer">
					Com <Code>querySelectorAll(&quot;#footer-principal a&quot;)</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <title>Prática de Seletores</title>
</head>
<body>
    <header id="header-principal">
        <h1 id="titulo">Título da Página</h1>
        <nav>
            <a href="#" class="nav-link">Início</a>
            <a href="#" class="nav-link">Serviços</a>
            <a href="#" class="nav-link">Contato</a>
        </nav>
    </header>

    <main>
        <section class="secao-conteudo">
            <h2>Notícias</h2>
            <p class="paragrafo">Primeira notícia importante.</p>
        </section>
        <section class="secao-conteudo">
            <h2>Eventos</h2>
            <p>Próximo evento na sexta-feira.</p>
        </section>
    </main>

    <footer id="footer-principal">
        <p>Copyright 2024</p>
        <ul>
            <li><a href="#">Privacidade</a></li>
            <li><a href="#">Termos</a></li>
        </ul>
    </footer>

    <script src="pratica_seletores.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="Como comprovar que selecionou bem">
				<Code>console.log(elemento)</Code> mostra o nó;{" "}
				<Code>console.log(colecao.length)</Code> a quantidade;{" "}
				<Code>console.log(elemento.outerHTML)</Code> o HTML do elemento. Se vir{" "}
				<Code>null</Code>, o seletor não corresponde a nada.
			</Callout>
		</section>
	</div>
);

export default Lecture27Pt;
