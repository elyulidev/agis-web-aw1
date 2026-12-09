import { Code2, EyeOff, Type } from "lucide-react";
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

const demoTextoBaseCss = `#tarjeta {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  font-size: 0.85rem;
}
#tarjeta h2 { margin: 0 0 4px; font-size: 0.95rem; }
#tarjeta p { margin: 0; }
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.78rem;
  cursor: pointer;
}
.salida {
  margin: 0;
  padding: 8px;
  min-height: 2.4em;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: pre-wrap;
}`;

const demoTextoBaseHtml = `<article id="tarjeta">
  <h2>Boas-vindas</h2>
  <p>Um <strong>parágrafo</strong> com <a href="#">um link</a>.</p>
</article>
<div class="botones">
  <button id="ler" type="button">Ler textContent</button>
  <button id="escrever" type="button">Escrever HTML como texto</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoTextoBaseJs = `const tarjeta = document.querySelector("#tarjeta");
const salida = document.querySelector("#salida");

document.querySelector("#ler").addEventListener("click", () => {
  salida.textContent = tarjeta.textContent;
});

document.querySelector("#escrever").addEventListener("click", () => {
  tarjeta.textContent = "Agora <em>isto</em> é texto, não HTML.";
  salida.textContent = tarjeta.innerHTML;
});

salida.textContent = "Pressione um botão para ver o resultado.";`;

const demoEscrituraCss = `label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
input {
  width: 100%;
  margin-bottom: 10px;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-family: ui-monospace, monospace;
  font-size: 0.8rem;
  color: #1f2937;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.panel {
  flex: 1 1 140px;
  min-height: 56px;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}
.panel .etiqueta {
  margin: 0 0 4px;
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.valor {
  font-size: 0.85rem;
  word-break: break-word;
}`;

const demoEscrituraHtml = `<label for="entrada">Escreva algo (pode incluir tags)</label>
<input id="entrada" type="text" value="<b>Olá</b> <em>mundo</em>" />
<div class="fila">
  <div class="panel">
    <p class="etiqueta">textContent</p>
    <div id="panel-texto" class="valor"></div>
  </div>
  <div class="panel">
    <p class="etiqueta">innerHTML</p>
    <div id="panel-html" class="valor"></div>
  </div>
</div>`;

const demoEscrituraJs = `const campo = document.querySelector("#entrada");
const panelTexto = document.querySelector("#panel-texto");
const panelHtml = document.querySelector("#panel-html");

const pintar = () => {
  panelTexto.textContent = campo.value;
  panelHtml.innerHTML = campo.value;
};

campo.addEventListener("input", pintar);
pintar();`;

const demoOcultoCss = `#panel {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  font-size: 0.85rem;
}
#panel p { margin: 0 0 4px; }
.oculto { display: none; }
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 10px;
  font-size: 0.78rem;
  cursor: pointer;
}
.salida {
  margin: 0;
  padding: 8px;
  min-height: 2.4em;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.74rem;
  line-height: 1.5;
  white-space: pre-wrap;
}`;

const demoOcultoHtml = `<div id="panel">
  <p>Este texto vê-se.</p>
  <p class="oculto">Este texto está oculto com CSS.</p>
</div>
<div class="botones">
  <button id="btn-texto" type="button">textContent</button>
  <button id="btn-inner" type="button">innerText</button>
  <button id="btn-html" type="button">innerHTML</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoOcultoJs = `const panel = document.querySelector("#panel");
const salida = document.querySelector("#salida");

const mostrar = (etiqueta, valor) => {
  salida.textContent = etiqueta + " → " + JSON.stringify(valor);
};

document.querySelector("#btn-texto").addEventListener("click", () => {
  mostrar("textContent", panel.textContent);
});

document.querySelector("#btn-inner").addEventListener("click", () => {
  mostrar("innerText", panel.innerText);
});

document.querySelector("#btn-html").addEventListener("click", () => {
  mostrar("innerHTML", panel.innerHTML);
});`;

