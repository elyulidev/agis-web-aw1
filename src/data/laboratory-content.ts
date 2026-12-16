import type { LocalizedString } from "@/types";

export interface LabStarterFile {
	file: string;
	code: string;
}

export interface LabExercise {
	id: number;
	lectureId: number;
	title: LocalizedString;
	objective: LocalizedString;
	steps: LocalizedString[];
	verify: LocalizedString[];
	expected: LocalizedString;
	starter?: {
		es: LabStarterFile[];
		pt: LabStarterFile[];
	};
}

export const labModulo1: LabExercise[] = [
	{
		id: 1,
		lectureId: 1,
		title: {
			es: "Mi primera página web",
			pt: "Minha primeira página web",
		},
		objective: {
			es: "Dejar el entorno de trabajo listo y servir tu primera página con Live Server.",
			pt: "Deixar o ambiente pronto e servir a tua primeira página com o Live Server.",
		},
		steps: [
			{
				es: "Instala Visual Studio Code y las extensiones Live Server y Prettier.",
				pt: "Instala o Visual Studio Code e as extensões Live Server e Prettier.",
			},
			{
				es: "Crea la carpeta mi-primera-web y ábrela completa en VS Code.",
				pt: "Cria a pasta meu-primeiro-site e abre-a completa no VS Code.",
			},
			{
				es: "Crea index.html, escribe ! y pulsa Enter para generar la base con Emmet.",
				pt: "Cria index.html, escreve ! e prime Enter para gerar a base com o Emmet.",
			},
			{
				es: "Dentro del body añade un h1 con “¡Hola, Mundo!” y un p con tu presentación.",
				pt: "Dentro do body adiciona um h1 com “Olá, Mundo!” e um p com a tua apresentação.",
			},
			{
				es: "Clic derecho en index.html → Open with Live Server.",
				pt: "Clica com o botão direito em index.html → Open with Live Server.",
			},
		],
		verify: [
			{
				es: "La página abre en http://127.0.0.1:5500 y no como file://.",
				pt: "A página abre em http://127.0.0.1:5500 e não como file://.",
			},
			{
				es: "Al cambiar el texto y guardar, el navegador se recarga solo.",
				pt: "Ao mudar o texto e salvar, o navegador recarrega sozinho.",
			},
		],
		expected: {
			es: "En el navegador ves tu h1 gigante con ¡Hola, Mundo! y debajo tu presentación, servido desde http://127.0.0.1:5500.",
			pt: "No navegador vês o teu h1 gigante com Olá, Mundo! e abaixo a tua apresentação, servido de http://127.0.0.1:5500.",
		},
	},
	{
		id: 2,
		lectureId: 2,
		title: {
			es: "Biografía estructurada",
			pt: "Biografia estruturada",
		},
		objective: {
			es: "Construir un documento completo con head configurado y jerarquía de encabezados.",
			pt: "Construir um documento completo com head configurado e hierarquia de cabeçalhos.",
		},
		steps: [
			{
				es: "Crea biografia.html con la base de Emmet.",
				pt: "Cria biografia.html com a base do Emmet.",
			},
			{
				es: "En el head: UTF-8, viewport, title “Mi Biografía - [Tu Nombre]”, meta description y lang='es' en html.",
				pt: "No head: UTF-8, viewport, title “Minha Biografia - [Teu Nome]”, meta description e lang='pt' no html.",
			},
			{
				es: "Un h1 con tu nombre, un h2 “Sobre Mí” con uno o dos párrafos.",
				pt: "Um h1 com o teu nome, um h2 “Sobre Mim” com um ou dois parágrafos.",
			},
			{
				es: "Separa con hr y añade un h2 “Mis Hobbies” con otro párrafo.",
				pt: "Separa com hr e adiciona um h2 “Meus Hobbies” com outro parágrafo.",
			},
			{
				es: "Usa br para un salto de línea en una dirección o poema corto.",
				pt: "Usa br para uma quebra de linha num endereço ou poema curto.",
			},
		],
		verify: [
			{
				es: "Hay un único h1 y la pestaña muestra tu título.",
				pt: "Há um único h1 e a aba mostra o teu título.",
			},
			{
				es: "Las tildes y la ñ se ven correctamente (UTF-8).",
				pt: "Os acentos e o ç aparecem corretamente (UTF-8).",
			},
		],
		expected: {
			es: "Ves tu nombre como título principal, dos secciones con subtítulos y párrafos legibles con tildes y ñ perfectas.",
			pt: "Vês o teu nome como título principal, duas secções com subtítulos e parágrafos legíveis com acentos perfeitos.",
		},
	},
	{
		id: 3,
		lectureId: 3,
		title: {
			es: "Receta con formato y listas",
			pt: "Receita com formato e listas",
		},
		objective: {
			es: "Aplicar formato semántico y los tres tipos de listas en una página de receta.",
			pt: "Aplicar formato semântico e os três tipos de listas numa página de receita.",
		},
		steps: [
			{
				es: "Crea receta.html con h1 del nombre de la receta e intro en p usando em para lo deliciosa que es.",
				pt: "Cria receita.html com h1 do nome da receita e intro em p usando em para o quão deliciosa é.",
			},
			{
				es: "Sección “Ingredientes” (h2) con ul; resalta el ingrediente principal con strong.",
				pt: "Seção “Ingredientes” (h2) com ul; destaca o ingrediente principal com strong.",
			},
			{
				es: "Sección “Instrucciones” (h2) con ol para los pasos.",
				pt: "Seção “Instruções” (h2) com ol para os passos.",
			},
			{
				es: "Glosario (h2) con dl explicando dos términos (ej: “Saltear”, “Baño María”).",
				pt: "Glossário (h2) com dl a explicar dois termos (ex: “Refogar”, “Banho-maria”).",
			},
			{
				es: "Nota importante con mark y derechos de autor con small.",
				pt: "Nota importante com mark e direitos de autor com small.",
			},
		],
		verify: [
			{
				es: "strong se usa para importancia real y no solo para “pintar” negrita.",
				pt: "strong é usado para importância real e não só para “pintar” negrito.",
			},
			{
				es: "Cada lista usa su etiqueta correcta: ul, ol y dl.",
				pt: "Cada lista usa a sua tag correta: ul, ol e dl.",
			},
		],
		expected: {
			es: "Ves ingredientes con viñetas, pasos numerados, glosario con términos y una nota resaltada en amarillo.",
			pt: "Vês ingredientes com marcas, passos numerados, glossário com termos e uma nota destacada a amarelo.",
		},
	},
	{
		id: 4,
		lectureId: 4,
		title: {
			es: "Galería multimedia",
			pt: "Galeria multimídia",
		},
		objective: {
			es: "Conectar páginas con enlaces e integrar imágenes y contenido externo.",
			pt: "Conectar páginas com links e integrar imagens e conteúdo externo.",
		},
		steps: [
			{
				es: "Crea galeria.html con h1 “Mi Galería Personal”.",
				pt: "Cria galeria.html com h1 “Minha Galeria Pessoal”.",
			},
			{
				es: "Añade dos img (relativas o de Lorem Picsum), cada una con su alt descriptivo.",
				pt: "Adiciona dois img (relativos ou do Lorem Picsum), cada um com o seu alt descritivo.",
			},
			{
				es: "Convierte una imagen en enlace a un sitio externo con target='_blank' y rel='noopener noreferrer'.",
				pt: "Converte uma imagem num link para um site externo com target='_blank' e rel='noopener noreferrer'.",
			},
			{
				es: "Incrusta un video de YouTube y un mapa de Google Maps con iframe responsivo.",
				pt: "Incorpora um vídeo do YouTube e um mapa do Google Maps com iframe responsivo.",
			},
			{
				es: "Enlaza index.html ↔ galeria.html en ambas direcciones.",
				pt: "Liga index.html ↔ galeria.html nas duas direções.",
			},
		],
		verify: [
			{
				es: "Se puede navegar de index a la galería y volver sin escribir URLs.",
				pt: "Dá para navegar do index para a galeria e voltar sem escrever URLs.",
			},
			{
				es: "El video y el mapa se ven bien en pantalla de celular.",
				pt: "O vídeo e o mapa ficam bem no ecrã do telemóvel.",
			},
		],
		expected: {
			es: "Ves dos imágenes, una que abre un sitio externo en pestaña nueva, más video y mapa incrustados que se adaptan al celular.",
			pt: "Vês duas imagens, uma que abre um site externo em novo separador, mais vídeo e mapa incorporados que se adaptam ao telemóvel.",
		},
	},
	{
		id: 5,
		lectureId: 5,
		title: {
			es: "Horario semanal",
			pt: "Horário semanal",
		},
		objective: {
			es: "Representar datos tabulares con tabla semántica dentro de una página semántica.",
			pt: "Representar dados tabulares com tabela semântica dentro de uma página semântica.",
		},
		steps: [
			{
				es: "Crea horario.html con tabla de lunes a viernes: caption “Mi horario”, thead con una fila (th vacía + Lun a Vie con scope='col') y tbody con tres filas de horas (la hora en th con scope='row').",
				pt: "Cria horario.html com tabela de segunda a sexta: caption “Meu horário”, thead com uma linha (th vazia + Seg a Sex com scope='col') e tbody com três linhas de horas (a hora em th com scope='row').",
			},
			{
				es: 'Usa <table border="1"> solo para ver los bordes sin CSS; el estilo con CSS lo verás en el Módulo 2.',
				pt: 'Usa <table border="1"> só para ver as bordas sem CSS; o estilo com CSS vais ver no Módulo 2.',
			},
			{
				es: "Reto: AW1 ocupa dos horas el lunes (td con rowspan='2') y la tarde del viernes queda “Libre” con td y colspan='2'.",
				pt: "Desafio: AW1 ocupa duas horas à segunda (td com rowspan='2') e a tarde de sexta fica “Livre” com td e colspan='2'.",
			},
			{
				es: "Estructura la página: header con h1 + nav a index.html, tabla en el cuerpo, footer con tu nombre y año.",
				pt: "Estrutura a página: header com h1 + nav para index.html, tabela no corpo, footer com o teu nome e ano.",
			},
		],
		verify: [
			{
				es: "La tabla se entiende sin estilos: caption, tr, th con scope (col en días, row en horas) y td bien usados, con bordes visibles.",
				pt: "A tabela percebe-se sem estilos: caption, tr, th com scope (col nos dias, row nas horas) e td bem usados, com bordas visíveis.",
			},
			{
				es: "No hay tablas usadas para maquetar: solo datos.",
				pt: "Não há tabelas usadas para layout: só dados.",
			},
		],
		expected: {
			es: "Ves la semana con días como encabezados, una clase ocupando dos horas y la tarde libre combinada, todo con bordes.",
			pt: "Vês a semana com dias como cabeçalhos, uma aula a ocupar duas horas e a tarde livre combinada, tudo com bordas.",
		},
	},
	{
		id: 6,
		lectureId: 6,
		title: {
			es: "Formulario de contacto",
			pt: "Formulário de contato",
		},
		objective: {
			es: "Crear un formulario completo, accesible y con nombres correctos.",
			pt: "Criar um formulário completo, acessível e com nomes corretos.",
		},
		steps: [
			{
				es: "Crea contacto.html con un form: Nombre (text), Correo (email), Motivo (select con tres opciones: Consulta General, Soporte Técnico, Sugerencias) y Mensaje (textarea).",
				pt: "Cria contato.html com um form: Nome (text), E-mail (email), Motivo (select com três opções: Consulta Geral, Suporte Técnico, Sugestões) e Mensagem (textarea).",
			},
			{
				es: "Cada campo con su label asociada (for + id idénticos).",
				pt: "Cada campo com a sua label associada (for + id idênticos).",
			},
			{
				es: "Dale a cada campo un name descriptivo (nombre, email, motivo, mensaje) y un placeholder de ayuda.",
				pt: "Dá a cada campo um name descritivo (nome, email, motivo, mensagem) e um placeholder de ajuda.",
			},
			{
				es: "Botones con type='submit' (“Enviar”) y type='reset' (“Limpiar”).",
				pt: "Botões com type='submit' (“Enviar”) e type='reset' (“Limpar”).",
			},
		],
		verify: [
			{
				es: "Clic en cada etiqueta enfoca su campo.",
				pt: "Clicar em cada rótulo foca o seu campo.",
			},
			{
				es: "Escribe un email sin @ e intenta enviar: el navegador muestra el aviso.",
				pt: "Escreve um e-mail sem @ e tenta enviar: o navegador mostra o aviso.",
			},
		],
		expected: {
			es: "Ves etiquetas que al clic enfocan cada campo y un email sin @ que el navegador frena con aviso.",
			pt: "Vês rótulos que ao clicar focam cada campo e um e-mail sem @ que o navegador trava com aviso.",
		},
	},
	{
		id: 7,
		lectureId: 6,
		title: {
			es: "Integrador: mi sitio personal",
			pt: "Integrador: meu site pessoal",
		},
		objective: {
			es: "Combinar todo el módulo en un sitio de tres páginas enlazadas.",
			pt: "Combinar todo o módulo num site de três páginas ligadas.",
		},
		steps: [
			{
				es: "Tu sitio tendrá 3 páginas enlazadas entre sí: index.html (portada), horario.html y contacto.html. Cada una lleva un nav a las otras dos.",
				pt: "O teu site terá 3 páginas ligadas entre si: index.html (capa), horario.html e contato.html. Cada uma leva um nav para as outras duas.",
			},
			{
				es: "index.html: h1 con tu nombre, dos secciones con h2, un párrafo con strong y em, más el nav.",
				pt: "index.html: h1 com o teu nome, duas seções com h2, um parágrafo com strong e em, mais o nav.",
			},
			{
				es: "horario.html: reutiliza la tabla del ejercicio 5, envuelta en header (h1 + nav), main y footer (tu nombre y año).",
				pt: "horario.html: reutiliza a tabela do exercício 5, envolvida em header (h1 + nav), main e footer (o teu nome e ano).",
			},
			{
				es: "contacto.html: reutiliza el formulario del ejercicio 6 con su validación de email funcionando.",
				pt: "contato.html: reutiliza o formulário do exercício 6 com a sua validação de e-mail a funcionar.",
			},
			{
				es: "En la portada, muestra una imagen con alt y el video o el mapa del ejercicio 4 con su iframe responsivo.",
				pt: "Na capa, mostra uma imagem com alt e o vídeo ou o mapa do exercício 4 com o seu iframe responsivo.",
			},
		],
		verify: [
			{
				es: "Se puede ir de cualquier página a cualquier otra solo con clics, sin errores en consola (F12).",
				pt: "Dá para ir de qualquer página para qualquer outra só com cliques, sem erros na consola (F12).",
			},
			{
				es: "Cada página tiene un único h1 y title propio en la pestaña.",
				pt: "Cada página tem um único h1 e title próprio na aba.",
			},
		],
		expected: {
			es: "Ves tres páginas navegables entre sí, cada una con su h1 y título de pestaña, sin errores en consola.",
			pt: "Vês três páginas navegáveis entre si, cada uma com o seu h1 e título de aba, sem erros na consola.",
		},
	},
];

