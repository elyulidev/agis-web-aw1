import { Globe, Send, ShieldAlert } from "lucide-react";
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

const baseCss = `label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #374151;
}
input, textarea {
  width: 100%;
  margin-bottom: 8px;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
  font-size: 0.85rem;
  background-color: #ffffff;
}
button {
  border: 0;
  border-radius: 8px;
  background-color: #2563eb;
  color: #ffffff;
  padding: 8px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
.grupo {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background-color: #f9fafb;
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

const demoFormDataCss = baseCss;

const demoFormDataHtml = `<form id="form-contacto" class="grupo">
  <label for="nombre">Nome</label>
  <input id="nombre" name="nombre" type="text" value="Ana" />
  <label for="email">Email</label>
  <input id="email" name="email" type="email" value="ana@exemplo.com" />
  <label for="mensaje">Mensagem</label>
  <textarea id="mensaje" name="mensaje" rows="2">Olá, quero mais informações.</textarea>
  <button id="ver-body" type="button">Ver body</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoFormDataJs = `const form = document.querySelector('#form-contacto');
const formObject = {
  entries: () => {
    const pares = [];
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name) pares.push([campo.name, campo.value]);
    });
    return pares[Symbol.iterator]();
  },
  forEach: (fn) => {
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name) fn(campo.value, campo.name);
    });
  },
  get: (clave) => {
    let valor = null;
    form.querySelectorAll('input, textarea').forEach((campo) => {
      if (campo.name === clave) valor = campo.value;
    });
    return valor;
  }
};
const salida = document.querySelector('#salida');

const mostrarBody = () => {
  const formData = new FormData(form);
  const objeto = Object.fromEntries(formData);
  salida.textContent = 'Campos do FormData:' + '\\n' + JSON.stringify(objeto);
};

document.querySelector('#ver-body').addEventListener('click', mostrarBody);

mostrarBody();`;

const demoFetchCss = baseCss;

const demoFetchHtml = `<div class="grupo">
  <p style="margin:0 0 8px;font-size:0.85rem;">Teste uma URL de sucesso e uma que contém "fallo".</p>
  <button id="probar" type="button">Testar envio</button>
</div>
<pre id="salida" class="salida"></pre>`;

const demoFetchJs = `const fetch = (url) => {
  const ok = String(url).indexOf('fallo') === -1;
  const response = {
    ok: ok,
    status: ok ? 200 : 400,
    json: () => {
      const data = ok ? { ok: true, mensaje: 'Recibido' } : { ok: false, mensaje: 'Error' };
      return { then: (fn) => fn(data) };
    }
  };
  return { then: (fn) => fn(response) };
};

const salida = document.querySelector('#salida');

const pedir = (url) => {
  fetch(url).then((response) => {
    const linea = 'url: ' + url + '\\n' + 'ok: ' + response.ok + ' | status: ' + response.status;
    salida.textContent = salida.textContent + linea + '\\n';
  });
};

const probar = () => {
  salida.textContent = '';
  pedir('https://formspree.io/f/meu-formulario');
  pedir('https://formspree.io/f/fallo-demo');
};

document.querySelector('#probar').addEventListener('click', probar);

probar();`;

const demoSubmitCss = baseCss;

const demoSubmitHtml = `<form id="contact-form" class="grupo">
  <label for="email">O seu email</label>
  <input id="email" name="email" type="email" value="ana@exemplo.com" required />
  <label for="mensaje">Mensagem</label>
  <textarea id="mensaje" name="mensaje" rows="2" required>Olá a partir do formulário.</textarea>
  <p style="margin:0 0 8px;font-size:0.75rem;color:#6b7280;">Dica: escreva "fallo" no email para ver o erro.</p>
  <button type="submit">Enviar</button>
</form>
<pre id="salida" class="salida"></pre>`;