const Lecture28Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Da seleção à modificação</SectionTitle>
			<p className="mb-4">
				Na conferência anterior aprendeu a encontrar elementos:{" "}
				<Code>getElementById</Code>, <Code>querySelector</Code> e companhia.
				Selecionar, por si só, não muda nada na página: deixa o nó na sua mão. O
				passo seguinte é ler o que esse nó contém ou escrever-lhe conteúdo novo.
				Para isso cada elemento expõe três propriedades que parecem iguais e não
				são.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Type className="h-5 w-5" aria-hidden />}
					title="textContent"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Lê ou escreve <strong>texto simples</strong>. Se lhe passar tags HTML,
					mostra-as como caracteres, não as interpreta.
				</ConceptCard>
				<ConceptCard
					icon={<Code2 className="h-5 w-5" aria-hidden />}
					title="innerHTML"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Lê ou escreve <strong>marcação HTML</strong>. Ao escrever, o navegador
					interpreta a string e cria nós reais.
				</ConceptCard>
				<ConceptCard
					icon={<EyeOff className="h-5 w-5" aria-hidden />}
					title="innerText"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Lê o texto <strong>tal como se vê</strong>: respeita o CSS e omite o
					que está oculto.
				</ConceptCard>
			</div>
			<Callout variant="info" title="As três convivem no mesmo elemento">
				Não tem de escolher uma para sempre. Qualquer elemento tem{" "}
				<Code>textContent</Code>, <Code>innerHTML</Code> e{" "}
				<Code>innerText</Code> ao mesmo tempo. A diferença está no que cada uma
				faz com a marcação HTML.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>textContent</Code>: ler e escrever texto simples
			</SectionTitle>
			<p className="mb-4">
				<Code>textContent</Code> devolve <strong>todo o texto</strong> do nó e
				dos seus descendentes, sem tags. Se lá dentro houver{" "}
				<Code>&lt;strong&gt;</Code>, <Code>&lt;a&gt;</Code> ou{" "}
				<Code>&lt;span&gt;</Code>, essas tags desaparecem e fica apenas o texto.
				Ao contrário também serve: quando lhe atribui uma string, escreve-a como
				texto literal. Se a string trouxer <Code>&lt;em&gt;olá&lt;/em&gt;</Code>
				, o utilizador vê os sinais <Code>&lt;</Code> e <Code>&gt;</Code>.
			</p>

			<Subhead>Demo: ler o texto real e escrever tags como texto</Subhead>
			<p className="mb-4">
				Teste os dois botões. O primeiro lê o conteúdo e mostra que as tags não
				aparecem. O segundo escreve uma string com <Code>&lt;em&gt;</Code> e
				verifica o que o navegador fez com ela.
			</p>
			<LivePreview
				label="Pré-visualização · textContent a ler e a escrever"
				height={260}
				html={demoTextoBaseHtml}
				css={demoTextoBaseCss}
				js={demoTextoBaseJs}
			/>
			<CodeTabs
				html={demoTextoBaseHtml}
				css={demoTextoBaseCss}
				js={demoTextoBaseJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="A opção segura para dados do utilizador">
				Se o texto vem de um <Code>&lt;input&gt;</Code>, de uma API ou de
				qualquer lugar que não controla, <Code>textContent</Code> é a única
				opção segura. Nunca interpreta HTML, por isso não há forma de um{" "}
				<Code>&lt;script&gt;</Code> escondido nesse texto ser executado.
			</Callout>
			<p className="mt-4">
				Um detalhe que surpreende da primeira vez: <Code>textContent</Code>{" "}
				inclui os espaços e as quebras de linha do HTML. Os nós de texto também
				são nós da árvore, e os seus espaços contam. Por isso dois elementos que
				parecem iguais podem devolver textos diferentes.
			</p>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>innerHTML</Code>: escrever HTML de verdade
			</SectionTitle>
			<p className="mb-4">
				<Code>innerHTML</Code> lê e escreve a <strong>marcação interna</strong>.
				Quando a lê, devolve uma string com as tags tal como estão. Quando a
				atribui, o navegador interpreta essa string e constrói nós novos de
				verdade: por isso a página muda.
			</p>

			<Subhead>Demo: o mesmo texto, duas interpretações</Subhead>
			<p className="mb-4">
				Escreva no campo e olhe para os dois painéis. À esquerda,{" "}
				<Code>textContent</Code> mostra a string tal como está. À direita,{" "}
				<Code>innerHTML</Code> interpreta as tags. Teste com{" "}
				<Code>&lt;b&gt;olá&lt;/b&gt;</Code>: o mesmo texto, dois resultados.
			</p>
			<LivePreview
				label="Pré-visualização · textContent vs innerHTML com a mesma entrada"
				height={240}
				html={demoEscrituraHtml}
				css={demoEscrituraCss}
				js={demoEscrituraJs}
			/>
			<CodeTabs
				html={demoEscrituraHtml}
				css={demoEscrituraCss}
				js={demoEscrituraJs}
				defaultTab="js"
			/>

			<Subhead>
				Cuidado: <Code>innerHTML</Code> substitui tudo
			</Subhead>
			<p className="mb-4">
				Atribuir <Code>innerHTML</Code> não "acrescenta": destrói os filhos
				anteriores e constrói outros novos. Se esses filhos tinham event
				listeners, perdem-se. E <Code>contentor.innerHTML += ...</Code> parece
				inocente, mas por dentro faz exatamente isso: lê todo o HTML,
				concatena-o e volta a escrevê-lo.
			</p>
			<CodeTabs
				js={`const lista = document.querySelector("#lista");

// ❌ Substitui TODA a lista: os listeners dos <li> anteriores perdem-se
lista.innerHTML += "<li>Novo</li>";

// ✅ Mais à frente vai ver como acrescentar um nó sem tocar nos outros
// (conferência 30: createElement, append)`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Nunca confie na string">
				Se o HTML vem do utilizador, <Code>innerHTML</Code> é uma porta aberta
				ao <strong>XSS</strong>. Detalhe fino: um <Code>&lt;script&gt;</Code>{" "}
				inserido por <Code>innerHTML</Code> não é executado, mas{" "}
				<Code>&lt;img src=&quot;x&quot; onerror=&quot;...&quot;&gt;</Code> ou{" "}
				<Code>&lt;svg onload=&quot;...&quot;&gt;</Code> são. Sanitize ou use{" "}
				<Code>textContent</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				<Code>innerText</Code>: o texto que se vê
			</SectionTitle>
			<p className="mb-4">
				<Code>innerText</Code> tenta devolver o que o utilizador vê. Respeita o
				CSS: não devolve o texto de elementos ocultos com{" "}
				<Code>display: none</Code>, e separa os blocos com quebras de linha como
				no ecrã. Para conseguir isso o navegador tem de calcular o layout: é
				mais lenta que <Code>textContent</Code> e pode forçar um <em>reflow</em>
				.
			</p>

			<Subhead>Demo: o texto oculto</Subhead>
			<p className="mb-4">
				O painel tem dois parágrafos, mas um está oculto com CSS. Teste os três
				botões e compare as saídas: <Code>textContent</Code> devolve o texto
				oculto, <Code>innerText</Code> não.
			</p>
			<LivePreview
				label="Pré-visualização · textContent, innerText e innerHTML sobre o mesmo nó"
				height={270}
				html={demoOcultoHtml}
				css={demoOcultoCss}
				js={demoOcultoJs}
			/>
			<CodeTabs
				html={demoOcultoHtml}
				css={demoOcultoCss}
				js={demoOcultoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Quando usar innerText?">
				Quase nunca. Serve quando quer o texto tal como se vê, por exemplo para
				medir ou para copiar. Para lógica, leia com <Code>textContent</Code>: é
				mais barato e mais previsível. Ler <Code>innerText</Code> dentro de um
				laço de centenas de elementos é uma forma fácil de travar a página.
			</Callout>
			<p className="mt-4">
				Ao escrever, <Code>innerText</Code> comporta-se quase como{" "}
				<Code>textContent</Code>, com um extra: as quebras de linha que lhe
				passar são convertidas em <Code>&lt;br&gt;</Code>. É uma diferença
				subtil que raramente quer.
			</p>
		</section>

		<section>
			<SectionTitle index={5}>Qual usar: a tabela de decisão</SectionTitle>
			<p className="mb-4">
				As três são válidas conforme o caso. A regra curta: se é um dado,{" "}
				<Code>textContent</Code>; se é HTML que controla, <Code>innerHTML</Code>
				; <Code>innerText</Code> quase nunca.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Propriedade</th>
							<th className={tableHead}>Ao ler devolve</th>
							<th className={tableHead}>Interpreta HTML?</th>
							<th className={tableHead}>Custa layout?</th>
							<th className={tableHead}>Uso típico</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>textContent</Code>
							</td>
							<td className="px-4 py-3 align-top">Todo o texto, sem tags</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Dados do utilizador, APIs</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>innerHTML</Code>
							</td>
							<td className="px-4 py-3 align-top">A marcação completa</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">Ao escrever</td>
							<td className="px-4 py-3 align-top">HTML próprio e fiável</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>innerText</Code>
							</td>
							<td className="px-4 py-3 align-top">O texto visível</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">Copiar ou medir o visível</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Dados que não controla → textContent">
					Nomes, emails, comentários, qualquer coisa que venha de um{" "}
					<Code>&lt;input&gt;</Code> ou de uma API. Nunca interpreta HTML.
				</Step>
				<Step number={2} title="HTML que escreveu você → innerHTML">
					Modelos, fragmentos fixos, conteúdo sanitizado. É potente, mas
					substitui tudo o que estava lá dentro.
				</Step>
				<Step number={3} title="Texto visível para medir ou copiar → innerText">
					Casos pontuais. Para quase tudo o resto, <Code>textContent</Code>.
				</Step>
			</ol>
			<Callout variant="tip" title="Criar sem destruir é a próxima paragem">
				Tanto <Code>textContent</Code> como <Code>innerHTML</Code> trabalham
				sobre o que já existe. Na conferência 30 vai ver{" "}
				<Code>createElement</Code> e <Code>append</Code>: criar nós novos e
				acrescentá-los sem apagar os anteriores nem perder os seus listeners.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Perfil de Utilizador Dinâmico
			</SectionTitle>
			<p className="mb-4">
				Vai construir um cartão de perfil e preenchê-lo com JavaScript,
				simulando o carregamento de dados de um utilizador. Combina as três
				propriedades da conferência.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie o HTML do cartão">
					Crie <Code>index.html</Code> com a estrutura de baixo. Deixe vazios o
					nome, o email e a biografia.
				</Step>
				<Step number={2} title="Crie main.js com o objeto utilizador">
					Ligue <Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code> e
					defina o objeto com nome, email e biografia.
				</Step>
				<Step number={3} title="Preencha nome e email com textContent">
					Selecione <Code>#nome-utilizador</Code> e{" "}
					<Code>#email-utilizador</Code> e atribua-lhes o texto do objeto. São
					dados: não há HTML a interpretar.
				</Step>
				<Step number={4} title="Preencha a biografia com innerHTML">
					A biografia traz <Code>&lt;strong&gt;</Code>. Se usar{" "}
					<Code>textContent</Code>, vai ver a tag escrita; com{" "}
					<Code>innerHTML</Code>, aparece a negrito.
				</Step>
				<Step number={5} title="Abra a página e verifique">
					Abra o HTML no navegador: o nome, o email e a biografia completa, com
					"design UX/UI" a negrito.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <title>Perfil de Utilizador</title>
</head>
<body>
    <div id="perfil-card">
        <h1 id="nome-utilizador"></h1>
        <p>Email: <span id="email-utilizador"></span></p>
        <div id="bio-utilizador"></div>
    </div>

    <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const utilizador = {
  nome: "Ana Garcia",
  email: "ana.garcia@email.com",
  biografia:
    "Programadora web com paixão por <strong>design UX/UI</strong>.",
};

document.querySelector("#nome-utilizador").textContent = utilizador.nome;
document.querySelector("#email-utilizador").textContent = utilizador.email;
document.querySelector("#bio-utilizador").innerHTML = utilizador.biografia;`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Como comprovar que escolheu bem">
				Se na biografia vir <Code>&lt;strong&gt;</Code> escrito no ecrã, usou{" "}
				<Code>textContent</Code> onde era preciso <Code>innerHTML</Code>. Se o
				nome aparecer com tags estranhas, alguém meteu HTML onde era um dado.
			</Callout>
		</section>
	</div>
);

export default Lecture28Pt;
