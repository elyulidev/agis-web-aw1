import { Database, FileJson, HardDrive } from "lucide-react";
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
  font-family: system-ui, -apple-system, \"Segoe UI\", sans-serif;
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
label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.85rem;
  font-weight: 600;
}
input, select {
  width: 100%;
  margin-bottom: 8px;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
}
.fila {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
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

const demoJsonCss = baseCss;

const demoJsonHtml = `<div class="fila">
  <button id="converter" type="button">Converter</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoJsonJs = `const salida = document.querySelector('#salida');

const converter = () => {
  const utilizador = { nome: 'Elena', tema: 'escuro', idade: 28 };
  const textoJson = JSON.stringify(utilizador);
  const recuperado = JSON.parse(textoJson);

  salida.textContent =
    'objeto.nome: ' + utilizador.nome + '\\n' +
    'JSON.stringify: ' + textoJson + '\\n' +
    'typeof JSON.stringify: ' + typeof textoJson + '\\n' +
    'JSON.parse(...).tema: ' + recuperado.tema + '\\n' +
    'JSON.parse(...).idade: ' + recuperado.idade;
};

document.querySelector('#converter').addEventListener('click', converter);

converter();`;

const demoGuardarCss = baseCss;

const demoGuardarHtml = `<label for="nome">Nome</label>
<input id="nome" type="text" value="Ana" />
<label for="tema">Tema</label>
<select id="tema">
  <option value="claro">Claro</option>
  <option value="escuro" selected>Escuro</option>
</select>
<div class="fila">
  <button id="guardar" type="button">Guardar</button>
  <button id="carregar" type="button">Carregar</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoGuardarJs = `const preferencias = (() => {
  const m = new Map();
  return {
    getItem: (chave) => (m.has(chave) ? m.get(chave) : null),
    setItem: (chave, valor) => { m.set(chave, String(valor)); },
    removeItem: (chave) => { m.delete(chave); },
    clear: () => { m.clear(); }
  };
})();

const salida = document.querySelector('#salida');
const campoNome = document.querySelector('#nome');
const campoTema = document.querySelector('#tema');
campoTema.value = 'escuro';

const guardar = () => {
  const dados = {
    nome: document.querySelector('#nome').value,
    tema: document.querySelector('#tema').value
  };
  preferencias.setItem('configUsuario', JSON.stringify(dados));
  salida.textContent = 'Guardado: ' + JSON.stringify(dados);
};

const carregar = () => {
  const texto = preferencias.getItem('configUsuario');
  if (texto === null) {
    salida.textContent = 'Não há configuração guardada.';
    return;
  }
  const dados = JSON.parse(texto);
  document.querySelector('#nome').value = dados.nome;
  document.querySelector('#tema').value = dados.tema;
  salida.textContent = 'Carregado: nome=' + dados.nome + ', tema=' + dados.tema;
};

document.querySelector('#guardar').addEventListener('click', guardar);
document.querySelector('#carregar').addEventListener('click', carregar);

guardar();
carregar();`;

const demoLimpiarCss = baseCss;

const demoLimpiarHtml = `<form id="form-config">
  <label for="utilizador">Utilizador</label>
  <input id="utilizador" name="utilizador" type="text" value="Luna" />
  <button type="submit">Guardar e limpar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoLimpiarJs = `const preferencias = (() => {
  const m = new Map();
  return {
    getItem: (chave) => (m.has(chave) ? m.get(chave) : null),
    setItem: (chave, valor) => { m.set(chave, String(valor)); },
    removeItem: (chave) => { m.delete(chave); },
    clear: () => { m.clear(); }
  };
})();

const salida = document.querySelector('#salida');
const form = document.querySelector('#form-config');
const limpiar = () => {

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = { utilizador: document.querySelector('#utilizador').value };
  preferencias.setItem('configUsuario', JSON.stringify(dados));
  const antes = preferencias.getItem('configUsuario');
  preferencias.removeItem('configUsuario');
  const depoisRemove = preferencias.getItem('configUsuario');
  preferencias.setItem('outraChave', 'temporario');
  preferencias.clear();
  const depoisClear = preferencias.getItem('outraChave');
  salida.textContent =
    'antes: ' + antes + '\\n' +
    'depois de removeItem: ' + depoisRemove + '\\n' +
    'depois de clear: ' + depoisClear;
});

};