export const labModulo2: LabExercise[] = [
	{
		id: 8,
		lectureId: 7,
		title: {
			es: "Inscripción a un taller",
			pt: "Inscrição num workshop",
		},
		objective: {
			es: "Validar un formulario entero con las herramientas del navegador, sin una sola línea de JavaScript.",
			pt: "Validar um formulário inteiro com as ferramentas do navegador, sem uma única linha de JavaScript.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en un archivo llamado inscripcion.html y abrilo con Live Server.",
				pt: "Copia o código inicial abaixo para um ficheiro chamado inscricao.html e abre-o com o Live Server.",
			},
			{
				es: "Marcá como obligatorios el nombre, el correo y el taller agregando required a esos tres campos.",
				pt: "Marca como obrigatórios o nome, o e-mail e o workshop adicionando required a esses três campos.",
			},
			{
				es: "En el mensaje pedí un mínimo y un máximo de caracteres con minlength='20' y maxlength='300'.",
				pt: "Na mensagem pede um mínimo e um máximo de caracteres com minlength='20' e maxlength='300'.",
			},
			{
				es: "En el teléfono agregá pattern='[0-9]{9}' y un title que explique el formato; en el correo, autocomplete='email'.",
				pt: "No telefone adiciona pattern='[0-9]{9}' e um title que explique o formato; no e-mail, autocomplete='email'.",
			},
			{
				es: "Probá los cuatro fallos: enviá vacío, con un mensaje de 5 letras, con un teléfono con letras y con un correo sin @.",
				pt: "Experimenta os quatro casos: envia vazio, com uma mensagem de 5 letras, com um telefone com letras e com um e-mail sem @.",
			},
		],
		verify: [
			{
				es: "El navegador frena el envío vacío, el mensaje de 5 letras, el teléfono con letras y el correo sin @: los mensajes los pone el navegador, no tu código.",
				pt: "O navegador trava o envio vazio, a mensagem de 5 letras, o telefone com letras e o e-mail sem @: as mensagens põe-nas o navegador, não o teu código.",
			},
			{
				es: "Al pasar el cursor por el teléfono, el title explica el formato esperado.",
				pt: "Ao passar o cursor pelo telefone, o title explica o formato esperado.",
			},
			{
				es: "No hay ni un script en la página: la validación es del navegador.",
				pt: "Não há nem um script na página: a validação é do navegador.",
			},
		],
		expected: {
			es: "Ves el formulario de inscripción con los campos obligatorios marcados y el navegador frenando los cuatro casos, sin JavaScript en tu código.",
			pt: "Vês o formulário de inscrição com os campos obrigatórios marcados e o navegador a travar os quatro casos, sem JavaScript no teu código.",
		},
		starter: {
			es: [
				{
					file: "inscripcion.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inscripción al taller</title>
</head>
<body>
  <h1>Inscripción al taller</h1>
  <p>Completa los datos para reservar tu plaza.</p>

  <form>
    <label for="nombre">Nombre completo:</label>
    <input type="text" id="nombre" name="nombre" placeholder="Tu nombre">

    <label for="email">Correo electrónico:</label>
    <input type="email" id="email" name="email" placeholder="tu@correo.com">

    <label for="taller">Taller:</label>
    <select id="taller" name="taller">
      <option value="">Elige un taller</option>
      <option value="html">HTML semántico</option>
      <option value="css">CSS desde cero</option>
      <option value="git">Git y GitHub</option>
    </select>

    <label for="telefono">Teléfono (9 dígitos):</label>
    <input type="tel" id="telefono" name="telefono" placeholder="600000000">

    <label for="mensaje">Mensaje:</label>
    <textarea id="mensaje" name="mensaje" placeholder="Cuéntanos por qué quieres ir"></textarea>

    <button type="submit">Reservar plaza</button>
    <button type="reset">Limpiar</button>
  </form>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "inscricao.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inscrição no workshop</title>
</head>
<body>
  <h1>Inscrição no workshop</h1>
  <p>Preenche os dados para reservar a tua vaga.</p>

  <form>
    <label for="nome">Nome completo:</label>
    <input type="text" id="nome" name="nome" placeholder="O teu nome">

    <label for="email">E-mail:</label>
    <input type="email" id="email" name="email" placeholder="teu@email.com">

    <label for="workshop">Workshop:</label>
    <select id="workshop" name="workshop">
      <option value="">Escolhe um workshop</option>
      <option value="html">HTML semântico</option>
      <option value="css">CSS do zero</option>
      <option value="git">Git e GitHub</option>
    </select>

    <label for="telefone">Telefone (9 dígitos):</label>
    <input type="tel" id="telefone" name="telefone" placeholder="900000000">

    <label for="mensagem">Mensagem:</label>
    <textarea id="mensagem" name="mensagem" placeholder="Conta-nos porque queres ir"></textarea>

    <button type="submit">Reservar vaga</button>
    <button type="reset">Limpar</button>
  </form>
</body>
</html>`,
				},
			],
		},
	},
	{
		id: 9,
		lectureId: 8,
		title: {
			es: "La carta de un restaurante",
			pt: "A carta de um restaurante",
		},
		objective: {
			es: "Comparar las tres formas de incluir CSS y partir de una base neutra con el reset y el box-sizing.",
			pt: "Comparar as três formas de incluir CSS e partir de uma base neutra com o reset e o box-sizing.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en carta.html y abrilo con Live Server.",
				pt: "Copia o código inicial abaixo para carta.html e abre-o com o Live Server.",
			},
			{
				es: "CSS en línea: agregá style='background-color: #f3ead9' al header y mirá el resultado.",
				pt: "CSS em linha: adiciona style='background-color: #f3ead9' ao header e vê o resultado.",
			},
			{
				es: "CSS interno: sacá el estilo en línea y poné un bloque style en el head con la misma regla.",
				pt: "CSS interno: retira o estilo em linha e coloca um bloco style no head com a mesma regra.",
			},
			{
				es: "CSS externo: creá carta.css en la misma carpeta, pasá la regla ahí y enlazala con link rel='stylesheet' href='carta.css' en el head.",
				pt: "CSS externo: cria carta.css na mesma pasta, passa a regra para lá e liga-a com link rel='stylesheet' href='carta.css' no head.",
			},
			{
				es: "Compará los tres casos: se ve igual. Lo que cambia es dónde vive el CSS, no lo que se ve.",
				pt: "Compara os três casos: vê-se igual. O que muda é onde vive o CSS, não o que se vê.",
			},
			{
				es: "Reset: en carta.css escribí el reset universal (*, *::before y *::after con margin 0, padding 0 y box-sizing border-box). Recargá: el body pierde los 8px del navegador y los títulos pierden sus márgenes por defecto.",
				pt: "Reset: em carta.css escreve o reset universal (*, *::before e *::after com margin 0, padding 0 e box-sizing border-box). Recarrega: o body perde os 8px do navegador e os títulos perdem as margens por omissão.",
			},
			{
				es: "Box-sizing: creá .fila con 400px de ancho y .caja con 200px, padding 20px y border 10px. Sin el reset las cajas se desbordan; con el reset entran lado a lado.",
				pt: "Box-sizing: cria .linha com 400px de largura e .caixa com 200px, padding 20px e border 10px. Sem o reset as caixas transbordam; com o reset entram lado a lado.",
			},
		],
		verify: [
			{
				es: "Las tres formas de incluir CSS se ven igual: lo que cambia es dónde vive el código.",
				pt: "As três formas de incluir CSS vêem-se igual: o que muda é onde vive o código.",
			},
			{
				es: "Sin reset el body tiene los ~8px del navegador; con el reset, el contenido pega al borde.",
				pt: "Sem reset o body tem os ~8px do navegador; com o reset, o conteúdo cola à borda.",
			},
			{
				es: "Las dos cajas de 200px con padding y borde entran lado a lado en los 400px de .fila.",
				pt: "As duas caixas de 200px com padding e borda entram lado a lado nos 400px de .linha.",
			},
			{
				es: "El HTML no tiene atributos style: el CSS vive en carta.css.",
				pt: "O HTML não tem atributos style: o CSS vive em carta.css.",
			},
		],
		expected: {
			es: "Ves la carta pegada al borde, con los títulos sin los márgenes del navegador y las dos cajas de 200px entrando lado a lado en su fila de 400px.",
			pt: "Vês a carta colada à borda, com os títulos sem as margens do navegador e as duas caixas de 200px a entrar lado a lado na sua fila de 400px.",
		},
		starter: {
			es: [
				{
					file: "carta.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carta del restaurante</title>
</head>
<body>
  <header>
    <h1>Restaurante La Plaza</h1>
    <p>Cocina de temporada todos los días</p>
  </header>

  <main>
    <section>
      <h2>Entrantes</h2>
      <ul>
        <li>Tortilla de patatas - 8 €</li>
        <li>Gazpacho - 7 €</li>
      </ul>
    </section>

    <section>
      <h2>Platos</h2>
      <ul>
        <li>Salmorejo con huevo - 14 €</li>
        <li>Lubina al horno - 19 €</li>
      </ul>
    </section>

    <div class="fila">
      <div class="caja">Caja 1</div>
      <div class="caja">Caja 2</div>
    </div>
  </main>

  <footer>
    <p>Reservas: 900 000 000</p>
  </footer>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "carta.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carta do restaurante</title>
</head>
<body>
  <header>
    <h1>Restaurante A Praça</h1>
    <p>Cozinha de estação todos os dias</p>
  </header>

  <main>
    <section>
      <h2>Entradas</h2>
      <ul>
        <li>Tortilha de batatas - 8 €</li>
        <li>Gazpacho - 7 €</li>
      </ul>
    </section>

    <section>
      <h2>Pratos</h2>
      <ul>
        <li>Salmorejo com ovo - 14 €</li>
        <li>Robalo assado - 19 €</li>
      </ul>
    </section>

    <div class="linha">
      <div class="caixa">Caixa 1</div>
      <div class="caixa">Caixa 2</div>
    </div>
  </main>

  <footer>
    <p>Reservas: 900 000 000</p>
  </footer>
</body>
</html>`,
				},
			],
		},
	},
	{
		id: 10,
		lectureId: 8,
		title: {
			es: "Cartelera de un festival",
			pt: "Cartaz de um festival",
		},
		objective: {
			es: "Apuntar con selectores de tipo, ID, clase y agrupación sobre una cartelera real.",
			pt: "Apontar com seletores de tipo, ID, classe e agrupamento num cartaz real.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en cartelera.html. El enlace a cartelera.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para cartaz.html. A ligação a cartaz.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Selector de tipo: con body definí un background-color y un font-family.",
				pt: "Seletor de tipo: com body define um background-color e um font-family.",
			},
			{
				es: "Selector de ID: con #titulo-festival dale un color al h1 y centralo con text-align: center.",
				pt: "Seletor de ID: com #titulo-festival dá uma cor ao h1 e centra-o com text-align: center.",
			},
			{
				es: "Selector de clase: con .bloque dale un border, un padding y un fondo a los dos bloques.",
				pt: "Seletor de classe: com .bloco dá um border, um padding e um fundo aos dois blocos.",
			},
			{
				es: "Agrupación: con h1, h2 les das a todos los encabezados el mismo color y revisá cada regla en DevTools.",
				pt: "Agrupamento: com h1, h2 dá a todos os cabeçalhos a mesma cor e revê cada regra nas DevTools.",
			},
		],
		verify: [
			{
				es: "Cambiar .bloque afecta a los dos bloques a la vez; cambiar #titulo-festival solo al h1.",
				pt: "Mudar .bloco afeta os dois blocos de uma vez; mudar #titulo-festival só o h1.",
			},
			{
				es: "Cada regla usa el selector pedido: inspeccionalo en DevTools.",
				pt: "Cada regra usa o seletor pedido: inspeciona-o nas DevTools.",
			},
			{
				es: "El HTML no tiene atributos style: todo el estilo está en cartelera.css.",
				pt: "O HTML não tem atributos style: todo o estilo está em cartaz.css.",
			},
		],
		expected: {
			es: "Ves el fondo y la fuente de la cartelera, el título centrado con tu color, los dos bloques con borde y relleno y todos los encabezados del mismo color.",
			pt: "Vês o fundo e a fonte do cartaz, o título centrado com a tua cor, os dois blocos com borda e preenchimento e todos os cabeçalhos com a mesma cor.",
		},
		starter: {
			es: [
				{
					file: "cartelera.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cartelera del festival</title>
  <link rel="stylesheet" href="cartelera.css">
</head>
<body>
  <header>
    <h1 id="titulo-festival">Noche de Jazz</h1>
    <nav>
      <a href="#programa">Programa</a>
      <a href="#entradas">Entradas</a>
    </nav>
  </header>

  <main>
    <section class="bloque" id="programa">
      <h2>Programa</h2>
      <p>Conciertos de 20:00 a 23:30 en la sala principal.</p>
    </section>

    <section class="bloque" id="entradas">
      <h2>Entradas</h2>
      <p>Entrada general: 12 €. Entrada reducida: 8 €.</p>
    </section>
  </main>

  <footer>
    <p>Ayuntamiento de Música y Artes Escénicas</p>
  </footer>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "cartaz.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cartaz do festival</title>
  <link rel="stylesheet" href="cartaz.css">
</head>
<body>
  <header>
    <h1 id="titulo-festival">Noite de Jazz</h1>
    <nav>
      <a href="#programa">Programa</a>
      <a href="#entradas">Entradas</a>
    </nav>
  </header>

  <main>
    <section class="bloco" id="programa">
      <h2>Programa</h2>
      <p>Concertos das 20:00 às 23:30 na sala principal.</p>
    </section>

    <section class="bloco" id="entradas">
      <h2>Entradas</h2>
      <p>Geral: 12 €. Meia: 8 €.</p>
    </section>
  </main>

  <footer>
    <p>Câmara Municipal de Música e Artes Performativas</p>
  </footer>
</body>
</html>`,
				},
			],
		},
	},
	{
		id: 11,
		lectureId: 9,
		title: {
			es: "Menú y ranking",
			pt: "Menu e ranking",
		},
		objective: {
			es: "Seleccionar por relación, atributo, estado y posición en un menú y un ranking reales.",
			pt: "Selecionar por relação, atributo, estado e posição num menu e num ranking reais.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en menu.html. El enlace a menu.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para menu.html. A ligação a menu.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Descendiente: con nav a, dale estilo base a los enlaces del menú.",
				pt: "Descendente: com nav a, dá estilo base aos links do menu.",
			},
			{
				es: "Estado: con a:hover, que cambien de color y se subrayen al pasar el cursor.",
				pt: "Estado: com a:hover, que mudem de cor e sejam sublinhados ao passar o cursor.",
			},
			{
				es: "Posición: con ol > li:nth-child(even) pintá el fondo de los ítems pares (cebra); con ol > li:first-child poné el primero en negrita y con ol > li:last-child poné un borde inferior al último.",
				pt: "Posição: com ol > li:nth-child(even) pinta o fundo dos itens pares (zebra); com ol > li:first-child põe o primeiro a negrito e com ol > li:last-child põe uma borda inferior ao último.",
			},
			{
				es: "Atributo y hermano: con a[href^='#'] distinguí los enlaces internos del menú, y con ul > li + li separá los ítems del menú con un margen.",
				pt: "Atributo e irmão: com a[href^='#'] distingue os links internos do menu, e com ul > li + li separa os itens do menu com uma margem.",
			},
		],
		verify: [
			{
				es: "El menú reacciona al cursor y el ranking alterna el fondo, con el primero en negrita y el último con borde.",
				pt: "O menu reage ao cursor e o ranking alterna o fundo, com o primeiro a negrito e o último com borda.",
			},
			{
				es: "Los enlaces internos (href que empieza con #) tienen un color distinto.",
				pt: "Os links internos (href que começa com #) têm uma cor diferente.",
			},
			{
				es: "Todo se logró con selectores: sin clases extra ni JavaScript.",
				pt: "Tudo ficou feito com seletores: sem classes extra nem JavaScript.",
			},
		],
		expected: {
			es: "Ves el menú que cambia con el cursor y el ranking con el fondo alternado, el primero en negrita, el último con borde y los enlaces internos con otro color.",
			pt: "Vês o menu que muda com o cursor e o ranking com o fundo alternado, o primeiro a negrito, o último com borda e os links internos com outra cor.",
		},
		starter: {
			es: [
				{
					file: "menu.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Menú y ranking</title>
  <link rel="stylesheet" href="menu.css">
</head>
<body>
  <nav>
    <ul>
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#temporadas">Temporadas</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>

  <h1>Ranking de la temporada</h1>

  <ol>
    <li>Cielo roto</li>
    <li>La casa de enfrente</li>
    <li>Vértigo</li>
    <li>Línea de sueño</li>
    <li>El último tren</li>
  </ol>

  <footer>
    <p>Promovido por <a href="https://example.com">el ayuntamiento</a></p>
  </footer>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "menu.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Menu e ranking</title>
  <link rel="stylesheet" href="menu.css">
</head>
<body>
  <nav>
    <ul>
      <li><a href="#inicio">Início</a></li>
      <li><a href="#temporadas">Temporadas</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>

  <h1>Ranking da temporada</h1>

  <ol>
    <li>Céu partido</li>
    <li>A casa em frente</li>
    <li>Vertigem</li>
    <li>Linha de sonho</li>
    <li>O último comboio</li>
  </ol>

  <footer>
    <p>Promovido pela <a href="https://example.com">câmara municipal</a></p>
  </footer>
</body>
</html>`,
				},
			],
		},
	},
	{
		id: 12,
		lectureId: 10,
		title: {
			es: "Reseña de un lector",
			pt: "Crítica de um leitor",
		},
		objective: {
			es: "Generar contenido con pseudo-elementos y predecir el ganador de una pelea de selectores.",
			pt: "Gerar conteúdo com pseudo-elementos e prever o vencedor de uma luta de seletores.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en resena.html. El enlace a resena.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para critica.html. A ligação a critica.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Pseudo-elementos: con blockquote::before y blockquote::after añadí comillas gigantes. No olvides content: '\"' en las dos reglas: sin content el pseudo-elemento no se renderiza.",
				pt: "Pseudo-elementos: com blockquote::before e blockquote::after adiciona aspas gigantes. Não esqueças content: '\"' nas duas regras: sem content o pseudo-elemento não se renderiza.",
			},
			{
				es: "Tres reglas para el fondo del botón, cada una de un color: button (gris), .btn-accion (verde) y #btn-reservar (rojo).",
				pt: "Três regras para o fundo do botão, cada uma de uma cor: button (cinzento), .btn-acao (verde) e #btn-reservar (vermelho).",
			},
			{
				es: "Antes de abrir el navegador, anotá de qué color creés que va a quedar el botón y por qué paso del algoritmo.",
				pt: "Antes de abrir o navegador, anota de que cor achas que vai ficar o botão e por que passo do algoritmo.",
			},
		],
		verify: [
			{
				es: "Si quitás content, las comillas desaparecen: el pseudo-elemento no se renderiza.",
				pt: "Se tirares o content, as aspas desaparecem: o pseudo-elemento não se renderiza.",
			},
			{
				es: "Tu predicción fue correcta: gana el ID por especificidad (1-0-0 le gana a 0-1-0, que le gana a 0-0-1).",
				pt: "A tua previsão estava correta: ganha o ID por especificidade (1-0-0 ganha a 0-1-0, que ganha a 0-0-1).",
			},
			{
				es: "El botón quedó con su color sin usar !important.",
				pt: "O botão ficou com a sua cor sem usar !important.",
			},
		],
		expected: {
			es: "Ves la cita con comillas gigantes y el botón en rojo: ganó el ID, tal como predijiste.",
			pt: "Vês a crítica com aspas gigantes e o botão a vermelho: ganhou o ID, tal como previste.",
		},
		starter: {
			es: [
				{
					file: "resena.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reseña de un lector</title>
  <link rel="stylesheet" href="resena.css">
</head>
<body>
  <blockquote>
    La simplicidad es la última sofisticación.
  </blockquote>

  <button id="btn-reservar" class="btn-accion" type="button">Reservar butaca</button>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "critica.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Crítica de um leitor</title>
  <link rel="stylesheet" href="critica.css">
</head>
<body>
  <blockquote>
    A simplicidade é a última sofisticação.
  </blockquote>

  <button id="btn-reservar" class="btn-acao" type="button">Reservar lugar</button>
</body>
</html>`,
				},
			],
		},
	},
	{
		id: 13,
		lectureId: 10,
		title: {
			es: "Integrador: la web de una librería",
			pt: "Integrador: o site de uma livraria",
		},
		objective: {
			es: "Vestir tres páginas con una sola hoja compartida usando todo el módulo.",
			pt: "Vestir três páginas com uma única folha partilhada usando todo o módulo.",
		},
		steps: [
			{
				es: "Copiá los tres archivos de abajo (index.html, catalogo.html y pedidos.html) en una carpeta llamada libreria.",
				pt: "Copia os três ficheiros abaixo (index.html, catalogo.html e pedidos.html) para uma pasta chamada livraria.",
			},
			{
				es: "Creá estilos-libreria.css en esa carpeta con el reset universal (*, *::before y *::after con margin 0, padding 0 y box-sizing border-box). Los tres archivos ya lo enlazan.",
				pt: "Cria estilos-livraria.css nessa pasta com o reset universal (*, *::before e *::after com margin 0, padding 0 e box-sizing border-box). Os três ficheiros já o ligam.",
			},
			{
				es: "Nav compartido: con nav a y nav a:hover dale estilo a los enlaces del menú en las tres páginas.",
				pt: "Nav partilhado: com nav a e nav a:hover dá estilo aos links do menu nas três páginas.",
			},
			{
				es: "En catalogo.html, aplicá la cebra a la tabla con tbody tr:nth-child(even) y agrupá h1, h2 con un mismo color en la hoja compartida.",
				pt: "Em catalogo.html, aplica a zebra à tabela com tbody tr:nth-child(even) e agrupa h1, h2 com uma mesma cor na folha partilhada.",
			},
			{
				es: "En pedidos.html el formulario ya trae la validación (required, minlength y type): comprobá que frena vacío y que el correo sin @ no pasa. En index.html, añadí comillas a la cita con blockquote::before y blockquote::after (con content).",
				pt: "Em pedidos.html o formulário já traz a validação (required, minlength e type): confirma que trava vazio e que o e-mail sem @ não passa. Em index.html, adiciona aspas à citação com blockquote::before e blockquote::after (com content).",
			},
		],
		verify: [
			{
				es: "Un compañero recorre las 3 páginas: nav con hover, tabla cebra, formulario que valida y cita con comillas en la portada.",
				pt: "Um colega percorre as 3 páginas: nav com hover, tabela zebra, formulário que valida e citação com aspas na capa.",
			},
			{
				es: "Cero atributos style en el HTML: la presentación vive solo en estilos-libreria.css.",
				pt: "Zero atributos style no HTML: a apresentação vive só em estilos-livraria.css.",
			},
			{
				es: "El formulario frena el envío vacío y el correo sin @, sin JavaScript.",
				pt: "O formulário trava o envio vazio e o e-mail sem @, sem JavaScript.",
			},
		],
		expected: {
			es: "Ves las 3 páginas con el mismo nav y su hover, el catálogo con la tabla alternada, el formulario que valida y la cita con comillas en la portada.",
			pt: "Vês as 3 páginas com o mesmo nav e o seu hover, o catálogo com a tabela alternada, o formulário que valida e a citação com aspas na capa.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Librería El Faro</title>
  <link rel="stylesheet" href="estilos-libreria.css">
</head>
<body>
  <header>
    <h1>Librería El Faro</h1>
    <nav>
      <a href="index.html">Portada</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Pedidos</a>
    </nav>
  </header>

  <main>
    <blockquote>Una librería es un puerto con tejado.</blockquote>

    <section>
      <h2>Sobre la librería</h2>
      <p>Somos una librería de barrio con más de veinte años de oficio.</p>
    </section>

    <section>
      <h2>Horarios</h2>
      <p>De lunes a viernes de 10:00 a 20:00, sábados de 10:00 a 14:00.</p>
    </section>
  </main>

  <footer>
    <p>Calle del Faro, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "catalogo.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catálogo · Librería El Faro</title>
  <link rel="stylesheet" href="estilos-libreria.css">
</head>
<body>
  <header>
    <h1>Catálogo</h1>
    <nav>
      <a href="index.html">Portada</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Pedidos</a>
    </nav>
  </header>

  <main>
    <table>
      <caption>Títulos disponibles</caption>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Autor</th>
          <th scope="col">Precio</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>La torre de cristal</td>
          <td>M. Larrañaga</td>
          <td>14,50 €</td>
        </tr>
        <tr>
          <td>Cuaderno de invierno</td>
          <td>A. Ribeiro</td>
          <td>11,00 €</td>
        </tr>
        <tr>
          <td>El jardín de los espejos</td>
          <td>L. Fonseca</td>
          <td>16,90 €</td>
        </tr>
        <tr>
          <td>Marea baja</td>
          <td>P. Duarte</td>
          <td>13,20 €</td>
        </tr>
        <tr>
          <td>El último tranvía</td>
          <td>S. Almeida</td>
          <td>18,00 €</td>
        </tr>
      </tbody>
    </table>
  </main>

  <footer>
    <p>Calle del Faro, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "pedidos.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pedidos · Librería El Faro</title>
  <link rel="stylesheet" href="estilos-libreria.css">
</head>
<body>
  <header>
    <h1>Pedidos</h1>
    <nav>
      <a href="index.html">Portada</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Pedidos</a>
    </nav>
  </header>

  <main>
    <form>
      <label for="nombre">Nombre:</label>
      <input type="text" id="nombre" name="nombre" required placeholder="Tu nombre">

      <label for="email">Correo electrónico:</label>
      <input type="email" id="email" name="email" required placeholder="tu@correo.com">

      <label for="libro">Título:</label>
      <select id="libro" name="libro" required>
        <option value="">Elige un título</option>
        <option value="torre">La torre de cristal</option>
        <option value="cuaderno">Cuaderno de invierno</option>
        <option value="jardin">El jardín de los espejos</option>
      </select>

      <label for="cantidad">Unidades:</label>
      <input type="number" id="cantidad" name="cantidad" min="1" max="10" value="1" required>

      <label for="mensaje">Mensaje:</label>
      <textarea id="mensaje" name="mensaje" minlength="10" placeholder="Nota para el pedido"></textarea>

      <button type="submit">Enviar pedido</button>
      <button type="reset">Limpiar</button>
    </form>
  </main>

  <footer>
    <p>Calle del Faro, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Livraria O Farol</title>
  <link rel="stylesheet" href="estilos-livraria.css">
</head>
<body>
  <header>
    <h1>Livraria O Farol</h1>
    <nav>
      <a href="index.html">Capa</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Encomendas</a>
    </nav>
  </header>

  <main>
    <blockquote>Uma livraria é um porto com telhado.</blockquote>

    <section>
      <h2>Sobre a livraria</h2>
      <p>Somos uma livraria de bairro com mais de vinte anos de ofício.</p>
    </section>

    <section>
      <h2>Horários</h2>
      <p>De segunda a sexta das 10:00 às 20:00, sábado das 10:00 às 14:00.</p>
    </section>
  </main>

  <footer>
    <p>Rua do Farol, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "catalogo.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Catálogo · Livraria O Farol</title>
  <link rel="stylesheet" href="estilos-livraria.css">
</head>
<body>
  <header>
    <h1>Catálogo</h1>
    <nav>
      <a href="index.html">Capa</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Encomendas</a>
    </nav>
  </header>

  <main>
    <table>
      <caption>Títulos disponíveis</caption>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Autor</th>
          <th scope="col">Preço</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>A torre de cristal</td>
          <td>M. Larrañaga</td>
          <td>14,50 €</td>
        </tr>
        <tr>
          <td>Caderno de inverno</td>
          <td>A. Ribeiro</td>
          <td>11,00 €</td>
        </tr>
        <tr>
          <td>O jardim dos espelhos</td>
          <td>L. Fonseca</td>
          <td>16,90 €</td>
        </tr>
        <tr>
          <td>Marea baixa</td>
          <td>P. Duarte</td>
          <td>13,20 €</td>
        </tr>
        <tr>
          <td>O último elétrico</td>
          <td>S. Almeida</td>
          <td>18,00 €</td>
        </tr>
      </tbody>
    </table>
  </main>

  <footer>
    <p>Rua do Farol, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "pedidos.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Encomendas · Livraria O Farol</title>
  <link rel="stylesheet" href="estilos-livraria.css">
</head>
<body>
  <header>
    <h1>Encomendas</h1>
    <nav>
      <a href="index.html">Capa</a>
      <a href="catalogo.html">Catálogo</a>
      <a href="pedidos.html">Encomendas</a>
    </nav>
  </header>

  <main>
    <form>
      <label for="nome">Nome:</label>
      <input type="text" id="nome" name="nome" required placeholder="O teu nome">

      <label for="email">E-mail:</label>
      <input type="email" id="email" name="email" required placeholder="teu@email.com">

      <label for="livro">Título:</label>
      <select id="livro" name="livro" required>
        <option value="">Escolhe um título</option>
        <option value="torre">A torre de cristal</option>
        <option value="cuaderno">Caderno de inverno</option>
        <option value="jardim">O jardim dos espelhos</option>
      </select>

      <label for="quantidade">Unidades:</label>
      <input type="number" id="quantidade" name="quantidade" min="1" max="10" value="1" required>

      <label for="mensagem">Mensagem:</label>
      <textarea id="mensagem" name="mensagem" minlength="10" placeholder="Nota para a encomenda"></textarea>

      <button type="submit">Enviar encomenda</button>
      <button type="reset">Limpar</button>
    </form>
  </main>

  <footer>
    <p>Rua do Farol, 12 - 900 000 000</p>
  </footer>
</body>
</html>`,
				},
			],
		},
	},
];

