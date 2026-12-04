import { MousePointerClick, RefreshCw, Sparkles, Terminal } from "lucide-react";
import {
	Callout,
	ConceptCard,
	SectionTitle,
	Step,
} from "@/components/lecture/lecture-blocks";
import CodeBlock from "@/components/ui/code-block";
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

const demoDinamicoHtml = `<div class="fila">
  <div class="caja">
    <p class="etiqueta">Só HTML</p>
    <p class="texto">Este bloco nunca muda.</p>
  </div>
  <div class="caja">
    <p class="etiqueta">HTML + JavaScript</p>
    <p class="texto" id="salida">Ainda não clicou.</p>
    <button class="boton" id="accion" type="button">Clique aqui</button>
  </div>
</div>`;

const demoDinamicoCss = `.fila { display: flex; flex-wrap: wrap; gap: 12px; }
.caja {
  flex: 1 1 140px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px;
}
.etiqueta {
  margin: 0 0 6px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
}
.texto { margin: 0 0 8px; font-size: 0.875rem; }
.boton {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}`;

const demoDinamicoJs = `const boton = document.querySelector("#accion");
const salida = document.querySelector("#salida");
let clics = 0;

boton.addEventListener("click", () => {
  clics += 1;
  salida.textContent = "O DOM mudou! Clique n.º " + clics;
});`;

const demoOrdenDoc = `<!doctype html>
<html lang="pt">
<head>
  <meta charset="utf-8" />
  <style>
    body {
      margin: 0;
      padding: 12px;
      font-family: system-ui, sans-serif;
      color: #1f2937;
      background-color: #ffffff;
    }
    h4 { margin: 0 0 8px; font-size: 0.9rem; }
    ol { margin: 0; padding-left: 20px; font-size: 0.85rem; }
  </style>
  <script>
    // Script interno no <head>: o <ol id="registro"> ainda NÃO existe
    const vistoInline = document.querySelector("#registro"); // null
  </script>
  <script defer>
    // defer num script interno é IGNORADO: corre na mesma, no momento
    const vistoDefer = document.querySelector("#registro"); // null também
  </script>
</head>
<body>
  <h4>Registo de execução</h4>
  <ol id="registro"></ol>

  <script>
    const registro = document.querySelector("#registro");
    const fila = (texto) => {
      const li = document.createElement("li");
      li.textContent = texto;
      registro.append(li);
    };

    fila("Interno no head: vê " + vistoInline);
    fila("Interno no head com defer: vê " + vistoDefer);
    fila("No final do body: o DOM já existe");

    document.addEventListener("DOMContentLoaded", () => {
      fila("DOMContentLoaded: o HTML já foi processado por completo");
    });
  </script>
</body>
</html>`;

const tableHead =
	"px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400";