limpiar();`;

const Lecture38Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Relembrando dados entre visitas</SectionTitle>
			<p className="mb-4">
				Cada vez que recarrega a página, as variáveis de JavaScript voltam a
				zero. Isso funciona para um cálculo rápido, mas não chega quando quer
				lembrar o nome de quem usa o seu site, o tema escolhido ou se uma
				configuração já foi guardada. Para esse problema existe o{" "}
				<strong>armazenamento do lado do cliente</strong>: dados que vivem no
				navegador e continuam lá quando a página é aberta outra vez.
			</p>
			<p className="mb-4">
				A ideia é simples: converte um dado para texto, guarda-o com uma chave
				e, mais tarde, lê-o e converte-o de novo para um valor de JavaScript.
				Nesta conferência vai ver o formato <Code>JSON</Code> e a API de{" "}
				<Code>localStorage</Code> para fazer exatamente isso.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<FileJson className="h-5 w-5" aria-hidden />}
					title="JSON"
					iconClassName="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
				>
					Um formato de texto para representar dados. <Code>stringify</Code>{" "}
					cria-o e <Code>parse</Code> converte-o de volta.
				</ConceptCard>
				<ConceptCard
					icon={<Database className="h-5 w-5" aria-hidden />}
					title="localStorage"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Um armazém chave-valor do navegador. Guarda texto de forma persistente
					para o mesmo site.
				</ConceptCard>
				<ConceptCard
					icon={<HardDrive className="h-5 w-5" aria-hidden />}
					title="Preferências"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					O caso típico: guardar uma configuração e carregá-la quando a pessoa
					volta a visitar a página.
				</ConceptCard>
			</div>
		</section>

		<section>
			<SectionTitle index={2}>JSON: texto com forma de dado</SectionTitle>
			<p className="mb-4">
				<strong>JSON</strong> significa <em>JavaScript Object Notation</em>. É
				um formato de texto para trocar dados. Parece-se muito com um objeto de
				JavaScript, mas tem uma regra estrita: as chaves vão entre aspas duplas
				e os valores só podem ser texto, números, booleanos, <Code>null</Code>,
				arrays ou outros objetos JSON.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Pense em JSON como uma caixa de texto">
					Um objeto vive na memória. JSON é a versão em texto desse objeto,
					pronta para ser guardada ou enviada.
				</Step>
				<Step number={2} title="stringify: objeto para texto">
					<Code>JSON.stringify(objeto)</Code> recebe um valor de JavaScript e
					devolve uma string JSON.
				</Step>
				<Step number={3} title="parse: texto para objeto">
					<Code>JSON.parse(string)</Code> faz o caminho inverso: recebe uma
					string JSON válida e devolve um valor de JavaScript.
				</Step>
				<Step number={4} title="A forma importa">
					Se o texto não for JSON válido, <Code>JSON.parse</Code> lança um erro.
					Por isso convém guardar dados com <Code>stringify</Code> em vez de
					montar o texto à mão.
				</Step>
			</ol>
			<Subhead>Demo: converter um objeto para JSON e voltar</Subhead>
			<p className="mb-4">
				A demo cria um objeto, converte-o para texto JSON e depois recupera os
				seus dados com <Code>parse</Code>. Repare que o resultado de{" "}
				<Code>stringify</Code> é texto, não um objeto.
			</p>
			<LivePreview
				label="Vista prévia · JSON.stringify e JSON.parse"
				height={220}
				html={demoJsonHtml}
				css={demoJsonCss}
				js={demoJsonJs}
			/>
			<CodeTabs
				html={demoJsonHtml}
				css={demoJsonCss}
				js={demoJsonJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Guarde objetos, não peças soltas">
				Se tem nome, tema e idade, guarde-os juntos num único objeto. Um objeto
				com chaves claras é mais fácil de ler, ampliar e corrigir do que três
				valores separados sem relação.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>A API de localStorage</SectionTitle>
			<p className="mb-4">
				<Code>localStorage</Code> é um objeto do navegador que guarda pares
				chave-valor. A chave identifica o dado e o valor é sempre uma string de
				texto. Os dados ficam disponíveis para a mesma origem e não expiram
				sozinhos.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Método</th>
							<th className={tableHead}>O que faz</th>
							<th className={tableHead}>O que devolve</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>setItem(chave, valor)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Guarda ou substitui o valor associado à chave.
							</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>getItem(chave)</Code>
							</td>
							<td className="px-4 py-3 align-top">Lê o valor guardado.</td>
							<td className="px-4 py-3 align-top">
								A string guardada, ou <Code>null</Code> se não existir.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>removeItem(chave)</Code>
							</td>
							<td className="px-4 py-3 align-top">Apaga apenas essa chave.</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>clear()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Apaga todas as chaves guardadas para essa origem.
							</td>
							<td className="px-4 py-3 align-top">Nada.</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Escolha uma chave estável">
					A chave é o nome com que vai recuperar o dado. Use nomes claros como{" "}
					<Code>'configUsuario'</Code>.
				</Step>
				<Step number={2} title="Guarde texto">
					<Code>localStorage</Code> guarda strings. Se quer guardar um objeto,
					use primeiro <Code>JSON.stringify</Code>.
				</Step>
				<Step number={3} title="Leia com cuidado">
					<Code>getItem</Code> pode devolver <Code>null</Code>. Verifique antes
					de fazer <Code>JSON.parse</Code>.
				</Step>
				<Step number={4} title="Apague só o necessário">
					<Code>removeItem</Code> remove uma chave. <Code>clear()</Code> apaga
					todo o armazém da origem.
				</Step>
			</ol>
			<Callout variant="warning" title="Só texto: o ponto que mais confunde">
				Se guardar um objeto sem o converter, o navegador guarda uma string
				pouco útil como <Code>[object Object]</Code>. A regra prática é: antes
				de guardar, <Code>JSON.stringify</Code>; depois de ler,{" "}
				<Code>JSON.parse</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Guardar e carregar preferências</SectionTitle>
			<p className="mb-4">
				O fluxo completo tem dois momentos. Ao guardar, lê os valores do
				formulário, cria um objeto e guarda-o como JSON. Ao carregar, lê a
				chave, verifica se existe, faz <Code>JSON.parse</Code> e volta a colocar
				os valores na interface.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Capture os valores atuais">
					Leia os campos com <Code>value</Code> ou com os dados do formulário.
				</Step>
				<Step number={2} title="Crie um objeto">
					Junte os dados numa estrutura com nomes claros, por exemplo{" "}
					<Code>{`{ nome, tema }`}</Code>.
				</Step>
				<Step number={3} title="Converta e guarde">
					Execute{" "}
					<Code>
						preferencias.setItem('configUsuario', JSON.stringify(dados))
					</Code>
					.
				</Step>
				<Step number={4} title="Carregue ao iniciar">
					Se <Code>getItem</Code> devolver texto, faça parse e preencha o
					formulário com esses valores.
				</Step>
			</ol>
			<Subhead>Demo: guardar e recuperar uma preferência</Subhead>
			<p className="mb-4">
				Esta demo usa um store em memória com a mesma API que{" "}
				<Code>localStorage</Code>. Ao guardar, converte o objeto para JSON. Ao
				carregar, lê a chave e volta a mostrar os dados.
			</p>
			<LivePreview
				label="Vista prévia · guardar e carregar preferências"
				height={300}
				html={demoGuardarHtml}
				css={demoGuardarCss}
				js={demoGuardarJs}
			/>
			<CodeTabs
				html={demoGuardarHtml}
				css={demoGuardarCss}
				js={demoGuardarJs}
				defaultTab="js"
			/>
			<Callout
				variant="info"
				title="Por que a pré-visualização usa um store em memória"
			>
				Esta vista prévia corre num <Code>iframe</Code> com{" "}
				<Code>sandbox="allow-scripts"</Code> e origem opaca. Nesse contexto,{" "}
				<Code>window.localStorage</Code> lança <Code>SecurityError</Code>. Por
				isso a demo define <Code>preferencias</Code>, um objeto em memória com a
				mesma API (<Code>getItem</Code>, <Code>setItem</Code>,{" "}
				<Code>removeItem</Code>, <Code>clear</Code>). Numa página real,
				substitua <Code>preferencias</Code> por <Code>window.localStorage</Code>{" "}
				e o fluxo é o mesmo.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Limites, erros e limpeza</SectionTitle>
			<p className="mb-4">
				<Code>localStorage</Code> é útil, mas não é uma base de dados completa.
				Convém conhecer os seus limites para o usar no lugar certo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Só guarda texto">
					Números, booleanos e objetos são guardados como string. Por isso o par
					JSON + parse faz parte do fluxo normal.
				</Step>
				<Step number={2} title="Tem quota">
					O espaço não é infinito. Cada navegador define um limite e guardar
					dados grandes pode falhar.
				</Step>
				<Step number={3} title="Pode lançar erros">
					Além da quota, o acesso pode falhar por políticas do navegador ou por
					contextos restritos. Em código real convém envolver a leitura e a
					escrita com tratamento de erros.
				</Step>
				<Step number={4} title="Não é para segredos">
					Os dados ficam no navegador. Não guarde palavras-passe, tokens
					sensíveis nem informação que não deva viver no dispositivo.
				</Step>
			</ol>
			<Subhead>Demo: guardar, remover uma chave e limpar tudo</Subhead>
			<p className="mb-4">
				Esta demo guarda uma configuração, lê-a, usa <Code>removeItem</Code>{" "}
				para apagar uma chave específica e depois <Code>clear</Code> para
				esvaziar o store. Repare que, depois de apagar, <Code>getItem</Code>{" "}
				devolve <Code>null</Code>.
			</p>
			<LivePreview
				label="Vista prévia · removeItem e clear"
				height={260}
				html={demoLimpiarHtml}
				css={demoLimpiarCss}
				js={demoLimpiarJs}
			/>
			<CodeTabs
				html={demoLimpiarHtml}
				css={demoLimpiarCss}
				js={demoLimpiarJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="removeItem não é o mesmo que clear">
				<Code>removeItem('configUsuario')</Code> apaga uma chave.{" "}
				<Code>clear()</Code> apaga todas as chaves da origem. Use{" "}
				<Code>clear()</Code> apenas quando realmente quer esvaziar tudo.
			</Callout>
			<Callout variant="tip" title="Numa página real é window.localStorage">
				As demos usam <Code>preferencias</Code> para funcionar dentro do iframe
				isolado da pré-visualização. No seu projeto real, use{" "}
				<Code>window.localStorage</Code> com os mesmos métodos:{" "}
				<Code>getItem</Code>, <Code>setItem</Code>, <Code>removeItem</Code> e{" "}
				<Code>clear</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				📝 Tarefa: Guardando as Preferências do Utilizador
			</SectionTitle>
			<p className="mb-4">
				Vamos criar um pequeno formulário de configuração que guarde as
				preferências do utilizador no <Code>localStorage</Code> e as carregue
				cada vez que a página é visitada.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie o formulário">
					Prepare um HTML com um campo de nome de utilizador, um seletor de tema
					e um botão para guardar.
				</Step>
				<Step number={2} title="Guarde ao submeter">
					Escute o evento <Code>submit</Code>, previna o comportamento padrão,
					crie um objeto com os valores e guarde-o como JSON no{" "}
					<Code>localStorage</Code> com a chave <Code>'configUsuario'</Code>.
				</Step>
				<Step number={3} title="Mostre a confirmação">
					Depois de guardar, mostre um <Code>alert</Code> que diga
					&quot;Configuração guardada&quot;.
				</Step>
				<Step number={4} title="Carregue ao iniciar">
					Ao carregar o script, leia <Code>'configUsuario'</Code> do{" "}
					<Code>localStorage</Code>. Se existir, faça parse e preencha os campos
					do formulário.
				</Step>
			</ol>
			<CodeTabs
				html={`<!DOCTYPE html>