export const labModulo3: LabExercise[] = [
	{
		id: 14,
		lectureId: 11,
		title: {
			es: "La batalla por el color",
			pt: "A batalha pelas cores",
		},
		objective: {
			es: "Predecir el ganador de una cascada con herencia, especificidad y !important, y comprobarlo en DevTools.",
			pt: "Prever o vencedor de uma cascata com herança, especificidade e !important, e confirmar nas DevTools.",
		},
		steps: [
			{
				es: "Copiá los dos archivos de abajo (batalla.html y batalla.css) en la misma carpeta y abrí batalla.html con Live Server. La hoja ya viene escrita: este ejercicio es de CSI, de analizar.",
				pt: "Copia os dois ficheiros abaixo (batalla.html e batalla.css) para a mesma pasta e abre batalla.html com o Live Server. A folha já vem escrita: este exercício é de CSI, de análise.",
			},
			{
				es: "Antes de tocar nada, anotá en papel el color final de cada párrafo pensando en la cascada, la herencia y los puntos.",
				pt: "Antes de tocar em nada, anota no papel a cor final de cada parágrafo pensando na cascada, na herança e nos pontos.",
			},
			{
				es: "En DevTools seleccioná el primer párrafo: verás las dos reglas con el mismo selector, una de ellas tachada. Gana la última en el archivo (verde): es la cascada en acción.",
				pt: "Nas DevTools seleciona o primeiro parágrafo: vais ver as duas regras com o mesmo seletor, uma delas riscada. Ganha a última no ficheiro (verde): é a cascata em ação.",
			},
			{
				es: "El segundo párrafo no declara color: lo hereda del div .tarjeta. Comprobalo en DevTools, en la sección 'Heredado de .tarjeta'.",
				pt: "O segundo parágrafo não declara cor: herda-a do div .cartao. Confirma-o nas DevTools, na secção 'Herdado de .cartao'.",
			},
			{
				es: "El tercer párrafo tiene dos reglas: .pares (0, 1, 0 = 10 puntos) y #clave (1, 0, 0 = 100 puntos). Sumá los puntos con DevTools y comprobá que el ID gana aunque se declare al final.",
				pt: "O terceiro parágrafo tem duas regras: .pares (0, 1, 0 = 10 pontos) e #chave (1, 0, 0 = 100 pontos). Soma os pontos nas DevTools e confirma que o ID ganha mesmo declarado no fim.",
			},
			{
				es: "Agregá al final de batalla.css la regla p { color: #f59e0b !important; } y recargá: gana contra todo, incluso contra el ID. Después comentá la regla y mirá cómo la cascada vuelve a decidir.",
				pt: "Adiciona ao fim de batalla.css a regra p { color: #f59e0b !important; } e recarrega: ganha contra tudo, mesmo contra o ID. Depois comenta a regra e vê como a cascata volta a decidir.",
			},
		],
		verify: [
			{
				es: "En DevTools, la regla perdedora del primer párrafo aparece tachada y la activa es la verde, la última del archivo.",
				pt: "Nas DevTools, a regra perdedora do primeiro parágrafo aparece riscada e a ativa é a verde, a última do ficheiro.",
			},
			{
				es: "El segundo párrafo se ve del azul de .tarjeta por herencia, sin tener regla propia.",
				pt: "O segundo parágrafo fica da cor azul de .cartao por herança, sem regra própria.",
			},
			{
				es: "El tercer párrafo queda del color del ID y, mientras la regla !important esté activa, del ámbar: !important se impuso a todo.",
				pt: "O terceiro parágrafo fica da cor do ID e, enquanto a regra !important estiver ativa, do âmbar: o !important impôs-se a tudo.",
			},
			{
				es: "Al comentar la regla !important, el navegador vuelve a decidir con la cascada y la especificidad.",
				pt: "Ao comentar a regra !important, o navegador volta a decidir com a cascata e a especificidade.",
			},
		],
		expected: {
			es: "Ves tres párrafos con tres colores distintos: verde por la cascada, azul heredado de la tarjeta y morado por los 100 puntos del ID.",
			pt: "Vês três parágrafos com três cores diferentes: verde pela cascata, azul herdado do cartão e roxo pelos 100 pontos do ID.",
		},
		starter: {
			es: [
				{
					file: "batalla.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>La batalla por el color</title>
  <link rel="stylesheet" href="batalla.css">
</head>
<body>
  <main>
    <p class="primero">1) Dos reglas iguales me apuntan: ¿cuál gana?</p>

    <div class="tarjeta">
      <p class="una">2) Yo no declaro color: ¿de dónde lo saco?</p>
    </div>

    <p id="clave" class="pares">3) Una clase y un ID me disputan el color.</p>
  </main>
</body>
</html>`,
				},
				{
					file: "batalla.css",
					code: `/* Reset: quita márgenes y paddings de navegador; con border-box el padding y el border no agrandan las cajas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Regla A: para el párrafo 1, color rojo */
p.primero {
  color: #e74c3c;
}

/* El mismo selector otra vez: ¿cuál de las dos gana? */
p.primero {
  color: #16a085;
}

/* El contenedor declara: sus hijos heredan */
.tarjeta {
  color: #2980b9;
  border: 1px solid #3b82f6;
  padding: 12px;
}

/* Regla B: para el párrafo 3, la clase vale 10 puntos */
.pares {
  color: #e67e22;
}

/* La regla del ID vale 100 puntos */
#clave {
  color: #8e44ad;
}`,
				},
			],
			pt: [
				{
					file: "batalha.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>A batalha pelas cores</title>
  <link rel="stylesheet" href="batalha.css">
</head>
<body>
  <main>
    <p class="primeiro">1) Duas regras iguais apontam para mim: qual ganha?</p>

    <div class="cartao">
      <p class="uma">2) Eu não declaro cor: de onde tiro?</p>
    </div>

    <p id="chave" class="pares">3) Uma classe e um ID disputam a minha cor.</p>
  </main>
</body>
</html>`,
				},
				{
					file: "batalha.css",
					code: `/* Reset: tira margens e paddings do browser; com border-box o padding e a border não alargam as caixas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Regra A: para o parágrafo 1, cor vermelha */
p.primeiro {
  color: #e74c3c;
}

/* O mesmo seletor outra vez: qual das duas ganha? */
p.primeiro {
  color: #16a085;
}

/* O contentor declara: os filhos herdam */
.cartao {
  color: #2980b9;
  border: 1px solid #3b82f6;
  padding: 12px;
}

/* Regra B: para o parágrafo 3, a classe vale 10 pontos */
.pares {
  color: #e67e22;
}

/* A regra do ID vale 100 pontos */
#chave {
  color: #8e44ad;
}`,
				},
			],
		},
	},
	{
		id: 15,
		lectureId: 12,
		title: {
			es: "Las fichas del almacén",
			pt: "As fichas do armazém",
		},
		objective: {
			es: "Calcular el tamaño real de una caja y dominar el reset universal con box-sizing: border-box.",
			pt: "Calcular o tamanho real de uma caixa e dominar o reset universal com box-sizing: border-box.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en almacen.html. El enlace a almacen.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para armazem.html. A ligação a armazem.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "En almacen.css escribí el reset universal (*, *::before y *::after con margin: 0 y padding: 0) y definí .fila con width: 440px.",
				pt: "Em armazem.css escreve o reset universal (*, *::before e *::after com margin: 0 e padding: 0) e define .linha com width: 440px.",
			},
			{
				es: "Con .ficha definí width: 200px, padding: 20px, border: 6px solid #94a3b8, background-color: #fde68a y display: inline-block para que las fichas compartan línea.",
				pt: "Com .ficha define width: 200px, padding: 20px, border: 6px solid #94a3b8, background-color: #fde68a e display: inline-block para que as fichas partilhem a linha.",
			},
			{
				es: "En DevTools abrí la pestaña 'Layout' (o 'Computed' con el diagrama de caja) y medí una ficha: 200px de contenido + 40px de padding + 12px de borde = 252px. ¡Dos fichas ya no entran en la fila de 440px!",
				pt: "Nas DevTools abre o separador 'Layout' (ou 'Computed' com o diagrama da caixa) e mede uma ficha: 200px de conteúdo + 40px de padding + 12px de borda = 252px. Duas fichas já não cabem na linha de 440px!",
			},
			{
				es: "Agregá box-sizing: border-box al reset, recargá y medí de nuevo: ahora cada ficha completa mide 200px exactos y las dos caben en la fila.",
				pt: "Adiciona box-sizing: border-box ao reset, recarrega e mede outra vez: agora cada ficha completa mede 200px exatos e as duas cabem na linha.",
			},
		],
		verify: [
			{
				es: "Sin border-box, DevTools muestra content 200 + padding 40 + border 12 = 252px por ficha, y la segunda ficha cae a la línea siguiente.",
				pt: "Sem border-box, as DevTools mostram content 200 + padding 40 + border 12 = 252px por ficha, e a segunda ficha cai para a linha seguinte.",
			},
			{
				es: "Con border-box en el reset, cada ficha mide 200px de punta a punta (padding y borde contados dentro) y ambas quedan lado a lado.",
				pt: "Com border-box no reset, cada ficha mede 200px de ponta a ponta (padding e borda contados por dentro) e as duas ficam lado a lado.",
			},
			{
				es: "La fila mide 440px y las fichas usan exactamente los selectores pedidos.",
				pt: "A linha mede 440px e as fichas usam exatamente os seletores pedidos.",
			},
		],
		expected: {
			es: "Ves dos fichas amarillas lado a lado dentro de la fila, midiendo 200px cada una con su padding y su borde incluidos en el total.",
			pt: "Vês duas fichas amarelas lado a lado dentro da linha, medindo 200px cada uma com o padding e a borda incluídos no total.",
		},
		starter: {
			es: [
				{
					file: "almacen.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Las fichas del almacén</title>
  <link rel="stylesheet" href="almacen.css">
</head>
<body>
  <div class="fila">
    <div class="ficha">Ficha A</div>
    <div class="ficha">Ficha B</div>
  </div>
</body>
</html>`,
				},
				{
					file: "almacen.css",
					code: `/* 1) El reset universal: primero solo margin y padding.
   La consigna te pedirá agregar box-sizing en el paso 5. */
*, *::before, *::after {
  /* margin: 0; */
  /* padding: 0; */
}

/* 2) La fila que contiene las fichas */
.fila {
  /* width: 440px; */
}

/* 3) Cada ficha */
.ficha {
  /* width: 200px; */
  /* padding: 20px; */
  /* border: 6px solid #94a3b8; */
  /* background-color: #fde68a; */
  /* display: inline-block; */
}`,
				},
			],
			pt: [
				{
					file: "armazem.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>As fichas do armazém</title>
  <link rel="stylesheet" href="armazem.css">
</head>
<body>
  <div class="linha">
    <div class="ficha">Ficha A</div>
    <div class="ficha">Ficha B</div>
  </div>
</body>
</html>`,
				},
				{
					file: "armazem.css",
					code: `/* 1) O reset universal: primeiro só margin e padding.
   A consigna pede-te para adicionar box-sizing no passo 5. */
*, *::before, *::after {
  /* margin: 0; */
  /* padding: 0; */
}

/* 2) A linha que contém as fichas */
.linha {
  /* width: 440px; */
}

/* 3) Cada ficha */
.ficha {
  /* width: 200px; */
  /* padding: 20px; */
  /* border: 6px solid #94a3b8; */
  /* background-color: #fde68a; */
  /* display: inline-block; */
}`,
				},
			],
		},
	},
	{
		id: 16,
		lectureId: 13,
		title: {
			es: "El centro del catálogo",
			pt: "O centro do catálogo",
		},
		objective: {
			es: "Centrar un bloque con margin: 0 auto y comprobar el colapso de márgenes entre tarjetas.",
			pt: "Centrar um bloco com margin: 0 auto e confirmar o colapso de margens entre cartões.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en vivero.html. El enlace a vivero.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para viveiro.html. A ligação a viveiro.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Con .pagina definí width: 90%, max-width: 800px y margin: 0 auto, y mirá cómo el catálogo queda centrado en cualquier ancho de ventana.",
				pt: "Com .pagina define width: 90%, max-width: 800px e margin: 0 auto, e vê como o catálogo fica centrado em qualquer largura de janela.",
			},
			{
				es: "Con .tarjeta definí padding: 12px, border: 1px solid #86efac y background-color: #dcfce7. Para separar las tarjetas, dale margin-bottom: 30px a .tarjeta y margin-top: 20px a .tarjeta + .tarjeta.",
				pt: "Com .cartao define padding: 12px, border: 1px solid #86efac e background-color: #dcfce7. Para separar os cartões, dá margin-bottom: 30px a .cartao e margin-top: 20px a .cartao + .cartao.",
			},
			{
				es: "Medí el hueco entre dos tarjetas con DevTools: es 30px, no 50px. El margen mayor gana: es el colapso de márgenes, y solo pasa en vertical.",
				pt: "Mede o buraco entre dois cartões com as DevTools: é 30px, não 50px. A margem maior ganha: é o colapso de margens, e só acontece na vertical.",
			},
			{
				es: "Estirá la ventana a toda la pantalla y después apretala a un ancho chico: el bloque centrado se adapta a los dos tamaños, porque el width es porcentaje y el max-width fija el techo.",
				pt: "Estica a janela para todo o ecrã e depois estreita-a para uma largura pequena: o bloco centrado adapta-se aos dois tamanhos, porque o width é uma percentagem e o max-width fixa o teto.",
			},
		],
		verify: [
			{
				es: "En DevTools, .pagina muestra márgenes izquierdo y derecho iguales (los auto repartidos).",
				pt: "Nas DevTools, .pagina mostra margens esquerda e direita iguais (os auto repartidos).",
			},
			{
				es: "El hueco entre tarjetas es de 30px: el margen más alto colapsó al más chico.",
				pt: "O buraco entre cartões é de 30px: a margem maior colapsou a menor.",
			},
			{
				es: "El HTML no se tocó: todo el trabajo se hizo en vivero.css.",
				pt: "O HTML não foi tocado: todo o trabalho ficou feito em viveiro.css.",
			},
		],
		expected: {
			es: "Ves el catálogo centrado en la ventana y las tarjetas separadas por 30px, no por 50px.",
			pt: "Vês o catálogo centrado na janela e os cartões separados por 30px, não por 50px.",
		},
		starter: {
			es: [
				{
					file: "vivero.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vivero La Cortina</title>
  <link rel="stylesheet" href="vivero.css">
</head>
<body>
  <div class="pagina">
    <h1>Vivero La Cortina</h1>
    <p class="intro">Plantas de interior para todos los meses del año.</p>

    <section class="tarjeta">
      <h2>Monstera</h2>
      <p>Sombra ligera y riego semanal.</p>
    </section>

    <section class="tarjeta">
      <h2>Cactus</h2>
      <p>Luz directa y riego escaso.</p>
    </section>

    <section class="tarjeta">
      <h2>Bonsái</h2>
      <p>Suelo seco y paciencia de años.</p>
    </section>
  </div>
</body>
</html>`,
				},
				{
					file: "vivero.css",
					code: `/* Reset: quita márgenes y paddings de navegador; con border-box el padding y el border no agrandan las cajas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) El bloque centrado */
.pagina {
  /* width: 90%; */
  /* max-width: 800px; */
  /* margin: 0 auto; */
}

/* 2) Cada tarjeta del catálogo */
.tarjeta {
  /* padding: 12px; */
  /* border: 1px solid #86efac; */
  /* background-color: #dcfce7; */
}

/* 3) La separación entre tarjetas (y el colapso, ¡que lo mides tú!) */
.tarjeta + .tarjeta {
  /* margin-top: 20px; */
}`,
				},
			],
			pt: [
				{
					file: "viveiro.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Viveiro A Cortina</title>
  <link rel="stylesheet" href="viveiro.css">
</head>
<body>
  <div class="pagina">
    <h1>Viveiro A Cortina</h1>
    <p class="intro">Plantas de interior para todos os meses do ano.</p>

    <section class="cartao">
      <h2>Costela-de-adão</h2>
      <p>Sombra leve e rega semanal.</p>
    </section>

    <section class="cartao">
      <h2>Cacto</h2>
      <p>Luz direta e rega escassa.</p>
    </section>

    <section class="cartao">
      <h2>Bonsai</h2>
      <p>Terra seca e paciência de anos.</p>
    </section>
  </div>
</body>
</html>`,
				},
				{
					file: "viveiro.css",
					code: `/* Reset: tira margens e paddings do browser; com border-box o padding e a border não alargam as caixas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) O bloco centrado */
.pagina {
  /* width: 90%; */
  /* max-width: 800px; */
  /* margin: 0 auto; */
}

/* 2) Cada cartão do catálogo */
.cartao {
  /* padding: 12px; */
  /* border: 1px solid #86efac; */
  /* background-color: #dcfce7; */
}

/* 3) A separação entre cartões (e o colapso, cabe-te a medi-lo!) */
.cartao + .cartao {
  /* margin-top: 20px; */
}`,
				},
			],
		},
	},
	{
		id: 17,
		lectureId: 13,
		title: {
			es: "El magazine del barrio",
			pt: "A revista do bairro",
		},
		objective: {
			es: "Diferenciar display inline, block e inline-block aplicando etiquetas de categoría y botones con padding.",
			pt: "Diferenciar display inline, block e inline-block aplicando etiquetas de categoria e botões com padding.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en revista.html. El enlace a revista.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para revista.html. A ligação a revista.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "La .etiqueta es un <span>: dotale padding: 20px 12px, background-color: #fde68a, border-radius: 999px y font-size: 0.8rem. Recargá y mirá el derrame: el fondo amarillo tapa el título de arriba y el 'Leer más' de abajo sin apartarlos — eso es inline: no pide lugar para su altura.",
				pt: "A .etiqueta é um <span>: dá-lhe padding: 20px 12px, background-color: #fde68a, border-radius: 999px e font-size: 0.8rem. Recarrega e vê o transbordo: o fundo amarelo tapa o título de cima e o 'Ler mais' de baixo sem afastá-los — isso é inline: não pede lugar para a sua altura.",
			},
			{
				es: "Ahora bajá el padding a 6px 12px y agregá display: inline-block a la misma .etiqueta: el derrame desaparece y el padding vertical se respeta — inline-block mantiene el chip en la línea del texto pero con su caja completa.",
				pt: "Agora baixa o padding para 6px 12px e adiciona display: inline-block à mesma .etiqueta: o transbordo desaparece e o padding vertical é respeitado — inline-block mantém o chip na linha do texto mas com a sua caixa completa.",
			},
			{
				es: "El .boton-leer es un <a>: dotale display: inline-block, padding: 10px 20px, background-color: #2e86c1, color: white, border-radius: 4px y text-decoration: none para que parezca botón de verdad.",
				pt: "O .botao-ler é um <a>: dá-lhe display: inline-block, padding: 10px 20px, background-color: #2e86c1, color: white, border-radius: 4px e text-decoration: none para que pareça um botão de verdade.",
			},
			{
				es: "Comprobá en DevTools que cada <article> arranca en línea propia y ocupa todo el ancho: es block por defecto, como te dijo la conferencia. Con eso tienes los tres display del bloque a la vista.",
				pt: "Confirma nas DevTools que cada <article> começa em linha própria e ocupa toda a largura: é block por defeito, como a conferência disse. Com isso tens os três displays do bloco à vista.",
			},
		],
		verify: [
			{
				es: "Las etiquetas mantienen su altura con inline-block: el padding vertical ya no se pisa.",
				pt: "As etiquetas mantêm a altura com inline-block: o padding vertical já não se pisa.",
			},
			{
				es: "El botón 'Leer más' se ve como un rectángulo con padding y sin subrayado.",
				pt: "O botão 'Ler mais' aparece como um retângulo com padding e sem sublinhado.",
			},
			{
				es: "Cada article empieza en línea propia y a todo el ancho: block por defecto.",
				pt: "Cada article começa em linha própria e a toda a largura: block por defeito.",
			},
		],
		expected: {
			es: "Ves cada nota con su chip de categoría respetando el padding y un botón 'Leer más' rectangular debajo del texto.",
			pt: "Vês cada nota com o chip de categoria a respeitar o padding e um botão 'Ler mais' retangular por baixo do texto.",
		},
		starter: {
			es: [
				{
					file: "revista.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>El magazine del barrio</title>
  <link rel="stylesheet" href="revista.css">
</head>
<body>
  <main>
    <article>
      <h2>Cuatro esquinas, un mismo banco</h2>
      <p>
        La plaza del barrio estrena asientos.
        <span class="etiqueta">ciudad</span>
      </p>
      <a class="boton-leer" href="#">Leer más</a>
    </article>

    <article>
      <h2>El kiosco que aprendió CSS</h2>
      <p>
        Los diarios se ordenan solos con display.
        <span class="etiqueta">data</span>
      </p>
      <a class="boton-leer" href="#">Leer más</a>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "revista.css",
					code: `/* Reset: quita márgenes y paddings de navegador; con border-box el padding y el border no agrandan las cajas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) El chip de categoría: es un <span>, o sea inline */
.etiqueta {
  /* padding: 20px 12px; (paso 2: derrame; en el paso 3 baja a 6px 12px) */
  /* background-color: #fde68a; */
  /* border-radius: 999px; */
  /* font-size: 0.8rem; */
  /* display: inline-block; (paso 3) */
}

/* 2) El botón 'Leer más': es un <a>, también inline */
.boton-leer {
  /* display: inline-block; */
  /* padding: 10px 20px; */
  /* background-color: #2e86c1; */
  /* color: white; */
  /* border-radius: 4px; */
  /* text-decoration: none; */
}`,
				},
			],
			pt: [
				{
					file: "revista.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>A revista do bairro</title>
  <link rel="stylesheet" href="revista.css">
</head>
<body>
  <main>
    <article>
      <h2>Quatro esquinas, um mesmo banco</h2>
      <p>
        A praça do bairro estreia assentos.
        <span class="etiqueta">cidade</span>
      </p>
      <a class="botao-ler" href="#">Ler mais</a>
    </article>

    <article>
      <h2>O quiosque que aprendeu CSS</h2>
      <p>
        Os jornais ordenam-se sozinhos com display.
        <span class="etiqueta">dados</span>
      </p>
      <a class="botao-ler" href="#">Ler mais</a>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "revista.css",
					code: `/* Reset: tira margens e paddings do browser; com border-box o padding e a border não alargam as caixas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) O chip de categoria: é um <span>, ou seja inline */
.etiqueta {
  /* padding: 20px 12px; (passo 2: transbordo; no passo 3 baixa para 6px 12px) */
  /* background-color: #fde68a; */
  /* border-radius: 999px; */
  /* font-size: 0.8rem; */
  /* display: inline-block; (passo 3) */
}

/* 2) O botão 'Ler mais': é um <a>, também inline */
.botao-ler {
  /* display: inline-block; */
  /* padding: 10px 20px; */
  /* background-color: #2e86c1; */
  /* color: white; */
  /* border-radius: 4px; */
  /* text-decoration: none; */
}`,
				},
			],
		},
	},
	{
		id: 18,
		lectureId: 14,
		title: {
			es: "El ranking de la liga",
			pt: "O ranking da liga",
		},
		objective: {
			es: "Pegar la cabecera de una tabla con sticky y elevar una insignia con position: relative y z-index.",
			pt: "Colar o cabeçalho de uma tabela com sticky e elevar uma insígnia com position: relative e z-index.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en liga.html. El enlace a liga.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para liga.html. A ligação a liga.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Con .tabla definí max-height: 160px y overflow-y: auto: ese div pequeño es el que hace scroll por su cuenta. En .tabla ul poné además list-style: none, para que las filas no arrastren las viñetas del navegador.",
				pt: "Com .tabela define max-height: 160px e overflow-y: auto: esse div pequeno é quem faz scroll por conta própria. Em .tabela ul põe também list-style: none, para as linhas não arrastarem os marcadores do navegador.",
			},
			{
				es: "Con .cabecera-tabla, además del fondo azul y el color blanco, definí position: sticky y top: 0, y probá el scroll dentro del div: la cabecera se queda pegada arriba.",
				pt: "Com .cabecalho-tabela, além do fundo azul e da cor branca, define position: sticky e top: 0, e experimenta o scroll dentro do div: o cabeçalho fica colado em cima.",
			},
			{
				es: "Con .numero (todas las posiciones) definí font-weight: bold. Para la insignia del primer puesto, con .pri definí position: relative, z-index: 2 y el look de insignia: background-color: #e67e22, color: white, padding: 2px 7px y border-radius: 999px — el número queda dentro de un circulito naranja. Al hacer scroll, cuando la fila 1 entra en la zona de la cabecera, el número pasa por encima del azul — un posicionado con z-index positivo le gana a la cabecera, que no tiene z-index — sin salir de su lugar en el flujo.",
				pt: "Com .numero (todas as posições) define font-weight: bold. Para a insígnia do primeiro lugar, com .pri define position: relative, z-index: 2 e o visual de insígnia: background-color: #e67e22, color: white, padding: 2px 7px e border-radius: 999px — o número fica dentro de um círculo laranja. Ao fazer o scroll, quando a fila 1 entra na zona do cabeçalho, o número passa por cima do azul — um posicionado com z-index positivo ganha do cabeçalho, que não tem z-index — sem sair do seu lugar no fluxo.",
			},
			{
				es: "Experimento final: cambiá el z-index de .pri a 2000 y recargá: no cambia nada. 2 o 2000, el positivo ya le ganaba a la cabecera sin z-index (auto vale 0): el z-index compara números dentro de la misma pila, no hay números mágicos. Para que la cabecera gane, dale a .cabecera-tabla z-index: 3: la insignia pasa por debajo, como las cabeceras fijas de la vida real. Dejá la cabecera con 3 y el .pri con 2.",
				pt: "Experimento final: muda o z-index de .pri para 2000 e recarrega: não muda nada. 2 ou 2000, o positivo já ganhava do cabeçalho sem z-index (auto vale 0): o z-index compara números dentro da mesma pilha, não há números mágicos. Para o cabeçalho ganhar, dá ao .cabecalho-tabela z-index: 3: a insígnia fica por baixo, como os cabeçalhos fixos da vida real. Deixa o cabeçalho com 3 e o .pri com 2.",
			},
		],
		verify: [
			{
				es: "Al hacer el scroll dentro de .tabla, la cabecera azul se queda pegada arriba y las filas pasan por debajo.",
				pt: "Ao fazer o scroll dentro de .tabela, o cabeçalho azul fica colado em cima e as linhas passam por baixo.",
			},
			{
				es: "Con la cabecera en z-index: 3, las filas — incluida la insignia — pasan por debajo: el mayor número de la pila decide.",
				pt: "Com a cabeçalho em z-index: 3, as filas — incluindo a insígnia — passam por baixo: o número maior da pilha decide.",
			},
			{
				es: "Si le sacás position a la insignia (o la dejás en static), el z-index deja de actuar: solo funciona en elementos posicionados.",
				pt: "Se lhe tirares o position à insígnia (ou o deixares em static), o z-index deixa de atuar: só funciona em elementos posicionados.",
			},
		],
		expected: {
			es: "Ves la cabecera azul pegada arriba del ranking al hacer scroll y la insignia del puesto 1 tapando el borde de su fila.",
			pt: "Vês o cabeçalho azul colado no topo do ranking ao fazer scroll e a insígnia do lugar 1 a tapar a borda da sua linha.",
		},
		starter: {
			es: [
				{
					file: "liga.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>El ranking de la liga</title>
  <link rel="stylesheet" href="liga.css">
</head>
<body>
  <div class="tabla">
    <div class="cabecera-tabla">Clasificación · Jornada 12</div>
    <ul>
      <li><span class="numero pri">1</span> Atlético Norte</li>
      <li><span class="numero">2</span> Río Verde</li>
      <li><span class="numero">3</span> Estrella Roja</li>
      <li><span class="numero">4</span> Costa Azul</li>
      <li><span class="numero">5</span> Nervión</li>
      <li><span class="numero">6</span> Portuario</li>
      <li><span class="numero">7</span> Bosque Viejo</li>
      <li><span class="numero">8</span> Salinero</li>
    </ul>
  </div>
</body>
</html>`,
				},
				{
					file: "liga.css",
					code: `/* Reset: quita márgenes y paddings de navegador; con border-box el padding y el border no agrandan las cajas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) El contenedor que hace scroll */
.tabla {
  /* max-height: 160px; */
  /* overflow-y: auto; */
}

/* 2) La cabecera que se pega al hacer scroll */
.cabecera-tabla {
  /* background-color: #2980b9; */
  /* color: white; */
  /* padding: 8px 12px; */
  /* position: sticky; */
  /* top: 0; */
  /* z-index: 3; (experimento final) */
}

/* 3) Limpieza de la lista */
.tabla ul {
  /* margin: 0; padding: 0; list-style: none; */
}
.tabla li {
  /* padding: 8px 12px; border-top: 1px solid #e5e7eb; */
}

/* 4) Los números de posición y la insignia elevada */
.numero {
  /* font-weight: bold; */
}
.pri {
  /* position: relative; */
  /* z-index: 2; */
  /* background-color: #e67e22; */
  /* color: white; */
  /* padding: 2px 7px; */
  /* border-radius: 999px; */
}`,
				},
			],
			pt: [
				{
					file: "liga.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>O ranking da liga</title>
  <link rel="stylesheet" href="liga.css">
</head>
<body>
  <div class="tabela">
    <div class="cabecalho-tabela">Classificação · Jornada 12</div>
    <ul>
      <li><span class="numero pri">1</span> Atlético Norte</li>
      <li><span class="numero">2</span> Rio Verde</li>
      <li><span class="numero">3</span> Estrela Vermelha</li>
      <li><span class="numero">4</span> Costa Azul</li>
      <li><span class="numero">5</span> Nervión</li>
      <li><span class="numero">6</span> Portuário</li>
      <li><span class="numero">7</span> Bosque Velho</li>
      <li><span class="numero">8</span> Salineiro</li>
    </ul>
  </div>
</body>
</html>`,
				},
				{
					file: "liga.css",
					code: `/* Reset: tira margens e paddings do browser; com border-box o padding e a border não alargam as caixas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) O contentor que faz scroll */
.tabela {
  /* max-height: 160px; */
  /* overflow-y: auto; */
}

/* 2) O cabeçalho que se cola ao scroll */
.cabecalho-tabela {
  /* background-color: #2980b9; */
  /* color: white; */
  /* padding: 8px 12px; */
  /* position: sticky; */
  /* top: 0; */
  /* z-index: 3; (experimento final) */
}

/* 3) Arrumação da lista */
.tabela ul {
  /* margin: 0; padding: 0; list-style: none; */
}
.tabela li {
  /* padding: 8px 12px; border-top: 1px solid #e5e7eb; */
}

/* 4) Os números de posição e a insígnia elevada */
.numero {
  /* font-weight: bold; */
}
.pri {
  /* position: relative; */
  /* z-index: 2; */
  /* background-color: #e67e22; */
  /* color: white; */
  /* padding: 2px 7px; */
  /* border-radius: 999px; */
}`,
				},
			],
		},
	},
	{
		id: 19,
		lectureId: 14,
		title: {
			es: "Integrador: el modal de reservas",
			pt: "Integrador: o modal das reservas",
		},
		objective: {
			es: "Montar un modal completo con overlay fijo, contenido centrado y una jerarquía de z-index bien ordenada.",
			pt: "Montar um modal completo com overlay fixo, conteúdo centrado e uma hierarquia de z-index bem ordenada.",
		},
		steps: [
			{
				es: "Copiá el código inicial de abajo en reservas.html. El enlace a reservas.css ya está en el head: creá ese archivo en la misma carpeta.",
				pt: "Copia o código inicial abaixo para reservas.html. A ligação a reservas.css já está no head: cria esse ficheiro na mesma pasta.",
			},
			{
				es: "Base: con body definí font-family: sans-serif, un background-color claro y padding. Con .pagina volvé a aplicar el centrado del módulo: max-width: 640px y margin: 0 auto. Y con button definí background-color: #2e86c1, color: white, border: none, padding: 8px 12px y border-radius: 4px. Todo lo aprendido se usa.",
				pt: "Base: com body define font-family: sans-serif, um background-color claro e padding. Com .pagina volta a aplicar a centralização do módulo: max-width: 640px e margin: 0 auto. E com button define background-color: #2e86c1, color: white, border: none, padding: 8px 12px e border-radius: 4px. Tudo o que aprendeu dá-se uso.",
			},
			{
				es: "El overlay: con .overlay definí position: fixed, top: 0, left: 0, width: 100%, height: 100%, background-color: rgba(0, 0, 0, 0.5) y z-index: 10.",
				pt: "O overlay: com .overlay define position: fixed, top: 0, left: 0, width: 100%, height: 100%, background-color: rgba(0, 0, 0, 0.5) e z-index: 10.",
			},
			{
				es: "El contenido: con .modal-content definí position: fixed, top: 50% y left: 50% — con eso la esquina del modal cae en el medio de la pantalla — y transform: translate(-50%, -50%), que lo empuja hacia atrás la mitad de su propio ancho y su propia altura: la esquina pasa a ser su centro. Es la receta clásica del centrado absoluto; el transform ganará su sección propia más adelante. A todo eso sumale background-color: white, padding: 24px, width: 320px, border-radius: 8px y z-index: 20.",
				pt: "O conteúdo: com .modal-content define position: fixed, top: 50% e left: 50% — com isso o canto do modal cai no meio do ecrã — e transform: translate(-50%, -50%), que o empurra de volta metade da sua própria largura e da sua própria altura: o canto passa a ser o seu centro. É a receita clássica do centrado absoluto; o transform ganará a sua secção própria mais adiante. A tudo isso soma background-color: white, padding: 24px, width: 320px, border-radius: 8px e z-index: 20.",
			},
			{
				es: "Prueba de jerarquía: cambiá el z-index del modal a 5 (debajo del overlay 10) y mirá cómo el modal queda tapado. Volvé a ponerlo en 20: el orden del eje Z lo decidís vos.",
				pt: "Prova de hierarquia: muda o z-index do modal para 5 (por baixo do overlay 10) e vê como o modal fica tapado. Volta a pô-lo em 20: a ordem do eixo Z decide-a tu.",
			},
		],
		verify: [
			{
				es: "El modal está centrado (viewport) y flotando sobre un fondo oscuro que cubre toda la página.",
				pt: "O modal está centrado no viewport e a flutuar sobre um fundo escuro que cobre toda a página.",
			},
			{
				es: "El overlay no tapa al modal: 20 > 10. Si intercambiás los z-index, el overlay gana: la jerarquía es real.",
				pt: "O overlay não tapa o modal: 20 > 10. Se trocares os z-index, o overlay ganha: a hierarquia é real.",
			},
			{
				es: "La página base sigue a la vista y centrada: el modal se superpone sin romper el flujo, porque fixed lo saca del documento.",
				pt: "A página base continua à vista e centrada: o modal sobrepõe-se sem quebrar o fluxo, porque o fixed o retira do documento.",
			},
		],
		expected: {
			es: "Ves la página del teatro centrada y, encima de todo, el fondo oscuro con el modal blanco 'Lista de espera' centrado en la pantalla.",
			pt: "Vês a página do teatro centrada e, por cima de tudo, o fundo escuro com o modal branco 'Lista de espera' centrado no ecrã.",
		},
		starter: {
			es: [
				{
					file: "reservas.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reservas del teatro El Faro</title>
  <link rel="stylesheet" href="reservas.css">
</head>
<body>
  <div class="pagina">
    <h1>Reservas del teatro El Faro</h1>
    <p>La función de esta noche está llena. Confirmá tus datos abajo para entrar en la lista de espera.</p>
    <button type="button">Abrir lista de espera</button>
  </div>

  <div class="overlay"></div>
  <div class="modal-content">
    <h2>Lista de espera</h2>
    <p>Confirmá tu correo para entrar en la lista de espera.</p>
    <input type="email" placeholder="tu@correo.com">
    <button type="button">Confirmar</button>
  </div>
</body>
</html>`,
				},
				{
					file: "reservas.css",
					code: `/* Reset: quita márgenes y paddings de navegador; con border-box el padding y el border no agrandan las cajas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) Base */
body {
  /* font-family: sans-serif; */
  /* background-color: #f3f4f6; */
  /* padding: 32px 16px; */
}
.pagina {
  /* max-width: 640px; */
  /* margin: 0 auto; */
}

/* Los botones con estilo propio */
button {
  /* background-color: #2e86c1; */
  /* color: white; */
  /* border: none; */
  /* padding: 8px 12px; */
  /* border-radius: 4px; */
}

/* 2) El overlay: cubre toda la pantalla */
.overlay {
  /* position: fixed; */
  /* top: 0; */
  /* left: 0; */
  /* width: 100%; */
  /* height: 100%; */
  /* background-color: rgba(0, 0, 0, 0.5); */
  /* z-index: 10; */
}

/* 3) El modal: flotando centrado por encima del overlay */
.modal-content {
  /* position: fixed; */
  /* top: 50%; */
  /* left: 50%; */
  /* transform: translate(-50%, -50%); */
  /* background-color: white; */
  /* padding: 24px; */
  /* width: 320px; */
  /* border-radius: 8px; */
  /* z-index: 20; */
}`,
				},
			],
			pt: [
				{
					file: "reservas.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reservas do teatro O Farol</title>
  <link rel="stylesheet" href="reservas.css">
</head>
<body>
  <div class="pagina">
    <h1>Reservas do teatro O Farol</h1>
    <p>A sessão de hoje está esgotada. Confirma os teus dados em baixo para entrar na lista de espera.</p>
    <button type="button">Abrir lista de espera</button>
  </div>

  <div class="overlay"></div>
  <div class="modal-content">
    <h2>Lista de espera</h2>
    <p>Confirma o teu e-mail para entrar na lista de espera.</p>
    <input type="email" placeholder="teu@email.com">
    <button type="button">Confirmar</button>
  </div>
</body>
</html>`,
				},
				{
					file: "reservas.css",
					code: `/* Reset: tira margens e paddings do browser; com border-box o padding e a border não alargam as caixas */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 1) Base */
body {
  /* font-family: sans-serif; */
  /* background-color: #f3f4f6; */
  /* padding: 32px 16px; */
}
.pagina {
  /* max-width: 640px; */
  /* margin: 0 auto; */
}

/* Os botões com estilo próprio */
button {
  /* background-color: #2e86c1; */
  /* color: white; */
  /* border: none; */
  /* padding: 8px 12px; */
  /* border-radius: 4px; */
}

/* 2) O overlay: cobre todo o ecrã */
.overlay {
  /* position: fixed; */
  /* top: 0; */
  /* left: 0; */
  /* width: 100%; */
  /* height: 100%; */
  /* background-color: rgba(0, 0, 0, 0.5); */
  /* z-index: 10; */
}

/* 3) O modal: a flutuar centrado por cima do overlay */
.modal-content {
  /* position: fixed; */
  /* top: 50%; */
  /* left: 50%; */
  /* transform: translate(-50%, -50%); */
  /* background-color: white; */
  /* padding: 24px; */
  /* width: 320px; */
  /* border-radius: 8px; */
  /* z-index: 20; */
}`,
				},
			],
		},
	},
];

