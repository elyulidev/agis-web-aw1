import { Code2, Palette, ShieldCheck } from "lucide-react";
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
  padding: 7px 12px;
  font-size: 0.8rem;
  cursor: pointer;
}
label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}
input {
  display: block;
  width: 100%;
  margin-bottom: 4px;
  padding: 7px 9px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.85rem;
}
.campo-valido {
  border-color: #16a34a;
}
.campo-invalido {
  border-color: #dc2626;
}
.error {
  min-height: 1em;
  margin: 0 0 8px;
  font-size: 0.7rem;
  color: #dc2626;
}
.salida {
  margin: 8px 0 0;
  padding: 8px;
  border-radius: 8px;
  background-color: #111827;
  color: #e5e7eb;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  line-height: 1.6;
  white-space: pre-wrap;
}`;

const atributosHtml = `<form>
  <label for="utilizador">Nome de utilizador (mín. 5 caracteres)</label>
  <input id="utilizador" type="text" required minlength="5" />

  <label for="correio">Correio eletrónico</label>
  <input id="correio" type="email" required />

  <label for="codigo">Código Postal (5 dígitos)</label>
  <input id="codigo" type="text" required pattern="[0-9]{5}" />

  <button type="submit">Enviar</button>
</form>`;

const pseudoCss = `input:valid {
  border-color: #16a34a;
}

input:invalid {
  border-color: #dc2626;
}

input:focus {
  outline: 2px solid #2563eb;
}`;

const demoCorreoHtml = `<label for="correo-demo">Correio eletrónico</label>
<input id="correo-demo" type="email" placeholder="nome@exemplo.com" />
<pre id="salida-correo" class="salida"></pre>`;

const demoCorreoJs = `const campo = document.querySelector('#correo-demo');
const salida = document.querySelector('#salida-correo');
const formatoCorreo = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

const validar = () => {
  const valor = campo.value.trim();
  const valido = formatoCorreo.test(valor);

  campo.classList.toggle('campo-valido', valido);
  campo.classList.toggle('campo-invalido', !valido);

  salida.textContent =
    'valor: ' + valor + '\\n' +
    'formato de correio: ' + (valido ? 'sim' : 'não') + '\\n' +
    'mensagem: ' +
      (valido
        ? 'Pronto, o correio tem um formato válido.'
        : 'Escreva um correio como nome@exemplo.com.');
};

campo.addEventListener('input', validar);
validar();`;

const demoClaveHtml = `<label for="clave-demo">Palavra-passe</label>
<input id="clave-demo" type="password" placeholder="Mínimo 8 caracteres e um número" />
<pre id="salida-clave" class="salida"></pre>`;

const demoClaveJs = `const campo = document.querySelector('#clave-demo');
const salida = document.querySelector('#salida-clave');

const validar = () => {
  const valor = campo.value;
  const suficiente = valor.length >= 8;
  const conNumero = /\\d/.test(valor);
  const valido = suficiente && conNumero;

  campo.classList.toggle('campo-valido', valido);
  campo.classList.toggle('campo-invalido', !valido);

  const avisos = [];
  if (!suficiente) avisos.push('Use pelo menos 8 caracteres.');
  if (!conNumero) avisos.push('Inclua pelo menos um número.');

  salida.textContent =
    'caracteres: ' + valor.length + '\\n' +
    'comprimento >= 8: ' + (suficiente ? 'sim' : 'não') + '\\n' +
    'tem número: ' + (conNumero ? 'sim' : 'não') + '\\n' +
    'mensagem: ' + (valido ? 'Palavra-passe válida.' : avisos.join(' '));
};

campo.addEventListener('input', validar);
validar();`;

const demoRegistroHtml = `<form id="registro">
  <label for="nome">Nome</label>
  <input id="nome" type="text" name="nome" />
  <p id="erro-nome" class="error"></p>

  <label for="correo-registro">Correio eletrónico</label>
  <input id="correo-registro" type="email" name="correio" />
  <p id="erro-correio" class="error"></p>

  <label for="clave-registro">Palavra-passe</label>
  <input id="clave-registro" type="password" name="palavra" />
  <p id="erro-palavra" class="error"></p>

  <label for="confirmar-clave">Confirmar palavra-passe</label>
  <input id="confirmar-clave" type="password" name="confirmar" />
  <p id="erro-confirmar" class="error"></p>

  <button type="submit">Registar-me</button>