const Lecture19Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Do Estático ao Dinâmico</SectionTitle>
			<p className="mb-4">
				Parabéns por chegar ao Módulo 5! Até aqui construímos a estrutura das
				páginas com HTML e demos-lhe estilo com CSS nos módulos anteriores. O
				resultado são páginas <strong>estáticas</strong>: ficam bonitas, mas são
				como um folheto impresso, não reagem ao que o utilizador faz.
			</p>
			<p className="mb-4">
				Hoje damos o salto para o mundo dinâmico com o{" "}
				<strong>JavaScript (JS)</strong>. Se o HTML é o esqueleto e o CSS é a
				pele, o JavaScript é o sistema nervoso e os músculos: a linguagem que
				permite adicionar interatividade, lógica e movimento a um website.
			</p>

			<Subhead>A diferença, em direto</Subhead>
			<p className="mb-4">
				Os dois blocos têm o mesmo HTML e o mesmo CSS. A única diferença é que o
				segundo tem algumas linhas de JavaScript.
			</p>
			<LivePreview
				label="Pré-visualização · o bloco da direita muda com JavaScript"
				height={160}
				html={demoDinamicoHtml}
				css={demoDinamicoCss}
				js={demoDinamicoJs}
			/>
			<CodeTabs
				html={demoDinamicoHtml}
				css={demoDinamicoCss}
				js={demoDinamicoJs}
				defaultTab="html"
			/>
		</section>

		<section>
			<SectionTitle index={2}>O que é o JavaScript?</SectionTitle>
			<p className="mb-4">
				O JavaScript é uma linguagem de programação de alto nível, interpretada,
				multi-paradigma e com objetos que é executada diretamente no navegador
				do utilizador (o "lado do cliente" ou "client-side"). Não precisa de um
				passo de compilação manual: escreva o ficheiro, ligue-o e o navegador
				executa-o.
			</p>

			<Subhead>O que podemos fazer com ele?</Subhead>
			<div className="grid gap-4 sm:grid-cols-2">
				<ConceptCard
					icon={<Terminal className="h-5 w-5" aria-hidden />}
					title="Experimentar ideias no instante"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					A consola do navegador executa JavaScript linha a linha, sem
					recarregar nada.
				</ConceptCard>
				<ConceptCard
					icon={<MousePointerClick className="h-5 w-5" aria-hidden />}
					title="Reagir ao utilizador"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Validar formulários antes de os enviar, responder a cliques, mostrar
					ou ocultar conteúdo.
				</ConceptCard>
				<ConceptCard
					icon={<RefreshCw className="h-5 w-5" aria-hidden />}
					title="Conteúdo sem recarregar"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					Trazer dados novos e atualizar a página sem que o utilizador perca o
					scroll nem o estado (AJAX).
				</ConceptCard>
				<ConceptCard
					icon={<Sparkles className="h-5 w-5" aria-hidden />}
					title="Animações, jogos e aplicações"
					iconClassName="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
				>
					Manipular o HTML e o CSS em tempo real: animações, jogos e aplicações
					web complexas.
				</ConceptCard>
			</div>
		</section>

		<section>
			<SectionTitle index={3}>
				O Nosso Ambiente: a Consola do Navegador
			</SectionTitle>
			<p className="mb-4">
				A boa notícia é que não precisa de instalar nada. O seu navegador já
				traz um conjunto de ferramentas para programadores, e a mais importante
				para começar é a <strong>Consola</strong>.
			</p>
			<ol className="mb-4 flex flex-col gap-3">
				<Step number={1} title="Abra o seu navegador">
					Chrome, Firefox, Edge ou Safari: qualquer um serve.
				</Step>
				<Step number={2} title="Clique com o botão direito → Inspecionar">
					Sobre qualquer parte da página, escolha "Inspecionar" (ou "Inspect").
				</Step>
				<Step number={3} title="Separador Consola">
					No painel que se abre, procure e clique no separador "Consola" (ou
					"Console").
				</Step>
			</ol>
			<p className="mb-4">
				A consola é um ambiente interativo: escreva código, pressione Enter e
				veja o resultado no instante. Assim se vê uma sessão típica:
			</p>
			<div className="mb-4">
				<Preview label="Simulação · uma consola com duas entradas">
					<div className="rounded-xl bg-gray-900 p-4 font-mono text-sm text-gray-100">
						<p className="text-gray-400">
							&gt; console.log("Olá, Mundo a partir da Consola!");
						</p>
						<p>Olá, Mundo a partir da Consola!</p>
						<p className="mt-3 text-gray-400">&gt; 2 + 2;</p>
						<p>4</p>
					</div>
				</Preview>
			</div>
			<CodeTabs
				js={`console.log("Olá, Mundo a partir da Consola!");

2 + 2; // A consola mostra o resultado: 4`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={4}>Como Ligar o JavaScript ao seu HTML</SectionTitle>
			<p className="mb-4">
				Existem duas formas de incluir JavaScript num HTML. As duas usam a mesma
				tag, <Code>&lt;script&gt;</Code>, mas só uma escala bem.
			</p>

			<Subhead>Método 1: script interno</Subhead>
			<p className="mb-4">
				Pode escrever o código JS diretamente dentro de uma tag{" "}
				<Code>&lt;script&gt;</Code> no HTML.
			</p>
			<CodeTabs
				html={`<body>
  <h1>A Minha Página</h1>

  <script>
    console.log("Este código está dentro do HTML.");
  </script>
</body>`}
				defaultTab="html"
			/>
			<Callout variant="warning" title="Serve para testar, não para produzir">
				Misturar estrutura e comportamento no mesmo ficheiro faz o HTML crescer
				e impede que o código seja reutilizado noutra página.
			</Callout>

			<Subhead>Método 2: script externo (a prática recomendada)</Subhead>
			<p className="mb-4">
				Crie um ficheiro à parte com extensão <Code>.js</Code> —por exemplo{" "}
				<Code>script.js</Code>— e ligue-o a partir do HTML com o atributo{" "}
				<Code>src</Code>.
			</p>
			<CodeBlock
				language="javascript"
				codeString={`// Dentro de script.js
console.log("Olá a partir de um ficheiro externo!");`}
			/>
			<p className="mt-4 mb-4">
				E no HTML, imediatamente antes de fechar <Code>&lt;/body&gt;</Code>:
			</p>
			<CodeTabs
				html={`<body>
  <!-- Todo o conteúdo da sua página vai aqui -->
  <h1>O Meu Título</h1>
  <p>Um parágrafo de exemplo.</p>

  <script src="script.js"></script>
</body>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="Porque é que um ficheiro externo é melhor?">
				Mantém a separação de responsabilidades (HTML estrutura, JS
				comportamento), permite reutilizar o mesmo ficheiro em várias páginas e
				deixa o navegador guardá-lo em cache, por isso a segunda visita carrega
				mais rápido.
			</Callout>
			<p className="mb-4">
				<strong>
					Porquê no final do <Code>body</Code>?
				</strong>{" "}
				Porque o navegador lê o HTML de cima para baixo e, quando encontra um{" "}
				<Code>&lt;script&gt;</Code> sem atributos especiais, interrompe a
				leitura da página, descarrega o ficheiro e executa-o antes de continuar.
				Se o script estiver no <Code>&lt;head&gt;</Code>, o utilizador fica a
				olhar para uma página em branco durante esse tempo. No final do{" "}
				<Code>body</Code>, o conteúdo visível já foi apresentado. Na próxima
				secção vai ver que <Code>defer</Code> resolve o mesmo sem mover o
				script.
			</p>
		</section>

		<section>
			<SectionTitle index={5}>Os Atributos da Tag script</SectionTitle>
			<p className="mb-4">
				A tag <Code>&lt;script&gt;</Code> tem poucos atributos, mas cada um muda
				quando e como o seu código é executado. Estes são os que vai usar a
				sério:
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Atributo</th>
							<th className={tableHead}>O que faz</th>
							<th className={tableHead}>Quando usá-lo</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>src</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Indica o caminho do ficheiro externo com o código.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Sempre que puder: mantenha o HTML limpo.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>defer</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Descarrega em paralelo e executa depois de processar o HTML,{" "}
								<strong>pela ordem</strong>.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts no <Code>&lt;head&gt;</Code> que precisam do DOM.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>async</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Descarrega em paralelo e executa assim que chega,{" "}
								<strong>sem ordem</strong>.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts independentes: analytics, widgets soltos.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>type="module"</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Carrega o script como módulo ES: âmbito próprio,{" "}
								<Code>import</Code>/<Code>export</Code> e <Code>defer</Code> de
								fábrica.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Código moderno dividido em vários ficheiros.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>integrity</Code> + <Code>crossorigin</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Verificam o hash do ficheiro descarregado e ativam a verificação
								entre domínios.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Scripts de terceiros servidos a partir de um CDN.
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<Subhead>A ordem de execução</Subhead>
			<p className="mb-4">
				O navegador lê o HTML de cima para baixo. Consoante os atributos, o
				script é executado num momento diferente:
			</p>
			<ol className="mb-4 list-decimal list-outside space-y-2 pl-5 marker:font-bold marker:text-blue-600 dark:marker:text-blue-400">
				<li>
					<Code>&lt;script&gt;</Code> sem atributos: descarrega e executa{" "}
					<strong>no momento</strong>, e bloqueia o resto do processamento.
				</li>
				<li>
					<Code>&lt;script defer&gt;</Code>: descarrega em paralelo e executa{" "}
					<strong>pela ordem</strong>, depois de processar todo o HTML. É o que
					torna seguro ter scripts no <Code>&lt;head&gt;</Code>.
				</li>
				<li>
					<Code>&lt;script async&gt;</Code>: descarrega em paralelo e executa{" "}
					<strong>assim que chega</strong>, sem respeitar a ordem dos restantes.
				</li>
				<li>
					<Code>&lt;script type="module"&gt;</Code>: comporta-se como{" "}
					<Code>defer</Code> de fábrica e ainda isola as variáveis dos outros
					scripts.
				</li>
				<li>
					<Code>DOMContentLoaded</Code>: evento que dispara{" "}
					<strong>depois</strong> de processar o HTML e de executar todos os{" "}
					<Code>defer</Code>.
				</li>
			</ol>
			<Callout variant="info" title="defer e async só funcionam com src">
				Na demo que vem a seguir, o script interno com <Code>defer</Code>{" "}
				continua a ver <Code>null</Code>. Num script <strong>interno</strong>{" "}
				(código escrito dentro da tag) o atributo é ignorado, porque não há nada
				para descarregar. Só tem efeito quando o script vem de um ficheiro com{" "}
				<Code>src</Code>:
			</Callout>
			<CodeTabs
				html={`<!-- Com um ficheiro externo, defer espera mesmo pelo HTML -->
<head>
  <script src="registro.js" defer></script>
</head>`}
				defaultTab="html"
			/>
			<p className="mb-4">
				Esse caso não se pode simular nesta pré-visualização: é preciso um
				ficheiro à parte para o navegador descarregar.
			</p>

			<Subhead>O DOM já existe quando o meu script corre?</Subhead>
			<p className="mb-4">
				Esta é a consequência prática de tudo o que ficou acima. Veja o que cada
				script vê quando procura o elemento: os dois primeiros correm no{" "}
				<Code>&lt;head&gt;</Code>, o terceiro no final do <Code>body</Code>.
			</p>
			<LivePreview
				label="Pré-visualização · o que cada script vê ao procurar o DOM"
				height={170}
				doc={demoOrdenDoc}
			/>
			<CodeTabs html={demoOrdenDoc} defaultTab="html" />
			<Callout variant="warning" title="O erro número um">
				Se o seu script faz <Code>document.querySelector(...)</Code> e obtém{" "}
				<Code>null</Code>, quase sempre é o mesmo: correu antes de o elemento
				existir. Soluções, por ordem: mover o script para o final do{" "}
				<Code>body</Code>, acrescentar-lhe <Code>defer</Code> (num script com{" "}
				<Code>src</Code>), ou envolver o código em <Code>DOMContentLoaded</Code>
				.
			</Callout>

			<Subhead>Atributos para scripts de terceiros</Subhead>
			<p className="mb-4">
				Quando o script vem de outra pessoa (um CDN, uma biblioteca, um widget),
				não pode ler o ficheiro antes de o executar. Para isso existem dois
				atributos de segurança:
			</p>
			<CodeTabs
				html={`<script
  src="https://cdn.exemplo.com/biblioteca.min.js"
  integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/ux..."
  crossorigin="anonymous"
></script>`}
				defaultTab="html"
			/>
			<Callout variant="tip" title="O que faz cada um">
				<Code>integrity</Code> guarda o hash do ficheiro: o navegador calcula o
				hash do que descarregou e, se não coincidir, recusa-se a executá-lo.{" "}
				<Code>crossorigin</Code> ativa o pedido CORS, que é o que permite fazer
				essa verificação entre domínios.
			</Callout>

			<Subhead>crossorigin: apenas dois valores</Subhead>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Valor</th>
							<th className={tableHead}>O que envia</th>
							<th className={tableHead}>Quando usar</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>anonymous</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Pedido CORS sem cookies nem credenciais.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Quase sempre: scripts públicos de um CDN.
							</td>
						</tr>
						<tr>
							<td className="whitespace-nowrap px-4 py-3 align-top">
								<Code>use-credentials</Code>
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Pedido CORS com cookies, certificados e cabeçalhos de
								autenticação.
							</td>
							<td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
								Só se o servidor exigir uma sessão iniciada.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p className="mb-4">
				<Code>crossorigin</Code> ou <Code>crossorigin=""</Code> valem o mesmo
				que <Code>anonymous</Code>, e qualquer outro valor também é tratado como{" "}
				<Code>anonymous</Code>. Se não colocar o atributo, o script carrega em
				modo <Code>no-cors</Code> e o navegador não consegue ler a resposta, por
				isso o <Code>integrity</Code> nem chega a ser verificado.
			</p>

			<Subhead>De onde vem o hash do integrity</Subhead>
			<p className="mb-4">
				Não é inventado: calcula-se a partir dos bytes exatos do ficheiro. Quem
				tem o ficheiro à frente é que o gera, e há três vias:
			</p>
			<ol className="mb-4 list-decimal list-outside space-y-2 pl-5 marker:font-bold marker:text-blue-600 dark:marker:text-blue-400">
				<li>
					O CDN já o dá: o cdnjs e o jsDelivr mostram o atributo{" "}
					<Code>integrity</Code> pronto a copiar. É a via normal.
				</li>
				<li>Se descarregou o ficheiro, calcula-o você com um comando.</li>
				<li>
					Se o projeto é empacotado com Vite ou webpack, um plugin insere-o ao
					compilar.
				</li>
			</ol>
			<CodeBlock
				language="bash"
				codeString={`# Hash sha384 do ficheiro, codificado em base64
cat biblioteca.min.js | openssl dgst -sha384 -binary | openssl base64 -A`}
			/>
			<p className="mb-4">
				O resultado cola-se com o prefixo do algoritmo:{" "}
				<Code>sha384-oqVuAfXRKap7...</Code>. Os algoritmos válidos são{" "}
				<Code>sha256</Code>, <Code>sha384</Code> e <Code>sha512</Code>;
				recomenda-se o <Code>sha384</Code>.
			</p>
			<Callout variant="warning" title="Se mudar um único byte, o hash muda">
				O hash é do conteúdo exato. Quando a biblioteca publica uma versão nova,
				o hash antigo deixa de coincidir e o navegador bloqueia o script. Por
				isso se fixa uma versão concreta (<Code>biblioteca@2.1.0</Code>) e não{" "}
				<Code>latest</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Sintaxe Básica: Comentários e Declarações
			</SectionTitle>
			<ul className="mb-4 list-none space-y-4 pl-0 [&>li]:relative [&>li]:pl-7 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.5em] [&>li]:before:h-2.5 [&>li]:before:w-2.5 [&>li]:before:rounded-full [&>li]:before:bg-blue-500">
				<li>
					<strong>Declarações (statements):</strong> são as instruções que damos
					ao programa. Cada uma termina, em geral, com um ponto e vírgula (
					<Code>;</Code>). No JavaScript moderno costuma ser opcional, mas
					incluí-lo evita erros inesperados.
				</li>
				<li>
					<strong>Comentários:</strong> são notas para nós ou para outros
					programadores. O interpretador ignora-os por completo.
				</li>
			</ul>
			<CodeTabs
				js={`// Este é um comentário de uma linha.

/*
  Este é um comentário
  de várias linhas.
  É útil para explicações mais longas.
*/

let minhaVariavel = "Olá"; // Isto é uma declaração.`}
				defaultTab="js"
			/>
		</section>

		<section>
			<SectionTitle index={7}>Tarefa: O Seu Primeiro Script</SectionTitle>
			<p className="mb-4">
				É hora de pôr a teoria em prática: uma página que cumprimenta na consola
				e mostra um alerta.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie pratica-js.html">
					Um ficheiro novo no seu projeto, na mesma pasta de trabalho.
				</Step>
				<Step number={2} title="Gere o esqueleto com o Emmet">
					Escreva <Code>!</Code> e pressione Tab para obter a estrutura HTML
					básica.
				</Step>
				<Step number={3} title="Crie main.js na mesma pasta">
					É aí que fica o comportamento, separado do HTML.
				</Step>
				<Step number={4} title="Escreva duas linhas em main.js">
					Uma com <Code>console.log()</Code> que imprima um cumprimento, e outra
					com <Code>alert()</Code> que mostre uma mensagem:{" "}
					<Code>alert("O meu primeiro script está a funcionar!");</Code>
				</Step>
				<Step number={5} title="Ligue o main.js a partir do HTML">
					Acrescente um <Code>&lt;h1&gt;</Code> com um título e, imediatamente
					antes de fechar <Code>&lt;/body&gt;</Code>, a tag{" "}
					<Code>&lt;script src="main.js"&gt;&lt;/script&gt;</Code>.
				</Step>
				<Step number={6} title="Abra pratica-js.html com o Live Server">
					Deverá ver a janela do <Code>alert</Code> e, ao abrir a consola, a sua
					mensagem do <Code>console.log</Code>.
				</Step>
			</ol>
			<Callout variant="tip" title="Se não vê nada, verifique por esta ordem">
				Primeiro o caminho do <Code>src</Code> (o nome coincide?), depois a
				ordem (o script está depois do elemento que utiliza?) e, por último,
				erros de sintaxe no separador "Consola" do navegador.
			</Callout>
		</section>
	</div>
);

export default Lecture19Pt;