export const labModulo4: LabExercise[] = [
	{
		id: 20,
		lectureId: 18,
		title: {
			es: "Mobile-first: la base en una columna",
			pt: "Mobile-first: a base numa coluna",
		},
		objective: {
			es: "Armar la base mobile-first de una galería: una sola columna, anchos fluidos y sin scroll horizontal.",
			pt: "Montar a base mobile-first de uma galeria: uma só coluna, larguras fluidas e sem scroll horizontal.",
		},
		steps: [
			{
				es: "Copiá los dos archivos (galeria.html y galeria.css) en una misma carpeta y abrí galeria.html con Live Server. El HTML ya trae las tres tarjetas: vos completás el CSS.",
				pt: "Copia os dois ficheiros (galeria.html e galeria.css) para a mesma pasta e abre galeria.html com o Live Server. O HTML já traz os três cartões: tu completas o CSS.",
			},
			{
				es: "En galeria.css, aplicá un reset mínimo: * { box-sizing: border-box; } y body { margin: 0; }.",
				pt: "Em galeria.css, aplica um reset mínimo: * { box-sizing: border-box; } e body { margin: 0; }.",
			},
			{
				es: "Dale al contenedor .galeria un ancho fluido: width: 100%, max-width: 1100px, margin: 0 auto y padding en rem. Nada de width fija en píxeles.",
				pt: "Dá ao contentor .galeria uma largura fluida: width: 100%, max-width: 1100px, margin: 0 auto e padding em rem. Nada de width fixa em píxeis.",
			},
			{
				es: "Convertí .galeria en una cuadrícula de una sola columna con display: grid, grid-template-columns: 1fr y gap: 1rem.",
				pt: "Converte .galeria numa grelha de uma só coluna com display: grid, grid-template-columns: 1fr e gap: 1rem.",
			},
			{
				es: "Estilá las .tarjeta con fondo, borde, border-radius y padding en rem, para que las medidas internas no dependan del ancho de la pantalla.",
				pt: "Estiliza os .cartao com fundo, borda, border-radius e padding em rem, para que as medidas internas não dependam da largura do ecrã.",
			},
			{
				es: "Abrí DevTools, activá el modo responsive y arrastrá el ancho desde 320px hasta pantalla completa: las tarjetas deben apilarse siempre y no debe aparecer scroll horizontal.",
				pt: "Abre as DevTools, ativa o modo responsivo e arrasta a largura desde 320px até ecrã completo: os cartões devem empilhar-se sempre e não deve aparecer scroll horizontal.",
			},
		],
		verify: [
			{
				es: "Las tres tarjetas se apilan una debajo de otra en cualquier ancho.",
				pt: "Os três cartões empilham-se uns por baixo dos outros em qualquer largura.",
			},
			{
				es: "No aparece scroll horizontal con la ventana a 320px.",
				pt: "Não aparece scroll horizontal com a janela a 320px.",
			},
			{
				es: ".galeria ocupa el 100% del ancho disponible y se detiene en 1100px en pantallas grandes.",
				pt: ".galeria ocupa 100% da largura disponível e para nos 1100px em ecrãs grandes.",
			},
			{
				es: "Paddings y gap están en rem, no en píxeles fijos.",
				pt: "Paddings e gap estão em rem, não em píxeis fixos.",
			},
		],
		expected: {
			es: "Tres tarjetas apiladas a ancho completo, con márgenes internos fluidos y sin scroll horizontal en ningún tamaño.",
			pt: "Três cartões empilhados a largura completa, com margens internas fluidas e sem scroll horizontal em nenhum tamanho.",
		},
		starter: {
			es: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galería mobile-first</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="tarjeta">
      <h2>Cuaderno de campo</h2>
      <p>Notas, bocetos y fotos de cada salida.</p>
    </article>
    <article class="tarjeta">
      <h2>Mapa de rutas</h2>
      <p>Los caminos que ya recorrimos, sin atajos.</p>
    </article>
    <article class="tarjeta">
      <h2>Bitácora</h2>
      <p>Qué aprendimos en cada etapa del proyecto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `/* Reset mínimo: el padding y el border no agrandan las cajas */
/* * { box-sizing: border-box; } */
/* body { margin: 0; } */

/* 1) Contenedor fluido: nunca más ancho que la pantalla */
.galeria {
  /* width: 100%; */
  /* max-width: 1100px; */
  /* margin: 0 auto; */
  /* padding: 1rem; */
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 1rem; */
}

/* 2) Tarjetas: medidas internas en rem */
.tarjeta {
  /* background-color: #f8fafc; */
  /* border: 1px solid #cbd5e1; */
  /* border-radius: 0.75rem; */
  /* padding: 1.25rem; */
}

.tarjeta h2 {
  /* margin: 0 0 0.5rem; */
  /* font-size: 1.25rem; */
}

.tarjeta p {
  /* margin: 0; */
  /* line-height: 1.6; */
}`,
				},
			],
			pt: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galeria mobile-first</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="cartao">
      <h2>Caderno de campo</h2>
      <p>Notas, esboços e fotos de cada saída.</p>
    </article>
    <article class="cartao">
      <h2>Mapa de rotas</h2>
      <p>Os caminhos que já percorremos, sem atalhos.</p>
    </article>
    <article class="cartao">
      <h2>Diário de bordo</h2>
      <p>O que aprendemos em cada etapa do projeto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `/* Reset mínimo: o padding e a borda não aumentam as caixas */
/* * { box-sizing: border-box; } */
/* body { margin: 0; } */

/* 1) Contentor fluido: nunca mais largo que o ecrã */
.galeria {
  /* width: 100%; */
  /* max-width: 1100px; */
  /* margin: 0 auto; */
  /* padding: 1rem; */
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 1rem; */
}

/* 2) Cartões: medidas internas em rem */
.cartao {
  /* background-color: #f8fafc; */
  /* border: 1px solid #cbd5e1; */
  /* border-radius: 0.75rem; */
  /* padding: 1.25rem; */
}

.cartao h2 {
  /* margin: 0 0 0.5rem; */
  /* font-size: 1.25rem; */
}

.cartao p {
  /* margin: 0; */
  /* line-height: 1.6; */
}`,
				},
			],
		},
	},
	{
		id: 21,
		lectureId: 18,
		title: {
			es: "Tu primer breakpoint: de una a tres columnas",
			pt: "O teu primeiro breakpoint: de uma a três colunas",
		},
		objective: {
			es: "Añadir dos media queries con min-width para que la galería pase de una a dos y de dos a tres columnas.",
			pt: "Adicionar duas media queries com min-width para que a galeria passe de uma a duas e de duas a três colunas.",
		},
		steps: [
			{
				es: "Partí del ejercicio anterior: la misma galería de tres tarjetas con la base mobile-first en una columna.",
				pt: "Parte do exercício anterior: a mesma galeria de três cartões com a base mobile-first numa coluna.",
			},
			{
				es: "Agregá la primera media query: @media (min-width: 768px) { .galeria { grid-template-columns: repeat(2, 1fr); } }.",
				pt: "Adiciona a primeira media query: @media (min-width: 768px) { .galeria { grid-template-columns: repeat(2, 1fr); } }.",
			},
			{
				es: "Agregá la segunda: @media (min-width: 1024px) { .galeria { grid-template-columns: repeat(3, 1fr); } }.",
				pt: "Adiciona a segunda: @media (min-width: 1024px) { .galeria { grid-template-columns: repeat(3, 1fr); } }.",
			},
			{
				es: "Mantené la base fuera de las media queries: los estilos móviles se escriben primero y las queries sólo agregan.",
				pt: "Mantém a base fora das media queries: os estilos móveis escrevem-se primeiro e as queries só acrescentam.",
			},
			{
				es: "En DevTools, probá 767px, 768px, 1023px y 1024px, y observá cuántas columnas hay en cada ancho.",
				pt: "Nas DevTools, testa 767px, 768px, 1023px e 1024px, e observa quantas colunas há em cada largura.",
			},
			{
				es: "No mezcles max-width con min-width: si los dos enfoques conviven, el resultado deja de ser predecible.",
				pt: "Não mistures max-width com min-width: se as duas abordagens convivem, o resultado deixa de ser previsível.",
			},
		],
		verify: [
			{
				es: "En 767px o menos se ve una sola columna.",
				pt: "Em 767px ou menos vê-se uma só coluna.",
			},
			{
				es: "Entre 768px y 1023px se ven dos columnas.",
				pt: "Entre 768px e 1023px vêem-se duas colunas.",
			},
			{
				es: "En 1024px o más se ven tres columnas.",
				pt: "Em 1024px ou mais vêem-se três colunas.",
			},
			{
				es: "Al cambiar de ancho no hay saltos raros: cada query sólo reemplaza grid-template-columns.",
				pt: "Ao mudar de largura não há saltos estranhos: cada query só substitui grid-template-columns.",
			},
		],
		expected: {
			es: "La galería pasa de una columna a dos desde 768px y a tres desde 1024px, sin tocar los estilos base.",
			pt: "A galeria passa de uma coluna a duas desde 768px e a três desde 1024px, sem tocar nos estilos base.",
		},
		starter: {
			es: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galería con breakpoints</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="tarjeta">
      <h2>Cuaderno de campo</h2>
      <p>Notas, bocetos y fotos de cada salida.</p>
    </article>
    <article class="tarjeta">
      <h2>Mapa de rutas</h2>
      <p>Los caminos que ya recorrimos, sin atajos.</p>
    </article>
    <article class="tarjeta">
      <h2>Bitácora</h2>
      <p>Qué aprendimos en cada etapa del proyecto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* Base mobile-first: una sola columna */
.galeria {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.tarjeta {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 1.25rem;
}

.tarjeta h2 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
}

.tarjeta p {
  margin: 0;
  line-height: 1.6;
}

/* 1) Desde 768px: dos columnas */
/* @media (min-width: 768px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(2, 1fr); */
/*   } */
/* } */

/* 2) Desde 1024px: tres columnas */
/* @media (min-width: 1024px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(3, 1fr); */
/*   } */
/* } */`,
				},
			],
			pt: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galeria com breakpoints</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="cartao">
      <h2>Caderno de campo</h2>
      <p>Notas, esboços e fotos de cada saída.</p>
    </article>
    <article class="cartao">
      <h2>Mapa de rotas</h2>
      <p>Os caminhos que já percorremos, sem atalhos.</p>
    </article>
    <article class="cartao">
      <h2>Diário de bordo</h2>
      <p>O que aprendemos em cada etapa do projeto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* Base mobile-first: uma só coluna */
.galeria {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.cartao {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 1.25rem;
}

.cartao h2 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
}

.cartao p {
  margin: 0;
  line-height: 1.6;
}

/* 1) Desde 768px: duas colunas */
/* @media (min-width: 768px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(2, 1fr); */
/*   } */
/* } */

/* 2) Desde 1024px: três colunas */
/* @media (min-width: 1024px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(3, 1fr); */
/*   } */
/* } */`,
				},
			],
		},
	},
	{
		id: 22,
		lectureId: 18,
		title: {
			es: "Imágenes y texto que no se desbordan",
			pt: "Imagens e texto que não transbordam",
		},
		objective: {
			es: "Hacer que imágenes y tipografía se adapten al ancho de cada tarjeta sin romper la maquetación.",
			pt: "Fazer com que imagens e tipografia se adaptem à largura de cada cartão sem quebrar a maquetação.",
		},
		steps: [
			{
				es: "Partí de la galería con breakpoints del ejercicio anterior y agregá una imagen dentro de cada tarjeta con su atributo alt.",
				pt: "Parte da galeria com breakpoints do exercício anterior e acrescenta uma imagem dentro de cada cartão com o seu atributo alt.",
			},
			{
				es: "Aplicá la regla de oro de las imágenes: img { display: block; max-width: 100%; height: auto; border-radius: 0.5rem; }.",
				pt: "Aplica a regra de ouro das imagens: img { display: block; max-width: 100%; height: auto; border-radius: 0.5rem; }.",
			},
			{
				es: "Fijá una proporción uniforme con aspect-ratio: 16 / 9 y object-fit: cover, para que las tres tarjetas midan lo mismo.",
				pt: "Fixa uma proporção uniforme com aspect-ratio: 16 / 9 e object-fit: cover, para que os três cartões meçam o mesmo.",
			},
			{
				es: "Escalá el título con clamp(): font-size: clamp(1.1rem, 2.5vw, 1.5rem).",
				pt: "Escala o título com clamp(): font-size: clamp(1.1rem, 2.5vw, 1.5rem).",
			},
			{
				es: "Dejá el cuerpo en 1rem con line-height: 1.6: nunca uses anchos fijos en píxeles para el texto.",
				pt: "Deixa o corpo em 1rem com line-height: 1.6: nunca uses larguras fixas em píxeis para o texto.",
			},
			{
				es: "Redimensioná la ventana y comprobá que la imagen encoge con la tarjeta y que el texto sigue legible.",
				pt: "Redimensiona a janela e confirma que a imagem encolhe com o cartão e que o texto continua legível.",
			},
		],
		verify: [
			{
				es: "La imagen nunca sobresale del borde de su tarjeta.",
				pt: "A imagem nunca sobressai da borda do seu cartão.",
			},
			{
				es: "Las tres imágenes conservan la proporción 16/9 sin deformarse.",
				pt: "As três imagens mantêm a proporção 16/9 sem se deformarem.",
			},
			{
				es: "El título escala entre 1.1rem y 1.5rem según el ancho de la ventana.",
				pt: "O título escala entre 1.1rem e 1.5rem conforme a largura da janela.",
			},
			{
				es: "No aparece scroll horizontal ni saltos de layout al cargar las imágenes.",
				pt: "Não aparece scroll horizontal nem saltos de layout ao carregar as imagens.",
			},
		],
		expected: {
			es: "Cada tarjeta muestra su imagen recortada a 16/9 dentro de su ancho y un título que escala suavemente con la ventana.",
			pt: "Cada cartão mostra a sua imagem recortada a 16/9 dentro da sua largura e um título que escala suavemente com a janela.",
		},
		starter: {
			es: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galería con imágenes fluidas</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="tarjeta">
      <img src="https://picsum.photos/seed/lab22a/640/360" alt="Sendero entre árboles" loading="lazy">
      <h2>Cuaderno de campo</h2>
      <p>Notas, bocetos y fotos de cada salida.</p>
    </article>
    <article class="tarjeta">
      <img src="https://picsum.photos/seed/lab22b/640/360" alt="Mapa dibujado a mano" loading="lazy">
      <h2>Mapa de rutas</h2>
      <p>Los caminos que ya recorrimos, sin atajos.</p>
    </article>
    <article class="tarjeta">
      <img src="https://picsum.photos/seed/lab22c/640/360" alt="Páginas de un cuaderno" loading="lazy">
      <h2>Bitácora</h2>
      <p>Qué aprendimos en cada etapa del proyecto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

.galeria {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .galeria {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .galeria {
    grid-template-columns: repeat(3, 1fr);
  }
}

.tarjeta {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 1rem;
}

/* 1) Imagen fluida: nunca más ancha que su tarjeta */
.tarjeta img {
  /* display: block; */
  /* max-width: 100%; */
  /* height: auto; */
  /* aspect-ratio: 16 / 9; */
  /* object-fit: cover; */
  /* border-radius: 0.5rem; */
}

/* 2) Título que escala entre un mínimo y un máximo */
.tarjeta h2 {
  /* margin: 1rem 0 0.5rem; */
  /* font-size: clamp(1.1rem, 2.5vw, 1.5rem); */
}

.tarjeta p {
  /* margin: 0; */
  /* font-size: 1rem; */
  /* line-height: 1.6; */
}`,
				},
			],
			pt: [
				{
					file: "galeria.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Galeria com imagens fluidas</title>
  <link rel="stylesheet" href="galeria.css">
</head>
<body>
  <main class="galeria">
    <article class="cartao">
      <img src="https://picsum.photos/seed/lab22a/640/360" alt="Trilho entre árvores" loading="lazy">
      <h2>Caderno de campo</h2>
      <p>Notas, esboços e fotos de cada saída.</p>
    </article>
    <article class="cartao">
      <img src="https://picsum.photos/seed/lab22b/640/360" alt="Mapa desenhado à mão" loading="lazy">
      <h2>Mapa de rotas</h2>
      <p>Os caminhos que já percorremos, sem atalhos.</p>
    </article>
    <article class="cartao">
      <img src="https://picsum.photos/seed/lab22c/640/360" alt="Páginas de um caderno" loading="lazy">
      <h2>Diário de bordo</h2>
      <p>O que aprendemos em cada etapa do projeto.</p>
    </article>
  </main>
</body>
</html>`,
				},
				{
					file: "galeria.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

.galeria {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .galeria {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .galeria {
    grid-template-columns: repeat(3, 1fr);
  }
}

.cartao {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 1rem;
}

/* 1) Imagem fluida: nunca mais larga que o seu cartão */
.cartao img {
  /* display: block; */
  /* max-width: 100%; */
  /* height: auto; */
  /* aspect-ratio: 16 / 9; */
  /* object-fit: cover; */
  /* border-radius: 0.5rem; */
}

/* 2) Título que escala entre um mínimo e um máximo */
.cartao h2 {
  /* margin: 1rem 0 0.5rem; */
  /* font-size: clamp(1.1rem, 2.5vw, 1.5rem); */
}

.cartao p {
  /* margin: 0; */
  /* font-size: 1rem; */
  /* line-height: 1.6; */
}`,
				},
			],
		},
	},
	{
		id: 23,
		lectureId: 18,
		title: {
			es: "Bento base: grid-template-areas en una columna",
			pt: "Bento base: grid-template-areas numa coluna",
		},
		objective: {
			es: "Nombrar cinco áreas con grid-template-areas y colocar cada celda con grid-area, empezando por la base de una columna.",
			pt: "Nomear cinco áreas com grid-template-areas e colocar cada célula com grid-area, começando pela base de uma coluna.",
		},
		steps: [
			{
				es: "Copiá bento.html y bento.css y abrí el HTML. Las cinco celdas ya están en orden: hero, aside2, aside3, aside4 y aside5.",
				pt: "Copia bento.html e bento.css e abre o HTML. As cinco células já estão na ordem: hero, aside2, aside3, aside4 e aside5.",
			},
			{
				es: "En .bento, activá display: grid, gap: 0.75rem y grid-template-columns: 1fr.",
				pt: "Em .bento, ativa display: grid, gap: 0.75rem e grid-template-columns: 1fr.",
			},
			{
				es: 'Declará las áreas en una sola columna: grid-template-areas: "hero" "aside2" "aside3" "aside4" "aside5";.',
				pt: 'Declara as áreas numa só coluna: grid-template-areas: "hero" "aside2" "aside3" "aside4" "aside5";.',
			},
			{
				es: "Asigná cada celda con la pseudo-clase :nth-child: .bento .celda:nth-child(1) { grid-area: hero; } y así hasta la quinta.",
				pt: "Atribui cada célula com a pseudo-classe :nth-child: .bento .celula:nth-child(1) { grid-area: hero; } e assim até à quinta.",
			},
			{
				es: "Cada nombre del template debe tener su celda asignada: si falta uno, esa área queda vacía y el layout se desarma.",
				pt: "Cada nome do template deve ter a sua célula atribuída: se falta um, essa área fica vazia e o layout desmancha-se.",
			},
			{
				es: "Comprobalo en DevTools: al seleccionar cada celda, el panel de Grid debe mostrar el área con su nombre.",
				pt: "Confirma-o nas DevTools: ao selecionar cada célula, o painel de Grid deve mostrar a área com o seu nome.",
			},
		],
		verify: [
			{
				es: "Las cinco celdas se apilan en el orden hero, aside2, aside3, aside4 y aside5.",
				pt: "As cinco células empilham-se na ordem hero, aside2, aside3, aside4 e aside5.",
			},
			{
				es: "Cada celda declara un grid-area que existe en el template.",
				pt: "Cada célula declara um grid-area que existe no template.",
			},
			{
				es: "Al quitar un nombre del template, su celda pierde la posición: entendés por qué no puede faltar.",
				pt: "Ao tirar um nome do template, a sua célula perde a posição: entendes porque não pode faltar.",
			},
			{
				es: "El gap separa las celdas de forma uniforme.",
				pt: "O gap separa as células de forma uniforme.",
			},
		],
		expected: {
			es: "Cinco celdas apiladas en el orden declarado, cada una colocada por su grid-area y separadas por el mismo gap.",
			pt: "Cinco células empilhadas na ordem declarada, cada uma colocada pelo seu grid-area e separadas pelo mesmo gap.",
		},
		starter: {
			es: [
				{
					file: "bento.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bento en una columna</title>
  <link rel="stylesheet" href="bento.css">
</head>
<body>
  <main class="bento">
    <div class="celda">Hero</div>
    <div class="celda">Aside 2</div>
    <div class="celda">Aside 3</div>
    <div class="celda">Aside 4</div>
    <div class="celda">Aside 5</div>
  </main>
</body>
</html>`,
				},
				{
					file: "bento.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1rem;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* 1) La cuadrícula base: una sola columna */
.bento {
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 0.75rem; */
  /* grid-template-areas: */
  /*   "hero" */
  /*   "aside2" */
  /*   "aside3" */
  /*   "aside4" */
  /*   "aside5"; */
}

.celda {
  background-color: #ffffff;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
  min-height: 80px;
  padding: 1rem;
  font-weight: 700;
}

/* 2) Cada celda ocupa el área con su nombre */
/* .bento .celda:nth-child(1) { grid-area: hero; } */
/* .bento .celda:nth-child(2) { grid-area: aside2; } */
/* .bento .celda:nth-child(3) { grid-area: aside3; } */
/* .bento .celda:nth-child(4) { grid-area: aside4; } */
/* .bento .celda:nth-child(5) { grid-area: aside5; } */`,
				},
			],
			pt: [
				{
					file: "bento.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bento numa coluna</title>
  <link rel="stylesheet" href="bento.css">
</head>
<body>
  <main class="bento">
    <div class="celula">Hero</div>
    <div class="celula">Aside 2</div>
    <div class="celula">Aside 3</div>
    <div class="celula">Aside 4</div>
    <div class="celula">Aside 5</div>
  </main>
</body>
</html>`,
				},
				{
					file: "bento.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1rem;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* 1) A grelha base: uma só coluna */
.bento {
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 0.75rem; */
  /* grid-template-areas: */
  /*   "hero" */
  /*   "aside2" */
  /*   "aside3" */
  /*   "aside4" */
  /*   "aside5"; */
}

.celula {
  background-color: #ffffff;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
  min-height: 80px;
  padding: 1rem;
  font-weight: 700;
}

/* 2) Cada célula ocupa a área com o seu nome */
/* .bento .celula:nth-child(1) { grid-area: hero; } */
/* .bento .celula:nth-child(2) { grid-area: aside2; } */
/* .bento .celula:nth-child(3) { grid-area: aside3; } */
/* .bento .celula:nth-child(4) { grid-area: aside4; } */
/* .bento .celula:nth-child(5) { grid-area: aside5; } */`,
				},
			],
		},
	},
	{
		id: 24,
		lectureId: 18,
		title: {
			es: "Bento responsivo: tableta en 750px y escritorio en 1000px",
			pt: "Bento responsivo: tablet aos 750px e computador aos 1000px",
		},
		objective: {
			es: "Reorganizar la misma cuadrícula Bento con dos media queries, redefiniendo sólo grid-template-columns y grid-template-areas.",
			pt: "Reorganizar a mesma grelha Bento com duas media queries, redefinindo apenas grid-template-columns e grid-template-areas.",
		},
		steps: [
			{
				es: "Partí del bento de una columna del ejercicio anterior, con las cinco áreas ya asignadas a sus celdas.",
				pt: "Parte do bento de uma coluna do exercício anterior, com as cinco áreas já atribuídas às suas células.",
			},
			{
				es: 'Agregá la composición de tableta: @media screen and (min-width: 750px) con cuatro columnas y las áreas "hero hero hero hero" / "hero hero hero hero" / "aside2 aside2 aside2 aside3" / "aside4 aside4 aside5 aside5".',
				pt: 'Acrescenta a composição de tablet: @media screen and (min-width: 750px) com quatro colunas e as áreas "hero hero hero hero" / "hero hero hero hero" / "aside2 aside2 aside2 aside3" / "aside4 aside4 aside5 aside5".',
			},
			{
				es: 'Agregá la de escritorio: @media screen and (min-width: 1000px) con tres columnas y "hero hero aside2" repetido cuatro filas, más "aside3 aside4 aside5" al final.',
				pt: 'Acrescenta a de computador: @media screen and (min-width: 1000px) com três colunas e "hero hero aside2" repetido quatro filas, mais "aside3 aside4 aside5" no fim.',
			},
			{
				es: "No toques los grid-area de las celdas: en estas queries cambian las áreas, no las celdas.",
				pt: "Não toques nos grid-area das células: nestas queries mudam as áreas, não as células.",
			},
			{
				es: "Cuidado con las formas: cada área debe ser un rectángulo y todos los nombres de una fila deben existir en la definición.",
				pt: "Cuidado com as formas: cada área deve ser um retângulo e todos os nomes de uma fila devem existir na definição.",
			},
			{
				es: "Redimensioná la ventana y pasá por los tres estados: móvil, tableta desde 750px y escritorio desde 1000px.",
				pt: "Redimensiona a janela e passa pelos três estados: móvel, tablet desde 750px e computador desde 1000px.",
			},
		],
		verify: [
			{
				es: "Base: una columna con las cinco celdas apiladas.",
				pt: "Base: uma coluna com as cinco células empilhadas.",
			},
			{
				es: "Desde 750px: cuatro columnas con el hero ocupando la primera franja completa.",
				pt: "Desde 750px: quatro colunas com o hero a ocupar a primeira faixa completa.",
			},
			{
				es: "Desde 1000px: tres columnas con el hero a la izquierda y aside2 a la derecha.",
				pt: "Desde 1000px: três colunas com o hero à esquerda e o aside2 à direita.",
			},
			{
				es: "Las mismas cinco áreas aparecen en los tres estados; sólo cambia el template.",
				pt: "As mesmas cinco áreas aparecem nos três estados; só muda o template.",
			},
		],
		expected: {
			es: "El bento se apila en móvil, arma la composición de tableta desde 750px y la de escritorio desde 1000px usando las mismas cinco áreas.",
			pt: "O bento empilha-se em móvel, monta a composição de tablet desde 750px e a de computador desde 1000px usando as mesmas cinco áreas.",
		},
		starter: {
			es: [
				{
					file: "bento.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bento responsivo</title>
  <link rel="stylesheet" href="bento.css">
</head>
<body>
  <main class="bento">
    <div class="celda">Hero</div>
    <div class="celda">Aside 2</div>
    <div class="celda">Aside 3</div>
    <div class="celda">Aside 4</div>
    <div class="celda">Aside 5</div>
  </main>
</body>
</html>`,
				},
				{
					file: "bento.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1rem;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* Base mobile-first: una sola columna */
.bento {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  grid-template-areas:
    "hero"
    "aside2"
    "aside3"
    "aside4"
    "aside5";
}

.celda {
  background-color: #ffffff;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
  min-height: 80px;
  padding: 1rem;
  font-weight: 700;
}

.bento .celda:nth-child(1) { grid-area: hero; }
.bento .celda:nth-child(2) { grid-area: aside2; }
.bento .celda:nth-child(3) { grid-area: aside3; }
.bento .celda:nth-child(4) { grid-area: aside4; }
.bento .celda:nth-child(5) { grid-area: aside5; }

/* 1) Tableta: desde 750px, cuatro columnas */
/* @media screen and (min-width: 750px) { */
/*   .bento { */
/*     grid-template-columns: repeat(4, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   hero   hero" */
/*       "hero   hero   hero   hero" */
/*       "aside2 aside2 aside2 aside3" */
/*       "aside4 aside4 aside5 aside5"; */
/*   } */
/* } */

/* 2) Escritorio: desde 1000px, tres columnas */
/* @media screen and (min-width: 1000px) { */
/*   .bento { */
/*     grid-template-columns: repeat(3, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "aside3 aside4 aside5"; */
/*   } */
/* } */`,
				},
			],
			pt: [
				{
					file: "bento.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bento responsivo</title>
  <link rel="stylesheet" href="bento.css">
</head>
<body>
  <main class="bento">
    <div class="celula">Hero</div>
    <div class="celula">Aside 2</div>
    <div class="celula">Aside 3</div>
    <div class="celula">Aside 4</div>
    <div class="celula">Aside 5</div>
  </main>
</body>
</html>`,
				},
				{
					file: "bento.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1rem;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* Base mobile-first: uma só coluna */
.bento {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  grid-template-areas:
    "hero"
    "aside2"
    "aside3"
    "aside4"
    "aside5";
}

.celula {
  background-color: #ffffff;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
  min-height: 80px;
  padding: 1rem;
  font-weight: 700;
}

.bento .celula:nth-child(1) { grid-area: hero; }
.bento .celula:nth-child(2) { grid-area: aside2; }
.bento .celula:nth-child(3) { grid-area: aside3; }
.bento .celula:nth-child(4) { grid-area: aside4; }
.bento .celula:nth-child(5) { grid-area: aside5; }

/* 1) Tablet: desde 750px, quatro colunas */
/* @media screen and (min-width: 750px) { */
/*   .bento { */
/*     grid-template-columns: repeat(4, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   hero   hero" */
/*       "hero   hero   hero   hero" */
/*       "aside2 aside2 aside2 aside3" */
/*       "aside4 aside4 aside5 aside5"; */
/*   } */
/* } */

/* 2) Computador: desde 1000px, três colunas */
/* @media screen and (min-width: 1000px) { */
/*   .bento { */
/*     grid-template-columns: repeat(3, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "aside3 aside4 aside5"; */
/*   } */
/* } */`,
				},
			],
		},
	},
	{
		id: 25,
		lectureId: 18,
		title: {
			es: "Integrador: una página responsive completa",
			pt: "Integrador: uma página responsiva completa",
		},
		objective: {
			es: "Combinar galería, imágenes fluidas y Bento en una sola página mobile-first con dos breakpoints.",
			pt: "Combinar galeria, imagens fluidas e Bento numa única página mobile-first com dois breakpoints.",
		},
		steps: [
			{
				es: "Copiá pagina.html y pagina.css. La estructura ya trae cabecera con navegación, galería de tres tarjetas y un bloque Bento de cinco celdas.",
				pt: "Copia pagina.html e pagina.css. A estrutura já traz cabeçalho com navegação, galeria de três cartões e um bloco Bento de cinco células.",
			},
			{
				es: "Escribí primero la base móvil: una columna para la galería, una para el bento, paddings con clamp(1rem, 4vw, 2rem) y ninguna anchura fija.",
				pt: "Escreve primeiro a base móvel: uma coluna para a galeria, uma para o bento, paddings com clamp(1rem, 4vw, 2rem) e nenhuma largura fixa.",
			},
			{
				es: "Agregá la media query de 768px: la galería pasa a dos columnas.",
				pt: "Acrescenta a media query de 768px: a galeria passa a duas colunas.",
			},
			{
				es: "Agregá la de 1024px: galería en tres columnas y bento con la composición de escritorio (hero doble + aside2 lateral).",
				pt: "Acrescenta a de 1024px: galeria em três colunas e bento com a composição de computador (hero duplo + aside2 lateral).",
			},
			{
				es: "Aplicá las reglas de imágenes fluidas y asegurate de que la navegación no desborde: usá flex-wrap: wrap.",
				pt: "Aplica as regras de imagens fluidas e garante que a navegação não transborda: usa flex-wrap: wrap.",
			},
			{
				es: "Probá la página en 320px, 768px, 1024px y 1440px con el modo responsive de DevTools.",
				pt: "Testa a página em 320px, 768px, 1024px e 1440px com o modo responsivo das DevTools.",
			},
		],
		verify: [
			{
				es: "A 320px no hay scroll horizontal y todo se apila en una columna.",
				pt: "A 320px não há scroll horizontal e tudo se empilha numa coluna.",
			},
			{
				es: "A 768px la galería muestra dos columnas y el bento sigue en una.",
				pt: "A 768px a galeria mostra duas colunas e o bento continua numa.",
			},
			{
				es: "A 1024px la galería muestra tres columnas y el bento cambia a la composición de escritorio.",
				pt: "A 1024px a galeria mostra três colunas e o bento muda para a composição de computador.",
			},
			{
				es: "Las imágenes nunca superan el ancho de su tarjeta y la navegación envuelve sin desbordar.",
				pt: "As imagens nunca superam a largura do seu cartão e a navegação envolve sem transbordar.",
			},
		],
		expected: {
			es: "Una página con cabecera, galería y bento que se reordena en los tres tamaños, sin scroll horizontal y con las imágenes contenidas.",
			pt: "Uma página com cabeçalho, galeria e bento que se reorganiza nos três tamanhos, sem scroll horizontal e com as imagens contidas.",
		},
		starter: {
			es: [
				{
					file: "pagina.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Página responsive</title>
  <link rel="stylesheet" href="pagina.css">
</head>
<body>
  <header class="cabecera">
    <h1>Galería de campo</h1>
    <nav class="menu">
      <a href="#galeria">Galería</a>
      <a href="#bento">Resumen</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main class="pagina">
    <section id="galeria" class="galeria">
      <article class="tarjeta">
        <img src="https://picsum.photos/seed/lab25a/640/360" alt="Sendero entre árboles" loading="lazy">
        <h2>Cuaderno de campo</h2>
        <p>Notas, bocetos y fotos de cada salida.</p>
      </article>
      <article class="tarjeta">
        <img src="https://picsum.photos/seed/lab25b/640/360" alt="Mapa dibujado a mano" loading="lazy">
        <h2>Mapa de rutas</h2>
        <p>Los caminos que ya recorrimos, sin atajos.</p>
      </article>
      <article class="tarjeta">
        <img src="https://picsum.photos/seed/lab25c/640/360" alt="Páginas de un cuaderno" loading="lazy">
        <h2>Bitácora</h2>
        <p>Qué aprendimos en cada etapa del proyecto.</p>
      </article>
    </section>

    <section id="bento" class="bento">
      <div class="celda">Hero</div>
      <div class="celda">Aside 2</div>
      <div class="celda">Aside 3</div>
      <div class="celda">Aside 4</div>
      <div class="celda">Aside 5</div>
    </section>
  </main>

  <footer id="contacto" class="pie">
    <p>Taller de maquetación · 2026</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "pagina.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* 1) Base móvil: cabecera apilada y navegación que envuelve */
.cabecera {
  /* padding: clamp(1rem, 4vw, 2rem); */
  /* display: flex; */
  /* flex-direction: column; */
  /* gap: 0.5rem; */
}

.menu {
  /* display: flex; */
  /* flex-wrap: wrap; */
  /* gap: 0.75rem; */
}

.pagina {
  /* padding: clamp(1rem, 4vw, 2rem); */
}

/* 2) Galería: una columna en móvil */
.galeria {
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 1rem; */
}

.tarjeta {
  /* background-color: #ffffff; */
  /* border: 1px solid #cbd5e1; */
  /* border-radius: 0.75rem; */
  /* padding: 1rem; */
}

.tarjeta img {
  /* display: block; */
  /* max-width: 100%; */
  /* height: auto; */
  /* aspect-ratio: 16 / 9; */
  /* object-fit: cover; */
  /* border-radius: 0.5rem; */
}

.tarjeta h2 {
  /* margin: 1rem 0 0.5rem; */
  /* font-size: clamp(1.1rem, 2.5vw, 1.5rem); */
}

.tarjeta p {
  /* margin: 0; */
  /* line-height: 1.6; */
}

/* 3) Bento: base de una columna */
.bento {
  /* margin-top: 1.5rem; */
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 0.75rem; */
  /* grid-template-areas: */
  /*   "hero" */
  /*   "aside2" */
  /*   "aside3" */
  /*   "aside4" */
  /*   "aside5"; */
}

.celda {
  /* background-color: #ffffff; */
  /* border: 2px solid #94a3b8; */
  /* border-radius: 0.5rem; */
  /* min-height: 80px; */
  /* padding: 1rem; */
  /* font-weight: 700; */
}

.bento .celda:nth-child(1) { grid-area: hero; }
.bento .celda:nth-child(2) { grid-area: aside2; }
.bento .celda:nth-child(3) { grid-area: aside3; }
.bento .celda:nth-child(4) { grid-area: aside4; }
.bento .celda:nth-child(5) { grid-area: aside5; }

/* 4) Desde 768px: galería en dos columnas */
/* @media (min-width: 768px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(2, 1fr); */
/*   } */
/* } */

/* 5) Desde 1024px: galería en tres columnas y bento de escritorio */
/* @media (min-width: 1024px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(3, 1fr); */
/*   } */
/*   .bento { */
/*     grid-template-columns: repeat(3, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "aside3 aside4 aside5"; */
/*   } */
/* } */`,
				},
			],
			pt: [
				{
					file: "pagina.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Página responsiva</title>
  <link rel="stylesheet" href="pagina.css">
</head>
<body>
  <header class="cabecalho">
    <h1>Galeria de campo</h1>
    <nav class="menu">
      <a href="#galeria">Galeria</a>
      <a href="#bento">Resumo</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main class="pagina">
    <section id="galeria" class="galeria">
      <article class="cartao">
        <img src="https://picsum.photos/seed/lab25a/640/360" alt="Trilho entre árvores" loading="lazy">
        <h2>Caderno de campo</h2>
        <p>Notas, esboços e fotos de cada saída.</p>
      </article>
      <article class="cartao">
        <img src="https://picsum.photos/seed/lab25b/640/360" alt="Mapa desenhado à mão" loading="lazy">
        <h2>Mapa de rotas</h2>
        <p>Os caminhos que já percorremos, sem atalhos.</p>
      </article>
      <article class="cartao">
        <img src="https://picsum.photos/seed/lab25c/640/360" alt="Páginas de um caderno" loading="lazy">
        <h2>Diário de bordo</h2>
        <p>O que aprendemos em cada etapa do projeto.</p>
      </article>
    </section>

    <section id="bento" class="bento">
      <div class="celula">Hero</div>
      <div class="celula">Aside 2</div>
      <div class="celula">Aside 3</div>
      <div class="celula">Aside 4</div>
      <div class="celula">Aside 5</div>
    </section>
  </main>

  <footer id="contacto" class="pie">
    <p>Oficina de maquetação · 2026</p>
  </footer>
</body>
</html>`,
				},
				{
					file: "pagina.css",
					code: `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  background-color: #f1f5f9;
  color: #1f2937;
}

/* 1) Base móvel: cabeçalho empilhado e navegação que envolve */
.cabecalho {
  /* padding: clamp(1rem, 4vw, 2rem); */
  /* display: flex; */
  /* flex-direction: column; */
  /* gap: 0.5rem; */
}

.menu {
  /* display: flex; */
  /* flex-wrap: wrap; */
  /* gap: 0.75rem; */
}

.pagina {
  /* padding: clamp(1rem, 4vw, 2rem); */
}

/* 2) Galeria: uma coluna em móvel */
.galeria {
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 1rem; */
}

.cartao {
  /* background-color: #ffffff; */
  /* border: 1px solid #cbd5e1; */
  /* border-radius: 0.75rem; */
  /* padding: 1rem; */
}

.cartao img {
  /* display: block; */
  /* max-width: 100%; */
  /* height: auto; */
  /* aspect-ratio: 16 / 9; */
  /* object-fit: cover; */
  /* border-radius: 0.5rem; */
}

.cartao h2 {
  /* margin: 1rem 0 0.5rem; */
  /* font-size: clamp(1.1rem, 2.5vw, 1.5rem); */
}

.cartao p {
  /* margin: 0; */
  /* line-height: 1.6; */
}

/* 3) Bento: base de uma coluna */
.bento {
  /* margin-top: 1.5rem; */
  /* display: grid; */
  /* grid-template-columns: 1fr; */
  /* gap: 0.75rem; */
  /* grid-template-areas: */
  /*   "hero" */
  /*   "aside2" */
  /*   "aside3" */
  /*   "aside4" */
  /*   "aside5"; */
}

.celula {
  /* background-color: #ffffff; */
  /* border: 2px solid #94a3b8; */
  /* border-radius: 0.5rem; */
  /* min-height: 80px; */
  /* padding: 1rem; */
  /* font-weight: 700; */
}

.bento .celula:nth-child(1) { grid-area: hero; }
.bento .celula:nth-child(2) { grid-area: aside2; }
.bento .celula:nth-child(3) { grid-area: aside3; }
.bento .celula:nth-child(4) { grid-area: aside4; }
.bento .celula:nth-child(5) { grid-area: aside5; }

/* 4) Desde 768px: galeria em duas colunas */
/* @media (min-width: 768px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(2, 1fr); */
/*   } */
/* } */

/* 5) Desde 1024px: galeria em três colunas e bento de computador */
/* @media (min-width: 1024px) { */
/*   .galeria { */
/*     grid-template-columns: repeat(3, 1fr); */
/*   } */
/*   .bento { */
/*     grid-template-columns: repeat(3, 1fr); */
/*     grid-template-areas: */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "hero   hero   aside2" */
/*       "aside3 aside4 aside5"; */
/*   } */
/* } */`,
				},
			],
		},
	},
];

export const labModulo5: LabExercise[] = [
	{
		id: 26,
		lectureId: 19,
		title: {
			es: "Tu primer script: HTML, JS y la consola",
			pt: "O teu primeiro script: HTML, JS e a consola",
		},
		objective: {
			es: "Crear index.html y main.js, cargar el script con defer y comprobar en la consola que el JavaScript se ejecuta.",
			pt: "Criar index.html e main.js, carregar o script com defer e confirmar na consola que o JavaScript é executado.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada primer-script con dos archivos: index.html y main.js. Los dos van en la misma carpeta.",
				pt: "Cria uma pasta chamada primeiro-script com dois ficheiros: index.html e main.js. Os dois ficam na mesma pasta.",
			},
			{
				es: 'Copiá el index.html del starter. Antes de cerrar </body>, agregá <script src="main.js" defer></script>. El defer hace que el navegador espere a tener el HTML parseado antes de ejecutar.',
				pt: 'Copia o index.html do starter. Antes de fechar </body>, acrescenta <script src="main.js" defer></script>. O defer faz com que o navegador espere pelo HTML interpretado antes de executar.',
			},
			{
				es: 'En main.js descomentá el console.log("¡Hola desde main.js!"); y agregá debajo alert("Mi primer script funciona");.',
				pt: 'Em main.js descomenta o console.log("Olá desde main.js!"); e acrescenta por baixo alert("O meu primeiro script funciona");.',
			},
			{
				es: "Abrí la carpeta con Live Server y apretá F12. En la pestaña Consola tiene que aparecer el mensaje, sin errores en rojo, y el alert una sola vez.",
				pt: "Abre a pasta com o Live Server e prime F12. No separador Consola tem de aparecer a mensagem, sem erros a vermelho, e o alert uma só vez.",
			},
		],
		verify: [
			{
				es: "La consola muestra ¡Hola desde main.js! y ningún error en rojo.",
				pt: "A consola mostra Olá desde main.js! e nenhum erro a vermelho.",
			},
			{
				es: "El alert aparece una sola vez al cargar la página.",
				pt: "O alert aparece uma só vez ao carregar a página.",
			},
			{
				es: "La etiqueta script usa src y defer, y está antes de </body>.",
				pt: "A etiqueta script usa src e defer, e está antes de </body>.",
			},
		],
		expected: {
			es: "Un console.log con ¡Hola desde main.js! y un alert al cargar, con todo el JavaScript en main.js.",
			pt: "Um console.log com Olá desde main.js! e um alert ao carregar, com todo o JavaScript em main.js.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mi primer script</title>
</head>
<body>
  <h1>Mi primer script</h1>

  <!-- Antes de cerrar el body, agregá el script con src y defer -->
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Imprimí un saludo en la consola
// console.log("¡Hola desde main.js!");

// 2) Mostrá un alert
// alert("Mi primer script funciona");`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>O meu primeiro script</title>
</head>
<body>
  <h1>O meu primeiro script</h1>

  <!-- Antes de fechar o body, acrescenta o script com src e defer -->
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Imprime uma saudação na consola
// console.log("Olá desde main.js!");

// 2) Mostra um alert
// alert("O meu primeiro script funciona");`,
				},
			],
		},
	},
	{
		id: 27,
		lectureId: 20,
		title: {
			es: "Ficha de producto: variables, tipos y operadores",
			pt: "Ficha de produto: variáveis, tipos e operadores",
		},
		objective: {
			es: "Declarar constantes, calcular con operadores y mostrar la ficha y los tipos con console.log.",
			pt: "Declarar constantes, calcular com operadores e mostrar a ficha e os tipos com console.log.",
		},
		steps: [
			{
				es: 'En main.js borrá el contenido anterior y declará const producto = "Teclado mecánico";, const precio = 50;, const descuento = 0.15; y const stock = 12;.',
				pt: 'Em main.js apaga o conteúdo anterior e declara const produto = "Teclado mecânico";, const preco = 50;, const desconto = 0.15; e const stock = 12;.',
			},
			{
				es: "Calculá const precioFinal = precio * (1 - descuento); y const totalStock = precioFinal * stock;.",
				pt: "Calcula const precoFinal = preco * (1 - desconto); e const totalStock = precoFinal * stock;.",
			},
			{
				es: "Mostrá la ficha con plantillas literales: una línea por dato, desde Producto: hasta Stock: 12 unidades.",
				pt: "Mostra a ficha com template literals: uma linha por dado, desde Produto: até Stock: 12 unidades.",
			},
			{
				es: "Agregá console.log(`Precio con descuento: ${precioFinal}`); y console.log(`Total del stock: ${totalStock}`);.",
				pt: "Acrescenta console.log(`Preço com desconto: ${precoFinal}`); e console.log(`Total do stock: ${totalStock}`);.",
			},
			{
				es: "Mostrá los tipos: console.log(`typeof producto: ${typeof producto}`); y lo mismo con precio.",
				pt: "Mostra os tipos: console.log(`typeof produto: ${typeof produto}`); e o mesmo com preco.",
			},
			{
				es: "Cambiá stock a 3 y volvé a cargar: el total tiene que cambiar solo, sin tocar las cuentas.",
				pt: "Muda stock para 3 e recarrega: o total tem de mudar sozinho, sem tocar nas contas.",
			},
		],
		verify: [
			{
				es: "La consola muestra las siete líneas del resultado esperado, en el mismo orden.",
				pt: "A consola mostra as sete linhas do resultado esperado, na mesma ordem.",
			},
			{
				es: "typeof producto da string y typeof precio da number.",
				pt: "typeof produto dá string e typeof preco dá number.",
			},
			{
				es: "En las plantillas literales no aparece ningún ${...} literal.",
				pt: "Nos template literals não aparece nenhum ${...} literal.",
			},
			{
				es: "Con stock en 3, el total del stock pasa a 127.5.",
				pt: "Com stock em 3, o total do stock passa a 127.5.",
			},
		],
		expected: {
			es: "La ficha del producto en la consola, con precio con descuento 42.5, total del stock 510 y los tipos string y number.",
			pt: "A ficha do produto na consola, com preço com desconto 42.5, total do stock 510 e os tipos string e number.",
		},
		starter: {
			es: [
				{
					file: "main.js",
					code: `// 1) Declará las constantes
// const producto = "Teclado mecánico";
// const precio = 50;
// const descuento = 0.15;
// const stock = 12;

// 2) Calculá el precio final y el total del stock

// 3) Mostrá la ficha con plantillas literales

// 4) Mostrá los tipos con typeof`,
				},
			],
			pt: [
				{
					file: "main.js",
					code: `// 1) Declara as constantes
// const produto = "Teclado mecânico";
// const preco = 50;
// const desconto = 0.15;
// const stock = 12;

// 2) Calcula o preço final e o total do stock

// 3) Mostra a ficha com template literals

// 4) Mostra os tipos com typeof`,
				},
			],
		},
	},
	{
		id: 28,
		lectureId: 21,
		title: {
			es: "Clasificador de notas y días",
			pt: "Classificador de notas e dias",
		},
		objective: {
			es: "Clasificar una nota con if...else if, decidir con el ternario y elegir un mensaje con switch.",
			pt: "Classificar uma nota com if...else if, decidir com o ternário e escolher uma mensagem com switch.",
		},
		steps: [
			{
				es: 'En main.js declará const nota = 72; y const dia = "domingo";.',
				pt: 'Em main.js declara const nota = 72; e const dia = "domingo";.',
			},
			{
				es: "Escribí una cadena if...else if...else que guarde en let categoria el texto según la nota: 90 o más Excelente (A), 80 o más Muy bien (B), 70 o más Bien (C), si no Necesitas mejorar (F).",
				pt: "Escreve uma cadeia if...else if...else que guarde em let categoria o texto conforme a nota: 90 ou mais Excelente (A), 80 ou mais Muito bom (B), 70 ou mais Bom (C), senão Precisas de melhorar (F).",
			},
			{
				es: 'Sin usar if, guardá en const estado = nota >= 60 ? "Aprobado" : "Reprobado";.',
				pt: 'Sem usar if, guarda em const estado = nota >= 60 ? "Aprovado" : "Reprovado";.',
			},
			{
				es: "Escribí un switch sobre dia: lunes ¡Comienza la semana!, viernes ¡Casi es fin de semana!, sábado y domingo juntos con el mensaje ¡Disfruta el fin de semana! (sin break entre los dos) y default Es un día normal de trabajo.",
				pt: "Escreve um switch sobre dia: segunda Começa a semana!, sexta Quase fim de semana!, sábado e domingo juntos com a mensagem Aproveita o fim de semana! (sem break entre os dois) e default É um dia normal de trabalho.",
			},
			{
				es: "Mostrá cada resultado con console.log en el orden del resultado esperado.",
				pt: "Mostra cada resultado com console.log na ordem do resultado esperado.",
			},
			{
				es: 'Cambiá la nota a 45 y el día a "lunes": la categoría, el estado y el mensaje tienen que cambiar solos.',
				pt: 'Muda a nota para 45 e o dia para "segunda": a categoria, o estado e a mensagem têm de mudar sozinhos.',
			},
		],
		verify: [
			{
				es: "La consola muestra las cinco líneas del resultado esperado.",
				pt: "A consola mostra as cinco linhas do resultado esperado.",
			},
			{
				es: "Con nota 45 la categoría es Necesitas mejorar (F) y el estado es Reprobado.",
				pt: "Com nota 45 a categoria é Precisas de melhorar (F) e o estado é Reprovado.",
			},
			{
				es: "El estado se calcula con un ternario, no con un if.",
				pt: "O estado é calculado com um ternário, não com um if.",
			},
			{
				es: "Sábado y domingo comparten bloque en el switch: los dos dan el mismo mensaje.",
				pt: "Sábado e domingo partilham bloco no switch: os dois dão a mesma mensagem.",
			},
		],
		expected: {
			es: "La nota 72 clasificada como Bien (C) y Aprobado, y el domingo con el mensaje de fin de semana.",
			pt: "A nota 72 classificada como Bom (C) e Aprovado, e o domingo com a mensagem de fim de semana.",
		},
		starter: {
			es: [
				{
					file: "main.js",
					code: `// 1) Declará los datos
// const nota = 72;
// const dia = "domingo";

// 2) Clasificá la nota con if...else if...else

// 3) Calculá el estado con un ternario

// 4) Elegí el mensaje del día con switch`,
				},
			],
			pt: [
				{
					file: "main.js",
					code: `// 1) Declara os dados
// const nota = 72;
// const dia = "domingo";

// 2) Classifica a nota com if...else if...else

// 3) Calcula o estado com um ternário

// 4) Escolhe a mensagem do dia com switch`,
				},
			],
		},
	},
	{
		id: 29,
		lectureId: 22,
		title: {
			es: "Tabla del 7, suma y saltos con continue y break",
			pt: "Tabuada do 7, soma e saltos com continue e break",
		},
		objective: {
			es: "Repetir con for y while, acumular, saltar impares con continue y cortar con break.",
			pt: "Repetir com for e while, acumular, saltar ímpares com continue e cortar com break.",
		},
		steps: [
			{
				es: 'Mostrá el título con console.log("Tabla del 7");.',
				pt: 'Mostra o título com console.log("Tabuada do 7");.',
			},
			{
				es: "Con un for del 1 al 10, imprimí en cada vuelta una línea con la forma 7 x 1 = 7, 7 x 2 = 14, y así hasta 7 x 10 = 70.",
				pt: "Com um for de 1 a 10, imprime em cada volta uma linha com a forma 7 x 1 = 7, 7 x 2 = 14, e assim até 7 x 10 = 70.",
			},
			{
				es: "Con un while, sumá del 1 al 100 en let suma = 0 y mostrá Suma del 1 al 100: 5050.",
				pt: "Com um while, soma de 1 a 100 em let soma = 0 e mostra Soma de 1 a 100: 5050.",
			},
			{
				es: "Con otro for del 1 al 9, usá continue para saltear los pares e imprimí solo los impares, con el encabezado Impares del 1 al 9:.",
				pt: "Com outro for de 1 a 9, usa continue para saltar os pares e imprime só os ímpares, com o cabeçalho Ímpares de 1 a 9:.",
			},
			{
				es: "Con un while, buscá el primer múltiplo de 7 mayor que 50 (arrancá en 7 y sumá 7) y cortá con break cuando lo encuentres. Mostralo.",
				pt: "Com um while, procura o primeiro múltiplo de 7 maior que 50 (começa em 7 e soma 7) e corta com break quando o encontrares. Mostra-o.",
			},
			{
				es: "Comprobá que la consola tiene 19 líneas, en el orden del resultado esperado.",
				pt: "Confirma que a consola tem 19 linhas, na ordem do resultado esperado.",
			},
		],
		verify: [
			{
				es: "La tabla del 7 va del 1 al 10, sin saltarse ninguna fila.",
				pt: "A tabuada do 7 vai de 1 a 10, sem saltar nenhuma linha.",
			},
			{
				es: "La suma da 5050.",
				pt: "A soma dá 5050.",
			},
			{
				es: "En los impares solo aparecen 1, 3, 5, 7 y 9.",
				pt: "Nos ímpares só aparecem 1, 3, 5, 7 e 9.",
			},
			{
				es: "El primer múltiplo de 7 mayor que 50 es 56.",
				pt: "O primeiro múltiplo de 7 maior que 50 é 56.",
			},
			{
				es: "Usaste continue para los pares y break para cortar la búsqueda.",
				pt: "Usaste continue para os pares e break para cortar a procura.",
			},
		],
		expected: {
			es: "La tabla del 7 completa, la suma 5050, los impares y el 56 como primer múltiplo de 7 mayor que 50.",
			pt: "A tabuada do 7 completa, a soma 5050, os ímpares e o 56 como primeiro múltiplo de 7 maior que 50.",
		},
		starter: {
			es: [
				{
					file: "main.js",
					code: `// 1) Título
// console.log("Tabla del 7");

// 2) Tabla del 7 con un for

// 3) Suma del 1 al 100 con un while

// 4) Impares del 1 al 9 con continue

// 5) Primer múltiplo de 7 mayor que 50, con break`,
				},
			],
			pt: [
				{
					file: "main.js",
					code: `// 1) Título
// console.log("Tabuada do 7");

// 2) Tabuada do 7 com um for

// 3) Soma de 1 a 100 com um while

// 4) Ímpares de 1 a 9 com continue

// 5) Primeiro múltiplo de 7 maior que 50, com break`,
				},
			],
		},
	},
	{
		id: 30,
		lectureId: 22,
		title: {
			es: "Integrador: simulador de ahorro",
			pt: "Integrador: simulador de poupança",
		},
		objective: {
			es: "Combinar variables, while y un ternario para mostrar mes a mes cuándo se alcanza una meta de ahorro.",
			pt: "Combinar variáveis, while e um ternário para mostrar mês a mês quando se alcança uma meta de poupança.",
		},
		steps: [
			{
				es: "Declará const meta = 1200;, const deposito = 100;, let ahorro = 0; y let mes = 0;.",
				pt: "Declara const meta = 1200;, const deposito = 100;, let poupanca = 0; e let mes = 0;.",
			},
			{
				es: "Con un while que se repita mientras ahorro < meta, sumá el depósito, incrementá el mes e imprimí una línea como Mes 1: 100 €.",
				pt: "Com um while que se repita enquanto poupanca < meta, soma o depósito, incrementa o mês e imprime uma linha como Mês 1: 100 €.",
			},
			{
				es: 'Al salir del bucle, guardá con un ternario const mensaje = ahorro >= meta ? `Meta alcanzada en ${mes} meses` : "Meta no alcanzada"; y mostralo.',
				pt: 'Ao sair do laço, guarda com um ternário const mensagem = poupanca >= meta ? `Meta alcançada em ${mes} meses` : "Meta não alcançada"; e mostra-a.',
			},
			{
				es: "Cambiá la meta a 500 y contá cuántas líneas imprime: tienen que ser 5.",
				pt: "Muda a meta para 500 e conta quantas linhas imprime: têm de ser 5.",
			},
			{
				es: "Cambiá el depósito a 300 y comprobá en cuántos meses llega a 1200.",
				pt: "Muda o depósito para 300 e confirma em quantos meses chega a 1200.",
			},
		],
		verify: [
			{
				es: "Se imprimen 12 líneas de mes a mes, con el saldo acumulado.",
				pt: "Imprimem-se 12 linhas mês a mês, com o saldo acumulado.",
			},
			{
				es: "El mensaje final dice Meta alcanzada en 12 meses.",
				pt: "A mensagem final diz Meta alcançada em 12 meses.",
			},
			{
				es: "Con meta 500 el bucle imprime 5 líneas.",
				pt: "Com meta 500 o laço imprime 5 linhas.",
			},
			{
				es: "Con depósito 300 tarda 4 meses en llegar a 1200.",
				pt: "Com depósito 300 demora 4 meses a chegar a 1200.",
			},
		],
		expected: {
			es: "Doce líneas de ahorro mes a mes y el mensaje Meta alcanzada en 12 meses.",
			pt: "Doze linhas de poupança mês a mês e a mensagem Meta alcançada em 12 meses.",
		},
		starter: {
			es: [
				{
					file: "main.js",
					code: `// 1) Declará los datos
// const meta = 1200;
// const deposito = 100;
// let ahorro = 0;
// let mes = 0;

// 2) Acumulá con un while hasta llegar a la meta

// 3) Anunciá el resultado con un ternario`,
				},
			],
			pt: [
				{
					file: "main.js",
					code: `// 1) Declara os dados
// const meta = 1200;
// const deposito = 100;
// let poupanca = 0;
// let mes = 0;

// 2) Acumula com um while até chegar à meta

// 3) Anuncia o resultado com um ternário`,
				},
			],
		},
	},
];