</form>
<pre id="salida-registro" class="salida"></pre>`;

const demoRegistroJs = `const form = document.querySelector('#registro');
const salida = document.querySelector('#salida-registro');

const campos = {
  nome: document.querySelector('#nome'),
  correio: document.querySelector('#correo-registro'),
  palavra: document.querySelector('#clave-registro'),
  confirmar: document.querySelector('#confirmar-clave')
};

const avisos = {
  nome: document.querySelector('#erro-nome'),
  correio: document.querySelector('#erro-correio'),
  palavra: document.querySelector('#erro-palavra'),
  confirmar: document.querySelector('#erro-confirmar')
};

const formatoCorreo = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

const revisar = (detido) => {
  const erros = [];

  const marcar = (nome, valido, mensagem) => {
    campos[nome].classList.toggle('campo-valido', valido);
    campos[nome].classList.toggle('campo-invalido', !valido);
    avisos[nome].textContent = valido ? 'Pronto.' : mensagem;
    if (!valido) erros.push(nome + ': ' + mensagem);
  };

  const nome = campos.nome.value.trim();
  marcar('nome', nome.length >= 2, 'Escreva pelo menos 2 caracteres.');

  const correio = campos.correio.value.trim();
  marcar('correio', formatoCorreo.test(correio), 'Use um correio como nome@exemplo.com.');

  const palavra = campos.palavra.value;
  marcar('palavra', palavra.length >= 8 && /\\d/.test(palavra), 'Mínimo 8 caracteres e um número.');

  const confirmar = campos.confirmar.value;
  marcar('confirmar', confirmar.length > 0 && confirmar === palavra, 'As palavras-passe devem coincidir.');

  salida.textContent =
    'estado: ' + (detido ? 'envio interrompido' : 'revisão inicial') + '\\n' +
    'erros: ' + (erros.length ? erros.join(' | ') : 'nenhum') + '\\n' +
    'resultado: ' +
      (erros.length ? 'Corrija os campos assinalados.' : 'Formulário pronto para enviar.');
};

form.addEventListener('submit', function (event) {
  event.preventDefault();
  revisar(true);
});