<html lang="pt">
<head><title>Configuração</title></head>
<body>
  <h1>Configuração</h1>
  <form id="config-form">
    <label for="username">Nome de Utilizador:</label>
    <input type="text" id="username" name="username">
    <br><br>
    <label for="theme">Tema:</label>
    <select id="theme" name="theme">
      <option value="claro">Claro</option>
      <option value="escuro">Escuro</option>
    </select>
    <br><br>
    <button type="submit">Guardar</button>
  </form>
  <script src="main.js"></script>
</body>
</html>`}
				defaultTab="html"
			/>
			<CodeTabs
				js={`const form = document.querySelector('#config-form');
const nome = document.querySelector('#username');
const tema = document.querySelector('#theme');

const guardada = localStorage.getItem('configUsuario');
if (guardada !== null) {
  const config = JSON.parse(guardada);
  nome.value = config.nome;
  tema.value = config.tema;
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const config = { nome: nome.value, tema: tema.value };
  localStorage.setItem('configUsuario', JSON.stringify(config));
  alert('Configuração guardada');
});`}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Teste a recarregar a página">
				Guarde uma preferência, recarregue e confirme que o formulário aparece
				preenchido. Esse é o sinal de que <Code>getItem</Code> e{" "}
				<Code>JSON.parse</Code> fizeram o seu trabalho.
			</Callout>
		</section>
	</div>
);

export default Lecture38Pt;