export const labModulo7: LabExercise[] = [
	{
		id: 36,
		lectureId: 27,
		title: {
			es: "Mapa de la página: selectores en acción",
			pt: "Mapa da página: seletores em ação",
		},
		objective: {
			es: "Seleccionar elementos con getElementById, querySelector y querySelectorAll, y comprobar en la consola cuántos devuelve cada consulta.",
			pt: "Selecionar elementos com getElementById, querySelector e querySelectorAll, e confirmar na consola quantos devolve cada consulta.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada mapa-selectores con los dos archivos del starter: index.html y main.js.",
				pt: "Cria uma pasta chamada mapa-seletores com os dois ficheiros do starter: index.html e main.js.",
			},
			{
				es: 'En main.js guardá en una constante el título con document.getElementById("titulo") y mostralo con console.log.',
				pt: 'Em main.js guarda numa constante o título com document.getElementById("titulo") e mostra-o com console.log.',
			},
			{
				es: 'Guardá en otra constante el pie de página con document.querySelector("footer") y mostralo.',
				pt: 'Guarda noutra constante o rodapé com document.querySelector("footer") e mostra-o.',
			},
			{
				es: 'Guardá con document.querySelectorAll(".nav-link") todos los enlaces del menú y mostrá cuántos hay con console.log(enlaces.length).',
				pt: 'Guarda com document.querySelectorAll(".nav-link") todos os links do menu e mostra quantos há com console.log(links.length).',
			},
			{
				es: 'Guardá con document.querySelectorAll("section") todas las secciones y mostrá también la cantidad.',
				pt: 'Guarda com document.querySelectorAll("section") todas as secções e mostra também a quantidade.',
			},
			{
				es: "Abrí la carpeta con Live Server, apretá F12 y mirá la pestaña Consola.",
				pt: "Abre a pasta com o Live Server, prime F12 e vê o separador Consola.",
			},
		],
		verify: [
			{
				es: "La consola muestra el h1 y el footer reales, no null.",
				pt: "A consola mostra o h1 e o rodapé reais, não null.",
			},
			{
				es: "La cantidad de .nav-link es 3 y la de section es 2.",
				pt: "A quantidade de .nav-link é 3 e a de section é 2.",
			},
			{
				es: "No aparece ningún error en rojo en la consola.",
				pt: "Não aparece nenhum erro a vermelho na consola.",
			},
		],
		expected: {
			es: "El h1, el footer, 3 enlaces y 2 secciones en la consola, sin errores.",
			pt: "O h1, o rodapé, 3 links e 2 secções na consola, sem erros.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mapa de la página</title>
</head>
<body>
  <h1 id="titulo">Mapa de la página</h1>

  <nav>
    <a class="nav-link" href="#uno">Uno</a>
    <a class="nav-link" href="#dos">Dos</a>
    <a class="nav-link" href="#tres">Tres</a>
  </nav>

  <section>
    <h2>Sección uno</h2>
    <p>Texto de la primera sección.</p>
  </section>

  <section>
    <h2>Sección dos</h2>
    <p>Texto de la segunda sección.</p>
  </section>

  <footer>Pie de página del ejercicio</footer>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) El h1 por su id
// 2) El footer con querySelector
// 3) Todos los .nav-link y su cantidad
// 4) Todas las section y su cantidad`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mapa da página</title>
</head>
<body>
  <h1 id="titulo">Mapa da página</h1>

  <nav>
    <a class="nav-link" href="#um">Um</a>
    <a class="nav-link" href="#dois">Dois</a>
    <a class="nav-link" href="#tres">Três</a>
  </nav>

  <section>
    <h2>Secção um</h2>
    <p>Texto da primeira secção.</p>
  </section>

  <section>
    <h2>Secção dois</h2>
    <p>Texto da segunda secção.</p>
  </section>

  <footer>Rodapé do exercício</footer>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) O h1 pelo seu id