const demoSubmitJs = `const fetch = (url) => {
  const ok = String(url).indexOf('fallo') === -1;
  const response = {
    ok: ok,
    status: ok ? 200 : 400,
    json: () => {
      const data = ok ? { ok: true, mensaje: 'Recibido' } : { ok: false, mensaje: 'Error' };
      return { then: (fn) => fn(data) };
    }
  };
  return { then: (fn) => fn(response) };
};

const form = document.querySelector('#contact-form');
const salida = document.querySelector('#salida');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const email = String(data.get('email') || '');
  const endpoint = email.indexOf('fallo') > -1 ? 'https://formspree.io/f/fallo' : 'https://formspree.io/f/meu-formulario';
  salida.textContent = 'A enviar...';

  fetch(endpoint).then((response) => {
    if (response.ok) {
      salida.textContent = 'Obrigado pela sua mensagem!';
      form.reset();
    } else {
      salida.textContent = 'Oops! Houve um problema ao enviar o seu formulário.';
    }
  });
});

salida.textContent = 'Preencha o formulário e pressione Enviar.';`;

const Lecture37Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				O que é uma API e por que o seu formulário precisa dela?
			</SectionTitle>
			<p className="mb-4">
				Os seus formulários já capturam e validam dados. O passo seguinte é
				enviá-los para algum lugar: um serviço de correio, uma base de dados ou
				uma aplicação. É aqui que entra uma <strong>API</strong> (Interface de
				Programação de Aplicações): um ponto de contacto que recebe um pedido e
				devolve uma resposta.
			</p>
			<p className="mb-4">
				A ideia é simples: a sua página (front-end) não entra diretamente no
				servidor. Envia uma mensagem com dados para um URL, e o serviço responde
				se recebeu bem ou se houve um problema. Essa conversa é o contrato que
				vamos praticar.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<Globe className="h-5 w-5" aria-hidden />}
					title="API"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Um URL com regras claras: que dados aceita, como os recebe e que
					resposta devolve.
				</ConceptCard>
				<ConceptCard
					icon={<Send className="h-5 w-5" aria-hidden />}
					title="Request"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					O pedido que sai do seu formulário. Leva método, endereço e um body
					com os dados.
				</ConceptCard>
				<ConceptCard
					icon={<ShieldAlert className="h-5 w-5" aria-hidden />}
					title="Response"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					A resposta do serviço. A sua interface decide o que mostrar consoante
					correu bem ou mal.
				</ConceptCard>
			</div>
			<Subhead>O contrato em quatro partes</Subhead>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Endpoint">
					É o URL do serviço. No Formspree parece-se com{" "}
					<Code>https://formspree.io/f/xxxxxxx</Code>.
				</Step>
				<Step number={2} title="Método">
					Para enviar dados de um formulário usa-se <Code>POST</Code>. Está a
					pedir ao serviço que receba algo novo.
				</Step>
				<Step number={3} title="Body">
					É o conteúdo do pedido. Aqui vão os campos do formulário, por exemplo
					dentro de um <Code>FormData</Code>.
				</Step>
				<Step number={4} title="Estado">
					A resposta indica se correu bem (<Code>ok</Code>, status 200) ou se
					houve um problema (por exemplo 400). A sua UI tem de reagir a ambos os
					casos.
				</Step>
			</ol>
			<Callout variant="info" title="Front-end e serviço">
				O front-end monta o pedido e mostra o resultado. O serviço recebe,
				processa e responde. Separar estes papéis permite mudar um sem
				reescrever o outro.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>
				<Code>FormData</Code>: o pacote pronto para enviar
			</SectionTitle>
			<p className="mb-4">
				Antes de enviar, precisa de empacotar os dados. O <Code>FormData</Code>{" "}
				lê os campos de um formulário usando os seus atributos <Code>name</Code>{" "}
				e deixa-os prontos para viajar no body do pedido.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Crie o objeto">
					<Code>const formData = new FormData(form)</Code> pega no formulário e
					recolhe os seus campos.
				</Step>
				<Step number={2} title="Os name são a chave">
					Cada campo viaja com o seu <Code>name</Code>. Se um input não tiver{" "}
					<Code>name</Code>, não entra no pacote.
				</Step>
				<Step number={3} title="Inspecione o conteúdo">
					Com <Code>Object.fromEntries(formData)</Code> pode ver um objeto
					simples e confirmar o que vai ser enviado.
				</Step>
				<Step number={4} title="O body viaja à parte">
					O body não é o URL. O URL diz para onde vai o pedido; o body leva os
					dados.
				</Step>
			</ol>
			<Subhead>Demonstração: ver o body antes de enviar</Subhead>
			<p className="mb-4">
				Esta demonstração monta o <Code>FormData</Code> e mostra o seu conteúdo
				na saída. Assim confirma o pacote antes de tocar em qualquer serviço.
			</p>
			<LivePreview
				label="Pré-visualização · FormData e Object.fromEntries"
				height={320}
				html={demoFormDataHtml}
				css={demoFormDataCss}
				js={demoFormDataJs}
			/>
			<CodeTabs
				html={demoFormDataHtml}
				css={demoFormDataCss}
				js={demoFormDataJs}
				defaultTab="js"
			/>
			<Callout variant="tip" title="Olhar antes de enviar">
				Quando algo falha, a primeira verificação é ver que dados está a enviar.
				Um <Code>name</Code> mal escrito ou um campo vazio deteta-se aqui.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				<Code>fetch</Code> ao nível do contrato: enviar e ler a resposta
			</SectionTitle>
			<p className="mb-4">
				O <Code>fetch</Code> é a ferramenta do navegador para fazer o pedido.
				Aqui usamos como uma caixa negra: dá-lhe um URL e opções, e depois lê a
				resposta. A mecânica completa de Promises e <Code>async/await</Code> vai
				ver nas conferências 39-42 do módulo 10.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Diga para onde e como">
					Passa o URL do endpoint e um objeto com <Code>method: 'POST'</Code> e{" "}
					<Code>body</Code>.
				</Step>
				<Step number={2} title="Receba a resposta">
					Usamos <Code>.then(response =&gt; ...)</Code> como ferramenta opaca:
					"quando chegar a resposta, execute isto". Não precisa de entender
					Promises agora.
				</Step>
				<Step number={3} title="Verifique ok e status">
					<Code>response.ok</Code> e <Code>response.status</Code> dizem-lhe se o
					serviço aceitou o pedido.
				</Step>
				<Step number={4} title="Decida o que mostrar">
					O código de UI mostra sucesso ou erro. A resposta manda; a interface
					traduz.
				</Step>
			</ol>
			<Subhead>Demonstração: resposta de sucesso e resposta com erro</Subhead>
			<p className="mb-4">
				A demonstração faz dois pedidos a um serviço simulado. O URL com{" "}
				<Code>fallo</Code> devolve erro para ver os dois caminhos.
			</p>
			<LivePreview
				label="Pré-visualização · ok e status com um serviço simulado"
				height={260}
				html={demoFetchHtml}
				css={demoFetchCss}
				js={demoFetchJs}
			/>
			<CodeTabs
				html={demoFetchHtml}
				css={demoFetchCss}
				js={demoFetchJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="Pré-visualização sem rede: serviço simulado"
			>
				Não há endpoint real nem rede nesta pré-visualização. O{" "}
				<Code>fetch</Code> da demonstração está definido dentro do próprio
				JavaScript e responde de forma determinística (um URL com{" "}
				<Code>fallo</Code> devolve erro). Num projeto real usa o seu endpoint do
				Formspree e o <Code>fetch</Code> do navegador.
			</Callout>
			<Callout variant="info" title="Limite desta conferência">
				Aqui só vemos o contrato: enviar dados e reagir ao resultado. Não vamos
				estudar Promises, <Code>async/await</Code> nem a API completa de{" "}
				<Code>fetch</Code>; isso chega nas conferências 39-42 do módulo 10.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>Ligar o submit ao serviço</SectionTitle>
			<p className="mb-4">
				Agora juntamos tudo: ouve o <Code>submit</Code>, trava o envio por
				defeito, monta o <Code>FormData</Code> e chama o serviço. Conforme a
				resposta, mostra uma mensagem e decide se limpa o formulário.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Ouça o submit">
					O evento correto é <Code>submit</Code> do formulário, não o clique do
					botão.
				</Step>
				<Step number={2} title="Trave o envio por defeito">
					<Code>event.preventDefault()</Code> evita o recarregamento e deixa-o
					controlar o envio com JavaScript.
				</Step>
				<Step number={3} title="Monte e envie o body">
					Cria o <Code>FormData</Code> e passa-o como <Code>body</Code> na opção
					do pedido.
				</Step>
				<Step number={4} title="Mostre sucesso ou erro">
					Se <Code>response.ok</Code> for verdadeiro, mostra uma mensagem e pode
					limpar com <Code>form.reset()</Code>. Se não, mostra um erro e deixa
					os dados para que a pessoa possa tentar de novo.
				</Step>
			</ol>
			<Subhead>Demonstração: formulário ligado a um serviço simulado</Subhead>
			<p className="mb-4">
				Teste o envio normal e também escreva <Code>fallo</Code> no email para
				forçar a resposta de erro.
			</p>
			<LivePreview
				label="Pré-visualização · submit, envio e mensagem de estado"
				height={360}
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
			<Callout variant="tip" title="A mensagem vai na UI">
				Não deixe o utilizador sem resposta. Um texto de estado visível vale
				mais do que um <Code>console.log</Code> que ninguém vê.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Segurança e boas práticas</SectionTitle>
			<p className="mb-4">
				Ligar um formulário a um serviço também implica decidir que dados expõe.
				O front-end é público: tudo o que escreve no navegador pode ser lido por
				quem visita a página.
			</p>
			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Dado ou prática</th>
							<th className={tableHead}>Vai no front-end?</th>
							<th className={tableHead}>Porquê</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								Endpoint público do Formspree
							</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">
								É o URL pensado para receber o formulário.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								Campos que a pessoa preenche
							</td>
							<td className="px-4 py-3 align-top">Sim</td>
							<td className="px-4 py-3 align-top">
								São os dados que o utilizador decide enviar.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								API key privada ou token secreto
							</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">
								Qualquer pessoa poderia copiá-la e usar o seu serviço.
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								Palavra-passe de base de dados
							</td>
							<td className="px-4 py-3 align-top">Não</td>
							<td className="px-4 py-3 align-top">
								Exporia dados e permissões que nunca devem ser públicos.
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Nunca ponha segredos no front-end">
					Chaves privadas, tokens e palavras-passe não vão em HTML, JS nem no
					repositório público.
				</Step>
				<Step number={2} title="Use endpoints pensados para o cliente">
					O Formspree dá-lhe um URL público para formulários. Esse é o tipo de
					endpoint que pode viver no front.
				</Step>
				<Step number={3} title="Valide e avise">
					A validação do cliente melhora a experiência, mas o serviço também
					deve validar. E a sua UI deve sempre mostrar o resultado.
				</Step>
			</ol>
			<Callout variant="warning" title="Regra de ouro">
				Se um dado dá acesso a uma conta, a uma base de dados ou a cobranças,
				não o ponha no front-end. O navegador é um lugar público.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				📝 Tarefa: Conecte o seu Formulário de Contato
			</SectionTitle>
			<p className="mb-4">
				É hora de fazer o seu formulário de contato funcionar de verdade.
			</p>
			<ol className="list-decimal list-inside space-y-2 pl-4 mb-4">
				<li>
					Se ainda não o fez, vá ao <strong>Formspree</strong>, registe-se e
					crie um novo endpoint para o seu formulário.
				</li>
				<li>Pegue no formulário de contato que criou em lições anteriores.</li>
				<li>
					Implemente o script de JavaScript que vimos no exemplo. Certifique-se
					de:
					<ul className="list-disc list-inside space-y-1 pl-6 my-2">
						<li>
							Selecionar o formulário e um elemento para mostrar o estado.
						</li>
						<li>
							Adicionar o ouvinte para o evento <Code>submit</Code>.
						</li>
						<li>Prevenir o comportamento padrão.</li>
						<li>
							Usar <Code>fetch</Code> para enviar os dados para{" "}
							<strong>o seu URL do Formspree</strong>.
						</li>
						<li>
							Lidar com a resposta para mostrar uma mensagem de sucesso ou erro
							ao utilizador no elemento de estado.
						</li>
						<li>
							Se o envio for bem-sucedido, limpe os campos do formulário com o
							método <Code>.reset()</Code>.
						</li>
					</ul>
				</li>
				<li>
					Teste o seu formulário. Preencha-o e envie-o. Deverá receber um e-mail
					com os dados que introduziu.
				</li>
			</ol>
		</section>
	</div>
);

export default Lecture37Pt;
