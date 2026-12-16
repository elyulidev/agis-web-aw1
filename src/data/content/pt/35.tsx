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
<html lang="es">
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

const baseCss = `form {
  display: grid;
  gap: 8px;
  max-width: 320px;
}
label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input, select {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
}
button {
  justify-self: start;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.salida {
  margin: 10px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoSubmitCss = baseCss;

const demoSubmitHtml = `<form id="formulario">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@correo.com" />
  <button type="submit">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoSubmitJs = `const formulario = document.querySelector('#formulario');
const saida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const dados = new FormData(formulario);
  const nome = dados.get('nome') || document.querySelector('#nome').value;
  const email = dados.get('email') || document.querySelector('#email').value;
  const objeto = { nome: nome, email: email };
  saida.textContent = 'submit capturado\\n' + JSON.stringify(objeto);
});`;

const demoGetCss = baseCss;

const demoGetHtml = `<form id="formulario">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@correo.com" />
  <label for="password">Palavra-passe</label>
  <input id="password" name="password" type="password" value="secreta123" />
  <button type="submit">Ler campos</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoGetJs = `const formulario = document.querySelector('#formulario');
const saida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const dados = new FormData(formulario);
  const nome = dados.get('nome') || document.querySelector('#nome').value;
  const email = dados.get('email') || document.querySelector('#email').value;
  const temPassword = dados.has('password') || document.querySelector('#password') !== null;
  const temTelefone = dados.has('telefone');

  saida.textContent =
    'nome: ' + nome + '\\n' +
    'email: ' + email + '\\n' +
    'has("password"): ' + temPassword + '\\n' +
    'has("telefone"): ' + temTelefone;
});`;

const demoValueCss = `form {
  display: grid;
  gap: 8px;
  max-width: 320px;
}
label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input[type="text"], input[type="email"] {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.85rem;
}
.fila-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
}
button {
  justify-self: start;
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.salida {
  margin: 10px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const demoValueHtml = `<form id="formulario">
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" value="Ana" />
  <label class="fila-check">
    <input id="termos" name="termos" type="checkbox" checked />
    Aceito os termos
  </label>
  <button type="submit">Validar e enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoValueJs = `const formulario = document.querySelector('#formulario');
const nome = document.querySelector('#nome');
const termos = document.querySelector('#termos');
const saida = document.querySelector('#salida');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const valorNome = nome.value;
  const aceitou = termos.checked ?? termos.hasAttribute('checked');

  if (!aceitou) {
    saida.textContent =
      'nome (por id): ' + valorNome + '\\n' +
      'termos.checked: ' + aceitou + '\\n' +
      'Deve aceitar os termos antes de continuar.';
    return;
  }

  saida.textContent =
    'nome (por id): ' + valorNome + '\\n' +
    'termos.checked: ' + aceitou + '\\n' +
    'Formulário pronto para ser enviado.';
});`;

const Lecture35Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>Da estrutura à ação</SectionTitle>
			<p className="mb-4">
				Um formulário HTML já sabe pedir dados, mas por si só apenas recarrega a
				página. Nesta conferência vai dar-lhe vida: vai intercetar o envio, ler
				o que a pessoa escreveu e decidir o que fazer com essa informação usando
				JavaScript.
			</p>
			<p className="mb-4">
				A ideia chave é simples: o formulário continua a ser a fonte da verdade,
				e você acrescenta uma camada de comportamento por cima. Com três peças (
				<Code>submit</Code>, <Code>preventDefault()</Code> e{" "}
				<Code>FormData</Code>) consegue capturar dados sem lutar com cada campo
				separadamente.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<span aria-hidden>1</span>}
					title="submit"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					O evento dispara-se no <Code>&lt;form&gt;</Code> quando a pessoa
					envia. É o ponto de entrada.
				</ConceptCard>
				<ConceptCard
					icon={<span aria-hidden>2</span>}
					title="preventDefault()"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					Trava o recarregamento automático para que possa processar os dados
					com o seu próprio código.
				</ConceptCard>
				<ConceptCard
					icon={<span aria-hidden>3</span>}
					title="FormData + name"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					<Code>FormData</Code> lê os campos pelo atributo <Code>name</Code> e
					entrega-lhe pares chave/valor prontos a usar.
				</ConceptCard>
			</div>
			<ol className="mt-6 flex flex-col gap-3">
				<Step number={1} title="Pense no formulário como uma unidade">
					Escute o <Code>submit</Code> no <Code>&lt;form&gt;</Code>, não no
					botão. Assim também captura o envio com Enter.
				</Step>
				<Step number={2} title="Dê identidade a cada campo">
					O <Code>id</Code> liga o <Code>label</Code> ao controlo. O{" "}
					<Code>name</Code> é a chave com que o dado viaja e com que o{" "}
					<Code>FormData</Code> o lê.
				</Step>
			</ol>
			<Callout variant="info" title="id e name não são a mesma coisa">
				<Code>id</Code> identifica um elemento único na página (para o label,
				CSS ou <Code>querySelector</Code>). <Code>name</Code> nomeia o dado que
				é enviado. Em formulários quase sempre precisa dos dois.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>O evento submit e preventDefault()</SectionTitle>
			<p className="mb-4">
				Quando alguém clica num botão do tipo <Code>submit</Code> ou pressiona
				Enter dentro de um campo, o navegador dispara o evento{" "}
				<Code>submit</Code> sobre o formulário. O comportamento por defeito é
				enviar os dados e recarregar a página. Se quiser tratar isso você mesmo,
				tem de o travar.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Selecione o formulário">
					Use <Code>document.querySelector</Code> com o <Code>id</Code> do
					formulário. Guarde-o numa constante.
				</Step>
				<Step number={2} title="Escute o submit">
					Registe um <Code>addEventListener('submit', ...)</Code> sobre o
					formulário. O callback recebe o objeto <Code>event</Code>.
				</Step>
				<Step number={3} title="Trave o recarregamento">
					Chame <Code>event.preventDefault()</Code> como primeiro passo dentro
					do callback. Sem isto, a página recarrega e perde o estado.
				</Step>
				<Step number={4} title="Escreva a sua lógica">
					Depois do <Code>preventDefault()</Code> já pode ler campos, mostrar
					mensagens ou enviar os dados manualmente.
				</Step>
				<Step number={5} title="Teste o fluxo completo">
					Preencha o formulário, envie e confirme que a mensagem aparece na
					saída sem recarregar a página.
				</Step>
			</ol>
			<Subhead>Demo: intercetar o envio</Subhead>
			<p className="mb-4">
				Este formulário tem nome e email. Ao enviá-lo, o <Code>submit</Code> é
				capturado, chama-se <Code>preventDefault()</Code> e os dados são
				mostrados sem recarregar a página.
			</p>
			<LivePreview
				label="Pré-visualização · submit + preventDefault"
				height={260}
				html={demoSubmitHtml}
				css={demoSubmitCss}
				js={demoSubmitJs}
			/>
			<CodeTabs
				html={demoSubmitHtml}
				css={demoSubmitCss}
				js={demoSubmitJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Escute o form, não o botão">
				Se escutar o <Code>click</Code> do botão, perde os envios por teclado. O
				evento correto é <Code>submit</Code> no <Code>&lt;form&gt;</Code>.
			</Callout>
			<Callout variant="info" title="Enter também dispara submit">
				Quando o foco está num campo de texto e pressiona Enter, o navegador
				tenta enviar o formulário. Por isso tratar <Code>submit</Code> cobre
				mais casos do que tratar um click.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>Capturar dados com FormData</SectionTitle>
			<p className="mb-4">
				Poderia ler cada campo com o seu próprio <Code>querySelector</Code>, mas
				isso não escala. <Code>FormData</Code> é uma API do navegador que junta
				todos os campos do formulário em pares chave/valor usando o atributo{" "}
				<Code>name</Code> de cada controlo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie a instância">
					Dentro do handler, faça{" "}
					<Code>const dados = new FormData(formulario)</Code>. Passa-lhe o
					formulário completo.
				</Step>
				<Step number={2} title="Leia um campo pontual">
					<Code>dados.get('nome')</Code> devolve o valor do campo cujo{" "}
					<Code>name</Code> é <Code>nome</Code>. Se não existir, devolve{" "}
					<Code>null</Code>.
				</Step>
				<Step number={3} title="Pergunte se existe">
					<Code>dados.has('password')</Code> responde <Code>true</Code> ou{" "}
					<Code>false</Code>. Serve para confirmar que um campo está presente.
				</Step>
				<Step number={4} title="Converta para objeto quando for útil">
					<Code>Object.fromEntries(dados)</Code> monta um objeto simples com
					todas as chaves e valores. É cómodo para inspecionar ou enviar.
				</Step>
				<Step number={5} title="Itere quando precisar de todas as chaves">
					Com <Code>for (const [chave, valor] of dados.entries())</Code> pode
					percorrer cada par e mostrá-lo ou validá-lo.
				</Step>
			</ol>
			<Subhead>Demo: ler campos com get e has</Subhead>
			<p className="mb-4">
				Aqui usamos <Code>get()</Code> para ler nome e email, e{" "}
				<Code>has()</Code> para verificar se existe <Code>password</Code> e um
				campo inventado.
			</p>
			<LivePreview
				label="Pré-visualização · FormData.get e FormData.has"
				height={290}
				html={demoGetHtml}
				css={demoGetCss}
				js={demoGetJs}
			/>
			<CodeTabs
				html={demoGetHtml}
				css={demoGetCss}
				js={demoGetJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="A chave é o name">
				Se um campo não tiver <Code>name</Code>, o <Code>FormData</Code>{" "}
				ignora-o. Antes de depurar JavaScript, confirme que cada controlo tem o
				seu <Code>name</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Acesso a campos específicos</SectionTitle>
			<p className="mb-4">
				<Code>FormData</Code> é ótimo para recolher tudo de uma vez, mas às
				vezes precisa de ler um campo pontual para tomar uma decisão. Aí vai
				direto ao elemento e usa a propriedade correta segundo o tipo de
				controlo.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Texto, email, password: .value">
					A propriedade <Code>value</Code> dá-lhe o conteúdo atual do campo como
					string.
				</Step>
				<Step number={2} title="Checkbox: .checked">
					Para uma caixa de seleção não importa o valor, importa se está
					marcada. <Code>checked</Code> devolve <Code>true</Code> ou{" "}
					<Code>false</Code>.
				</Step>
				<Step number={3} title="Select: .value">
					Num <Code>&lt;select&gt;</Code>, <Code>value</Code> dá-lhe o{" "}
					<Code>value</Code> do <Code>&lt;option&gt;</Code> escolhido.
				</Step>
				<Step number={4} title="Combine com validações simples">
					Pode ler <Code>checked</Code>, parar o envio com <Code>return</Code> e
					mostrar uma mensagem clara no ecrã.
				</Step>
				<Step number={5} title="Mostre o resultado na interface">
					Em vez de depender da consola, escreva a saída num elemento com classe{" "}
					<Code>salida</Code> para que a pessoa veja o resultado.
				</Step>
			</ol>
			<Subhead>Demo: ler value e checked antes de enviar</Subhead>
			<p className="mb-4">
				Este exemplo lê o nome por <Code>id</Code>, verifica a caixa de termos e
				só mostra a mensagem de sucesso se a caixa estiver marcada.
			</p>
			<LivePreview
				label="Pré-visualização · value e checked"
				height={260}
				html={demoValueHtml}
				css={demoValueCss}
				js={demoValueJs}
			/>
			<CodeTabs
				html={demoValueHtml}
				css={demoValueCss}
				js={demoValueJs}
				defaultTab="js"
			/>
			<Callout variant="warning" title="Não confunda value com checked">
				Uma checkbox pode sempre ter <Code>value</Code>, mesmo desmarcada. A
				pergunta correta para uma caixa de seleção é <Code>checked</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>O que usar em cada caso</SectionTitle>
			<p className="mb-4">
				Não há uma única ferramenta: escolha segundo o que precisa de fazer.
				Esta tabela serve como referência rápida quando estiver a montar um
				formulário.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Ferramenta</th>
							<th className={tableHead}>O que devolve / faz</th>
							<th className={tableHead}>Quando convém</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>event.preventDefault()</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Cancela o recarregamento por defeito
							</td>
							<td className="px-4 py-3 align-top">
								Sempre que tratar o envio com JS
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>new FormData(form)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Coleção chave/valor por <Code>name</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Capturar todo o formulário de uma vez
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>dados.get('campo')</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Valor de um campo ou <Code>null</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Ler um dado pontual por nome
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>dados.has('campo')</Code>
							</td>
							<td className="px-4 py-3 align-top">
								<Code>true</Code> / <Code>false</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Confirmar que o campo existe
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>Object.fromEntries(dados)</Code>
							</td>
							<td className="px-4 py-3 align-top">
								Objeto simples com todos os campos
							</td>
							<td className="px-4 py-3 align-top">
								Inspecionar ou preparar um envio
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>input.value</Code> / <Code>input.checked</Code>
							</td>
							<td className="px-4 py-3 align-top">Estado atual do controlo</td>
							<td className="px-4 py-3 align-top">
								Validar ou decidir antes de enviar
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Muitos campos? Use FormData">
					Se precisa de todos os dados, criar <Code>FormData</Code> é mais claro
					do que ler campo a campo.
				</Step>
				<Step number={2} title="Uma decisão pontual? Use o elemento">
					Para ativar um botão ou travar o envio por uma caixa, ler{" "}
					<Code>checked</Code> diretamente é o mais simples.
				</Step>
				<Step number={3} title="Vai enviar para um serviço? Monte um objeto">
					Converta com <Code>Object.fromEntries</Code> e já tem uma estrutura
					fácil de rever e reutilizar.
				</Step>
			</ol>
			<Callout
				variant="tip"
				title="Primeiro capture, depois valide, depois envie"
			>
				Esta ordem evita dores de cabeça: primeiro confirma que lê bem os dados,
				depois acrescenta regras e só no fim pensa no envio real.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				Tarefa: Formulário de Registo Básico
			</SectionTitle>
			<p className="mb-4">
				Vamos construir um formulário de registo e capturar todos os seus dados
				usando <code>FormData</code>.
			</p>
			<p>
				1. Crie um ficheiro HTML com um formulário que inclua os seguintes
				campos.{" "}
				<strong>
					Não se esqueça do `label` para cada campo e dos atributos `id` e
					`name`.
				</strong>
			</p>
			<ul className="list-disc list-inside space-y-2 pl-4 mb-4">
				<li>
					Nome Completo (<code>type="text"</code>,{" "}
					<code>name="nomeCompleto"</code>)
				</li>
				<li>
					Correio Eletrónico (<code>type="email"</code>,{" "}
					<code>name="email"</code>)
				</li>
				<li>
					Palavra-passe (<code>type="password"</code>,{" "}
					<code>name="password"</code>)
				</li>
				<li>
					País (um <code>&lt;select&gt;</code> com pelo menos 3 opções,{" "}
					<code>name="pais"</code>)
				</li>
				<li>
					Caixa para "Aceito os termos e condições" (
					<code>type="checkbox"</code>, <code>name="aceitaTermos"</code>)
				</li>
				<li>Um botão de submissão.</li>
			</ul>
			<p>2. No seu script de JavaScript:</p>
			<ol className="list-decimal list-inside space-y-2 pl-4 mb-4">
				<li>Selecione o formulário.</li>
				<li>
					Adicione um ouvinte para o evento <code>submit</code>.
				</li>
				<li>Dentro do ouvinte, previna o comportamento padrão.</li>
				<li>
					Crie uma instância de <code>FormData</code> a partir do formulário.
				</li>
				<li>
					Use um ciclo <code>for...of</code> para percorrer os dados e
					mostrá-los na consola.
				</li>
				<li>
					<strong>Desafio (Opcional):</strong> Antes de criar o{" "}
					<code>FormData</code>, aceda diretamente à caixa de termos e
					condições. Se não estiver marcada (<code>.checked</code> é{" "}
					<code>false</code>), mostre um <code>alert</code> que diga "Deve
					aceitar os termos e condições" e pare a execução da função (com{" "}
					<code>return;</code>).
				</li>
			</ol>
		</section>
	</div>
);

export default Lecture35Pt;