// 2) O rodapé com querySelector
// 3) Todos os .nav-link e a sua quantidade
// 4) Todas as section e a sua quantidade`,
				},
			],
		},
	},
	{
		id: 37,
		lectureId: 28,
		title: {
			es: "Panel de contenido: texto, HTML y texto visible",
			pt: "Painel de conteúdo: texto, HTML e texto visível",
		},
		objective: {
			es: "Comparar textContent, innerText e innerHTML sobre el mismo elemento, y escribir texto que no se interprete como HTML.",
			pt: "Comparar textContent, innerText e innerHTML sobre o mesmo elemento, e escrever texto que não seja interpretado como HTML.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada panel-contenido con index.html y main.js del starter.",
				pt: "Cria uma pasta chamada painel-conteudo com index.html e main.js do starter.",
			},
			{
				es: "El HTML trae una tarjeta con un párrafo y un span oculto por CSS. Guardá en constantes la tarjeta y el pre de salida.",
				pt: "O HTML traz um cartão com um parágrafo e um span oculto por CSS. Guarda em constantes o cartão e o pre de saída.",
			},
			{
				es: "Mostrá en la salida tres líneas: card.textContent, card.innerText y card.innerHTML, cada una precedida por su etiqueta.",
				pt: "Mostra na saída três linhas: card.textContent, card.innerText e card.innerHTML, cada uma precedida pela sua etiqueta.",
			},
			{
				es: "Después mostrá con console.log las mismas tres lecturas, para comparar consola y pantalla.",
				pt: "Depois mostra com console.log as mesmas três leituras, para comparar consola e ecrã.",
			},
			{
				es: 'Agregá al final una línea que escriba en un párrafo aparte, con textContent, el string "<em>Hola</em>" y comprobá que se ve tal cual, sin cursiva.',
				pt: 'Acrescenta no fim uma linha que escreva num parágrafo à parte, com textContent, a string "<em>Olá</em>" e confirma que se vê tal como está, sem itálico.',
			},
		],
		verify: [
			{
				es: "textContent incluye el texto del span oculto y innerText no.",
				pt: "textContent inclui o texto do span oculto e innerText não.",
			},
			{
				es: "innerHTML muestra la etiqueta <span> completa.",
				pt: "innerHTML mostra a etiqueta <span> completa.",
			},
			{
				es: "El string <em>Hola</em> aparece como texto literal, sin interpretarse.",
				pt: "A string <em>Olá</em> aparece como texto literal, sem ser interpretada.",
			},
			{
				es: "La consola tiene las tres lecturas y ningún error.",
				pt: "A consola tem as três leituras e nenhum erro.",
			},
		],
		expected: {
			es: "Tres lecturas distintas del mismo nodo y el texto de ejemplo escapado en pantalla.",
			pt: "Três leituras distintas do mesmo nó e o texto de exemplo escapado no ecrã.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Panel de contenido</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .oculto { display: none; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Panel de contenido</h1>

  <div id="card">
    <p>Texto visible <span class="oculto">y texto oculto</span></p>
  </div>

  <p id="destino">Acá va el string de prueba.</p>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #card, #destino y #salida
// 2) Imprimí en la salida textContent, innerText e innerHTML de #card
// 3) Repetí las tres lecturas con console.log
// 4) Escribí "<em>Hola</em>" en #destino con textContent`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Painel de conteúdo</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .oculto { display: none; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Painel de conteúdo</h1>

  <div id="card">
    <p>Texto visível <span class="oculto">e texto oculto</span></p>
  </div>

  <p id="destino">Aqui vai a string de teste.</p>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #card, #destino e #salida
// 2) Imprime na saída textContent, innerText e innerHTML de #card
// 3) Repete as três leituras com console.log
// 4) Escreve "<em>Olá</em>" em #destino com textContent`,
				},
			],
		},
	},
	{
		id: 38,
		lectureId: 29,
		title: {
			es: "Tarjeta con estados: atributos y clases",
			pt: "Cartão com estados: atributos e classes",
		},
		objective: {
			es: "Alternar una clase con classList y habilitar o deshabilitar un botón con atributos, comprobando cada cambio en la consola.",
			pt: "Alternar uma classe com classList e ativar ou desativar um botão com atributos, confirmando cada mudança na consola.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada tarjeta-estados con index.html y main.js del starter.",
				pt: "Cria uma pasta chamada cartao-estados com index.html e main.js do starter.",
			},
			{
				es: "Guardá en constantes la tarjeta, el botón de alternar, el botón de prueba y el pre de salida.",
				pt: "Guarda em constantes o cartão, o botão de alternar, o botão de teste e o pre de saída.",
			},
			{
				es: 'En el clic de #alternar usá tarjeta.classList.toggle("activo") y mostrá contains("activo"), className y classList.length.',
				pt: 'No clique de #alternar usa cartao.classList.toggle("activo") e mostra contains("activo"), className e classList.length.',
			},
			{
				es: 'En el clic de #deshabilitar usá prueba.disabled = true y mostrá getAttribute("disabled") y hasAttribute("disabled").',
				pt: 'No clique de #deshabilitar usa teste.disabled = true e mostra getAttribute("disabled") e hasAttribute("disabled").',
			},
			{
				es: "En el clic de #habilitar usá prueba.disabled = false y volvé a mostrar las dos lecturas.",
				pt: "No clique de #habilitar usa teste.disabled = false e volta a mostrar as duas leituras.",
			},
			{
				es: "Recargá y comprobá que la tarjeta arranca sin la clase activo y con el botón de prueba habilitado.",
				pt: "Recarrega e confirma que o cartão começa sem a classe ativo e com o botão de teste ativado.",
			},
		],
		verify: [
			{
				es: "La primera vez contains da false y después del toggle da true.",
				pt: "Na primeira vez contains dá false e depois do toggle dá true.",
			},
			{
				es: 'className pasa de "tarjeta" a "tarjeta activo" y classList.length de 1 a 2.',
				pt: 'className passa de "cartao" a "cartao ativo" e classList.length de 1 para 2.',
			},
			{
				es: 'getAttribute("disabled") pasa de null a cadena vacía y hasAttribute de false a true.',
				pt: 'getAttribute("disabled") passa de null a string vazia e hasAttribute de false para true.',
			},
			{
				es: "Al habilitar de nuevo, el atributo desaparece y hasAttribute vuelve a false.",
				pt: "Ao ativar de novo, o atributo desaparece e hasAttribute volta a false.",
			},
		],
		expected: {
			es: "Una tarjeta que se resalta con la clase activo y un botón que se deshabilita y se habilita con sus tres lecturas.",
			pt: "Um cartão que se destaca com a classe ativo e um botão que se desativa e se ativa com as suas três leituras.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tarjeta con estados</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .tarjeta {
      margin-bottom: 12px;
      padding: 12px;
      border: 1px solid #d1d5db;
      border-radius: 10px;
      background: #f9fafb;
      transition: background-color 0.2s, color 0.2s;
    }
    .tarjeta.activo { background: #1d4ed8; color: #ffffff; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    button:disabled { background: #e5e7eb; color: #9ca3af; cursor: not-allowed; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Tarjeta con estados</h1>

  <div id="tarjeta" class="tarjeta">
    <p>Esta tarjeta cambia con la clase activo.</p>
  </div>

  <button id="alternar" type="button">Alternar activo</button>
  <button id="prueba" type="button">Botón de prueba</button>
  <button id="deshabilitar" type="button">Deshabilitar</button>
  <button id="habilitar" type="button">Habilitar</button>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #tarjeta, #alternar, #prueba, #deshabilitar, #habilitar y #salida
// 2) toggle("activo") y mostrá contains, className y classList.length
// 3) prueba.disabled = true y mostrá getAttribute("disabled") y hasAttribute("disabled")
// 4) prueba.disabled = false y repetí las dos lecturas`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cartão com estados</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .cartao {
      margin-bottom: 12px;
      padding: 12px;
      border: 1px solid #d1d5db;
      border-radius: 10px;
      background: #f9fafb;
      transition: background-color 0.2s, color 0.2s;
    }
    .cartao.ativo { background: #1d4ed8; color: #ffffff; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    button:disabled { background: #e5e7eb; color: #9ca3af; cursor: not-allowed; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Cartão com estados</h1>

  <div id="tarjeta" class="cartao">
    <p>Este cartão muda com a classe ativo.</p>
  </div>

  <button id="alternar" type="button">Alternar ativo</button>
  <button id="prueba" type="button">Botão de teste</button>
  <button id="deshabilitar" type="button">Desativar</button>
  <button id="habilitar" type="button">Ativar</button>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #tarjeta, #alternar, #prueba, #deshabilitar, #habilitar e #salida
// 2) toggle("ativo") e mostra contains, className e classList.length
// 3) prueba.disabled = true e mostra getAttribute("disabled") e hasAttribute("disabled")
// 4) prueba.disabled = false e repete as duas leituras`,
				},
			],
		},
	},
	{
		id: 39,
		lectureId: 30,
		title: {
			es: "Lista dinámica: crear, insertar y quitar nodos",
			pt: "Lista dinâmica: criar, inserir e remover nós",
		},
		objective: {
			es: "Crear elementos con createElement, insertarlos con append, prepend e insertBefore, y quitar el último con remove.",
			pt: "Criar elementos com createElement, inseri-los com append, prepend e insertBefore, e remover o último com remove.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada lista-dinamica con index.html y main.js del starter.",
				pt: "Cria uma pasta chamada lista-dinamica com index.html e main.js do starter.",
			},
			{
				es: "Guardá en constantes la lista, los cuatro botones y el pre de salida, y llevá un contador en let.",
				pt: "Guarda em constantes a lista, os quatro botões e o pre de saída, e mantém um contador em let.",
			},
			{
				es: 'Al hacer clic en #agregar, creá un li con createElement, asignale textContent "Ítem N" y agregalo con lista.append.',
				pt: 'Ao clicar em #agregar, cria um li com createElement, atribui-lhe textContent "Item N" e acrescenta-o com lista.append.',
			},
			{
				es: "Al hacer clic en #al-principio, creá otro li y agregalo con lista.prepend.",
				pt: "Ao clicar em #al-principio, cria outro li e acrescenta-o com lista.prepend.",
			},
			{
				es: "Al hacer clic en #insertar-antes, creá otro li y agregalo con lista.insertBefore(nuevo, lista.children[2]), para que quede antes del tercer hijo.",
				pt: "Ao clicar em #insertar-antes, cria outro li e acrescenta-o com lista.insertBefore(novo, lista.children[2]), para que fique antes do terceiro filho.",
			},
			{
				es: "Al hacer clic en #quitar-ultimo, quitá el último hijo con remove. Si la lista está vacía, no hagas nada.",
				pt: "Ao clicar em #quitar-ultimo, remove o último filho com remove. Se a lista estiver vazia, não faças nada.",
			},
			{
				es: "Después de cada acción mostrá en la salida children.length y el texto de los hijos unidos por una barra.",
				pt: "Depois de cada ação mostra na saída children.length e o texto dos filhos unidos por uma barra.",
			},
		],
		verify: [
			{
				es: "La lista arranca con A, B y C, y children.length es 3.",
				pt: "A lista começa com A, B e C, e children.length é 3.",
			},
			{
				es: "Agregar dos veces deja la lista con 5 ítems y el nuevo al final.",
				pt: "Acrescentar duas vezes deixa a lista com 5 itens e o novo no fim.",
			},
			{
				es: "prepend mete el ítem como primero y insertBefore lo mete antes del tercero.",
				pt: "prepend mete o item como primeiro e insertBefore mete-o antes do terceiro.",
			},
			{
				es: "Quitar el último baja el conteo de a uno y nunca deja la lista en negativo.",
				pt: "Remover o último baixa a contagem de um em um e nunca deixa a lista em negativo.",
			},
		],
		expected: {
			es: "Una lista que crece por los extremos y se vacía desde el final, con el conteo real en cada paso.",
			pt: "Uma lista que cresce pelos extremos e se esvazia do fim, com a contagem real em cada passo.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lista dinámica</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 20px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista dinámica</h1>

  <ul id="lista">
    <li>A</li>
    <li>B</li>
    <li>C</li>
  </ul>

  <button id="agregar" type="button">append()</button>
  <button id="al-principio" type="button">prepend()</button>
  <button id="insertar-antes" type="button">insertBefore()</button>
  <button id="quitar-ultimo" type="button">remove()</button>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #lista, los cuatro botones y #salida; declará let contador = 0;
// 2) #agregar: createElement("li") + textContent + append
// 3) #al-principio: createElement("li") + prepend
// 4) #insertar-antes: insertBefore(nuevo, lista.children[2])
// 5) #quitar-ultimo: último hijo con remove()
// 6) Mostrá children.length y el orden en cada acción`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lista dinâmica</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 20px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista dinâmica</h1>

  <ul id="lista">
    <li>A</li>
    <li>B</li>
    <li>C</li>
  </ul>

  <button id="agregar" type="button">append()</button>
  <button id="al-principio" type="button">prepend()</button>
  <button id="insertar-antes" type="button">insertBefore()</button>
  <button id="quitar-ultimo" type="button">remove()</button>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #lista, os quatro botões e #salida; declara let contador = 0;
// 2) #agregar: createElement("li") + textContent + append
// 3) #al-principio: createElement("li") + prepend
// 4) #insertar-antes: insertBefore(novo, lista.children[2])
// 5) #quitar-ultimo: último filho com remove()
// 6) Mostra children.length e a ordem em cada ação`,
				},
			],
		},
	},
	{
		id: 40,
		lectureId: 30,
		title: {
			es: "Integrador: lista de tareas con eliminar",
			pt: "Integrador: lista de tarefas com remover",
		},
		objective: {
			es: "Combinar selección, creación de nodos, inserción y eliminación en una lista de tareas que agrega y borra ítems.",
			pt: "Combinar seleção, criação de nós, inserção e remoção numa lista de tarefas que acrescenta e apaga itens.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada lista-tareas y copiá el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada lista-tarefas e copia o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes el input, el botón de agregar, la lista y el pre de salida.",
				pt: "Guarda em constantes o input, o botão de acrescentar, a lista e o pre de saída.",
			},
			{
				es: "En el clic del botón leé input.value y usá trim(). Si queda vacío, salí con return sin agregar nada.",
				pt: "No clique do botão lê input.value e usa trim(). Se ficar vazio, sai com return sem acrescentar nada.",
			},
			{
				es: "Creá un li con createElement y su textContent, y dentro del li creá un botón Eliminar con su propio listener que ejecute li.remove().",
				pt: "Cria um li com createElement e o seu textContent, e dentro do li cria um botão Remover com o seu próprio listener que executa li.remove().",
			},
			{
				es: 'Agregá el li con lista.append y limpiá el campo con input.value = "".',
				pt: 'Acrescenta o li com lista.append e limpa o campo com input.value = "".',
			},
			{
				es: "Mostrá en la salida la cantidad de tareas después de cada alta y de cada baja.",
				pt: "Mostra na saída a quantidade de tarefas depois de cada alta e de cada baixa.",
			},
		],
		verify: [
			{
				es: "Tres tareas escritas aparecen en la lista en el mismo orden en que las cargaste.",
				pt: "Três tarefas escritas aparecem na lista na mesma ordem em que as carregaste.",
			},
			{
				es: "El botón Eliminar de una tarea borra solo esa tarea, no la lista entera.",
				pt: "O botão Remover de uma tarefa apaga só essa tarefa, não a lista inteira.",
			},
			{
				es: "Con el campo vacío o solo con espacios no se agrega nada.",
				pt: "Com o campo vazio ou só com espaços não se acrescenta nada.",
			},
			{
				es: "La cantidad de la salida coincide con los li que se ven en la lista.",
				pt: "A quantidade da saída coincide com os li que se veem na lista.",
			},
		],
		expected: {
			es: "Una lista de tareas que se agrega con el botón, se limpia sola y se borra ítem por ítem, con el conteo real.",
			pt: "Uma lista de tarefas que se acrescenta com o botão, se limpa sozinha e se apaga item por item, com a contagem real.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lista de tareas</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    li button { background: #dc2626; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de tareas</h1>

  <div>
    <input id="nueva-tarea-input" type="text" placeholder="Nueva tarea" />
    <button id="agregar-btn" type="button">Agregar</button>
  </div>

  <ul id="lista-tareas"></ul>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná input, botón, lista y salida
// 2) En el clic, leé y validá el texto con trim()
// 3) Creá el li y el botón Eliminar con su listener
// 4) append + limpiar el input
// 5) Mostrá la cantidad de tareas`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lista de tarefas</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    li button { background: #dc2626; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de tarefas</h1>

  <div>
    <input id="nueva-tarea-input" type="text" placeholder="Nova tarefa" />
    <button id="agregar-btn" type="button">Acrescentar</button>
  </div>

  <ul id="lista-tareas"></ul>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona input, botão, lista e saída
// 2) No clique, lê e valida o texto com trim()
// 3) Cria o li e o botão Remover com o seu listener
// 4) append + limpar o input
// 5) Mostra a quantidade de tarefas`,
				},
			],
		},
	},
];

