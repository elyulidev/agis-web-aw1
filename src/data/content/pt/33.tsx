import { AppWindow, Keyboard, MousePointerClick } from "lucide-react";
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
input,
textarea {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 0.8rem;
  width: 100%;
}
.caja {
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
  min-height: 44px;
}
.zona {
  margin-bottom: 10px;
  padding: 10px;
  border: 2px dashed #93c5fd;
  border-radius: 10px;
  background-color: #eff6ff;
  outline: none;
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

const demoTecladoCss = baseCss;

const demoTecladoHtml = `<div id="zona" class="zona" tabindex="0">Clica aqui e depois prime teclas</div>
<pre id="salida" class="salida"></pre>`;

const demoTecladoJs = `const zona = document.querySelector('#zona');
const salida = document.querySelector('#salida');

let registro = [];

zona.addEventListener('keydown', (event) => {
  registro.push(event.key);
  salida.textContent =
    'teclas: ' + registro.join(', ') + '\\n' +
    'última: ' + event.key + ' (type: ' + event.type + ')';
});`;

const demoFormularioCss = baseCss;

const demoFormularioHtml = `<input type="text" id="campo" placeholder="Escreve algo" />
<pre id="salida" class="salida"></pre>`;

const demoFormularioJs = `const campo = document.querySelector('#campo');
const salida = document.querySelector('#salida');

let vezesInput = 0;
let vezesChange = 0;
let ultimoValor = '';

const pintar = (motivo) => {
  salida.textContent =
    motivo + '\\n' +
    'input disparado: ' + vezesInput + '\\n' +
    'change disparado: ' + vezesChange + '\\n' +
    'tamanho do valor: ' + ultimoValor.length;
};

campo.addEventListener('input', () => {
  vezesInput = vezesInput + 1;
  ultimoValor = campo.value;
  pintar('input: o valor acabou de mudar');
});

campo.addEventListener('change', () => {
  vezesChange = vezesChange + 1;
  pintar('change: o campo perdeu o foco');
});

pintar('ainda sem escrever');`;

const demoDocumentoCss = baseCss;

const demoDocumentoHtml = `<div class="caja">Prime Escape em qualquer parte da página</div>
<pre id="salida" class="salida"></pre>`;

const demoDocumentoJs = `const salida = document.querySelector('#salida');

let avisosFechados = 0;

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  avisosFechados = avisosFechados + 1;
  salida.textContent =
    'avisos fechados com Escape: ' + avisosFechados + '\\n' +
    'o listener vive em document, não na div';
});`;

const Lecture33Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Um catálogo, não um só botão</SectionTitle>
			<p className="mb-4">
				Até agora foi tudo <Code>click</Code>. Mas a página escuta muito mais do
				que isso: o ponteiro entra e sai, as teclas são premidas, o formulário
				muda enquanto escreves, o documento acaba de carregar. Cada um desses
				acontecimentos é um <strong>tipo de evento</strong> com o seu próprio
				nome.
			</p>
			<p className="mb-4">
				Não precisas de memorizar a lista completa. Precisas de saber em que
				categoria procurar quando tens de reagir a algo.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="Rato"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					<Code>click</Code>, <Code>mouseenter</Code>, <Code>mouseover</Code>,{" "}
					<Code>mousemove</Code>: o que o ponteiro faz.
				</ConceptCard>
				<ConceptCard
					icon={<Keyboard className="h-5 w-5" aria-hidden />}
					title="Teclado"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>keydown</Code> e <Code>keyup</Code>, com a tecla concreta em{" "}
					<Code>event.key</Code>.
				</ConceptCard>
				<ConceptCard
					icon={<AppWindow className="h-5 w-5" aria-hidden />}
					title="Formulário e documento"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					<Code>input</Code>, <Code>change</Code>, <Code>submit</Code> e{" "}
					<Code>DOMContentLoaded</Code>: o estado do documento e dos campos.
				</ConceptCard>
			</div>
			<Callout variant="info" title="Borbulham ou não borbulham">
				<Code>mouseover</Code> e <Code>mouseout</Code> borbulham: também
				disparam quando o ponteiro entra ou sai de um filho.{" "}
				<Code>mouseenter</Code> e <Code>mouseleave</Code> não borbulham, e por
				isso são os preferidos para efeitos de hover. O borbulho tem a sua
				própria conferência: a 34.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Eventos de rato</SectionTitle>
			<p className="mb-4">
				São os que o ponteiro produz. A diferença importante não é o nome, é se
				o evento borbulha ou não.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="click e dblclick">
					<Code>click</Code> dispara ao premir e soltar o botão principal sobre
					o elemento. <Code>dblclick</Code> chega depois do segundo clique
					rápido. Um duplo clique também gera dois <Code>click</Code>.
				</Step>
				<Step number={2} title="mouseenter e mouseleave">
					Entrar e sair da área do elemento. <strong>Não borbulham</strong>: se
					o ponteiro passa por um filho, não disparam de novo. São os que queres
					para um hover.
				</Step>
				<Step number={3} title="mouseover e mouseout">
					O mesmo, mas <strong>borbulham</strong>, por isso disparam cada vez
					que o ponteiro cruza um filho. Servem quando precisas de saber dos
					filhos; incomodam quando só queres o contentor.
				</Step>
				<Step number={4} title="mousemove e o seu custo">
					Dispara continuamente enquanto o ponteiro se move. Pode chegar a
					dezenas por segundo: se lá dentro fizeres trabalho pesado, a página
					arrasta-se.
				</Step>
			</ol>
			<CodeTabs
				html={`<div id="caja" class="caja">Passa o rato por aqui</div>

<script src="main.js" defer></script>`}
				css={`.caja {
  padding: 16px;
  border: 2px solid #d1d5db;
  border-radius: 10px;
  font-family: system-ui, sans-serif;
}`}
				js={`const caja = document.querySelector('#caja');

caja.addEventListener('mouseenter', () => {
  caja.textContent = 'Estás dentro!';
});

caja.addEventListener('mouseleave', () => {
  caja.textContent = 'Estás fora.';
});`}
				defaultTab="js"
			/>
			<Callout variant="warning" title="mousemove não é grátis">
				Cada movimento do ponteiro executa o teu callback. Se lá dentro medes,
				desenhas ou pedes dados, vais notar o puxão. Para animações, guarda o
				dado e pinta no próximo frame (<Code>requestAnimationFrame</Code>), em
				vez de pintar em cada evento.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Eventos de teclado</SectionTitle>
			<p className="mb-4">
				São a base dos atalhos, da navegação por teclado e das validações em
				direto. Tudo o que precisas está numa propriedade:{" "}
				<Code>event.key</Code>.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="keydown e keyup">
					<Code>keydown</Code> dispara ao premir a tecla; <Code>keyup</Code> ao
					soltá-la. Se a tecla se mantém premida, <Code>keydown</Code> repete-se
					e <Code>keyup</Code> não.
				</Step>
				<Step number={2} title="event.key">
					O valor da tecla como string: <Code>&apos;a&apos;</Code>,{" "}
					<Code>&apos;Enter&apos;</Code>, <Code>&apos;Escape&apos;</Code>,{" "}
					<Code>&apos;ArrowLeft&apos;</Code>. É o que queres comparar para um
					atalho.
				</Step>
				<Step number={3} title="event.code e keypress">
					<Code>event.code</Code> dá a posição física da tecla (
					<Code>&apos;KeyA&apos;</Code>) e serve para jogos com WASD.{" "}
					<Code>keypress</Code> está obsoleto: usa sempre <Code>keydown</Code>.
				</Step>
			</ol>

			<Subhead>Demo: ler cada tecla com event.key</Subhead>
			<p className="mb-4">
				A zona tem o foco e escuta <Code>keydown</Code>. Cada tecla premida fica
				na saída com o nome exato.
			</p>
			<LivePreview
				label="Vista previa · keydown e event.key"
				height={230}
				html={demoTecladoHtml}
				css={demoTecladoCss}
				js={demoTecladoJs}
			/>
			<CodeTabs
				html={demoTecladoHtml}
				css={demoTecladoCss}
				js={demoTecladoJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="key é o que se escreve, code é onde está">
				<Code>event.key</Code> muda com o idioma e com Shift: a mesma tecla dá{" "}
				<Code>&apos;a&apos;</Code> ou <Code>&apos;A&apos;</Code>.{" "}
				<Code>event.code</Code> nunca muda. Para um atalho de teclado queres{" "}
				<Code>key</Code>; para «a tecla que está à esquerda do S»,{" "}
				<Code>code</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Eventos de formulário</SectionTitle>
			<p className="mb-4">
				Aqui o evento não depende do rato nem do teclado, e sim do{" "}
				<strong>estado do campo</strong>. É o que permite mostrar feedback
				enquanto a pessoa escreve, em vez de esperar pelo envio.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="submit">
					No <Code>&lt;form&gt;</Code>, ao tentar enviá-lo. Já o trabalhámos na
					conferência 32: aí interceta-se com <Code>preventDefault()</Code>.
				</Step>
				<Step number={2} title="input">
					Em <Code>&lt;input&gt;</Code>, <Code>&lt;select&gt;</Code> e{" "}
					<Code>&lt;textarea&gt;</Code>, <strong>cada vez</strong> que o valor
					muda: tecla, colagem, ditado, preenchimento automático. É o evento do
					feedback em direto.
				</Step>
				<Step number={3} title="change">
					Parecido com <Code>input</Code>, mas dispara quando o valor fica
					confirmado: ao perder o foco (<Code>blur</Code>) ou ao escolher num{" "}
					<Code>&lt;select&gt;</Code>. Uma mudança por teclado ainda não o
					dispara.
				</Step>
				<Step number={4} title="focus e blur">
					Quando o campo ganha ou perde o foco. Servem para realçar o campo
					ativo ou validar só quando a pessoa acabou de escrever.
				</Step>
			</ol>

			<Subhead>Demo: input em cada tecla, change ao perder o foco</Subhead>
			<p className="mb-4">
				O campo tem dois listeners e cada um tem o seu contador. Escreve e
				depois clica fora para veres qual dos dois se move.
			</p>
			<LivePreview
				label="Vista previa · input frente a change"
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
			<Callout variant="warning" title="input dispara muito">
				<Code>input</Code> corre em cada tecla, por isso se lá dentro fizeres um
				pedido ao servidor vais mandar um por letra. Para isso usa-se um pequeno
				atraso (<em>debounce</em>) ou diretamente <Code>change</Code>, que
				espera que o campo perca o foco.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>A janela e o documento</SectionTitle>
			<p className="mb-4">
				O último grupo não pertence a um elemento: pertence à página inteira.
				São os eventos que te dizem quando o documento está pronto e quando a
				janela muda de tamanho.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="DOMContentLoaded">
					Em <Code>document</Code>, quando o HTML terminou de ser analisado.
					Ainda podem estar a chegar imagens e estilos, mas os teus elementos já
					existem.
				</Step>
				<Step number={2} title="load">
					Em <Code>window</Code>, quando além disso terminaram de carregar
					imagens, estilos e recursos. Mais tarde do que{" "}
					<Code>DOMContentLoaded</Code> e quase nunca necessário para manipular
					o DOM.
				</Step>
				<Step number={3} title="resize, scroll e teclas globais">
					<Code>resize</Code> e <Code>scroll</Code> em <Code>window</Code>; as
					teclas globais, em <Code>document</Code>. Um atalho como Escape
					registra-se uma vez e funciona em toda a página.
				</Step>
			</ol>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Categoria</th>
							<th className={tableHead}>Evento</th>
							<th className={tableHead}>Dispara quando</th>
							<th className={tableHead}>Dado útil</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">Rato</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseenter</Code> / <Code>mouseleave</Code>
							</td>
							<td className="px-4 py-3 align-top">
								O ponteiro entra ou sai do elemento, sem contar filhos
							</td>
							<td className="px-4 py-3 align-top">Não borbulha</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Rato</td>
							<td className="px-4 py-3 align-top">
								<Code>mouseover</Code> / <Code>mouseout</Code>
							</td>
							<td className="px-4 py-3 align-top">
								O mesmo, mas também ao cruzar um filho
							</td>
							<td className="px-4 py-3 align-top">Borbulha</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Teclado</td>
							<td className="px-4 py-3 align-top">
								<Code>keydown</Code>
							</td>
							<td className="px-4 py-3 align-top">Uma tecla é premida</td>
							<td className="px-4 py-3 align-top">
								<Code>event.key</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulário</td>
							<td className="px-4 py-3 align-top">
								<Code>input</Code>
							</td>
							<td className="px-4 py-3 align-top">
								O valor do campo muda, mesmo que seja uma letra
							</td>
							<td className="px-4 py-3 align-top">
								<Code>campo.value</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulário</td>
							<td className="px-4 py-3 align-top">
								<Code>change</Code>
							</td>
							<td className="px-4 py-3 align-top">
								O valor fica confirmado e o campo perde o foco
							</td>
							<td className="px-4 py-3 align-top">Serve para validar no fim</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Formulário</td>
							<td className="px-4 py-3 align-top">
								<Code>submit</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Se tenta enviar o formulário
							</td>
							<td className="px-4 py-3 align-top">
								<Code>preventDefault()</Code>
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">Documento</td>
							<td className="px-4 py-3 align-top">
								<Code>DOMContentLoaded</Code>
							</td>
							<td className="px-4 py-3 align-top">
								O HTML terminou de ser analisado
							</td>
							<td className="px-4 py-3 align-top">
								Registra-se em <Code>document</Code>
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>Demo: uma tecla global em document</Subhead>
			<p className="mb-4">
				Este listener não está em nenhum botão: está em <Code>document</Code>.
				Qualquer Escape da página alcança-o e fecha o aviso.
			</p>
			<LivePreview
				label="Vista previa · keydown em document"
				height={220}
				html={demoDocumentoHtml}
				css={demoDocumentoCss}
				js={demoDocumentoJs}
			/>
			<CodeTabs
				html={demoDocumentoHtml}
				css={demoDocumentoCss}
				js={demoDocumentoJs}
				defaultTab="js"
			/>
			<Callout variant="info" title="DOMContentLoaded ou defer?">
				Se o teu <Code>&lt;script&gt;</Code> vai no fim do{" "}
				<Code>&lt;body&gt;</Code> ou tem o atributo <Code>defer</Code>, o DOM já
				está pronto quando corre: não precisas do listener. O envelope com{" "}
				<Code>DOMContentLoaded</Code> é para scripts no{" "}
				<Code>&lt;head&gt;</Code> sem <Code>defer</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>Tarefa: Contador de Caracteres</SectionTitle>
			<p className="mb-4">
				Vais construir um utilitário pequeno: um <Code>&lt;textarea&gt;</Code>{" "}
				com limite de 200 caracteres e um contador de quantos faltam, atualizado
				em tempo real.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Monta o HTML">
					Cola a estrutura em <Code>index.html</Code>: o{" "}
					<Code>&lt;textarea&gt;</Code>, o parágrafo com o contador e o script.
				</Step>
				<Step number={2} title="Espera que o DOM esteja pronto">
					Envolve todo o teu código num listener de{" "}
					<Code>DOMContentLoaded</Code> sobre <Code>document</Code>.
				</Step>
				<Step number={3} title="Seleciona os dois nós">
					Dentro do listener, guarda o <Code>&lt;textarea&gt;</Code> (
					<Code>#mensaje-input</Code>) e o <Code>&lt;span&gt;</Code> (
					<Code>#contador</Code>) em constantes.
				</Step>
				<Step number={4} title="Escuta input">
					Acrescenta um <Code>addEventListener</Code> ao{" "}
					<Code>&lt;textarea&gt;</Code> para o evento{" "}
					<Code>&apos;input&apos;</Code>.
				</Step>
				<Step number={5} title="Calcula o que falta">
					No callback, lê <Code>textarea.value.length</Code> e atualiza o{" "}
					<Code>textContent</Code> do contador com <Code>200 - tamanho</Code>.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <title>Contador</title>
</head>
<body>
  <h2>Escreve a tua mensagem:</h2>
  <textarea id="mensaje-input" maxlength="200"></textarea>
  <p>Caracteres restantes: <span id="contador">200</span></p>

  <script src="main.js" defer></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`document.addEventListener('DOMContentLoaded', () => {
  const textarea = document.querySelector('#mensaje-input');
  const contador = document.querySelector('#contador');
  const limite = 200;

  textarea.addEventListener('input', () => {
    const usados = textarea.value.length;
    contador.textContent = limite - usados;
  });
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="maxlength é o cinto, input é o aviso">
				<Code>maxlength=&quot;200&quot;</Code> é o que impede passar de verdade,
				mesmo ao colar texto. O contador com <Code>input</Code> é a informação
				para a pessoa. Precisas dos dois: um limita, o outro avisa.
			</Callout>
		</section>
	</div>
);

export default Lecture33Pt;