revisar(false);`;

const Lecture36Pt = () => (
	<div className="space-y-8">
		<section>
			<SectionTitle index={1}>
				A primeira linha de defesa: validar no cliente
			</SectionTitle>
			<p className="mb-4">
				Validar um formulário é verificar se os dados escritos pelo utilizador
				estão completos e têm o formato esperado antes de os processar. Feita no
				navegador, a verificação acontece sem esperar pelo servidor e o feedback
				chega no momento em que o utilizador escreve.
			</p>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<ConceptCard
					icon={<ShieldCheck className="h-5 w-5" aria-hidden />}
					title="HTML5"
					iconClassName="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
				>
					Atributos como <Code>required</Code>, <Code>minlength</Code> e{" "}
					<Code>pattern</Code> ativam regras do navegador sem escrever código.
				</ConceptCard>
				<ConceptCard
					icon={<Palette className="h-5 w-5" aria-hidden />}
					title="CSS"
					iconClassName="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
				>
					As pseudo-classes <Code>:valid</Code> e <Code>:invalid</Code> pintam o
					estado do campo com uma borda verde ou vermelha.
				</ConceptCard>
				<ConceptCard
					icon={<Code2 className="h-5 w-5" aria-hidden />}
					title="JavaScript"
					iconClassName="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
				>
					As suas próprias regras: comparar palavras-passe e escrever mensagens
					que se entendam com <Code>textContent</Code>.
				</ConceptCard>
			</div>
			<ol className="mt-6 flex flex-col gap-3">
				<Step number={1} title="Verificar antes de enviar">
					O navegador pode impedir um envio vazio ou com formato incorreto antes
					de o servidor perder tempo com esses dados.
				</Step>
				<Step number={2} title="Mostrar o erro perto do campo">
					Uma mensagem junto ao campo errado lê-se e corrige-se muito mais
					depressa do que um aviso genérico no fim do formulário.
				</Step>
				<Step number={3} title="Escolher a camada conforme a regra">
					Use HTML5 para o padrão, CSS para o estado visual e JavaScript para o
					que o navegador não sabe comparar por conta própria.
				</Step>
			</ol>
			<Callout variant="warning" title="Feedback não é segurança">
				A validação no cliente ajuda a experiência do utilizador,{" "}
				<strong>não é uma medida de segurança</strong>. Qualquer pessoa pode
				abrir as ferramentas do navegador e contorná-la. As mesmas regras{" "}
				<strong>sempre</strong> devem ser repetidas no servidor.
			</Callout>
		</section>

		<section>
			<SectionTitle index={2}>Atributos HTML5 e feedback com CSS</SectionTitle>
			<p className="mb-4">
				Antes de escrever JavaScript, aproveite o que o navegador já sabe fazer.
				Estes quatro atributos cobrem a maior parte dos formulários simples.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="required">
					O campo não pode ficar vazio. É a verificação mais barata e cobre
					nome, email e palavra-passe.
				</Step>
				<Step number={2} title="minlength">
					Define o número mínimo de caracteres. Para uma palavra-passe,{" "}
					<Code>minlength=&quot;8&quot;</Code> descreve a regra no próprio HTML.
				</Step>
				<Step number={3} title="type=&quot;email&quot;">
					Além de desenhar um teclado adequado em telemóvel, o navegador
					verifica se o valor tem forma de correio eletrónico.
				</Step>
				<Step number={4} title="pattern">
					Recebe uma expressão regular. Por exemplo,{" "}
					<Code>{'pattern="[0-9]{5}"'}</Code> exige exatamente cinco dígitos num
					código postal.
				</Step>
			</ol>

			<Subhead>Atributos que o navegador entende</Subhead>
			<p className="mb-4">
				Os atributos vão na etiqueta <Code>&lt;input&gt;</Code>. Não é preciso
				nenhum <Code>&lt;script&gt;</Code> para que o navegador os aplique.
			</p>
			<CodeTabs html={atributosHtml} defaultTab="html" />

			<Subhead>Feedback visual com pseudo-classes</Subhead>
			<p className="mb-4">
				O mesmo estado que o navegador verifica pode ser usado em CSS.{" "}
				<Code>:valid</Code> e <Code>:invalid</Code> selecionam o campo conforme
				a verificação; <Code>:focus</Code> indica onde está o cursor.
			</p>
			<CodeTabs css={pseudoCss} defaultTab="css" />

			<div className="my-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
				<table className="min-w-full divide-y-2 divide-gray-200 bg-white text-sm dark:divide-gray-700 dark:bg-gray-900">
					<thead>
						<tr>
							<th className={tableHead}>Camada</th>
							<th className={tableHead}>Onde corre</th>
							<th className={tableHead}>Aporta</th>
							<th className={tableHead}>Limite</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 dark:divide-gray-700">
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>HTML5</Code>
							</td>
							<td className="px-4 py-3 align-top">No navegador, sem código</td>
							<td className="px-4 py-3 align-top">Regras padrão de formato</td>
							<td className="px-4 py-3 align-top">
								O texto do erro depende do navegador
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>CSS</Code>
							</td>
							<td className="px-4 py-3 align-top">No navegador, com estilos</td>
							<td className="px-4 py-3 align-top">Estado visual imediato</td>
							<td className="px-4 py-3 align-top">
								Pinta, mas não explica o que falhou
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 align-top">
								<Code>JavaScript</Code>
							</td>
							<td className="px-4 py-3 align-top">No seu próprio código</td>
							<td className="px-4 py-3 align-top">
								Regras próprias e mensagens legíveis
							</td>
							<td className="px-4 py-3 align-top">
								Não substitui a validação do servidor
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Callout
				variant="info"
				title="Por que as duas primeiras camadas são snippets"
			>
				A validação nativa e as pseudo-classes não podem correr nesta vista
				prévia: por isso aparecem como blocos de código. As demonstrações
				seguintes usam JavaScript simples sobre <Code>input.value</Code>, com o
				resultado escrito num elemento <Code>.salida</Code>.
			</Callout>
		</section>

		<section>
			<SectionTitle index={3}>
				Demo: validar o formato do correio com uma regex
			</SectionTitle>
			<p className="mb-4">
				A verificação de formato mais comum é um correio eletrónico. Fazemos
				isso lendo <Code>input.value</Code> e aplicando uma expressão regular
				simples.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Ouvir o evento input">
					<Code>addEventListener(&quot;input&quot;, validar)</Code> executa a
					verificação a cada tecla, não só ao enviar.
				</Step>
				<Step number={2} title="Testar com uma regex curta">
					<Code>/^[^\s@]+@[^\s@]+\.[^\s@]+$/</Code> exige algo antes da arroba,
					a arroba e um domínio com ponto.
				</Step>
				<Step number={3} title="Escrever o resultado">
					<Code>classList.toggle</Code> muda a borda e <Code>textContent</Code>{" "}
					imprime o valor verificado e a mensagem.
				</Step>
			</ol>

			<Subhead>Demo: correio válido ou correio a corrigir</Subhead>
			<p className="mb-4">
				Experimente com <Code>ola@exemplo.com</Code> e depois com qualquer texto
				sem arroba. A saída mostra sempre o valor que foi verificado.
			</p>
			<LivePreview
				label="Vista prévia · regex de correio sobre input.value"
				height={170}
				html={demoCorreoHtml}
				css={baseCss}
				js={demoCorreoJs}
			/>
			<CodeTabs
				html={demoCorreoHtml}
				css={baseCss}
				js={demoCorreoJs}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="Uma regex de formato não é toda a especificação"
			>
				Esta expressão resolve o uso quotidiano e produz uma mensagem clara. Um
				correio com casos raros pode passar ou falhar: quando a exatidão
				importa, a verificação definitiva vive no servidor.
			</Callout>
		</section>

		<section>
			<SectionTitle index={4}>
				Demo: comprimento e números na palavra-passe
			</SectionTitle>
			<p className="mb-4">
				Uma palavra-passe costuma ter várias regras ao mesmo tempo. Em vez de
				uma única mensagem de &quot;inválida&quot;, dizemos qual condição falta.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Medir o comprimento">
					<Code>valor.length &gt;= 8</Code> é a primeira condição. O número
					aparece na saída para que se veja a mudança.
				</Step>
				<Step number={2} title="Procurar um dígito">
					<Code>/\d/.test(valor)</Code> responde se existe pelo menos um número
					no texto escrito.
				</Step>
				<Step number={3} title="Juntar os avisos">
					Um array de mensagens vira texto com{" "}
					<Code>avisos.join(&quot; &quot;)</Code>. Se as duas regras passarem, a
					mensagem é de sucesso.
				</Step>
			</ol>

			<Subhead>Demo: duas regras, dois avisos possíveis</Subhead>
			<p className="mb-4">
				Escreva uma palavra-passe longa sem números e depois uma que tenha
				ambos. A borda e a saída mudam no mesmo evento.
			</p>
			<LivePreview
				label="Vista prévia · comprimento e dígitos com classList"
				height={190}
				html={demoClaveHtml}
				css={baseCss}
				js={demoClaveJs}
			/>
			<CodeTabs
				html={demoClaveHtml}
				css={baseCss}
				js={demoClaveJs}
				defaultTab="js"
			/>
			<Callout
				variant="warning"
				title="Diga o que falta, não apenas que está errado"
			>
				&quot;Palavra-passe inválida&quot; obriga o utilizador a adivinhar.
				Separar as regras em <Code>suficiente</Code> e <Code>conNumero</Code>{" "}
				permite mostrar exatamente o que falta e reduzir as tentativas falhadas.
			</Callout>
		</section>

		<section>
			<SectionTitle index={5}>Demo: erros por campo ao submeter</SectionTitle>
			<p className="mb-4">
				O evento <Code>submit</Code> é o momento de verificar o formulário
				completo. Cada campo recebe a sua mensagem e o envio é interrompido se
				algo falhar.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Intercetar o envio">
					<Code>event.preventDefault()</Code> impede que a página recarregue
					enquanto as regras são verificadas.
				</Step>
				<Step number={2} title="Limpar e voltar a marcar">
					Uma mesma função retira as classes anteriores e escreve o estado novo
					dos quatro campos.
				</Step>
				<Step number={3} title="Resumir na saída">
					O <Code>.salida</Code> mostra o estado do envio, a lista de erros e o
					resultado final.
				</Step>
			</ol>

			<Subhead>Demo: nome, correio, palavra-passe e confirmação</Subhead>
			<p className="mb-4">
				O botão dispara a verificação. Se os quatro campos passarem, o resultado
				diz que o formulário está pronto; se não, enumera os erros por nome.
			</p>
			<LivePreview
				label="Vista prévia · submit com erros por campo"
				height={420}
				html={demoRegistroHtml}
				css={baseCss}
				js={demoRegistroJs}
			/>
			<CodeTabs
				html={demoRegistroHtml}
				css={baseCss}
				js={demoRegistroJs}
				defaultTab="js"
			/>
			<Callout
				variant="tip"
				title="textContent, nunca innerHTML para o que o utilizador escreve"
			>
				Os valores chegam exatamente como foram escritos. Colocá-los com{" "}
				<Code>textContent</Code> mostra-os como texto, mesmo que contenham{" "}
				<Code>&lt;b&gt;</Code>. Com <Code>innerHTML</Code>, esse mesmo conteúdo
				seria interpretado como HTML.
			</Callout>
		</section>

		<section>
			<SectionTitle index={6}>
				📝 Tarefa: Melhorando o Formulário de Registo
			</SectionTitle>
			<p className="mb-4">
				Vamos pegar no formulário de registo da lição anterior e adicionar-lhe
				várias camadas de validação.
			</p>
			<ol className="flex flex-col gap-3">
				<Step number={1} title="Validação HTML5:">
					Torne os campos de nome, email e palavra-passe obrigatórios (
					<Code>required</Code>). Adicione um comprimento mínimo (
					<Code>minlength</Code>) de 8 caracteres ao campo da palavra-passe.
				</Step>
				<Step number={2} title="Feedback CSS:">
					Crie um ficheiro CSS e ligue-o ao seu HTML. Adicione regras para{" "}
					<Code>input:invalid</Code> para que tenham uma borda vermelha e para{" "}
					<Code>input:valid</Code> para que tenham uma borda verde. Isto dará
					feedback instantâneo.
				</Step>
				<Step number={3} title="Validação com JavaScript:">
					Adicione um segundo campo de palavra-passe para &quot;Confirmar
					Palavra-passe&quot;. No seu script, dentro do ouvinte do evento{" "}
					<Code>submit</Code>, implemente a lógica para verificar se as duas
					palavras-passe coincidem.
				</Step>
				<Step number={4} title="Mensagem e envio:">
					Se não coincidirem, mostre uma mensagem de erro num parágrafo abaixo
					dos campos e não envie o formulário. Se todas as validações passarem,
					mostre um <Code>alert</Code> de &quot;Formulário enviado com
					sucesso!&quot;.
				</Step>
			</ol>
			<Callout variant="tip" title="Avance por camadas">
				Primeiro os atributos, depois os estilos e por fim o JavaScript. Teste
				cada camada separadamente: assim sabe qual regra falhou antes de
				adicionar a seguinte.
			</Callout>
		</section>
	</div>
);

export default Lecture36Pt;