export const labModulo8: LabExercise[] = [
	{
		id: 41,
		lectureId: 31,
		title: {
			es: "Deconstruir una tarjeta: recorrido del DOM",
			pt: "Desconstruir um cartão: percurso do DOM",
		},
		objective: {
			es: "Recorrer un árbol real con parentElement, children, firstElementChild y los hermanos, e imprimir la estructura completa de una tarjeta.",
			pt: "Percorrer uma árvore real com parentElement, children, firstElementChild e os irmãos, e imprimir a estrutura completa de um cartão.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada mapa-tarjeta con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada mapa-cartao com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes #salida, #tarjeta y #titulo.",
				pt: "Guarda em constantes #salida, #tarjeta e #titulo.",
			},
			{
				es: "Imprimí el padre de #titulo con parentElement y su tagName.",
				pt: "Imprime o pai de #titulo com parentElement e o seu tagName.",
			},
			{
				es: "Contá los hijos de #tarjeta con children.length y recorré children para imprimir el tagName de cada uno.",
				pt: "Conta os filhos de #tarjeta com children.length e percorre children para imprimir o tagName de cada um.",
			},
			{
				es: "Desde #titulo llegá al párrafo con nextElementSibling y desde el párrafo volvé al título con previousElementSibling.",
				pt: "A partir de #titulo chega ao parágrafo com nextElementSibling e do parágrafo volta ao título com previousElementSibling.",
			},
			{
				es: "Mostrá también el primer hijo de la tarjeta con firstElementChild y el último con lastElementChild.",
				pt: "Mostra também o primeiro filho do cartão com firstElementChild e o último com lastElementChild.",
			},
		],
		verify: [
			{
				es: "El padre del título es el article de la tarjeta.",
				pt: "O pai do título é o article do cartão.",
			},
			{
				es: "La tarjeta informa 3 hijos: H2, P y DIV, en ese orden.",
				pt: "O cartão informa 3 filhos: H2, P e DIV, nessa ordem.",
			},
			{
				es: "El nextElementSibling del título es el párrafo del precio.",
				pt: "O nextElementSibling do título é o parágrafo do preço.",
			},
			{
				es: "La salida se mantiene igual cada vez que recargás la página.",
				pt: "A saída mantém-se igual cada vez que recarregas a página.",
			},
		],
		expected: {
			es: "Una radiografía de la tarjeta: quién es padre de quién, cuántos hijos tiene y en qué orden aparecen.",
			pt: "Uma radiografia do cartão: quem é pai de quem, quantos filhos tem e em que ordem aparecem.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mapa de la tarjeta</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .tarjeta { max-width: 320px; border: 1px solid #d1d5db; border-radius: 12px; padding: 16px; }
    .acciones { display: flex; gap: 8px; margin-top: 12px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <article id="tarjeta" class="tarjeta">
    <h2 id="titulo">Tarjeta de producto</h2>
    <p class="descripcion">Precio: 120 €</p>
    <div class="acciones">
      <button type="button">Comprar</button>
      <button type="button">Guardar</button>
    </div>
  </article>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #salida, #tarjeta y #titulo
// 2) Imprimí titulo.parentElement y su tagName
// 3) Recorré tarjeta.children e imprimí el tagName de cada hijo
// 4) Imprimí titulo.nextElementSibling y titulo.previousElementSibling
// 5) Mostrá tarjeta.firstElementChild y tarjeta.lastElementChild
// 6) Cada resultado va a #salida con textContent`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mapa do cartão</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    .tarjeta { max-width: 320px; border: 1px solid #d1d5db; border-radius: 12px; padding: 16px; }
    .acciones { display: flex; gap: 8px; margin-top: 12px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <article id="tarjeta" class="tarjeta">
    <h2 id="titulo">Cartão de produto</h2>
    <p class="descripcion">Preço: 120 €</p>
    <div class="acciones">
      <button type="button">Comprar</button>
      <button type="button">Guardar</button>
    </div>
  </article>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #salida, #tarjeta e #titulo
// 2) Imprime titulo.parentElement e o seu tagName
// 3) Percorre tarjeta.children e imprime o tagName de cada filho
// 4) Imprime titulo.nextElementSibling e titulo.previousElementSibling
// 5) Mostra tarjeta.firstElementChild e tarjeta.lastElementChild
// 6) Cada resultado vai para #salida com textContent`,
				},
			],
		},
	},
	{
		id: 42,
		lectureId: 32,
		title: {
			es: "Saludo personalizado: registrar y quitar listeners",
			pt: "Saudação personalizada: registar e remover listeners",
		},
		objective: {
			es: "Interceptar el envío de un formulario con preventDefault, leer el objeto event y desmontar el listener con removeEventListener.",
			pt: "Intercetar o envio de um formulário com preventDefault, ler o objeto event e remover o listener com removeEventListener.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada saludo-listeners con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada saludo-listeners com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes el formulario, el campo, el botón de quitar y #salida.",
				pt: "Guarda em constantes o formulário, o campo, o botão de remover e #salida.",
			},
			{
				es: "Escribí una función saludar(event) que llame a event.preventDefault() y lea nombre.value.trim().",
				pt: "Escreve uma função saludar(event) que chama event.preventDefault() e lê nombre.value.trim().",
			},
			{
				es: "Si el nombre queda vacío, mostrá «Escribí un nombre» en la salida y salí con return.",
				pt: "Se o nome ficar vazio, mostra «Escreve um nome» na saída e sai com return.",
			},
			{
				es: "Si hay nombre, mostrá «Hola, » + nombre junto al event.type del envío.",
				pt: "Se houver nome, mostra «Olá, » + nome junto ao event.type do envio.",
			},
			{
				es: "Registrá saludar en el formulario y hacé que #quitar lo desmonte con removeEventListener y la misma función.",
				pt: "Regista saludar no formulário e faz com que #quitar o remova com removeEventListener e a mesma função.",
			},
		],
		verify: [
			{
				es: "Enviar con «Ana» muestra «Hola, Ana» y no recarga la página.",
				pt: "Enviar com «Ana» mostra «Olá, Ana» e não recarrega a página.",
			},
			{
				es: "Enviar con el campo vacío muestra el aviso y no saluda.",
				pt: "Enviar com o campo vazio mostra o aviso e não saúda.",
			},
			{
				es: "Después de pulsar Quitar el saludo, enviar ya no cambia la salida.",
				pt: "Depois de premir Remover a saudação, enviar já não altera a saída.",
			},
			{
				es: "La salida confirma que event.type fue submit y que defaultPrevented quedó en true.",
				pt: "A saída confirma que event.type foi submit e que defaultPrevented ficou em true.",
			},
		],
		expected: {
			es: "Un saludo que se arma al enviar, se corta con preventDefault y se apaga del todo cuando quitás el listener.",
			pt: "Uma saudação que se monta ao enviar, se corta com preventDefault e se apaga de vez quando removes o listener.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Saludo personalizado</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    input { border: 1px solid #d1d5db; border-radius: 8px; padding: 6px 10px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Saludo personalizado</h1>

  <form id="formulario">
    <input id="nombre" type="text" placeholder="Tu nombre" />
    <button id="saludar" type="submit">Saludar</button>
  </form>

  <button id="quitar" type="button">Quitar el saludo</button>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #formulario, #nombre, #quitar y #salida
// 2) Función saludar(event): preventDefault + leer nombre.value.trim()
// 3) Si no hay nombre, avisá en #salida y salí con return
// 4) Si hay nombre, mostrá «Hola, » + nombre y event.type
// 5) formulario.addEventListener("submit", saludar)
// 6) #quitar: removeEventListener("submit", saludar) y avisá en #salida`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Saudação personalizada</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    input { border: 1px solid #d1d5db; border-radius: 8px; padding: 6px 10px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Saudação personalizada</h1>

  <form id="formulario">
    <input id="nombre" type="text" placeholder="O teu nome" />
    <button id="saludar" type="submit">Saudar</button>
  </form>

  <button id="quitar" type="button">Remover a saudação</button>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #formulario, #nombre, #quitar e #salida
// 2) Função saludar(event): preventDefault + ler nombre.value.trim()
// 3) Se não houver nome, avisa em #salida e sai com return
// 4) Se houver nome, mostra «Olá, » + nome e event.type
// 5) formulario.addEventListener("submit", saludar)
// 6) #quitar: removeEventListener("submit", saludar) e avisa em #salida`,
				},
			],
		},
	},
	{
		id: 43,
		lectureId: 33,
		title: {
			es: "Contador de caracteres en vivo",
			pt: "Contador de caracteres em direto",
		},
		objective: {
			es: "Escuchar input y keydown sobre un textarea con límite, y actualizar un contador en tiempo real sin recargar la página.",
			pt: "Escutar input e keydown num textarea com limite, e atualizar um contador em tempo real sem recarregar a página.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada contador-caracteres con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada contador-caracteres com o index.html e o main.js do starter.",
			},
			{
				es: "Envolvé todo el código en un listener de DOMContentLoaded sobre document.",
				pt: "Envolve todo o código num listener de DOMContentLoaded sobre document.",
			},
			{
				es: "Dentro, guardá #mensaje, #restantes y #salida en constantes.",
				pt: "Lá dentro, guarda #mensaje, #restantes e #salida em constantes.",
			},
			{
				es: "Escuchá input en el textarea y calculá 120 - mensaje.value.length para actualizar #restantes.",
				pt: "Escuta input no textarea e calcula 120 - mensaje.value.length para atualizar #restantes.",
			},
			{
				es: "Mostrá la última tecla presionada en #salida con un listener de keydown y event.key.",
				pt: "Mostra a última tecla premida em #salida com um listener de keydown e event.key.",
			},
			{
				es: "Probá pegar un texto largo: el contador tiene que bajar de golpe y nunca pasar de 120.",
				pt: "Testa colar um texto longo: o contador tem de baixar de golpe e nunca passar de 120.",
			},
		],
		verify: [
			{
				es: "Cada tecla escrita baja el contador de a uno.",
				pt: "Cada tecla escrita baixa o contador de um em um.",
			},
			{
				es: "Pegar un texto largo actualiza el contador en un solo paso.",
				pt: "Colar um texto longo atualiza o contador num só passo.",
			},
			{
				es: "maxlength impide superar los 120 caracteres.",
				pt: "maxlength impede ultrapassar os 120 caracteres.",
			},
			{
				es: "La salida muestra la última tecla presionada junto al total restante.",
				pt: "A saída mostra a última tecla premida junto ao total restante.",
			},
		],
		expected: {
			es: "Un contador que reacciona a cada tecla y a cada pegado, con la tecla concreta a la vista y el límite respetado.",
			pt: "Um contador que reage a cada tecla e a cada colagem, com a tecla concreta à vista e o limite respeitado.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contador de caracteres</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    textarea { width: 100%; max-width: 360px; min-height: 90px; border: 1px solid #d1d5db; border-radius: 8px; padding: 8px; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Contador de caracteres</h1>

  <textarea id="mensaje" maxlength="120" placeholder="Escribí tu mensaje"></textarea>
  <p>Quedan <span id="restantes">120</span> caracteres</p>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) document.addEventListener("DOMContentLoaded", ...)
// 2) Seleccioná #mensaje, #restantes y #salida
// 3) #mensaje: listener de input que calcule 120 - largo
// 4) Actualizá #restantes.textContent con ese número
// 5) #mensaje: listener de keydown que muestre event.key en #salida
// 6) Probá escribir, borrar y pegar un texto largo`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contador de caracteres</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    textarea { width: 100%; max-width: 360px; min-height: 90px; border: 1px solid #d1d5db; border-radius: 8px; padding: 8px; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Contador de caracteres</h1>

  <textarea id="mensaje" maxlength="120" placeholder="Escreve a tua mensagem"></textarea>
  <p>Faltam <span id="restantes">120</span> caracteres</p>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) document.addEventListener("DOMContentLoaded", ...)
