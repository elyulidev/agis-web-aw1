import { MousePointerClick, Terminal, ToggleLeft } from "lucide-react";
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
input {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 0.8rem;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.caja {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f3f4f6;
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

const demoEscuchaCss = baseCss;

const demoEscuchaHtml = `<button id="objetivo" type="button">Alvo</button>
<pre id="salida" class="salida">Ainda não se clicou</pre>`;

const demoEscuchaJs = `const objetivo = document.querySelector('#objetivo');
const salida = document.querySelector('#salida');

let correram = [];
let contador = 0;

const primeira = () => {
  correram.push('primeira');
};

const segunda = () => {
  correram.push('segunda');
};

const contar = () => {
  contador = contador + 1;
};

objetivo.addEventListener('click', primeira);
objetivo.addEventListener('click', segunda);
objetivo.addEventListener('click', contar);
objetivo.addEventListener('click', contar);

objetivo.addEventListener('click', () => {
  salida.textContent =
    'listeners que correram: ' + correram.join(' + ') + '\\n' +
    'contar, registada duas vezes: ' + contador + ' vez';
});`;

const demoQuitarCss = baseCss;

const demoQuitarHtml = `<div class="fila">
  <button id="sumar" type="button">Somar</button>
  <button id="quitar" type="button">Remover o listener extra</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoQuitarJs = `const sumar = document.querySelector('#sumar');
const quitar = document.querySelector('#quitar');
const salida = document.querySelector('#salida');

let base = 0;
let extra = 0;

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'listener base: ' + base + '\\n' +
    'listener extra: ' + extra;
};

const contarBase = () => {
  base = base + 1;
  pintar('clique em Somar');
};

const contarExtra = () => {
  extra = extra + 1;
  pintar('clique em Somar');
};

sumar.addEventListener('click', contarBase);
sumar.addEventListener('click', contarExtra);

quitar.addEventListener('click', () => {
  sumar.removeEventListener('click', contarExtra);
  sumar.click();
  pintar('depois de removeEventListener');
});

pintar('inicial');`;

const demoFormularioCss = baseCss;

const demoFormularioHtml = `<form id="formulario">
  <input type="text" id="mensaje" placeholder="Escreve uma mensagem" />
  <button type="submit" id="enviar">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoFormularioJs = `const formulario = document.querySelector('#formulario');
const mensaje = document.querySelector('#mensaje');
const salida = document.querySelector('#salida');

formulario.addEventListener('submit', (event) => {
  event.preventDefault();

  salida.textContent =
    'event.type: ' + event.type + '\\n' +
    'defaultPrevented: ' + event.defaultPrevented + '\\n' +
    'mensagem lida: ' + mensaje.value;
});`;

const Lecture32Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Esperar e reagir</SectionTitle>
			<p className="mb-4">
				A conferência anterior terminou com a árvore do DOM na mão: já sabes
				percorrê-la. Mas a página continua parada até que alguém a toque. A
				interatividade começa com uma ideia muito pequena:{" "}
				<strong>esperar que algo aconteça e reagir</strong>. Esse algo que
				acontece é um <strong>evento</strong>.
			</p>
			<p className="mb-4">
				Um evento é qualquer coisa que o navegador deteta: um clique, uma tecla,
				o envio de um formulário, o fim do carregamento de uma imagem. O
				JavaScript não adivinha quando acontece: registas o listener à partida,
				com uma função que fica à espera até que aconteça.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="O evento"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					O acontecimento em si: <Code>click</Code>, <Code>keydown</Code>,{" "}
					<Code>submit</Code>. Produ-lo a pessoa ou o navegador.
				</ConceptCard>
				<ConceptCard
					icon={<ToggleLeft className="h-5 w-5" aria-hidden />}
					title="O listener"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					O registo que deixas num elemento. Sem listener, o clique acontece
					igual e não acontece nada.
				</ConceptCard>
				<ConceptCard
					icon={<Terminal className="h-5 w-5" aria-hidden />}
					title="O callback"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					A função que corre quando o evento acontece. Chama-a o navegador, não
					tu.
				</ConceptCard>
			</div>
			<Callout variant="info" title="onclick funciona, mas não escala">
				Podes escrever <Code>&lt;button onclick=&quot;saudar()&quot;&gt;</Code>{" "}
				e vai funcionar. O problema: o HTML fica ligado a uma função global, não
				podes ter dois handlers para o mesmo tipo de evento, não o podes remover
				e o ficheiro JS não diz o que cada botão escuta.{" "}
				<Code>addEventListener</Code> resolve as quatro coisas.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>addEventListener</Code>: registar a escuta
			</SectionTitle>
			<p className="mb-4">
				A forma padrão é um método que existe em qualquer elemento do DOM:{" "}
				<Code>elemento.addEventListener(tipo, callback, opções)</Code>. Três
				partes e uma quarta opcional.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="O elemento">
					Sobre quem escutas. Quase sempre o nó mais pequeno possível: o botão,
					não o <Code>body</Code>.
				</Step>
				<Step number={2} title="O tipo">
					Uma string com o nome do evento: <Code>&apos;click&apos;</Code>,{" "}
					<Code>&apos;submit&apos;</Code>, <Code>&apos;keydown&apos;</Code>. Sem{" "}
					<Code>on</Code> à frente: usa-se <Code>&apos;click&apos;</Code>, não{" "}
					<Code>&apos;onclick&apos;</Code>.
				</Step>
				<Step number={3} title="O callback">
					A função que corre quando o evento acontece. Recebe o objeto{" "}
					<Code>event</Code> como primeiro argumento, que é a secção 4.
				</Step>
				<Step number={4} title="As opções">
					Um objeto opcional: <Code>{"{ once: true }"}</Code> executa o callback
					uma única vez e remove o listener; <Code>{"{ capture: true }"}</Code>{" "}
					registra-o na fase de captura. Neste módulo, <Code>once</Code> é a que
					importa.
				</Step>
			</ol>

			<Subhead>Demo: dois listeners e uma função registada duas vezes</Subhead>
			<p className="mb-4">
				O botão tem quatro registos: duas funções distintas e a mesma função{" "}
				<Code>contar</Code> duas vezes. Um clique e vê o que corre.
			</p>
			<LivePreview
				label="Vista previa · vários listeners sobre o mesmo botão"
				height={230}
				html={demoEscuchaHtml}
				css={demoEscuchaCss}
				js={demoEscuchaJs}
			/>
			<CodeTabs
				html={demoEscuchaHtml}
				css={demoEscuchaCss}
				js={demoEscuchaJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="Mesma função, mesmo registo">
				Se registares duas vezes exatamente a mesma função com o mesmo tipo, o
				navegador ignora a segunda: não se executa duas vezes. Para obteres duas
				execuções precisas de duas funções distintas, mesmo que façam o mesmo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>removeEventListener</Code>: remove-se com a mesma função
			</SectionTitle>
			<p className="mb-4">
				Para remover uma escuta tens de devolver ao navegador{" "}
				<strong>a mesma função</strong> que lhe deste. Não basta o mesmo código
				escrito de novo: tem de ser a mesma referência.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="A referência, não o texto">
					<Code>removeEventListener(&apos;click&apos;, alClic)</Code> remove;{" "}
					<Code>removeEventListener(&apos;click&apos;, alClic())</Code> chama a
					função e passa o seu resultado, que é <Code>undefined</Code>. É o erro
					mais comum.
				</Step>
				<Step number={2} title="Funções nomeadas ou guardadas">
					Uma arrow escrita dentro do <Code>addEventListener</Code> não tem
					referência: não a vais poder remover. Guarda-a numa constante se
					precisares de a remover depois.
				</Step>
				<Step number={3} title="Quando as remover">
					Quando o elemento é reutilizado com outra lógica, quando o listener já
					cumpriu o seu objetivo (<Code>{"{ once: true }"}</Code> fá-lo sozinho)
					ou quando desmontas um componente.
				</Step>
			</ol>

			<Subhead>Demo: remover o listener extra</Subhead>
			<p className="mb-4">
				<Code>Somar</Code> tem dois listeners: um base e um extra. O segundo
				botão remove o extra e faz mais um clique para veres que já não corre.
			</p>
			<LivePreview
				label="Vista previa · removeEventListener com uma função nomeada"
				height={250}
				html={demoQuitarHtml}
				css={demoQuitarCss}
				js={demoQuitarJs}
			/>
			<CodeTabs
				html={demoQuitarHtml}
				css={demoQuitarCss}
				js={demoQuitarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Passar a função, não a chamar">
				<Code>removeEventListener(&apos;click&apos;, alClic())</Code> não remove
				nada: executa <Code>alClic</Code> nesse momento e entrega{" "}
				<Code>undefined</Code> ao método. Os parênteses são a diferença entre
				entregar a função e executá-la.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				O objeto <Code>event</Code>: a informação do acontecimento
			</SectionTitle>
			<p className="mb-4">
				Quando o evento acontece, o navegador chama o teu callback e passa-lhe
				um objeto: <Code>event</Code>. Não é o elemento e não é o texto: é o{" "}
				<strong>acontecimento</strong> com todos os seus dados.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Como chega">
					É o primeiro parâmetro do callback. Se o usares, chama-lhe{" "}
					<Code>event</Code> ou <Code>e</Code>; se não, podes omiti-lo.
				</Step>
				<Step number={2} title="type">
					O nome do evento que aconteceu: <Code>&apos;click&apos;</Code>,{" "}
					<Code>&apos;submit&apos;</Code>. Serve para reutilizar um mesmo
					callback em vários tipos de evento.
				</Step>
				<Step number={3} title="target e currentTarget">
					<Code>target</Code> é o nó que originou o evento;{" "}
					<Code>currentTarget</Code> é o nó onde está registado o listener.
					Quando os dois diferem há bubbling, e isso é exatamente a conferência
					34.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Membro</th>
							<th className={tableHead}>O que faz</th>
							<th className={tableHead}>Devolve</th>
							<th className={tableHead}>Quando usar</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>type</Code>
							</td>
							<td className="px-4 py-3 align-top">Nome do evento</td>
							<td className="px-4 py-3 align-top">string</td>
							<td className="px-4 py-3 align-top">
								Um callback para vários eventos
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>target</Code>
							</td>
							<td className="px-4 py-3 align-top">Nó que originou o evento</td>
							<td className="px-4 py-3 align-top">Element</td>
							<td className="px-4 py-3 align-top">
								Saber que botão da lista foi
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>currentTarget</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Nó com o listener registado
							</td>
							<td className="px-4 py-3 align-top">Element</td>
							<td className="px-4 py-3 align-top">
								Quando o handler está num contentor
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>preventDefault()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Cancela o comportamento do navegador
							</td>
							<td className="px-4 py-3 align-top">undefined</td>
							<td className="px-4 py-3 align-top">
								Formulários, links, caixas de seleção
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>defaultPrevented</Code>
							</td>
							<td className="px-4 py-3 align-top">Diz se já foi cancelado</td>
							<td className="px-4 py-3 align-top">boolean</td>
							<td className="px-4 py-3 align-top">
								Verificar num segundo listener
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>stopPropagation()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Trava o avanço para os pais
							</td>
							<td className="px-4 py-3 align-top">undefined</td>
							<td className="px-4 py-3 align-top">
								Explica-se na conferência 34
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout variant="info" title="Event é o acontecimento, não o elemento">
				Cada vez que o evento acontece é criado um objeto novo. Não o guardes
				numa variável global à espera do próximo clique: guarda o que precisas (
				<Code>event.type</Code>, <Code>event.target.id</Code>) dentro do
				callback, que é onde existe.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>
				<Code>preventDefault</Code>: intercetar o que o navegador faz sozinho
			</SectionTitle>
			<p className="mb-4">
				Alguns elementos já fazem algo quando os tocas: um{" "}
				<Code>&lt;a href&gt;</Code> navega, um <Code>&lt;form&gt;</Code> envia e
				recarrega, uma caixa de seleção muda de estado. Esse comportamento é
				executado pelo navegador <strong>depois</strong> do teu listener, a
				menos que o canceles.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Os default mais comuns">
					Link: navega. Formulário: envia e recarrega. Caixa de seleção: muda de
					estado. Se o formulário tem campos com <Code>required</Code> vazios, o
					evento nem chega.
				</Step>
				<Step number={2} title="preventDefault()">
					Cancela esse comportamento predefinido. O evento continua a existir e
					o teu código continua a correr: só se corta o que o navegador ia fazer
					sozinho.
				</Step>
				<Step number={3} title="defaultPrevented">
					Um booleano que diz se algum listener anterior já cancelou. É a forma
					de coordenar quando há vários listeners sobre o mesmo evento.
				</Step>
			</ol>

			<Subhead>Demo: intercetar o envio de um formulário</Subhead>
			<p className="mb-4">
				O formulário tem um campo e um botão de envio. Sem{" "}
				<Code>preventDefault</Code> o navegador recarregaria a página e
				perderias o valor. Com <Code>preventDefault</Code>, lês o valor e
				mostras.
			</p>
			<LivePreview
				label="Vista previa · preventDefault no submit do formulário"
				height={250}
				html={demoFormularioHtml}
				css={demoFormularioCss}
				js={demoFormularioJs}
			/>
			<CodeTabs
				html={demoFormularioHtml}
				css={demoFormularioCss}
				js={demoFormularioJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="preventDefault não valida nada">
				Cancelar o envio só evita que o navegador mande o formulário. Se o
				cancelas, a validação e o envio ficam contigo. E não uses{" "}
				<Code>innerHTML</Code> com o que a pessoa escreveu:{" "}
				<Code>3 &lt; 5 &amp; listo</Code> é texto, não marcação.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Saudação Personalizada</SectionTitle>
			<p className="mb-4">
				Vais cumprimentar a pessoa pelo nome quando ela clica num botão. É o
				primeiro programa interativo completo: escuta, lê, responde.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Monta o HTML">
					Cola esta estrutura em <Code>index.html</Code> e liga o{" "}
					<Code>main.js</Code> antes de <Code>&lt;/body&gt;</Code>.
				</Step>
				<Step number={2} title="Seleciona os três nós">
					Guarda o campo (<Code>#nombre-input</Code>), o botão (
					<Code>#saludar-btn</Code>) e o <Code>&lt;h1&gt;</Code> (
					<Code>#mensaje-saludo</Code>) em constantes.
				</Step>
				<Step number={3} title="Regista o clique">
					Acrescenta um <Code>addEventListener</Code> ao botão para o evento{" "}
					<Code>&apos;click&apos;</Code>.
				</Step>
				<Step number={4} title="Responde com o nome">
					Dentro do callback, lê <Code>.value</Code> do campo e atualiza o{" "}
					<Code>textContent</Code> do <Code>&lt;h1&gt;</Code> com{" "}
					<Code>&apos;Olá, &apos; + nome + &apos;!&apos;</Code>.
				</Step>
				<Step number={5} title="Desafio opcional">
					Se o campo estiver vazio ao clicar, mostra{" "}
					<Code>Por favor, escreve o teu nome</Code> em vez da saudação.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Saudação</title>
</head>
<body>
  <input type="text" id="nombre-input" placeholder="Escreve o teu nome">
  <button id="saludar-btn">Cumprimentar</button>
  <h1 id="mensaje-saludo"></h1>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const inputNome = document.querySelector('#nombre-input');
const botaoSaudar = document.querySelector('#saludar-btn');
const mensagem = document.querySelector('#mensaje-saludo');

botaoSaudar.addEventListener('click', () => {
  const nome = inputNome.value.trim();

  if (nome === '') {
    mensagem.textContent = 'Por favor, escreve o teu nome';
    return;
  }

  mensagem.textContent = 'Olá, ' + nome + '!';
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="O botão também responde ao teclado">
				Um <Code>&lt;button&gt;</Code> real recebe Enter e espaço sem que faças
				nada. Se usares um <Code>&lt;div&gt;</Code> com listener de clique,
				perdes isso e obrigas a pessoa a usar o rato: usa o elemento que já traz
				o comportamento.
			</Callout>
		</section>
	</div>
);

export default Lecture32Pt;