// 2) Seleciona #mensaje, #restantes e #salida
// 3) #mensaje: listener de input que calcula 120 - tamanho
// 4) Atualiza #restantes.textContent com esse número
// 5) #mensaje: listener de keydown que mostra event.key em #salida
// 6) Testa escrever, apagar e colar um texto longo`,
				},
			],
		},
	},
	{
		id: 44,
		lectureId: 34,
		title: {
			es: "Eliminación delegada en una lista",
			pt: "Eliminação delegada numa lista",
		},
		objective: {
			es: "Quitar ítems con un solo listener en el contenedor, distinguiendo event.target de event.currentTarget y resolviendo el ítem con closest.",
			pt: "Remover itens com um só listener no contentor, distinguindo event.target de event.currentTarget e resolvendo o item com closest.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada eliminar-delegado con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada eliminar-delegado com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes #lista y #salida.",
				pt: "Guarda em constantes #lista e #salida.",
			},
			{
				es: "Registrá un solo listener de click sobre #lista, nunca sobre cada botón.",
				pt: "Regista um só listener de click sobre #lista, nunca sobre cada botão.",
			},
			{
				es: "Dentro del handler, si event.target no tiene la clase btn-eliminar, salí con return.",
				pt: "Dentro do handler, se event.target não tiver a classe btn-eliminar, sai com return.",
			},
			{
				es: "Resolvé el ítem con event.target.closest('li') y quitá ese li con remove().",
				pt: "Resolve o item com event.target.closest('li') e remove esse li com remove().",
			},
			{
				es: "Después de cada baja mostrá el conteo de lista.children.length y si target y currentTarget son el mismo nodo.",
				pt: "Depois de cada remoção mostra a contagem de lista.children.length e se target e currentTarget são o mesmo nó.",
			},
		],
		verify: [
			{
				es: "Eliminar un ítem borra solo ese ítem, no la lista entera.",
				pt: "Eliminar um item apaga só esse item, não a lista inteira.",
			},
			{
				es: "La salida muestra target como el botón y currentTarget como la lista.",
				pt: "A saída mostra target como o botão e currentTarget como a lista.",
			},
			{
				es: "El listener sigue siendo uno solo aunque elimines varias veces.",
				pt: "O listener continua a ser um só mesmo que elimines várias vezes.",
			},
			{
				es: "El conteo impreso coincide con los li que quedan en la lista.",
				pt: "A contagem impressa coincide com os li que ficam na lista.",
			},
		],
		expected: {
			es: "Una lista que pierde ítems de a uno, con un único listener en el ul y la diferencia entre target y currentTarget a la vista.",
			pt: "Uma lista que perde itens um a um, com um único listener no ul e a diferença entre target e currentTarget à vista.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Eliminación delegada</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #dc2626; color: #fff; padding: 4px 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de compras</h1>

  <ul id="lista">
    <li>Pan <button class="btn-eliminar" type="button">Eliminar</button></li>
    <li>Leche <button class="btn-eliminar" type="button">Eliminar</button></li>
    <li>Café <button class="btn-eliminar" type="button">Eliminar</button></li>
  </ul>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #lista y #salida
// 2) Un solo listener de click sobre #lista
// 3) Si event.target no matchea .btn-eliminar, return
// 4) event.target.closest("li").remove()
// 5) Mostrá lista.children.length y la comparación target === currentTarget
// 6) Eliminá los tres ítems y mirá cómo cambia el conteo`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Eliminação delegada</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #dc2626; color: #fff; padding: 4px 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de compras</h1>

  <ul id="lista">
    <li>Pão <button class="btn-eliminar" type="button">Eliminar</button></li>
    <li>Leite <button class="btn-eliminar" type="button">Eliminar</button></li>
    <li>Café <button class="btn-eliminar" type="button">Eliminar</button></li>
  </ul>

  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #lista e #salida
// 2) Um só listener de click sobre #lista
// 3) Se event.target não corresponder a .btn-eliminar, return
// 4) event.target.closest("li").remove()
// 5) Mostra lista.children.length e a comparação target === currentTarget
// 6) Elimina os três itens e vê como muda a contagem`,
				},
			],
		},
	},
	{
		id: 45,
		lectureId: 34,
		title: {
			es: "Integrador: lista de tareas con eliminación delegada",
			pt: "Integrador: lista de tarefas com eliminação delegada",
		},
		objective: {
			es: "Combinar creación de nodos, un único listener delegado, filtro con matches y resolución con closest en una lista de tareas completa.",
			pt: "Combinar criação de nós, um único listener delegado, filtro com matches e resolução com closest numa lista de tarefas completa.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada tareas-delegadas con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada tarefas-delegadas com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes la lista, el campo, el botón de agregar y #salida.",
				pt: "Guarda em constantes a lista, o campo, o botão de acrescentar e #salida.",
			},
			{
				es: "En el clic de #boton-agregar leé entrada.value.trim(); si queda vacío, salí con return.",
				pt: "No clique de #boton-agregar lê entrada.value.trim(); se ficar vazio, sai com return.",
			},
			{
				es: "Creá un li con createElement y adentro un botón con la clase btn-eliminar; agregá el li a la lista.",
				pt: "Cria um li com createElement e lá dentro um botão com a classe btn-eliminar; acrescenta o li à lista.",
			},
			{
				es: "Registrá un solo listener de click sobre #lista-tareas que filtre con matches y resuelva el li con closest.",
				pt: "Regista um só listener de click sobre #lista-tareas que filtre com matches e resolva o li com closest.",
			},
			{
				es: "Mostrá en #salida la cantidad de tareas y el texto de cada una después de agregar o eliminar.",
				pt: "Mostra em #salida a quantidade de tarefas e o texto de cada uma depois de acrescentar ou eliminar.",
			},
		],
		verify: [
			{
				es: "Tres tareas cargadas aparecen en el orden en que las escribiste.",
				pt: "Três tarefas carregadas aparecem na ordem em que as escreveste.",
			},
			{
				es: "Cada botón Eliminar borra su propia tarea y solo esa.",
				pt: "Cada botão Eliminar apaga a sua própria tarefa e só essa.",
			},
			{
				es: "Una tarea creada después de cargar la página también se elimina sola.",
				pt: "Uma tarefa criada depois de carregar a página também se elimina sozinha.",
			},
			{
				es: "Con el campo vacío no se agrega nada y la salida no cambia.",
				pt: "Com o campo vazio não se acrescenta nada e a saída não muda.",
			},
		],
		expected: {
			es: "Una lista de tareas con un único listener en el ul que agrega, cuenta y elimina cualquier tarea, incluida la última que creaste.",
			pt: "Uma lista de tarefas com um único listener no ul que acrescenta, conta e elimina qualquer tarefa, incluindo a última que criaste.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tareas delegadas</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    li button { background: #dc2626; padding: 4px 8px; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de tareas</h1>

  <div>
    <input id="entrada-tarea" type="text" placeholder="Nueva tarea" />
    <button id="boton-agregar" type="button">Agregar</button>
  </div>

  <ul id="lista-tareas"></ul>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná lista, entrada, botón y salida
// 2) #boton-agregar: leer y validar entrada.value.trim()
// 3) Crear el li con su texto y su botón .btn-eliminar
// 4) Un único listener en #lista-tareas con matches + closest
// 5) Limpiar el campo y devolver el foco al input
// 6) Mostrar cantidad y textos de las tareas en #salida`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tarefas delegadas</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    ul { padding-left: 0; list-style: none; }
    li { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 6px 10px; cursor: pointer; }
    li button { background: #dc2626; padding: 4px 8px; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Lista de tarefas</h1>

  <div>
    <input id="entrada-tarea" type="text" placeholder="Nova tarefa" />
    <button id="boton-agregar" type="button">Acrescentar</button>
  </div>

  <ul id="lista-tareas"></ul>
  <pre id="salida"></pre>

  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona lista, entrada, botão e saída
// 2) #boton-agregar: ler e validar entrada.value.trim()
// 3) Criar o li com o seu texto e o seu botão .btn-eliminar
// 4) Um único listener em #lista-tareas com matches + closest
// 5) Limpar o campo e devolver o foco ao input
// 6) Mostrar quantidade e textos das tarefas em #salida`,
				},
			],
		},
	},
];

export const labModulo9: LabExercise[] = [
	{
		id: 46,
		lectureId: 35,
		title: {
			es: "Capturar un registro con FormData",
			pt: "Capturar um registo com FormData",
		},
		objective: {
			es: "Escuchar el envío de un formulario, evitar la recarga y capturar todos sus campos con FormData.",
			pt: "Escutar o envio de um formulário, evitar a recarga e capturar todos os campos com FormData.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada registro-formdata con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada registo-formdata com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá en constantes el formulario #registro y el bloque #salida.",
				pt: "Guarda em constantes o formulário #registro e o bloco #salida.",
			},
			{
				es: "Registrá un listener submit que llame a event.preventDefault().",
				pt: "Regista um listener submit que chame event.preventDefault().",
			},
			{
				es: "Creá el objeto FormData a partir del formulario dentro del listener.",
				pt: "Cria o objeto FormData a partir do formulário dentro do listener.",
			},
			{
				es: "Mostrá en #salida los pares nombre/valor con Object.fromEntries(formData).",
				pt: "Mostra em #salida os pares nome/valor com Object.fromEntries(formData).",
			},
			{
				es: "Leé además formulario.get('email') y formulario.has('taller'), y confirmá que la página no se recarga.",
				pt: "Lê também formulario.get('email') e formulario.has('taller') e confirma que a página não recarrega.",
			},
		],
		verify: [
			{
				es: "Después de enviar, la URL no cambia y la página no se recarga.",
				pt: "Depois de enviar, o URL não muda e a página não recarrega.",
			},
			{
				es: "La salida muestra nombre, email y taller con los valores escritos.",
				pt: "A saída mostra nome, email e taller com os valores escritos.",
			},
			{
				es: "formData.get('email') devuelve exactamente el valor del campo.",
				pt: "formData.get('email') devolve exatamente o valor do campo.",
			},
			{
				es: "formData.has('taller') es true aunque el campo esté vacío.",
				pt: "formData.has('taller') é true mesmo que o campo esteja vazio.",
			},
		],
		expected: {
			es: "Un bloque con los tres campos capturados y la comprobación de que submit fue interceptado.",
			pt: "Um bloco com os três campos capturados e a confirmação de que submit foi intercetado.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registro con FormData</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 340px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input, select { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <label for="taller">Taller</label>
    <select id="taller" name="taller">
      <option value="dom">DOM</option>
      <option value="eventos">Eventos</option>
    </select>
    <button type="submit">Capturar datos</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #registro y #salida
// 2) Registrá el listener submit con event.preventDefault()
// 3) Creá const datos = new FormData(registro)
// 4) Mostrá Object.fromEntries(datos) en #salida
// 5) Mostrá datos.get('email') y datos.has('taller')
// 6) Recargá la página y comprobá que la salida vuelve a estar vacía`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registo com FormData</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 340px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input, select { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nome</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <label for="taller">Oficina</label>
    <select id="taller" name="taller">
      <option value="dom">DOM</option>
      <option value="eventos">Eventos</option>
    </select>
    <button type="submit">Capturar dados</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #registro e #salida
// 2) Regista o listener submit com event.preventDefault()
// 3) Cria const dados = new FormData(registro)
// 4) Mostra Object.fromEntries(dados) em #salida
// 5) Mostra dados.get('email') e dados.has('taller')
// 6) Recarrega a página e confirma que a saída volta a estar vazia`,
				},
			],
		},
	},
	{
		id: 47,
		lectureId: 36,
		title: {
			es: "Validar el registro antes de enviarlo",
			pt: "Validar o registo antes de enviar",
		},
		objective: {
			es: "Combinar atributos HTML5 con validación JavaScript y mostrar errores legibles por campo.",
			pt: "Combinar atributos HTML5 com validação JavaScript e mostrar erros legíveis por campo.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada registro-validado con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada registo-validado com o index.html e o main.js do starter.",
			},
			{
				es: 'Agregá required y type="email" a los campos y minlength="8" a la contraseña.',
				pt: 'Acrescenta required e type="email" aos campos e minlength="8" à palavra-passe.',
			},
			{
				es: "Guardá las referencias a los tres inputs y a sus elementos de error.",
				pt: "Guarda as referências aos três inputs e aos seus elementos de erro.",
			},
			{
				es: "Escribí una función validar() que compruebe nombre no vacío, email con @ y contraseña de 8 caracteres.",
				pt: "Escreve uma função validar() que verifique nome não vazio, email com @ e palavra-passe de 8 caracteres.",
			},
			{
				es: "En cada input, actualizá el mensaje de error y la clase is-invalid.",
				pt: "Em cada input, atualiza a mensagem de erro e a classe is-invalid.",
			},
			{
				es: "En submit, evitá el envío si hay errores y mostrá «Registro válido» si todo pasa.",
				pt: "Em submit, evita o envio se houver erros e mostra «Registo válido» se tudo passar.",
			},
		],
		verify: [
			{
				es: "El campo email sin @ muestra un error y no permite el envío.",
				pt: "O campo email sem @ mostra um erro e não permite o envio.",
			},
			{
				es: "Una contraseña de 8 caracteres o más pasa la validación.",
				pt: "Uma palavra-passe com 8 ou mais caracteres passa a validação.",
			},
			{
				es: "Los mensajes desaparecen cuando el campo se corrige.",
				pt: "As mensagens desaparecem quando o campo é corrigido.",
			},
			{
				es: "El submit con errores no recarga la página.",
				pt: "O submit com erros não recarrega a página.",
			},
		],
		expected: {
			es: "Un formulario que señala el campo inválido y solo confirma el registro cuando los tres pasan.",
			pt: "Um formulário que assinala o campo inválido e só confirma o registo quando os três passam.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registro validado</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 340px; display: flex; flex-direction: column; gap: 4px; }
    label { font-size: 0.85rem; font-weight: 600; margin-top: 6px; }
    input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    .is-invalid { border-color: #dc2626; background: #fef2f2; }
    .error { color: #dc2626; font-size: 0.75rem; min-height: 1em; }
    button { margin-top: 10px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" type="text" required>
    <span id="error-nombre" class="error"></span>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required>
    <span id="error-email" class="error"></span>
    <label for="clave">Contraseña</label>
    <input id="clave" name="clave" type="password" minlength="8" required>
    <span id="error-clave" class="error"></span>
    <button type="submit">Validar registro</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná formulario, los tres inputs y sus errores
// 2) Escribí validar(campo) con reglas por nombre de campo
// 3) En input: aplicá o quitá .is-invalid y actualizá el mensaje
// 4) Guardá los resultados en un objeto errores
// 5) En submit: preventDefault siempre
// 6) Si no hay errores, mostrá «Registro válido» en #salida`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registo validado</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 340px; display: flex; flex-direction: column; gap: 4px; }
    label { font-size: 0.85rem; font-weight: 600; margin-top: 6px; }
    input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    .is-invalid { border-color: #dc2626; background: #fef2f2; }
    .error { color: #dc2626; font-size: 0.75rem; min-height: 1em; }
    button { margin-top: 10px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nome</label>
    <input id="nombre" name="nombre" type="text" required>
    <span id="error-nombre" class="error"></span>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required>
    <span id="error-email" class="error"></span>
    <label for="clave">Palavra-passe</label>
    <input id="clave" name="clave" type="password" minlength="8" required>
    <span id="error-clave" class="error"></span>
    <button type="submit">Validar registo</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona formulário, os três inputs e os seus erros
// 2) Escreve validar(campo) com regras por nome de campo
// 3) Em input: aplica ou retira .is-invalid e atualiza a mensagem
// 4) Guarda os resultados num objeto erros
// 5) Em submit: preventDefault sempre
// 6) Se não houver erros, mostra «Registo válido» em #salida`,
				},
			],
		},
	},
	{
		id: 48,
		lectureId: 37,
		title: {
			es: "Enviar el contacto a un servicio",
			pt: "Enviar o contacto a um serviço",
		},
		objective: {
			es: "Preparar el cuerpo de la petición con FormData y mostrar el resultado de éxito o error de un servicio simulado.",
			pt: "Preparar o corpo do pedido com FormData e mostrar o resultado de sucesso ou erro de um serviço simulado.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada contacto-servicio con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada contacto-servico com o index.html e o main.js do starter.",
			},
			{
				es: "Guardá las referencias al formulario, al textarea y a #salida.",
				pt: "Guarda as referências ao formulário, ao textarea e a #salida.",
			},
			{
				es: "En submit, evitá la recarga y creá el cuerpo con new FormData(formulario).",
				pt: "Em submit, evita a recarga e cria o corpo com new FormData(formulario).",
			},
			{
				es: "Definí una función enviar() que simule una respuesta con ok true o false según el mensaje.",
				pt: "Define uma função enviar() que simule uma resposta com ok true ou false conforme a mensagem.",
			},
			{
				es: "Usá enviar().then(respuesta => ...) para mostrar «Enviado» o «No se pudo enviar».",
				pt: "Usa enviar().then(resposta => ...) para mostrar «Enviado» ou «Não foi possível enviar».",
			},
			{
				es: "Marcá en un comentario qué parte se reemplazaría por fetch a un endpoint real.",
				pt: "Marca num comentário que parte seria substituída por fetch para um endpoint real.",
			},
		],
		verify: [
			{
				es: "El formulario no recarga la página al enviarse.",
				pt: "O formulário não recarrega a página ao ser enviado.",
			},
			{
				es: "Un mensaje normal muestra «Enviado» y el texto recibido.",
				pt: "Uma mensagem normal mostra «Enviado» e o texto recebido.",
			},
			{
				es: "Un mensaje que contenga «fallo» muestra el error.",
				pt: "Uma mensagem que contenha «falha» mostra o erro.",
			},
			{
				es: "El cuerpo enviado incluye nombre, email y mensaje.",
				pt: "O corpo enviado inclui nome, email e mensagem.",
			},
		],
		expected: {
			es: "Un estado «Enviado» o «No se pudo enviar» coherente con el mensaje, sin recargar la página.",
			pt: "Um estado «Enviado» ou «Não foi possível enviar» coerente com a mensagem, sem recarregar a página.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contacto con servicio</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 360px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input, textarea { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    textarea { min-height: 70px; resize: vertical; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="contacto">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <label for="mensaje">Mensaje</label>
    <textarea id="mensaje" name="mensaje"></textarea>
    <button type="submit">Enviar</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #contacto, #mensaje y #salida
// 2) En submit: preventDefault y const cuerpo = new FormData(contacto)
// 3) Definí enviar(cuerpo) con una respuesta simulada (ok true/false)
// 4) Usá enviar(cuerpo).then(respuesta => ...) para escribir en #salida
// 5) Mostrá también cuerpo.get('mensaje')
// 6) Acá iría fetch(endpoint, { method: 'POST', body: cuerpo }) con un endpoint real`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contacto com serviço</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 360px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input, textarea { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    textarea { min-height: 70px; resize: vertical; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="contacto">
    <label for="nombre">Nome</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <label for="mensaje">Mensagem</label>
    <textarea id="mensaje" name="mensaje"></textarea>
    <button type="submit">Enviar</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #contacto, #mensagem e #salida
// 2) Em submit: preventDefault e const corpo = new FormData(contacto)
// 3) Define enviar(corpo) com uma resposta simulada (ok true/false)
// 4) Usa enviar(corpo).then(resposta => ...) para escrever em #salida
// 5) Mostra também corpo.get('mensagem')
// 6) Aqui iria fetch(endpoint, { method: 'POST', body: corpo }) com um endpoint real`,
				},
			],
		},
	},
	{
		id: 49,
		lectureId: 38,
		title: {
			es: "Guardar preferencias con JSON",
			pt: "Guardar preferências com JSON",
		},
		objective: {
			es: "Serializar un objeto con JSON.stringify y recuperarlo con JSON.parse usando un almacén equivalente a localStorage.",
			pt: "Serializar um objeto com JSON.stringify e recuperá-lo com JSON.parse usando um armazém equivalente a localStorage.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada preferencias-json con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada preferencias-json com o index.html e o main.js do starter.",
			},
			{
				es: "Definí un objeto tema, idioma y notificaciones a partir del formulario.",
				pt: "Define um objeto tema, idioma e notificações a partir do formulário.",
			},
			{
				es: "Convertí el objeto a cadena con JSON.stringify y guardalo bajo configUsuario.",
				pt: "Converte o objeto em cadeia com JSON.stringify e guarda-o sob configUsuario.",
			},
			{
				es: "Leé la cadena y reconstruí el objeto con JSON.parse.",
				pt: "Lê a cadeia e reconstrói o objeto com JSON.parse.",
			},
			{
				es: "Mostrá en #salida la cadena guardada y el objeto recuperado.",
				pt: "Mostra em #salida a cadeia guardada e o objeto recuperado.",
			},
			{
				es: "Probá removeItem('configUsuario') y confirmá que la lectura devuelve null.",
				pt: "Testa removeItem('configUsuario') e confirma que a leitura devolve null.",
			},
		],
		verify: [
			{
				es: "La cadena guardada empieza con { y termina con }.",
				pt: "A cadeia guardada começa com { e termina com }.",
			},
			{
				es: "El objeto recuperado conserva los tres campos con sus tipos.",
				pt: "O objeto recuperado conserva os três campos com os seus tipos.",
			},
			{
				es: "Después de removeItem, getItem devuelve null.",
				pt: "Depois de removeItem, getItem devolve null.",
			},
			{
				es: "El código usa JSON.stringify y JSON.parse, no concatenación manual.",
				pt: "O código usa JSON.stringify e JSON.parse, não concatenação manual.",
			},
		],
		expected: {
			es: "La cadena JSON y, debajo, el objeto leído y restaurado, con la prueba de borrado.",
			pt: "A cadeia JSON e, abaixo, o objeto lido e restaurado, com a prova de eliminação.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preferencias con JSON</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 320px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    select, input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="config">
    <label for="tema">Tema</label>
    <select id="tema"><option value="claro">claro</option><option value="oscuro">oscuro</option></select>
    <label for="idioma">Idioma</label>
    <select id="idioma"><option value="es">es</option><option value="pt">pt</option></select>
    <label><input id="notificaciones" type="checkbox" checked> Notificaciones</label>
    <button type="submit">Guardar preferencias</button>
    <button id="borrar" type="button">Borrar</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #config, los campos, #borrar y #salida
// 2) Definí almacen = new Map() con getItem, setItem y removeItem
// 3) En submit: preventDefault y armá el objeto preferencias
// 4) Guardá JSON.stringify(preferencias) bajo configUsuario
// 5) Leé la cadena y mostrá JSON.parse(cadena)
// 6) En #borrar: removeItem y mostrá el getItem resultante`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preferências com JSON</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 320px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    select, input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="config">
    <label for="tema">Tema</label>
    <select id="tema"><option value="claro">claro</option><option value="escuro">escuro</option></select>
    <label for="idioma">Idioma</label>
    <select id="idioma"><option value="pt">pt</option><option value="es">es</option></select>
    <label><input id="notificaciones" type="checkbox" checked> Notificações</label>
    <button type="submit">Guardar preferências</button>
    <button id="borrar" type="button">Eliminar</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #config, os campos, #borrar e #salida
// 2) Define armazem = new Map() com getItem, setItem e removeItem
// 3) Em submit: preventDefault e monta o objeto preferencias
// 4) Guarda JSON.stringify(preferencias) sob configUsuario
// 5) Lê a cadeia e mostra JSON.parse(cadeia)
// 6) Em #borrar: removeItem e mostra o getItem resultante`,
				},
			],
		},
	},
	{
		id: 50,
		lectureId: 38,
		title: {
			es: "Integrador: registro que persiste",
			pt: "Integrador: registo que persiste",
		},
		objective: {
			es: "Validar un formulario, capturarlo con FormData, guardarlo como JSON y volver a cargarlo al abrir la página.",
			pt: "Validar um formulário, capturá-lo com FormData, guardá-lo como JSON e voltar a carregá-lo ao abrir a página.",
		},
		steps: [
			{
				es: "Creá una carpeta llamada registro-persistente con el index.html y el main.js del starter.",
				pt: "Cria uma pasta chamada registo-persistente com o index.html e o main.js do starter.",
			},
			{
				es: "Definí el almacén en memoria con getItem y setItem, y una clave registroGuardado.",
				pt: "Define o armazém em memória com getItem e setItem, e uma chave registoGuardado.",
			},
			{
				es: "Al cargar, leé la clave y rellená los campos si existe.",
				pt: "Ao carregar, lê a chave e preenche os campos se existir.",
			},
			{
				es: "En submit: preventDefault, validá nombre y email, y mostrá el error si falla.",
				pt: "Em submit: preventDefault, valida nome e email e mostra o erro se falhar.",
			},
			{
				es: "Si pasa, capturá con FormData, convirtiendo el objeto con Object.fromEntries.",
				pt: "Se passar, captura com FormData, convertendo o objeto com Object.fromEntries.",
			},
			{
				es: "Guardá JSON.stringify del objeto y mostrá «Registro guardado y recuperado».",
				pt: "Guarda JSON.stringify do objeto e mostra «Registo guardado e recuperado».",
			},
		],
		verify: [
			{
				es: "Los campos se rellenan solos si ya hay un registro guardado.",
				pt: "Os campos preenchem-se sozinhos se já houver um registo guardado.",
			},
			{
				es: "Un email sin @ impide el guardado.",
				pt: "Um email sem @ impede o guardado.",
			},
			{
				es: "El objeto guardado tiene las claves nombre y email.",
				pt: "O objeto guardado tem as chaves nome e email.",
			},
			{
				es: "La salida informa el guardado y la recuperación en ese orden.",
				pt: "A saída informa o guardado e a recuperação nessa ordem.",
			},
		],
		expected: {
			es: "Un registro válido que sobrevive a una recarga y vuelve a aparecer en el formulario.",
			pt: "Um registo válido que sobrevive a um recarregamento e volta a aparecer no formulário.",
		},
		starter: {
			es: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registro persistente</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 320px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    .error { color: #dc2626; font-size: 0.75rem; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <span id="error" class="error"></span>
    <button type="submit">Guardar registro</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleccioná #registro, #nombre, #email, #error y #salida
// 2) Definí almacen con getItem/setItem y la clave registroGuardado
// 3) Al cargar: si hay cadena, JSON.parse y rellená los campos
// 4) En submit: preventDefault y validá nombre y email
// 5) Capturá con FormData y pasalo a Object.fromEntries
// 6) Guardá JSON.stringify y mostrá guardado + recuperado en #salida`,
				},
			],
			pt: [
				{
					file: "index.html",
					code: `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registo persistente</title>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; }
    form { max-width: 320px; display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.85rem; font-weight: 600; }
    input { padding: 6px 8px; border: 1px solid #d1d5db; border-radius: 6px; }
    button { border: 0; border-radius: 8px; background: #2563eb; color: #fff; padding: 8px; cursor: pointer; }
    .error { color: #dc2626; font-size: 0.75rem; }
    pre { background: #111827; color: #e5e7eb; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <form id="registro">
    <label for="nombre">Nome</label>
    <input id="nombre" name="nombre" type="text">
    <label for="email">Email</label>
    <input id="email" name="email" type="email">
    <span id="error" class="error"></span>
    <button type="submit">Guardar registo</button>
  </form>
  <pre id="salida"></pre>
  <script src="main.js" defer></script>
</body>
</html>`,
				},
				{
					file: "main.js",
					code: `// 1) Seleciona #registro, #nombre, #email, #error e #salida
// 2) Define armazem com getItem/setItem e a chave registoGuardado
// 3) Ao carregar: se houver cadeia, JSON.parse e preenche os campos
// 4) Em submit: preventDefault e valida nome e email
// 5) Captura com FormData e passa a Object.fromEntries
// 6) Guarda JSON.stringify e mostra guardado + recuperado em #salida`,
				},
			],
		},
	},
];
