// A ordem dos módulos é a trilha de estudo. Cada atividade aponta para um símbolo pesquisável.
export type Lesson = {
  id: string; title: string; why: string; act: string; see: string;
  path: string; file: string; marker: string; angular: string; more?: string;
  studyCase: { question: string; answer: string; check: string };
  questions?: { question: string; answer: string }[];
  diagram?: { title: string; src: string; alt: string };
  practiceTitle?: string;
  examples?: Lesson[];
  concepts?: { term: string; text: string; tree?: string }[];
};
export type StudyModule = {
  id: string; title: string; phase: string; goal: string; lessons: Lesson[];
  inspect: string;
};

export const curriculum: StudyModule[] = [
  {
    "id": "dom-events",
    "title": "HTML, DOM e eventos",
    "phase": "Fundamentos",
    "goal": "Acompanhe uma tecla até o botão habilitado. No fim, identifique o que o navegador faz sozinho, qual trecho escuta o evento e qual propriedade muda no DOM.",
    "lessons": [
      {
        "title": "HTML semântico e DOM",
        "why": "Comece pelo campo “Buscar evidências”. Como o navegador sabe que aquela caixa aceita texto? E como seu código encontra a caixa quando alguém digita?",
        "act": "Clique em Buscar evidências e inspecione o campo em Elements.",
        "see": "O foco vai para o input. Com o input selecionado, $0.value no Console mostra o texto atual.",
        "path": "/examples",
        "file": "src/pages/BasicsPage.tsx",
        "marker": "htmlFor=\"search\"",
        "angular": "label, input e form têm a mesma semântica em um template Angular.",
        "id": "html-semantico-e-dom",
        "studyCase": {
          "question": "Por que o texto do rótulo consegue focar o campo sem um onClick?",
          "answer": "O navegador entende a relação entre um label e um controle. No JSX, htmlFor aponta para o id do input; no DOM você encontra o atributo for. Clicar no texto aciona o comportamento nativo de focar o campo. Esse vínculo também dá um nome acessível ao controle. Um texto desenhado ao lado do campo pode ficar visualmente idêntico e ainda assim deixar alguém que usa leitor de tela sem saber o que digitar.",
          "check": "Em Elements, selecione o input e confira seu nome na aba Accessibility. Remova temporariamente o atributo for do label pelo inspetor e clique no texto outra vez. Recarregue para restaurar."
        },
        "concepts": [
          {
            "term": "O que é HTML?",
            "text": "HTML (HyperText Markup Language) é a linguagem de marcação usada para descrever a estrutura e o significado de um documento. As tags identificam elementos. Aqui, form agrupa os controles da busca, label dá um rótulo ao campo e input cria um controle que já aceita digitação e colagem. Os atributos acrescentam informações. No trecho abaixo, for e id associam o texto ao campo.",
            "tree": "<form>\n  <label for=\"search\">Buscar evidências</label>\n  <input id=\"search\">\n</form>"
          },
          {
            "term": "O que é DOM?",
            "text": "DOM (Document Object Model) é o modelo que o navegador expõe para que programas possam ler e modificar o documento. Ao interpretar HTML, o navegador constrói uma árvore de nós em memória. No exemplo, form é o pai de label e input. O texto “Buscar evidências” também é um nó, filho de label. Em JavaScript, document representa o documento e permite encontrar o objeto do campo, ler seu valor ou chamar seu método focus().",
            "tree": "document.getElementById(\"search\").focus()"
          },
          {
            "term": "Como enxergar a diferença nesta página?",
            "text": "Abra a prática. No Chrome, use ⌘⌥I no Mac ou Ctrl+Shift+I no Windows/Linux. Em Network, recarregue a página e abra a resposta do tipo Document para ver o HTML inicial. Depois, em Elements, inspecione “Buscar evidências”. Ali está a árvore atual, incluindo o formulário que React acrescentou depois que o JavaScript carregou. Selecione o input em Elements, digite café no campo e execute $0.value no Console. O resultado é o texto atual do objeto que você selecionou."
          }
        ],
        "questions": [
          {
            "question": "Para que serve o atributo for do label?",
            "answer": "Ele aponta para o id do controle. O navegador associa o nome ao campo e pode focá-lo ao clicar no rótulo."
          },
          {
            "question": "Qual a diferença entre HTML e DOM?",
            "answer": "HTML é o texto/documento que escrevemos ou recebemos. DOM é a representação em memória criada pelo navegador depois que o HTML é analisado e que pode mudar dinamicamente."
          }
        ]
      },
      {
        "title": "Evento input e listener",
        "why": "Ao digitar ou colar, o navegador atualiza o valor e dispara input. No React, onChange conecta um handler a essa edição. O handler lê o texto e pede uma atualização do estado; cada caractere passa a aparecer na prévia.",
        "act": "Digite ab e cole c. Em Elements, selecione o input e execute monitorEvents($0, 'input') no Console do Chrome.",
        "see": "A colagem também gera um evento; o texto na prévia acompanha o valor.",
        "path": "/examples",
        "file": "src/pages/BasicsPage.tsx",
        "marker": "onChange={",
        "angular": "No Angular, (input) recebe o evento e [value] escreve a propriedade.",
        "id": "evento-input-e-listener",
        "studyCase": {
          "question": "Quem percebe que o usuário colou uma palavra?",
          "answer": "O próprio navegador edita o valor e emite um evento input. Ao passar uma função a onChange, o componente registra como deve reagir a essa edição. O handler lê o texto no alvo do evento e chama setQuery. React usa o novo estado para atualizar a prévia. Colagem, recorte e teclado virtual podem mudar o valor sem a sequência de teclas que você imaginaria; um filtro baseado só em keydown perderia alguns desses casos.",
          "check": "Cole uma palavra inteira de uma vez. Compare a prévia com o valor do campo. Observe que esse fluxo não depende de clicar em Executar busca."
        },
        "questions": [
          {
            "question": "Colar texto dispara input?",
            "answer": "Sim. Uma edição do valor feita pelo usuário pode disparar input mesmo sem uma tecla de letra ter sido pressionada."
          },
          {
            "question": "O navegador dispara o evento ou o desenvolvedor precisa criá-lo?",
            "answer": "O navegador dispara eventos nativos como input e click. O desenvolvedor registra um listener para executar uma reação. React e Angular organizam essa ligação, mas não inventam a interação."
          }
        ]
      },
      {
        "title": "Renderização e propriedade disabled",
        "why": "O React chama a função do componente para calcular a próxima interface. Na fase de commit, atualiza as partes do DOM que mudaram. Aqui o comprimento do texto decide o estado do botão.",
        "act": "Digite ab e depois abc, inspecionando o botão. Altere o mínimo de 3 para 4 no código.",
        "see": "O botão ganha ou perde disabled quando o texto atravessa o limite. O restante do formulário permanece montado.",
        "path": "/examples",
        "file": "src/pages/BasicsPage.tsx",
        "marker": "const canSearch",
        "angular": "[disabled] liga uma expressão à mesma propriedade do botão.",
        "id": "renderizacao-e-propriedade-disabled",
        "studyCase": {
          "question": "Quem decide em qual tecla o botão fica disponível?",
          "answer": "A cada edição, o componente recebe o novo query e calcula canSearch a partir de query.trim().length. Durante o commit React aplica o resultado à propriedade disabled do botão. Manter outro estado para “botão liberado” exigiria sincronizá-lo com o texto, inclusive ao apagar ou colar caracteres. Derivar a regra torna esses caminhos consistentes.",
          "check": "Digite duas letras seguidas de um espaço e depois substitua o espaço por uma letra. Preveja o valor de disabled nos dois casos antes de olhar o DOM."
        },
        "questions": [
          {
            "question": "Preciso de outro estado para habilitar a busca?",
            "answer": "Se a regra depende só do texto, calcule a validade a partir dele a cada renderização e passe o resultado para disabled."
          },
          {
            "question": "Quem decide em qual tecla o botão fica disponível?",
            "answer": "A cada edição, o componente recebe o novo query e calcula canSearch a partir de query.trim().length. Durante o commit React aplica o resultado à propriedade disabled do botão. Manter outro estado para “botão liberado” exigiria sincronizá-lo com o texto, inclusive ao apagar ou colar caracteres. Derivar a regra torna esses caminhos consistentes."
          }
        ]
      },
      {
        "title": "Click, submit e comportamento padrão",
        "why": "Um botão de envio dentro de form pode produzir click e depois submit. O handler no formulário atende também quem usa o teclado. preventDefault evita a navegação padrão; o estado registra a busca confirmada.",
        "act": "Digite café e pressione Enter. Depois altere o campo sem enviar.",
        "see": "A prévia muda com a digitação. A última busca enviada só muda no próximo submit.",
        "path": "/examples",
        "file": "src/pages/BasicsPage.tsx",
        "marker": "event.preventDefault()",
        "angular": "(ngSubmit) centraliza o envio do formulário.",
        "id": "click-submit-e-comportamento-padrao",
        "studyCase": {
          "question": "Por que há dois valores na tela, o que digitei e o que enviei?",
          "answer": "Uma tela de busca pode permitir editar um rascunho sem trocar imediatamente o resultado consultado. query acompanha cada edição; submitted registra o valor confirmado. O form emite submit ao confirmar com o botão ou com Enter. preventDefault mantém a aplicação na página; quem define a ação do produto é o handler. Ele poderia iniciar uma consulta real, mas o exercício só registra o termo.",
          "check": "Envie “café”, troque por “chá” sem enviar e identifique qual estado produz cada texto. Pressione Enter e veja quando os dois passam a coincidir."
        },
        "questions": [
          {
            "question": "Por que tratar o envio no form?",
            "answer": "O evento submit reúne o envio por botão e por Enter. preventDefault permite tratar os dados sem executar a navegação padrão."
          },
          {
            "question": "Por que usar button em vez de div com click?",
            "answer": "Button já tem semântica, foco, teclado, estados disabled e suporte a leitores de tela. Uma div exigiria recriar tudo isso e ainda poderia ficar inacessível."
          }
        ]
      }
    ],
    "inspect": "Abra Elements, selecione o botão e leia $0.disabled no Console antes e depois do terceiro caractere."
  },
  {
    "id": "react-state",
    "title": "React, JSX e Hooks",
    "phase": "Fundamentos",
    "goal": "Use o contador como ponto de partida. Pergunte o que sobrevive a uma renderização, o que pede outra renderização e o que exige sincronizar com algo externo. Essas três perguntas ajudam a escolher o hook.",
    "lessons": [
      {
        "title": "JSX, TSX, componentes e props",
        "why": "Pense na linha de um pedido em um painel de vendas. Você quer escrevê-la uma vez e exibi-la para vários pedidos, cada um com seu número e sua situação. Neste exercício, acompanhe a linha do pedido 102 desde o arquivo .tsx até o texto que aparece no navegador.",
        "concepts": [
          {
            "term": "JSX · como descrever a tela",
            "text": "JSX é uma extensão de sintaxe de JavaScript. Ela permite misturar marcação e expressões na mesma função. Em <p>Pedido {numero}</p>, a palavra Pedido é texto fixo. As chaves mandam avaliar a variável numero. Se ela vale 102, o parágrafo mostra Pedido 102. Uma tag minúscula como <p> representa um elemento do navegador; um nome com inicial maiúscula como <ResumoPedido> referencia um componente do seu código."
          },
          {
            "term": "TSX · onde entram os tipos",
            "text": "Quando um arquivo combina TypeScript e JSX, usamos a extensão .tsx. O JSX descreve a linha. O tipo PedidoProps diz que numero deve ser um número e pago deve ser um booleano. Em numero={102}, as chaves passam um número. Se você escrever numero=\"102\", as aspas passam uma string e o TypeScript aponta o erro. Um arquivo .ts pode declarar esse mesmo tipo; a extensão .tsx é necessária aqui porque a função também contém marcação JSX."
          },
          {
            "term": "Componente e props · quem fornece os valores?",
            "text": "ResumoPedido é uma função que recebe um objeto de entradas chamado props. Ao escrever <ResumoPedido numero={102} pago={pago} />, o componente pai fornece duas entradas. A função filha lê numero e pago e escolhe o texto a mostrar. O pai usa a mesma função para o pedido 101 e para o 102. Ao clicar no botão, o pai atualiza seu estado e passa um novo valor de pago apenas para o 102."
          },
          {
            "term": "O que chega ao navegador?",
            "text": "No build deste projeto, o JSX vira chamadas JavaScript que criam descrições de elementos React, e as anotações de tipo são removidas. Ao renderizar, o React usa essas descrições para criar ou atualizar o DOM. Depois de clicar em marcar como pago, abra Elements e inspecione a palavra Pago. Ali você encontra o elemento strong. No painel Components do React DevTools, você encontra ResumoPedido e pode examinar as props que produziram aquele texto."
          }
        ],
        "act": "Abra a prática e compare as duas linhas. Marque o pedido 102 como pago e depois reabra. No arquivo indicado, experimente trocar numero={102} por numero={202}. Para testar a checagem de tipos, use temporariamente numero=\"202\", execute npm run build e restaure a expressão numérica.",
        "see": "O botão muda a situação do segundo pedido; o primeiro continua pago. Mudar a prop numérica no código muda o número exibido pelo filho. Passar uma string faz a checagem de tipos do build apontar a prop incompatível.",
        "path": "/jsx",
        "file": "src/pages/JsxLab.tsx",
        "marker": "type PedidoProps",
        "angular": "No Angular, a classe do componente pode declarar @Input() numero e @Input() pago com tipos. O pai passa os valores com [numero]=\"102\" e [pago]=\"pago\". No template do filho, {{ numero }} interpola o valor. Esse template pode ficar em um arquivo HTML ou na propriedade template da classe .ts; o compilador Angular processa a sintaxe do template.",
        "id": "jsx-tsx-componentes-e-props",
        "studyCase": {
          "question": "O que existe em Elements depois de renderizar duas instâncias de ResumoPedido?",
          "answer": "Cada chamada com props produz elementos do navegador. O nome da função identifica um componente para React; as marcações p e strong descrevem os elementos concretos que formam cada linha. Em React DevTools você pode selecionar as instâncias e comparar suas props. Em Elements você pode inspecionar os textos e elementos resultantes. São duas formas de investigar a mesma tela.",
          "check": "Localize a linha do pedido 102 com cada ferramenta. Identifique onde aparece a prop pago e onde aparece a palavra Pago."
        },
        "questions": [
          {
            "question": "Como duas linhas da lista mostram nomes diferentes usando o mesmo componente?",
            "answer": "A lista passa um nome diferente nas props de cada linha. O componente descreve como apresentar o valor recebido."
          },
          {
            "question": "React, JSX e TSX são a mesma coisa? O que o navegador executa?",
            "answer": "React é a biblioteca que renderiza a interface. Uso JSX para descrever os elementos dentro do código. Quando combino essa sintaxe com TypeScript, escrevo um arquivo .tsx e posso verificar as props antes de publicar. O navegador executa o JavaScript produzido pelo build, e o React atualiza o DOM."
          }
        ]
      },
      {
        "title": "Hook — o conceito geral",
        "why": "Hook é uma função especial do React, normalmente iniciada por use, que conecta um componente funcional ao runtime do React. Por meio de Hooks, uma função pode acessar estado, efeitos, contexto, referências, prioridades de atualização e outras capacidades sem precisar ser uma class component. Hook não é evento, componente visual nem chamada HTTP: é uma API de comportamento.",
        "act": "Some uma unidade duas vezes.",
        "see": "O setter recebe o estado pendente de cada atualização.",
        "path": "/hooks#useState",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function StateExample",
        "angular": "Angular não possui uma cópia direta: lifecycle hooks, services, Dependency Injection, RxJS e Signals resolvem partes diferentes do que Hooks resolvem no React.",
        "more": "O React precisa manter estado e ciclo de vida entre as várias execuções de uma função de componente. useState, useEffect, useRef e os demais Hooks fazem essa ponte com o runtime: o React associa cada chamada à instância do componente, agenda renders e executa os efeitos no momento correto.\n\nRegras importantes: chame Hooks somente no nível superior do componente ou de outro custom hook; não os coloque dentro de if, for, callback ou função comum. A ordem das chamadas precisa ser igual em todos os renders, porque o React usa essa ordem para encontrar o estado correto. Um custom hook começa com use e combina Hooks para reutilizar lógica, não markup.",
        "id": "hook",
        "studyCase": {
          "question": "Se duas telas chamam a mesma função que usa useState, elas compartilham o contador?",
          "answer": "Cada instância montada tem seu próprio estado. A função do componente pode ser a mesma, mas React associa os Hooks à posição da instância na árvore e à ordem das chamadas. Para compartilhar o contador, um ancestral poderia guardar o valor e distribuí-lo, ou os dois poderiam assinar a mesma store.",
          "check": "Imagine dois contadores lado a lado. Antes de clicar, explique de onde viria o estado do segundo se apenas o primeiro chamasse seu setter."
        },
        "questions": [
          {
            "question": "Por que chamar Hooks sempre na mesma ordem?",
            "answer": "Em Hooks como useState, o React usa a ordem das chamadas para associar o estado à posição correta em cada renderização."
          },
          {
            "question": "O que significa runtime do React?",
            "answer": "É o motor que chama componentes, guarda hooks, agenda atualizações, compara árvores e aplica o commit no DOM. Hooks são a API de acesso a esse motor."
          }
        ]
      },
      {
        "title": "useState — estado simples",
        "why": "Uso o useState para guardar um valor no componente e mudar esse valor quando preciso. Pense em get e set: count é o valor que eu leio, e setCount é a função que eu chamo para alterar a contagem. O React mostra a nova contagem no botão.",
        "act": "Antes de clicar, observe o número no botão. Clique uma vez e diga em voz alta os três números: count antes do clique, current recebido pela função e count da próxima renderização. Repita e depois recarregue a página.",
        "see": "No primeiro clique a sequência é 0, 0, 1. No segundo é 1, 1, 2. O componente executa novamente em cada atualização e aproveita a contagem guardada. Ao recarregar a página, você vê 0 outra vez.",
        "path": "/hooks#useState",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function StateExample",
        "angular": "Angular: propriedade da classe ou signal(); com Signals, use count = signal(0) e count.update(value => value + 1).",
        "more": "Se você colocar console.log(count) logo depois de setCount no mesmo handler, verá o número usado por aquela renderização. Por exemplo, ao clicar quando o botão mostra 2, esse log imprime 2 mesmo que a próxima tela já vá mostrar 3. O setter solicita a atualização e a próxima execução do componente recebe o novo valor.",
        "id": "usestate",
        "studyCase": {
          "question": "Se eu quiser acrescentar duas unidades no mesmo clique, por que usar a forma funcional?",
          "answer": "Dentro de um handler, count representa o valor da renderização que criou aquele handler. Duas chamadas a setCount(count + 1) calculam o mesmo próximo número. Duas chamadas a setCount(current => current + 1) põem duas transformações na fila. O React fornece à segunda o resultado da primeira. current é só o nome escolhido para esse parâmetro.",
          "check": "Experimento no editor: partindo de zero, duplique a chamada ao setter funcional no mesmo handler. Espere 2. Compare com duas chamadas usando a variável count e restaure o exemplo."
        },
        "concepts": [
          {
            "term": "Como leio essa linha?",
            "tree": "const [count, setCount] = useState(0);",
            "text": "Leia assim: “Minha contagem começa em 0. Para saber quanto vale, leio count. Para mudar para 5, chamo setCount(5).” A comparação com get e set ajuda a lembrar os dois papéis. A diferença na escrita é que count já contém o número: basta usar count, sem parênteses. Os colchetes dão nomes ao valor e à função."
          },
          {
            "term": "Quem é current? Acompanhe um clique.",
            "tree": "onClick={() => setCount(current => current + 1)}",
            "text": "Imagine que o botão mostra 2. Ao clicar, o handler entrega ao React uma função com a regra “some 1”. Ao processar a atualização, o React passa 2 para essa função. Dentro dela, o parâmetro current vale 2 e o retorno é 3. O React guarda 3 e executa o componente novamente. Nessa execução, useState devolve 3 como count e o botão passa a mostrar 3. Você poderia trocar o nome current por quantidadeAnterior sem mudar o resultado."
          },
          {
            "term": "Por que guardar isso em estado?",
            "text": "Se você escrevesse let count = 0 dentro do componente, cada execução da função começaria essa variável em zero. Além disso, incrementar uma variável comum dentro do clique, por si só, não pede uma atualização da tela. Com useState, o React guarda a contagem enquanto aquele contador continua montado. Dois contadores montados separadamente podem mostrar quantidades diferentes. Ao recarregar esta página, o contador é montado de novo e começa em zero."
          }
        ],
        "questions": [
          {
            "question": "Quem fornece current em setCount(current => current + 1)?",
            "answer": "O React chama a função com a contagem pendente. Se ela recebe 4, devolve 5, que será usado na próxima renderização."
          },
          {
            "question": "O que causa um rerender no React?",
            "answer": "Atualização de state, mudança de props ou atualização de contexto pode reexecutar o componente. Rerender não significa que todo o DOM foi recriado; React compara a saída e aplica somente o necessário."
          }
        ]
      },
      {
        "title": "useEffect — sincronização externa",
        "why": "useEffect é um Hook do React para manter o componente sincronizado com algo externo. Pense no timer desta aula: ao entrar na tela, ele precisa começar a contar; ao sair, ele precisa parar. O efeito abre esse intervalo depois que o React coloca o componente na tela. A função de limpeza que ele devolve encerra o intervalo.",
        "act": "Observe o timer, saia e volte à aula.",
        "see": "Uma nova montagem começa em zero. O cleanup da montagem anterior cancela o intervalo.",
        "path": "/hooks#useEffect",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function EffectExample",
        "angular": "Angular: ngOnInit para iniciar, ngOnDestroy/takeUntilDestroyed para limpar e RxJS para intervalos e subscriptions.",
        "more": "O corpo do componente calcula o que exibir e pode rodar muitas vezes. Criar um intervalo ali abriria outro a cada render. Com useEffect, [] associa o intervalo à montagem; [id] permite refazer a sincronização quando id muda. Antes de executar a nova sincronização e ao desmontar, o React chama a limpeza anterior. Sem lista de dependências, o efeito é executado após cada commit do componente. No StrictMode de desenvolvimento, o React também exercita uma sequência extra de configuração e limpeza para revelar recursos esquecidos.",
        "id": "useeffect",
        "concepts": [
          {
            "term": "Por que não usar useMutation para o timer ou para um stream?",
            "text": "Declarar useMutation não inicia uma operação. Alguém teria de chamar mutate() para abrir a conexão e ainda decidir quando fechá-la. Na tela de agentes, o clique em Executar pede a criação de uma execução uma vez. Esse é o papel da mutation. Já o useEffect de AgentPage.tsx acompanha o ID da execução: abre a leitura dos eventos SSE, aborta a leitura anterior ao trocar de execução e libera a conexão ao sair da tela. São duas responsabilidades presentes na mesma jornada."
          },
          {
            "term": "E quando uma API precisa ser chamada?",
            "text": "Pergunte o que deve acontecer se o usuário simplesmente trocar Café por Chá. O saldo do chá deve aparecer, então useQuery pode consultar a chave do chá e reaproveitar o cache. Uma busca manual em useEffect também é possível, mas você precisaria controlar espera, erro, dados e respostas atrasadas. Trocar o produto jamais deve registrar a chegada de mercadoria. Essa escrita pertence ao clique no botão Receber uma unidade."
          }
        ],
        "studyCase": {
          "question": "O que acontece com o intervalo antigo se eu sair e voltar rapidamente?",
          "answer": "O identificador do intervalo fica na função de limpeza daquela montagem. Ao desmontar, React chama essa função e clearInterval cancela o trabalho anterior. Ao voltar, surge outra instância com seu próprio estado inicial. O mesmo raciocínio vale para trocar de sala de chat: a conexão antiga precisa ser liberada antes que continue entregando mensagens à tela nova.",
          "check": "Coloque um breakpoint na limpeza, espere o timer avançar e feche a prática. Confira quando ele é atingido."
        },
        "questions": [
          {
            "question": "Quando a conexão aberta por um efeito deve ser encerrada?",
            "answer": "Na limpeza retornada pelo efeito. Ela ocorre quando o componente sai e antes de iniciar a próxima sincronização se as dependências mudarem."
          },
          {
            "question": "Quando usar useEffect?",
            "answer": "Quando é preciso sincronizar com um sistema externo, como timer, subscription, WebSocket ou API imperativa. Para derivar um valor de outros estados, prefiro calcular durante o render ou useMemo se houver custo comprovado."
          }
        ]
      },
      {
        "title": "useMemo — memoizar cálculo",
        "why": "useMemo guarda o resultado de um cálculo entre renders e só o refaz quando as dependências mudam. O botão de estado sem relação provoca rerender do componente, mas não refaz a conta; alterar input invalida o memo. Uma const simples seria recalculada a cada render. É otimização, não armazenamento permanente, e não deve ser usada para contas baratas.",
        "act": "Altere primeiro o estado sem relação e depois o número do cálculo. Coloque um breakpoint no laço.",
        "see": "Mudar o contador lateral renderiza o componente, mas só mudar a dependência volta ao cálculo.",
        "path": "/hooks#useMemo",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function MemoExample",
        "angular": "Angular: Signals computed() ou pure pipes para valores derivados; só otimize quando houver custo medido.",
        "more": "O componente ainda renderiza novamente quando unrelated muda; o que deixa de acontecer é a conta cara. O React compara [input] com o valor anterior: se input é igual, devolve o resultado guardado; se mudou, executa a função de novo. Portanto useMemo não é um cache de negócio nem impede renderizações.\n\nUse uma const para operações baratas, como price * quantity. Reserve useMemo para filtragem pesada, ordenação de listas grandes ou valores cuja referência estável ajuda um filho memoizado. Primeiro meça o problema; memorizar tudo também tem custo.",
        "id": "usememo",
        "studyCase": {
          "question": "Um cálculo memoizado evita que o pai seja executado de novo?",
          "answer": "Mudar o contador de interações agenda outra renderização. O componente volta a executar e encontra useMemo. Se a dependência numérica permaneceu igual, React pode devolver o valor anterior sem entrar no laço. Memorizar tem custo de comparação e retenção do resultado; em uma conta barata, fazer a conta diretamente costuma ser mais simples.",
          "check": "Ponha um breakpoint dentro do laço e outro no início do componente. Compare quais param ao alterar o número e ao clicar no botão de estado sem relação."
        },
        "questions": [
          {
            "question": "Quais mudanças fazem o filtro memoizado ser recalculado?",
            "answer": "Uma mudança nas dependências, por exemplo na lista ou no texto buscado. Toda entrada usada no cálculo precisa estar representada ali."
          },
          {
            "question": "Um cálculo memoizado evita que o pai seja executado de novo?",
            "answer": "Mudar o contador de interações agenda outra renderização. O componente volta a executar e encontra useMemo. Se a dependência numérica permaneceu igual, React pode devolver o valor anterior sem entrar no laço. Memorizar tem custo de comparação e retenção do resultado; em uma conta barata, fazer a conta diretamente costuma ser mais simples."
          }
        ]
      },
      {
        "title": "useCallback — memoizar função",
        "why": "useCallback guarda a referência de uma função, não o resultado dela; conceitualmente, useCallback(fn, deps) equivale a useMemo(() => fn, deps). Com React.memo no filho, o pai pode renderizar sem fazer o filho renderizar novamente enquanto a callback e as demais props permanecerem iguais. useCallback sozinho não bloqueia render; React.memo é quem compara props. O card exibe contadores separados do pai e do filho.",
        "act": "Compare renderizar o pai com executar a ação do filho.",
        "see": "O pai atualiza; o filho memoizado pode reutilizar a renderização com a mesma prop de função. Compare os incrementos, inclusive em StrictMode.",
        "path": "/hooks#useCallback",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function CallbackExample",
        "angular": "Angular: normalmente métodos da classe; OnPush e bindings estáveis reduzem trabalho, sem um hook equivalente obrigatório.",
        "more": "A cada execução do componente, uma função escrita inline pode ser um novo objeto na memória, mesmo tendo o mesmo código. Para um filho comum isso geralmente não importa; para um filho envolvido em React.memo, a nova referência faz a prop parecer alterada. useCallback conserva a mesma referência até uma dependência mudar.\n\nNo card, Renderizar pai altera somente um estado do pai. Como onAction tem referência estável e o filho é memoizado, o contador de renders do filho fica parado. Executar callback chama a função e altera o contador do pai, mas não significa que uma nova função foi criada. Se a callback usar uma prop ou state diretamente, essa dependência deve entrar na lista.",
        "id": "usecallback",
        "studyCase": {
          "question": "Quando faz sentido manter a identidade de uma função?",
          "answer": "Imagine uma linha cara de uma tabela recebendo onApprove. A cada render do pai, uma função inline teria outra referência. Um filho com memo compara as props; se o callback for estável e as outras props também, pode reaproveitar o resultado. Se o filho consumir um contexto que muda, a estabilidade do callback sozinha não evita essa atualização.",
          "check": "Observe separadamente o contador de cliques e os renders do filho. Chamar a função e comparar sua referência são operações diferentes."
        },
        "questions": [
          {
            "question": "O que useCallback guarda?",
            "answer": "A referência da função enquanto suas dependências permanecem iguais. O corpo roda quando alguém chama essa função."
          },
          {
            "question": "Quando faz sentido manter a identidade de uma função?",
            "answer": "Imagine uma linha cara de uma tabela recebendo onApprove. A cada render do pai, uma função inline teria outra referência. Um filho com memo compara as props; se o callback for estável e as outras props também, pode reaproveitar o resultado. Se o filho consumir um contexto que muda, a estabilidade do callback sozinha não evita essa atualização."
          }
        ]
      },
      {
        "title": "useRef — referência sem rerender",
        "why": "useState e useRef permitem lembrar algo entre as vezes que o React executa o componente. Pense em um campo de busca com um botão “Focar input”. O botão precisa saber qual campo acionar: useRef guarda uma referência a esse campo. Já a legenda “Input focado: sim ou não” precisa acompanhar a mudança na tela: useState guarda essa resposta e avisa o React quando ela muda.",
        "act": "Clique em “Focar input” e digite café. Depois pressione Tab para sair. Por fim, clique diretamente no campo, sem usar o botão.",
        "see": "O botão leva o cursor até o campo. Tab muda a legenda para “não”. Clicar diretamente no campo também muda a legenda para “sim”: o navegador dispara o evento de foco pelos dois caminhos.",
        "path": "/hooks#useRef",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function RefExample",
        "angular": "Angular: viewChild/ElementRef para acessar o elemento e uma propriedade privada para memória sem binding. Se o valor precisa atualizar o template, use Signal/propriedade ligada ao template.",
        "more": "Uma ref também pode guardar o identificador de um timer. Ao iniciar, grave o identificador em timerRef.current. Ao cancelar, leia esse valor e passe para clearInterval. A tela não precisa mostrar o identificador. Se ela exibe os segundos decorridos, use estado para esses segundos.",
        "id": "useref",
        "studyCase": {
          "question": "Por que guardar o nó do input em vez de guardar o texto digitado?",
          "answer": "A ação do botão é dar foco. Para isso, precisamos de um objeto que disponha do método focus(). Depois do commit, React coloca o próprio elemento do navegador em inputRef.current. Já para escrever “focado” na tela, o componente precisa renderizar com o valor atualizado; por isso a indicação usa estado e eventos de foco. Uma ref também serve para guardar um ID de timer entre renders.",
          "check": "Use Tab para tirar o foco. Identifique qual parte do código move o foco e qual parte reage à mudança para atualizar a legenda."
        },
        "questions": [
          {
            "question": "Como foco um input depois de abrir um diálogo?",
            "answer": "Associo uma ref ao input. Depois que ele está no DOM, uso ref.current?.focus() para pedir ao navegador que mova o foco."
          },
          {
            "question": "Se os dois lembram valores, quando escolho useState e quando escolho useRef?",
            "answer": "Escolho estado quando mudar o valor deve atualizar o que o usuário vê. Escolho uma ref quando preciso recuperar algo depois, como o campo que quero focar ou o identificador de um timer."
          }
        ],
        "concepts": [
          {
            "term": "O que exatamente está em inputRef.current?",
            "text": "No começo, current vale null porque o campo ainda não existe. Quando React coloca o input na página, ref={inputRef} faz current apontar para o próprio elemento. Imagine que você digitou café. inputRef.current continua sendo o campo; inputRef.current.value é o texto café. Para colocar o cursor ali, você precisa do campo e chama seu método focus().",
            "tree": "const inputRef = useRef<HTMLInputElement>(null);\n// No clique: peça ao navegador para focar o campo.\ninputRef.current?.focus();"
          },
          {
            "term": "Quem muda o texto “Input focado”?",
            "text": "Ao receber foco, o campo dispara um evento do navegador. O handler onFocus chama setFocused(true). React executa o componente com focused igual a true e a legenda passa a mostrar “sim”. Ao sair com Tab, onBlur chama setFocused(false) e a legenda volta a “não”. Se você apenas escrevesse true em uma ref, React guardaria esse valor sem receber um pedido para atualizar a legenda.",
            "tree": "const [focused, setFocused] = useState(false);\n<input ref={inputRef} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />"
          }
        ]
      },
      {
        "title": "useReducer — estado com transições",
        "why": "useReducer centraliza mudanças em reducer(state, action). O componente despacha ações e o reducer puro calcula o próximo estado, tornando regras com muitos eventos mais previsíveis e testáveis. O card agora demonstra valor, status e última ação mudando juntos com increment, decrement e reset.",
        "act": "Incremente, decremente e reinicie.",
        "see": "Uma ação descreve a intenção; o reducer calcula valor, status e última ação juntos.",
        "path": "/hooks#useReducer",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function ReducerExample",
        "angular": "Angular: reducer/store com NgRx ou service que expõe ações e estado por Signals/Observables.",
        "more": "Quando o estado tem apenas um valor, useState costuma ser suficiente. Quando existem vários campos e eventos relacionados — loading, erro, dados, seleção e reset — espalhar vários setters pode permitir combinações inválidas. Imagine uma tela de pedido: ao iniciar, o status muda; ao adicionar item, o total muda; ao resetar, total, status e mensagem precisam voltar juntos.\n\nCom useReducer, o componente não decide manualmente cada campo. Ele envia dispatch({ type: 'increment' }) e o reducer recebe o estado atual, aplica a regra e devolve um novo estado completo. Isso facilita testes unitários e deixa as transições auditáveis. Efeitos externos, como chamadas de API, continuam fora do reducer. Com useState, você poderia ter value, status e lastAction separados, mas precisaria coordenar três setters em cada evento.",
        "id": "usereducer",
        "studyCase": {
          "question": "Por que o botão reset não exige um segundo useState?",
          "answer": "A quantidade de botões não determina a quantidade de estados. Um único valor pode receber diversas ações. O reducer ganha importância quando uma ação muda campos relacionados: reiniciar pode zerar o valor, restaurar o status e registrar a última ação. Concentrar essa decisão em uma função pura permite testar o resultado para cada par de estado e ação.",
          "check": "Antes de clicar em reset, escreva como você espera que fiquem os três campos. Acompanhe a ação do botão até o retorno do reducer."
        },
        "questions": [
          {
            "question": "O que dispatch envia e quem calcula o próximo estado?",
            "answer": "dispatch envia uma ação, como remover um item. O reducer recebe o estado atual e a ação e devolve o próximo estado."
          },
          {
            "question": "Por que o botão reset não exige um segundo useState?",
            "answer": "A quantidade de botões não determina a quantidade de estados. Um único valor pode receber diversas ações. O reducer ganha importância quando uma ação muda campos relacionados: reiniciar pode zerar o valor, restaurar o status e registrar a última ação. Concentrar essa decisão em uma função pura permite testar o resultado para cada par de estado e ação."
          }
        ]
      },
      {
        "title": "useContext — dependência compartilhada",
        "why": "useContext lê um valor fornecido por Context sem passar props por todas as camadas. Alterar o Provider atualiza consumidores; Context não substitui automaticamente cache de servidor. Aqui, useState guarda o tema da prévia A; useContext permite ao filho ler o valor do provider mais próximo. A prévia B usa o mesmo leitor com outro provider. Aqui a posição na árvore determina qual tema chega ao filho. Na prática de Zustand, o cabeçalho, o filtro de alertas e o menu acessam uma única store e selecionam campos diferentes.",
        "act": "Alterne o tema da prévia A. Compare os valores de A e B. Depois alterne o botão de tema do cabeçalho e compare de novo.",
        "see": "A pode mostrar dark enquanto B mostra light. O botão do cabeçalho muda a aparência do guia através do Zustand; os textos das prévias continuam mostrando os valores dos seus próprios providers.",
        "path": "/hooks#useContext",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function ContextExample",
        "angular": "Angular: Dependency Injection com service/provider. Um ThemeService, AuthService ou LocaleService pode ser injetado por qualquer descendente; o escopo pode ser root ou a árvore do componente.",
        "more": "Imagine uma aplicação com tema, usuário autenticado, idioma ou permissões. Sem Context, o componente App teria de passar theme para Layout, Layout teria de passar para Sidebar, Sidebar para Menu e assim por diante, mesmo que os componentes do meio não usem o valor. Isso é prop drilling.\n\nCom Context, um Provider define o valor em uma parte da árvore. Qualquer componente descendente chama useContext e lê diretamente o valor. No card, ThemeContext.Provider fornece light/dark; ContextMiddle fica no meio sem receber theme; ContextChild lê o valor. Alterne a prévia A: o estado do componente muda e seu provider entrega o novo valor. O leitor de B continua recebendo light do provider de B. Um provider colocado na raiz poderia fornecer o tema para a aplicação inteira.\n\nContext é para dependência compartilhada da árvore, não é automaticamente um banco de dados global. Para dados de servidor, uma opção é TanStack Query, a biblioteca de consultas da família TanStack; para uma store de domínio complexa use Zustand/Redux. Evite colocar um objeto enorme e instável em Context, porque todos os consumidores podem atualizar quando o value muda.",
        "id": "usecontext",
        "studyCase": {
          "question": "Qual valor o consumidor encontra se dois providers usam o mesmo Context?",
          "answer": "A busca segue os ancestrais até encontrar o provider correspondente mais próximo. Isso permite testar duas configurações do mesmo componente em uma tela. Se o provider fornece um objeto que muda a cada render, os leitores daquele contexto recebem um novo valor, mesmo quando a propriedade que lhes interessa permaneceu igual.",
          "check": "Explique por que alterar o tema do cabeçalho pode mudar a aparência dos dois painéis sem mudar o texto light ou dark que cada leitor recebeu."
        },
        "questions": [
          {
            "question": "Qual tema um componente recebe se houver dois providers aninhados?",
            "answer": "O valor do provider mais próximo acima dele na árvore para aquele contexto."
          },
          {
            "question": "Qual valor o consumidor encontra se dois providers usam o mesmo Context?",
            "answer": "A busca segue os ancestrais até encontrar o provider correspondente mais próximo. Isso permite testar duas configurações do mesmo componente em uma tela. Se o provider fornece um objeto que muda a cada render, os leitores daquele contexto recebem um novo valor, mesmo quando a propriedade que lhes interessa permaneceu igual."
          }
        ]
      },
      {
        "title": "useId — IDs acessíveis",
        "why": "useId cria um identificador estável para relacionar label e input com htmlFor/id, especialmente quando existem várias instâncias do mesmo componente. Não deve ser usado como ID de entidade do banco.",
        "act": "Clique no rótulo e inspecione for e id.",
        "see": "Os dois valores correspondem; outra instância do campo recebe outro ID.",
        "path": "/hooks#useId",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function IdExample",
        "angular": "Angular: id explícito, [attr.id]/[attr.for] ou utilitário de IDs do design system.",
        "more": "O navegador precisa relacionar o texto do label ao campo correto para acessibilidade. No card, o ID gerado fica visível para você inspecionar e o label usa htmlFor com exatamente o mesmo valor que o input usa em id. Clique no texto do label e observe o foco ir para o campo.\n\nIsso é diferente de name. name='name' identifica o campo para submissão ou gerenciamento do formulário; useId cria um id do elemento no DOM. Em componentes reutilizados várias vezes, hardcodar id='name' pode gerar IDs duplicados. useId cria um identificador estável dentro da árvore React. Ele não é um gerador de ID de pedido, usuário ou entidade do banco.",
        "id": "useid",
        "studyCase": {
          "question": "O ID do campo pode virar a chave de um pedido em uma lista?",
          "answer": "O ID do controle associa elementos da interface daquela instância, como rótulo, input e descrição. A key de uma lista identifica o item de domínio entre duas renderizações, inclusive após reordenação. Use o ID real do pedido para key. O atributo name do formulário ainda tem outro papel: identifica o campo nos dados enviados.",
          "check": "Inspecione htmlFor no JSX, for no label renderizado e id no input. Diga qual deles aparece como chave em um envio de formulário nativo."
        },
        "questions": [
          {
            "question": "Posso usar useId como key de uma linha de pedidos?",
            "answer": "A key deve vir de uma identidade estável do pedido. useId atende a associações de acessibilidade, como ligar um rótulo ao campo."
          },
          {
            "question": "O ID do campo pode virar a chave de um pedido em uma lista?",
            "answer": "O ID do controle associa elementos da interface daquela instância, como rótulo, input e descrição. A key de uma lista identifica o item de domínio entre duas renderizações, inclusive após reordenação. Use o ID real do pedido para key. O atributo name do formulário ainda tem outro papel: identifica o campo nos dados enviados."
          }
        ]
      },
      {
        "title": "useTransition · priorizar a digitação",
        "why": "Com useTransition, eu marco a atualização da lista como menos urgente. Assim a digitação tem prioridade. No exemplo, setQuery atualiza o campo a cada tecla. Coloco apenas setFilter dentro de startTransition: se chegar outra tecla enquanto o React prepara a lista, ele pode atender à digitação primeiro.",
        "act": "Digite no filtro e compare o valor do campo com o filtro aplicado à lista.",
        "see": "O texto digitado continua urgente. isPending indica quando há uma transição pendente; numa máquina rápida ela pode concluir antes de ser perceptível.",
        "path": "/hooks#useTransition",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function PriorityExample",
        "angular": "Angular: Signals/OnPush, @defer e CDK virtual scroll resolvem partes diferentes; não existe clone direto de useTransition.",
        "more": "Os dois ajudam na experiência de uma tela pesada, mas atuam em lugares diferentes. useTransition é usado quando você controla a atualização: mantém o state da digitação imediato e envolve o setter da lista em startTransition. O React pode processar essa atualização com prioridade menor, e isPending informa que ela ainda está pendente.\n\nuseDeferredValue é usado quando você já tem um valor, como query, mas quer entregar uma cópia atrasada dele para um componente caro. O input continua usando query; a lista recebe deferredQuery. Você não chama um setter dentro de useDeferredValue.\n\nNo card, a coluna useTransition mostra o filtro aplicado por um setter dentro de startTransition; a coluna useDeferredValue mostra o mesmo texto por uma versão atrasada. Em uma máquina rápida, a diferença pode ser pequena, mas o modelo é o mesmo usado em filtros, gráficos, tabelas e previews pesados. Isso não reduz dados nem corrige algoritmo ruim: para milhões de registros use busca no backend, paginação, cursor e virtualização.",
        "id": "usetransition",
        "studyCase": {
          "question": "Por que a digitação tem um estado separado do filtro da lista?",
          "answer": "O input controlado precisa mostrar imediatamente o texto mais recente. O setter do filtro dentro de startTransition marca a atualização da lista como menos urgente. Se chegar outra tecla durante um render interrompível, React pode priorizá-la e retomar o trabalho com dados mais recentes. Código síncrono muito pesado executado diretamente no handler ainda bloquearia a thread principal.",
          "check": "No código, identifique os dois setters. Qual deles deve continuar urgente mesmo quando a lista crescer para dezenas de milhares de registros?"
        },
        "questions": [
          {
            "question": "Qual atualização pode ser uma transição em uma busca?",
            "answer": "A atualização da lista de resultados pode ter prioridade menor. A atualização que controla o texto digitado deve ser imediata."
          },
          {
            "question": "Por que a digitação tem um estado separado do filtro da lista?",
            "answer": "O input controlado precisa mostrar imediatamente o texto mais recente. O setter do filtro dentro de startTransition marca a atualização da lista como menos urgente. Se chegar outra tecla durante um render interrompível, React pode priorizá-la e retomar o trabalho com dados mais recentes. Código síncrono muito pesado executado diretamente no handler ainda bloquearia a thread principal."
          }
        ]
      },
      {
        "title": "useDeferredValue · acompanhar um valor",
        "why": "Com useDeferredValue, eu deixo a lista continuar mostrando o resultado anterior até o novo ficar pronto. Assim a pessoa pode continuar digitando. Imagine que o campo e a lista já mostram “caf”. Você espera dez segundos e digita “e”. O campo passa a mostrar “cafe” imediatamente. A lista pode continuar mostrando os resultados de “caf” enquanto o React prepara os de “cafe”. Os dez segundos foram a sua pausa entre as teclas. Se os resultados ficarem prontos rapidamente, a troca pode passar despercebida.",
        "act": "Digite Record 19 e acompanhe o campo, o filtro adiado e os primeiros resultados.",
        "see": "A lista converge para o texto final. Ao contrário de debounce, não existe atraso fixo em milissegundos. Aqui você adia o valor lido; na aula anterior marcou o setter como transição.",
        "path": "/hooks#useDeferredValue",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function DeferredExample",
        "angular": "Signals e OnPush ajudam a limitar trabalho no Angular. debounceTime do RxJS usa um prazo explícito e tem outra semântica.",
        "id": "usedeferredvalue",
        "studyCase": {
          "question": "E se o texto que filtra a lista vier por prop e eu não controlar o setter?",
          "answer": "O componente que recebe a prop pode passar o texto a useDeferredValue e usar o resultado na parte cara. Durante uma edição, o campo já pode mostrar “102” enquanto a lista ainda representa “10”. Depois React tenta renderizar a lista atualizada. Para ganhar responsividade, a parte pesada precisa poder reaproveitar o trabalho anterior na renderização urgente; no lab, FilterResults usa memo. Isso não limita automaticamente chamadas HTTP por tecla.",
          "check": "Compare com o debounce da aula de custom Hook. Qual exemplo tem um prazo explícito de 500 ms? Em qual a lista depende do agendamento do React?"
        },
        "questions": [
          {
            "question": "Qual é a diferença entre useDeferredValue e useTransition numa tela de busca?",
            "answer": "Procuro a linha que preciso escrever. Se a lista já recebe o texto por prop, escrevo textoDaLista = useDeferredValue(texto). O Hook me devolve um valor para usar nos resultados. Se estou programando a tecla e já tenho uma ação como setFiltroDaLista(texto), posso colocá-la em startTransition. Assim marco aquela mudança como menos urgente. Nos dois exemplos o usuário pode ver “café” no campo enquanto os resultados ainda são de “caf”. A diferença está no código: no primeiro uso o valor que o Hook devolve; no segundo escolho a atualização cuja renderização pode esperar."
          },
          {
            "question": "useDeferredValue garante uma requisição por segundo?",
            "answer": "Ele permite que uma parte da interface acompanhe uma versão adiada do valor. Limitar chamadas por tempo exige outra política, como debounce."
          },
          {
            "question": "E se o texto que filtra a lista vier por prop e eu não controlar o setter?",
            "answer": "O componente que recebe a prop pode passar o texto a useDeferredValue e usar o resultado na parte cara. Durante uma edição, o campo já pode mostrar “102” enquanto a lista ainda representa “10”. Depois React tenta renderizar a lista atualizada. Para ganhar responsividade, a parte pesada precisa poder reaproveitar o trabalho anterior na renderização urgente; no lab, FilterResults usa memo. Isso não limita automaticamente chamadas HTTP por tecla."
          }
        ],
        "concepts": [
          {
            "term": "1. Você recebeu a tarefa de alterar só a lista de produtos",
            "text": "O campo pertence a outro componente. A sua lista recebe o texto pronto por prop. Quando chega “café”, useDeferredValue pode devolver ainda “caf” nessa renderização. A lista pode reaproveitar os resultados anteriores enquanto React prepara a versão atualizada. Você só passa um valor ao Hook. Não precisa criar um segundo estado nem chamar um setter para atualizar a lista.",
            "tree": "function ListaDeProdutos({ texto }: { texto: string }) {\n  const textoDaLista = useDeferredValue(texto);\n  return <Resultados filtro={textoDaLista} />;\n}"
          },
          {
            "term": "2. Você está escrevendo o que acontece a cada tecla",
            "text": "Aqui você controla dois estados: o texto visível no campo e o filtro aplicado aos resultados. Ao digitar “café”, você pede as duas mudanças. O campo acompanha a tecla imediatamente. Ao colocar o setter do filtro dentro de startTransition, você diz ao React que a renderização decorrente dessa segunda mudança pode ceder a vez à próxima tecla.",
            "tree": "// No componente: const [pendente, startTransition] = useTransition();\nfunction aoDigitar(texto: string) {\n  setTextoDoCampo(texto);\n  startTransition(() => setFiltroDaLista(texto));\n}"
          }
        ]
      },
      {
        "title": "Custom hook — reutilizar comportamento",
        "why": "Um custom Hook é uma função cujo nome começa com use e que usa outros Hooks para compartilhar comportamento entre componentes. Nesta aula, useDebouncedValue acompanha uma pausa na digitação e useDataFormatada acompanha o idioma da interface.",
        "act": "Digite sem pausar e depois aguarde meio segundo.",
        "see": "O valor com debounce só acompanha a última edição após o intervalo.",
        "path": "/hooks#custom-hook",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function useDebouncedValue",
        "angular": "Angular: service reutilizável, directive ou função utilitária com RxJS debounceTime, conforme a responsabilidade.",
        "more": "Um custom hook extrai comportamento repetido para que vários componentes possam reutilizá-lo sem copiar state e effects. Ele não retorna necessariamente JSX: pode retornar valor, funções e estados. Cada componente que chama o hook recebe sua própria instância de estado; o hook só compartilha lógica, não transforma automaticamente o estado em global.\n\nNo exemplo, useDebouncedValue espera 500 ms depois da última tecla. Se o usuário digitar novamente antes desse tempo, o cleanup cancela o timeout anterior. Esse padrão é útil para filtros e autocomplete, mas a busca real ainda deve tratar cancelamento, erro e cache.",
        "id": "custom-hook",
        "practiceTitle": "Digitação com debounce",
        "examples": [
          {
            "id": "data-formatada",
            "title": "Formatação de datas e DatePipe",
            "why": "Imagine que a lista de pedidos precisa mostrar uma data no idioma escolhido no cabeçalho. A função formatarData recebe a data e o idioma como argumentos e devolve o texto. Ela pode ser usada até fora de um componente. O custom Hook useDataFormatada acrescenta uma responsabilidade: chama useContext para descobrir o idioma atual e o entrega à mesma função. Quando o idioma muda, o React renderiza novamente o componente consumidor e o texto acompanha a preferência.",
            "act": "Abra a prática e troque Português por Inglês. Compare as duas linhas para o mesmo pedido. Depois abra o código e experimente mudar dateStyle de long para short.",
            "see": "A linha com pt-BR fixo continua em português. A linha que lê o contexto passa de 23 de agosto de 2026 para August 23, 2026. Alterar dateStyle afeta as duas, pois ambas usam o mesmo formatador. O texto é calculado durante o render, sem um estado adicional ou useEffect.",
            "path": "/hooks#data-formatada",
            "file": "src/pages/HooksLabPage.tsx",
            "marker": "function formatarData",
            "angular": "No template Angular, {{ data | date:'longDate':'UTC':idioma }} passa a data, o formato, o fuso e o idioma ao DatePipe. A transformação corresponde à função formatarData. Se o idioma vem de uma preferência compartilhada, um componente Angular pode obtê-lo de um serviço e passá-lo ao pipe; no exemplo React, useDataFormatada reúne a leitura do contexto e a formatação.",
            "studyCase": {
              "question": "Eu precisaria de um Hook para formatar uma data recebida em um relatório exportado?",
              "answer": "Se a função de exportação já conhece a data e o idioma, pode chamar formatarData diretamente. O Hook é conveniente no componente porque lê o contexto e participa do ciclo de renderização. Separar a função pura permite usar a mesma regra para uma tabela React e para um arquivo exportado.",
              "check": "Localize a função que poderia ser chamada fora do React. Troque o idioma e confirme qual chamada recebe essa nova informação."
            }
          }
        ],
        "studyCase": {
          "question": "Duas caixas de busca que usam o mesmo debounce podem cancelar a espera uma da outra?",
          "answer": "Cada chamada do Hook cria sua própria sequência de estados e efeitos. Ao digitar de novo em uma caixa, a limpeza cancela o timeout daquela instância. A lógica é compartilhada, mas os valores pertencem a cada uso. Se o timer fosse uma variável mutável no escopo do módulo, uma busca poderia interferir na outra.",
          "check": "Pense em filtros independentes de cliente e produto. Identifique em qual escopo deve viver o timer para que digitar o nome do cliente preserve a busca do produto."
        },
        "questions": [
          {
            "question": "Duas telas usando o mesmo custom Hook compartilham automaticamente o estado?",
            "answer": "Cada chamada possui seu próprio estado local. Para compartilhar dados, o Hook precisa acessar uma fonte comum."
          },
          {
            "question": "Quando basta uma função para formatar datas?",
            "answer": "Quando data e idioma chegam como argumentos e a função apenas devolve texto. Um Hook pode ser útil se também precisar ler o idioma de um contexto."
          }
        ]
      }
    ],
    "inspect": "Em React DevTools → Components, selecione o componente do exercício e acompanhe seus valores enquanto interage."
  },
  {
    "id": "bindings",
    "title": "Bindings e fluxo de dados",
    "phase": "Fundamentos",
    "goal": "Trace duas setas para cada campo. Uma leva o dado até a interface. A outra parte da interação e chega ao código que altera o dado. Identifique qual expressão implementa cada seta.",
    "lessons": [
      {
        "title": "Propriedade",
        "why": "Uma expressão escolhe o valor de uma propriedade. Aqui o estado define se uma ação está disponível.",
        "act": "Alterne enabled.",
        "see": "O segundo botão muda de disponibilidade.",
        "path": "/bindings#propriedade",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function PropertyBindingExample",
        "angular": "[disabled]=\"!enabled\"",
        "id": "propriedade",
        "studyCase": {
          "question": "O que exatamente é ligado ao botão?",
          "answer": "O estado enabled pertence ao componente. Na renderização, a expressão !enabled produz um booleano, entregue à propriedade disabled do botão. O navegador aplica o comportamento nativo de bloqueio. É uma ligação de saída: a tela recebe um valor. No Angular, os colchetes de [disabled] pedem que a expressão seja avaliada e que o resultado seja atribuído à propriedade.",
          "check": "Alterne enabled, selecione o botão controlado em Elements e leia $0.disabled no Console. Compare com o booleano de sinal oposto armazenado no componente."
        },
        "questions": [
          {
            "question": "Como ligar a validade de um campo ao botão?",
            "answer": "Calculo a validade e passo um booleano para disabled. A tela acompanha as mudanças desse valor."
          },
          {
            "question": "O que exatamente é ligado ao botão?",
            "answer": "O estado enabled pertence ao componente. Na renderização, a expressão !enabled produz um booleano, entregue à propriedade disabled do botão. O navegador aplica o comportamento nativo de bloqueio. É uma ligação de saída: a tela recebe um valor. No Angular, os colchetes de [disabled] pedem que a expressão seja avaliada e que o resultado seja atribuído à propriedade."
          }
        ]
      },
      {
        "title": "Evento",
        "why": "O componente entrega uma função ao botão. O navegador dispara o evento e o React chama o handler.",
        "act": "Dispare o clique.",
        "see": "A mensagem registra a ação.",
        "path": "/bindings#evento",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function EventBindingExample",
        "angular": "(click)=\"registrar()\"",
        "id": "evento",
        "studyCase": {
          "question": "Por que passar uma função ao botão em vez de executá-la ao escrever o JSX?",
          "answer": "Ao receber onClick={salvar}, React conserva o handler para chamá-lo quando o evento ocorrer. Se você escrever onClick={salvar()}, a chamada acontece durante a avaliação do JSX. Em um cadastro isso poderia iniciar uma operação antes de qualquer confirmação. O clique do exercício chama o setter, que agenda outra renderização com a mensagem.",
          "check": "Coloque um breakpoint no handler. Abra a prática e depois clique com o mouse ou acione o botão com Enter. Observe em qual momento a execução para."
        },
        "questions": [
          {
            "question": "Qual a diferença entre onClick={salvar} e onClick={salvar()}?",
            "answer": "A primeira forma entrega a função para o clique. A segunda a executa durante a renderização e passa o resultado."
          },
          {
            "question": "Por que passar uma função ao botão em vez de executá-la ao escrever o JSX?",
            "answer": "Ao receber onClick={salvar}, React conserva o handler para chamá-lo quando o evento ocorrer. Se você escrever onClick={salvar()}, a chamada acontece durante a avaliação do JSX. Em um cadastro isso poderia iniciar uma operação antes de qualquer confirmação. O clique do exercício chama o setter, que agenda outra renderização com a mensagem."
          }
        ]
      },
      {
        "title": "One-way · pai e filho",
        "why": "One-way significa que existe uma direção principal para os dados: o pai mantém name e envia o valor ao filho por uma prop. O filho não modifica a prop; ele pede uma mudança chamando uma callback que o pai forneceu.",
        "act": "Digite um nome no pai e peça para limpar no filho.",
        "see": "A prop desce. O pedido de limpeza sobe por uma callback; o pai atualiza a fonte de verdade.",
        "path": "/bindings#one-way",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function OneWayExample",
        "angular": "Angular usa @Input para dados que descem e @Output/EventEmitter para eventos que sobem.",
        "id": "one-way",
        "studyCase": {
          "question": "Como o filho consegue limpar o nome se ele só recebe uma prop?",
          "answer": "Pense em um cabeçalho que mostra o nome do cliente escolhido na página. O pai envia o nome atual e uma função de limpeza. O filho pode chamar essa função; quem decide o novo nome continua sendo o pai. Na próxima renderização, o novo valor volta ao filho por prop. Esse caminho mantém uma única origem para o nome, mesmo quando há vários pontos de interação.",
          "check": "Digite um nome, clique em “Filho pede limpar” e acompanhe os dois lugares. Por que criar um segundo estado de nome no filho exigiria sincronização extra?"
        },
        "questions": [
          {
            "question": "Como um filho pede para mudar um valor controlado pelo pai?",
            "answer": "O pai passa uma função nas props. O filho chama essa função e o pai decide como atualizar o valor."
          },
          {
            "question": "Quem muda a prop do filho?",
            "answer": "O pai guarda o valor. O filho chama a função recebida para solicitar a mudança."
          }
        ]
      },
      {
        "title": "Two-way · telefone",
        "why": "Two-way é a combinação de duas ligações: o estado preenche o input e a edição do input volta para atualizar o estado. No React isso é escrito explicitamente com value + onChange; Angular oferece a abreviação [(ngModel)].",
        "act": "Digite o telefone e apague o último dígito.",
        "see": "value reflete o estado no campo. onChange grava a edição no mesmo estado. As duas direções ficam visíveis na prévia.",
        "path": "/bindings#two-way",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function TwoWayExample",
        "angular": "[(ngModel)] combina [value] e (input); também é possível escrever as duas diretivas separadamente.",
        "id": "two-way",
        "studyCase": {
          "question": "Por que vejo o mesmo telefone no campo e na prévia?",
          "answer": "Uma direção vai do estado phone para a propriedade value. A outra começa com o usuário editando o campo: onChange recebe o valor e o grava no estado. A prévia lê esse mesmo estado. No Angular, [(ngModel)] reúne o binding de entrada e a notificação de mudança em uma expressão. Em React, deixar as direções explícitas permite validar ou normalizar o texto no caminho de volta.",
          "check": "Experimente preencher phone programaticamente com um número inicial. Observe o campo antes de digitar e identifique qual das duas direções o preencheu."
        },
        "questions": [
          {
            "question": "Que dois caminhos existem no binding de um campo editável?",
            "answer": "O modelo preenche o campo e a edição do campo atualiza o modelo. No Angular, ngModel pode expressar os dois juntos."
          },
          {
            "question": "Como React implementa two-way binding?",
            "answer": "React não tem uma diretiva nativa equivalente a [(ngModel)]. Usamos um input controlado: value vem do state e onChange chama o setter. O efeito é bidirecional, mas o fluxo permanece explícito."
          }
        ]
      },
      {
        "title": "Renderização condicional",
        "why": "Renderização condicional é escolher o que aparece na tela com base em um valor. Imagine um cadastro que precisa de revisão: enquanto valid é false, o componente devolve um aviso. Quando você marca a caixa, o navegador dispara o evento, o handler chama setValid(true) e o React executa o componente de novo. Agora ele devolve o botão de envio no lugar do aviso. A caixa continua na tela porque está fora da condição.",
        "act": "Abra a prática. Antes de marcar Dados conferidos, procure o botão em Elements. Marque a caixa, clique em Enviar cadastro e depois desmarque.",
        "see": "Em valid ? botão : aviso, o ponto de interrogação introduz o caso verdadeiro e os dois-pontos introduzem o caso falso. Ao desmarcar, o botão sai do DOM e o aviso volta. Já sent && mensagem mostra a confirmação somente após o envio. Um botão com disabled teria outro comportamento: continuaria presente na tela.",
        "path": "/bindings#condicional",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function ConditionalBindingExample",
        "angular": "No template Angular, @if (valid) { ... } contém o botão e @else { ... } contém o aviso. Para a confirmação basta @if (sent) { ... }.",
        "id": "renderizacao-condicional",
        "studyCase": {
          "question": "O que eu perderia se o ramo removido fosse um componente com seu próprio rascunho?",
          "answer": "Quando a condição remove o componente da árvore, aquela instância é desmontada. Seus efeitos são limpos e seu estado local deixa de existir. Se a condição apenas desabilitar um controle que permanece montado, a instância pode preservar o rascunho. Em um checkout, essa diferença importa ao alternar entre dois formulários de entrega.",
          "check": "Com o botão Enviar cadastro selecionado em Elements, desmarque Dados conferidos. Compare o que ocorreu com o nó do botão com o exercício de disabled."
        },
        "questions": [
          {
            "question": "Esconder com CSS e remover pelo JSX têm o mesmo efeito no estado local?",
            "answer": "Se só esconder com CSS, o componente continua montado. Removê-lo da árvore descarta seu estado local."
          },
          {
            "question": "O que eu perderia se o ramo removido fosse um componente com seu próprio rascunho?",
            "answer": "Quando a condição remove o componente da árvore, aquela instância é desmontada. Seus efeitos são limpos e seu estado local deixa de existir. Se a condição apenas desabilitar um controle que permanece montado, a instância pode preservar o rascunho. Em um checkout, essa diferença importa ao alternar entre dois formulários de entrega."
          }
        ]
      }
    ],
    "inspect": "Inspecione a propriedade value do telefone e a prévia depois de cada edição."
  },
  {
    "id": "forms",
    "title": "Formulários e validação",
    "phase": "Fundamentos",
    "goal": "Percorra o envio de um cadastro desde a digitação até a resposta. Separe quem registra o campo, quem verifica o formato, quem apresenta o erro e quem confirma a gravação.",
    "lessons": [
      {
        "title": "React Hook Form · registro e envio",
        "why": "Biblioteca que registra campos de forma eficiente, acompanha dirty/touched/errors e reduz rerenders. O resolver conecta o formulário a um schema como Zod.",
        "act": "Envie o formulário em branco e preencha os campos.",
        "see": "register conecta os inputs. handleSubmit só chama a função de envio depois de validar.",
        "path": "/forms",
        "file": "src/components/AgentForm.tsx",
        "marker": "const { register",
        "angular": "Reactive Forms usa FormGroup, FormControl e ngSubmit.",
        "id": "react-hook-form",
        "studyCase": {
          "question": "O que acontece entre digitar o nome e receber um objeto pronto no submit?",
          "answer": "register fornece nome, referência e handlers para associar o input a um campo. O navegador mantém o texto enquanto a biblioteca acompanha o formulário. No submit, handleSubmit reúne os campos e executa o resolver. Com erros, o componente recebe errors; com os campos válidos, onSubmit recebe um único objeto. Isso evita escrever setters separados para nome, descrição e risco.",
          "check": "Preencha apenas o nome e envie. Depois complete a descrição com pelo menos dez caracteres e envie de novo. Identifique em qual tentativa o rascunho é salvo."
        },
        "questions": [
          {
            "question": "O que register faz por um campo?",
            "answer": "Fornece propriedades que ligam o campo ao formulário, incluindo nome, referência e handlers para acompanhar edições."
          },
          {
            "question": "O que acontece entre digitar o nome e receber um objeto pronto no submit?",
            "answer": "register fornece nome, referência e handlers para associar o input a um campo. O navegador mantém o texto enquanto a biblioteca acompanha o formulário. No submit, handleSubmit reúne os campos e executa o resolver. Com erros, o componente recebe errors; com os campos válidos, onSubmit recebe um único objeto. Isso evita escrever setters separados para nome, descrição e risco."
          }
        ]
      },
      {
        "title": "Zod · o que significa z?",
        "why": "z é o objeto exportado que constrói schemas executáveis. z.string().min(3) verifica tipo e comprimento em runtime. z.object reúne os campos. z.infer extrai um tipo estático do mesmo contrato; zodResolver converte falhas em erros por campo.",
        "act": "Envie um nome com duas letras e uma descrição válida. Repita com três letras.",
        "see": "A primeira tentativa mostra um erro. A segunda habilita o fluxo de envio do rascunho.",
        "path": "/forms",
        "file": "src/components/AgentForm.tsx",
        "marker": "const schema",
        "angular": "Validators.minLength verifica um controle. O mesmo Zod também pode validar JSON em um service Angular.",
        "id": "zod",
        "studyCase": {
          "question": "Por que o tipo AgentFormData não basta para validar um nome com duas letras?",
          "answer": "string inclui tanto “Al” quanto “Alice”. O schema executa a regra min(3) sobre o valor real; z.infer extrai do schema a forma do objeto para o TypeScript. O resolver adapta o resultado dessa validação para os erros do formulário. Cada peça resolve uma dúvida específica: o que o editor aceita, o que a regra de negócio permite e qual mensagem mostrar.",
          "check": "Use uma descrição válida e mantenha o risco igual. Envie primeiro “Al”, depois “Ali”. Explique qual parte do código mudou o resultado mesmo que ambos os valores sejam strings."
        },
        "questions": [
          {
            "question": "O que safeParse devolve para dados inválidos?",
            "answer": "Um resultado com success igual a false e detalhes dos problemas. A tela pode associá-los aos campos."
          },
          {
            "question": "Por que validar no frontend e no backend?",
            "answer": "Frontend dá feedback rápido e evita uma requisição inválida. Backend é a autoridade, porque o cliente pode ser manipulado e chamadas podem vir de outros consumidores."
          },
          {
            "question": "TypeScript valida uma resposta da API?",
            "answer": "Não. Os tipos são removidos no build. Para dados externos, uso Zod ou outra validação em runtime antes de acessar propriedades."
          }
        ]
      },
      {
        "title": "Erros acessíveis e envio em andamento",
        "why": "aria-invalid indica a falha e aria-describedby associa a explicação ao campo. isSubmitting reflete a Promise devolvida pelo submit.",
        "act": "Use Tab para enviar um rascunho válido e observe o botão.",
        "see": "O botão exibe Salvando durante a espera. O resultado aparece no formulário.",
        "path": "/forms",
        "file": "src/components/AgentForm.tsx",
        "marker": "const onSubmit",
        "angular": "Use errors, aria-describedby e uma região de status no template.",
        "id": "erros-acessiveis-e-envio-em-andamento",
        "studyCase": {
          "question": "Como alguém que usa teclado ou leitor de tela descobre o que precisa corrigir?",
          "answer": "O rótulo identifica o campo. Quando a validação falha, aria-invalid informa seu estado e aria-describedby aponta para o elemento que contém a mensagem específica. Durante um submit válido o botão muda a legenda e fica desabilitado enquanto a Promise está pendente. Em produção essa defesa visual precisaria ser acompanhada por validação e proteção contra escrita duplicada no servidor.",
          "check": "Envie vazio e confira a descrição acessível do campo nome. Corrija e envie. Identifique qual texto explica o problema e qual indica a conclusão do salvamento."
        },
        "questions": [
          {
            "question": "Como associar uma mensagem de erro ao campo?",
            "answer": "Dê um id à mensagem, referencie esse id com aria-describedby no campo e marque o valor inválido com aria-invalid."
          },
          {
            "question": "O que acontece se o usuário clicar duas vezes em salvar?",
            "answer": "A UI pode desabilitar durante submit, mas a proteção real é uma idempotency key e uma regra no backend para não executar o mesmo efeito duas vezes."
          }
        ]
      }
    ],
    "inspect": "Inspecione o campo inválido na árvore de acessibilidade e a associação com a mensagem."
  },
  {
    "id": "routing",
    "title": "Rotas e navegação",
    "phase": "Navegação e dados",
    "goal": "Estude o que acontece ao colar a URL de um pedido numa aba vazia. O endereço precisa identificar a tela e seus parâmetros, carregar os dados e permitir uma resposta compreensível se o pedido estiver indisponível.",
    "lessons": [
      {
        "title": "TanStack Router · URL e filtros",
        "why": "Um router associa endereços a telas. A lista lê status da query string. validateSearch transforma a entrada externa em um filtro conhecido e Link atualiza o histórico. Guardar esse filtro apenas no useState perderia a seleção ao recarregar.",
        "act": "Clique em Somente pagos, copie a URL e recarregue. Experimente ?status=inventado.",
        "see": "Com pago aparece apenas o pedido 102; uma entrada desconhecida assume todos.",
        "path": "/routing",
        "file": "src/pages/RoutingLab.tsx",
        "marker": "validateSearch:",
        "angular": "Com Angular Router, [queryParams] escreve o filtro no routerLink e ActivatedRoute.queryParamMap permite lê-lo. Para obter o mesmo comportamento deste lab, converta o valor recebido no filtro aceito pela aplicação e defina o padrão para um valor inválido.",
        "id": "tanstack-router",
        "concepts": [
          {
            "term": "O que é TanStack?",
            "text": "TanStack é o nome de uma família de ferramentas de código aberto para aplicações web. Cada ferramenta resolve um problema específico e pode ser adotada separadamente. Em um portal de pedidos, o TanStack Router interpreta /pedidos/102 e abre a tela de detalhe. O TanStack Query pode guardar a resposta da API para o pedido 102 e cuidar de quando consultá-la novamente. Você pode usar Query mesmo que a navegação do projeto já funcione com outro roteador."
          },
          {
            "term": "O que você já conhece do Angular Router?",
            "text": "Pense em três peças: a configuração associa um endereço a um componente, um link inicia a navegação e um espaço no layout recebe a tela filha. No Angular você usa Routes, routerLink e router-outlet. Neste lab as peças correspondentes são createRoute, Link e Outlet. O detalhe pedidos/:pedidoId no Angular é declarado como /pedidos/$pedidoId no TanStack Router. Nos dois casos, abrir /routing/pedidos/102 identifica o pedido 102."
          },
          {
            "term": "Por que guardar o filtro na URL?",
            "text": "Ao selecionar Somente pagos, o link escreve status=pago na query string. OrderList chama list.useSearch() e filtra a lista pelo valor lido. Copiar esse endereço para outra aba reproduz a mesma consulta, inclusive depois de recarregar. Por isso faz sentido guardar o filtro compartilhável na URL; um detalhe passageiro, como um menu aberto, pode ficar no estado local."
          },
          {
            "term": "O que significa ter uma rota tipada?",
            "text": "No código do lab, a rota aceita dois valores de status: todos ou pago. Como a árvore de rotas está registrada com o TypeScript, o editor verifica os destinos, os nomes dos parâmetros e os filtros usados pelos links. Experimente trocar pago por pagos no atributo search do Link: o compilador acusa o valor incompatível. Agora escreva ?status=pagos diretamente na barra de endereço: essa entrada vem de fora do programa. É validateSearch que a verifica em execução e adota todos como padrão."
          },
          {
            "term": "Onde entram loader e TanStack Query?",
            "text": "No detalhe, o loader recebe pedidoId, procura o pedido e entrega o resultado para o componente via useLoaderData. Essa função lembra um resolver do Angular. Neste exemplo os pedidos estão em memória. Com uma API, um loader pode pedir os dados ao TanStack Query: o Router coordena a navegação e o Query pode reutilizar a resposta em cache e controlar seu frescor."
          }
        ],
        "studyCase": {
          "question": "Quando um filtro deve ficar na URL e quando pode viver só na tela?",
          "answer": "Se um colega deve conseguir abrir “pedidos pagos” pelo link que você copiou, o filtro faz parte da identidade dessa visualização. Já o estado aberto de um menu raramente precisa sobreviver a uma recarga. A validação da query string também protege a experiência de quem chega com um favorito antigo ou edita o endereço manualmente.",
          "check": "Abra a lista em uma nova aba com um status desconhecido. Explique qual parte escolheu o filtro exibido e qual informação permaneceu escrita na URL."
        },
        "questions": [
          {
            "question": "Quando uma vaga pede TanStack, o que esse nome indica?",
            "answer": "É uma família de ferramentas. Nesta vaga aparecem duas bibliotecas dessa família: Router para navegação e Query para gerenciar dados consultados na API. Cada uma pode ser instalada e usada separadamente."
          },
          {
            "question": "Quando guardar um filtro na URL?",
            "answer": "Quando deve sobreviver a um recarregamento, poder ser enviado como link ou acompanhar o histórico de navegação."
          },
          {
            "question": "Por que params e filtros devem ser tipados?",
            "answer": "Para evitar acessar uma chave errada, tratar undefined tarde demais e construir URLs inválidas. Tipos ajudam, mas o backend ainda valida os dados."
          }
        ]
      },
      {
        "title": "Parâmetro, loader e pedido inexistente",
        "why": "O segmento $pedidoId identifica um recurso. O loader lê esse parâmetro antes de entregar os dados à tela. Uma URL válida também pode identificar um pedido que não existe.",
        "act": "Abra o pedido 102, recarregue e use Voltar. Depois teste o pedido inexistente.",
        "see": "O detalhe sobrevive ao refresh, Voltar recupera o filtro e 999 mostra um estado de ausência.",
        "path": "/routing/pedidos/102",
        "file": "src/pages/RoutingLab.tsx",
        "marker": "path: \"/pedidos/$pedidoId\"",
        "angular": "Angular configura pedidos/:pedidoId e pode carregar o recurso com um resolver.",
        "id": "parametro-loader-e-pedido-inexistente",
        "studyCase": {
          "question": "Por que clicar na lista e colar o endereço do detalhe devem dar o mesmo resultado?",
          "answer": "O detalhe usa pedidoId no caminho como entrada. O loader procura o pedido na coleção antes de entregar os dados ao componente. O mesmo loader também atende quem recarrega o detalhe. Se a página dependesse apenas de um objeto passado pelo clique anterior, abrir o link diretamente perderia esse objeto. Para um ID sem registro, a rota oferece um estado de ausência com caminho de volta.",
          "check": "Cole o endereço do pedido 102 em outra aba e depois troque apenas o ID por 999. Compare o título mostrado no detalhe com a mensagem de pedido inexistente."
        },
        "questions": [
          {
            "question": "Ter um ID válido na rota garante que o pedido existe?",
            "answer": "A validação confirma o formato. A consulta ao servidor determina se há um registro acessível com aquele ID."
          },
          {
            "question": "Por que clicar na lista e colar o endereço do detalhe devem dar o mesmo resultado?",
            "answer": "O detalhe usa pedidoId no caminho como entrada. O loader procura o pedido na coleção antes de entregar os dados ao componente. O mesmo loader também atende quem recarrega o detalhe. Se a página dependesse apenas de um objeto passado pelo clique anterior, abrir o link diretamente perderia esse objeto. Para um ID sem registro, a rota oferece um estado de ausência com caminho de volta."
          }
        ]
      },
      {
        "title": "Acesso direto e autorização",
        "why": "Route guard é uma verificação que o roteador faz antes de abrir uma página. Pense nesta regra: “Para entrar em Meus pedidos, a pessoa precisa estar logada”. Se houver uma sessão válida, a navegação continua. Se a sessão expirou, o roteador pode levar a pessoa ao login.",
        "act": "Abra diretamente /routing/pedidos/999. Explique como trataria um pedido existente de outro cliente.",
        "see": "O lab demonstra recurso ausente. Autorização por cliente é uma decisão de projeto para discutir na entrevista.",
        "path": "/routing/pedidos/999",
        "file": "src/pages/RoutingLab.tsx",
        "marker": "if (!record)",
        "angular": "No Angular Router, uma função canActivate pode liberar a navegação retornando true ou indicar o login retornando uma UrlTree. A decisão sobre entregar os dados do pedido continua no servidor.",
        "id": "acesso-direto-e-autorizacao",
        "studyCase": {
          "question": "Posso proteger os pedidos de outra empresa escondendo o link ou usando um guard?",
          "answer": "Esconder a ação ajuda a interface a guiar o usuário. Uma requisição também pode vir de um cliente que nunca carregou essa tela. Uma API real precisa identificar o usuário, obter seu escopo de acesso e verificar a permissão para aquele pedido antes de devolver seus dados. O loader do exercício só consulta uma lista didática; o caso 999 demonstra ausência de registro. Testar isolamento entre clientes exigiria contas e dados separados no backend.",
          "check": "Na entrevista, explique separadamente qual resposta a tela deve dar para ID inexistente e qual decisão o servidor deve tomar para um recurso fora do escopo do usuário."
        },
        "questions": [
          {
            "question": "O que é um route guard e quando ele é executado?",
            "answer": "É uma verificação ligada à rota. Por exemplo, antes de abrir Meus pedidos, o roteador verifica a sessão e decide se continua ou redireciona para o login. Isso também acontece ao abrir a URL diretamente."
          },
          {
            "question": "Por que atualizar uma rota interna pode dar 404 na hospedagem?",
            "answer": "No acesso direto o primeiro pedido vai ao servidor. Em uma SPA, ele precisa entregar a entrada da aplicação para as rotas do frontend."
          },
          {
            "question": "TanStack Router substitui autorização?",
            "answer": "Não. Route guards controlam navegação e UX; a API precisa autenticar e autorizar cada operação."
          }
        ],
        "concepts": [
          {
            "term": "E se eu colar o endereço em uma aba nova?",
            "text": "Imagine que você recebeu um link para o pedido 102. Ao abrir o link, você pula o menu e o botão “Meus pedidos”, mas a URL ainda passa pelo roteador. Por isso a verificação pertence à rota. Se o aplicativo ainda está verificando sua sessão, o guard deve aguardar essa resposta antes de decidir para onde ir."
          },
          {
            "term": "Onde entra o guard no TanStack Router?",
            "text": "Este é um exemplo ilustrativo de configuração de uma rota protegida. O roteador chama beforeLoad antes do loader que buscaria os dados. Aqui, a aplicação fornece a sessão em context.auth. Se não houver usuário, redirect inicia a navegação para o login. Se houver, a função termina e o roteador segue para o carregamento do pedido.",
            "tree": "beforeLoad: ({ context }) => {\n  if (!context.auth.user) {\n    throw redirect({ to: \"/login\" });\n  }\n}"
          },
          {
            "term": "Estar logado dá acesso a qualquer pedido?",
            "text": "Autenticação responde “quem está fazendo a solicitação?”. Autorização responde “essa pessoa pode consultar este pedido?”. O guard pode permitir que Ana entre na seção de pedidos. Ao receber a solicitação do pedido 102, a API ainda precisa verificar se Ana pode ler esse registro antes de devolver os dados. Essa regra também vale para solicitações feitas diretamente à API."
          }
        ]
      }
    ],
    "inspect": "Na barra de endereço compare o caminho /pedidos/102 com o filtro ?status=pago. Em Network, recarregue o detalhe e confira que o documento abre diretamente."
  },
  {
    "id": "server-state",
    "title": "Consultas, cache e contratos",
    "phase": "Navegação e dados",
    "goal": "Use a consulta de estoque para separar três decisões. Qual registro foi solicitado? Até quando o saldo serve para leitura? O que fazer depois que o servidor confirma um recebimento? Essas decisões orientam a chave, o cache e a invalidação.",
    "lessons": [
      {
        "title": "TanStack Query · chave e cache",
        "why": "TanStack é a família de ferramentas. Query é a biblioteca dessa família que cuida dos dados consultados pela tela. Imagine abrir o estoque de café, olhar o de chá e voltar ao café dez segundos depois. Você quer ver o saldo certo imediatamente e evitar repetir uma consulta que acabou de fazer. TanStack Query cuida da cópia dos dados consultados pela interface: identifica cada consulta, guarda seu resultado e coordena quando reutilizar ou atualizar esse resultado.",
        "act": "Recarregue o guia para começar com o cache vazio e abra a prática. Com Café selecionado, aguarde “consulta concluída”. Selecione Chá e aguarde de novo. Volte ao Café antes de completar 30 segundos desde a primeira leitura. Observe “leituras nesta visita” a cada troca e, por último, clique em Consultar novamente.",
        "see": "Com os dados iniciais, o percurso é: Café → saldo 5, leitura 1; Chá → saldo 12, leitura 2; Café → saldo 5, ainda 2 leituras. Essa última troca é a evidência de reutilização: o saldo mudou na tela sem executar a busca outra vez. Consultar novamente aumenta o contador para 3, mesmo se o saldo continuar em 5.",
        "path": "/data",
        "file": "src/pages/DataLab.tsx",
        "marker": "const key =",
        "angular": "Angular pode usar TanStack Query ou encapsular o cache em um service.",
        "id": "tanstack-query",
        "concepts": [
          {
            "term": "Quem busca e quem guarda?",
            "text": "useQuery recebe uma queryFn e uma queryKey. A função sabe como obter o saldo; no servidor local do lab ela chama o procedimento tRPC stock por HTTP. A chave identifica qual saldo foi pedido. O QueryClient guarda a resposta em memória no frontend. O contador de leituras aumenta quando a função de busca roda. Abra Network → Fetch/XHR e filtre por stock. Uma leitura na origem aparece como GET. Quando a chave ainda está fresca, a troca de produto pode atualizar a tela sem gerar outra linha."
          },
          {
            "term": "Por que colocar o produto na chave?",
            "text": "A chave [\"estoque-didatico\", 0] identifica o saldo do café. A chave [\"estoque-didatico\", 1] identifica o saldo do chá. Na primeira consulta de cada produto, a função roda e cada resultado ganha sua própria entrada. Se ambos usassem só [\"estoque-didatico\"], a biblioteca poderia considerar a consulta satisfeita e mostrar o saldo do café ao selecionar chá. Na sua tela de alertas, o mesmo raciocínio vale para uma lista: filtros e página que mudam a resposta também entram na chave."
          },
          {
            "term": "Por quanto tempo posso reaproveitar a resposta?",
            "text": "Aqui staleTime vale 30 segundos a partir da leitura bem-sucedida. Se você voltar ao café dentro dessa janela, o valor já está disponível e a troca de produto dispensa uma nova leitura. Depois desse prazo, o valor continua no cache, mas pode estar desatualizado. O prazo sozinho não dispara uma busca. Ao voltar ao produto, a tela pode exibir o saldo guardado enquanto consulta a origem em segundo plano. gcTime trata de outra decisão: quando descartar uma consulta que ficou sem componentes usando-a."
          },
          {
            "term": "E se o saldo mudar antes dos 30 segundos?",
            "text": "O cache guarda o último saldo conhecido. O botão Consultar novamente chama refetch para consultar a origem mesmo dentro da janela. Se você receber uma unidade, o lab também invalida a consulta daquele produto ao terminar a operação, para conferir o saldo com a origem. Assim, o produto selecionado pode ficar em useState, enquanto os saldos de cada produto ficam sob responsabilidade do TanStack Query."
          }
        ],
        "studyCase": {
          "question": "Se duas telas mostram o mesmo produto, quando elas podem compartilhar o saldo?",
          "answer": "Se as duas usam o mesmo QueryClient e a mesma chave para o mesmo dado, podem observar a mesma entrada. Se o saldo variar por depósito, o depósito precisa entrar na chave. Uma chave incompleta poderia mostrar o número de outra filial mesmo que o GET e o JSON estivessem corretos. O cache pertence ao cliente; o backend continua responsável por autorizar o acesso e informar o saldo atualizado.",
          "check": "Imagine adicionar uma segunda filial com café. Escreva as duas chaves antes de decidir onde colocar o novo filtro."
        },
        "questions": [
          {
            "question": "Por que incluir o produto na queryKey?",
            "answer": "O produto identifica qual saldo está sendo consultado. Chaves distintas permitem guardar e reutilizar os resultados separadamente."
          },
          {
            "question": "Qual é a diferença entre staleTime e gcTime?",
            "answer": "staleTime define por quanto tempo o dado é considerado recente; gcTime define por quanto tempo um dado sem observadores permanece armazenado. Um dado pode estar stale e continuar disponível no cache."
          }
        ]
      },
      {
        "title": "Carregamento inicial e refetch",
        "why": "A queryFn transforma uma chamada assíncrona em dado ou erro. isPending indica falta de um resultado inicial; isFetching também cobre uma atualização em segundo plano.",
        "act": "Compare abrir um produto novo com clicar em Consultar novamente.",
        "see": "Na primeira visita a UI espera o saldo. No refetch o saldo anterior continua visível durante a consulta.",
        "path": "/data",
        "file": "src/pages/DataLab.tsx",
        "marker": "const stock =",
        "angular": "AsyncPipe assina o Observable; o service pode expor dados, erro e atividade separadamente.",
        "id": "carregamento-inicial-e-refetch",
        "studyCase": {
          "question": "Devo sumir com o saldo toda vez que há uma requisição em andamento?",
          "answer": "Na primeira consulta do café, o valor ainda é desconhecido. Mostrar zero significaria que o sistema já mediu o estoque e encontrou zero. Com a consulta inicial ativa, isPending e isFetching indicam espera. Depois que o saldo chegou, um refetch pode manter o número visível enquanto isFetching volta a true. No estoque, stock.data alimenta o número e stock.isFetching alimenta a mensagem de consulta. Assim a interface comunica simultaneamente o último valor e a atualização.",
          "check": "Na primeira visita, desacelere a rede no Chrome. Compare o valor durante o primeiro GET com o valor durante Consultar novamente. Ao terminar, restaure a velocidade da rede."
        },
        "questions": [
          {
            "question": "Qual indicador mostrar enquanto atualizo um saldo já visível?",
            "answer": "Mantenho o saldo anterior e mostro uma indicação de atualização. Reservo o carregamento de tela inteira para a ausência de dados utilizáveis."
          },
          {
            "question": "O que significam isPending e isFetching?",
            "answer": "isPending representa a primeira busca sem dados; isFetching representa qualquer busca em andamento, inclusive um refetch mantendo dados antigos na tela."
          }
        ]
      },
      {
        "title": "tRPC client e contrato",
        "why": "O tRPC é uma boa escolha quando o mesmo time controla o frontend e o backend em TypeScript e quer compartilhar os tipos entre os dois. Assim, o editor da tela sabe quais operações a API oferece e quais dados cada uma exige. Imagine que você está escrevendo a tela de estoque. Ela precisa perguntar ao servidor: “Quantas unidades de café temos?”. No código da tela, essa pergunta aparece como client.stock.query(0). Para entender a linha, separe três coisas: quem faz a pergunta, quem sabe respondê-la e quem confere se a pergunta veio no formato esperado.",
        "act": "Abra a prática no localhost, selecione Café e clique em Consultar novamente. Em Network → Fetch/XHR, abra stock?input=0 e veja Response. Depois abra /trpc/stock?input=99 em outra aba do mesmo localhost. Compare a resposta. Essa segunda chamada testa a regra do servidor sem alterar o estoque.",
        "see": "Com 0 você recebe o saldo do café. Com 99 você recebe HTTP 400 e um erro de validação. O segundo valor é um número válido em TypeScript, mas está fora do intervalo aceito pelo estoque. É essa diferença que explica por que usamos tipos no editor e validação no servidor.",
        "path": "/data",
        "file": "src/pages/DataLab.tsx",
        "marker": "const client = createTRPCClient",
        "angular": "Em Angular, um service pode expor consultarSaldo(id) e encapsular um cliente tRPC ou uma chamada com HttpClient. Os tipos ajudam quem usa o service. O servidor ainda precisa validar a entrada, pois também pode receber requisições feitas fora da aplicação.",
        "id": "trpc-client-e-contrato",
        "concepts": [
          {
            "term": "O que é tRPC? E quem é o client?",
            "text": "RPC vem de Remote Procedure Call, ou chamada de procedimento remoto. Procedimento é uma operação com nome, como consultar saldo. Remoto quer dizer que a operação pode executar em outro processo, como o servidor. tRPC é uma biblioteca que permite escrever essa chamada em TypeScript com ajuda do editor. Neste lab, client é o objeto que o frontend usa para enviar o pedido. Ao receber a resposta, a tela obtém um número. No localhost, o transporte entre os dois lados é HTTP.",
            "tree": "const saldo = await client.stock.query(0);\n// stock: operação de estoque\n// query: consulta de leitura\n// 0: identificador do café"
          },
          {
            "term": "O que é o contrato? E o router?",
            "text": "Contrato é o acordo entre os dois lados: quais operações existem, quais dados cada uma recebe e o que devolve. Aqui stock recebe um número e devolve o saldo; receive recebe um objeto com id e fail e pode alterar o estoque. O router do tRPC reúne essas operações no servidor. Ele tem uma responsabilidade diferente do TanStack Router que você estudou: um organiza operações da API; o outro liga endereços a telas."
          },
          {
            "term": "Como o TypeScript ajuda enquanto você escreve?",
            "text": "Em createTRPCClient<typeof procedures>, typeof procedures dá ao cliente o tipo do conjunto de operações definido pelo servidor. Por isso o editor sugere stock e sabe que seu argumento é number. Se você escrever client.stock.query(\"0\"), o TypeScript aponta que você passou texto. Já o número 99 tem o tipo correto. Para saber se 99 identifica um produto permitido, precisamos verificar o valor quando a chamada chega."
          },
          {
            "term": "O que é Zod? O que é o z?",
            "text": "Zod é uma biblioteca de validação de dados. O objeto z, importado de zod, permite escrever um schema: uma regra que o programa consegue executar. Leia a expressão abaixo em voz alta: “aceite um número inteiro, no mínimo zero e no máximo um”. Neste estoque só existem café (0) e chá (1). O tRPC usa essa regra na entrada do procedimento. O número 99 falha no limite e o texto \"0\" falha no tipo. Em ambos os casos o procedimento devolve um erro de entrada antes de consultar o saldo.",
            "tree": "// src/lib/stock-router.ts\nz.number().int().min(0).max(1)"
          },
          {
            "term": "Onde entra o TanStack Query da aula anterior?",
            "text": "Ao clicar em Consultar novamente, o TanStack Query executa a função de busca. Dentro dela, o cliente tRPC envia o ID por HTTP. No servidor, Zod verifica a entrada; o procedimento stock lê o saldo e o devolve. De volta à tela, o TanStack Query guarda o resultado na chave daquele produto. Se você voltar ao café enquanto o cache estiver fresco, a tela pode mostrar o número guardado sem chamar o cliente tRPC novamente."
          },
          {
            "term": "Eu já usava HttpClient. O que ganho com tRPC?",
            "text": "Imagine oito telas consultando o estoque. Hoje basta informar o produto. Amanhã o backend passa a exigir também o depósito. Você terá de adaptar as oito telas em qualquer abordagem. Com uma URL montada à mão, a oitava chamada esquecida pode continuar compilando: o TypeScript sabe que a URL é texto, mas desconhece os parâmetros exigidos pelo servidor. Com o contrato tRPC atualizado, a verificação de tipos aponta exatamente a chamada que ainda passa só um número. Um EstoqueService tipado em Angular também identifica chamadas antigas quando você atualiza a assinatura do método. O ganho do tRPC é obter essa assinatura a partir do procedimento definido no servidor.",
            "tree": "// Contrato atual do lab\nclient.stock.query(0)\n\n// Exemplo hipotético após exigir depósito\nclient.stock.query({ produtoId: 0, depositoId: 2 })"
          },
          {
            "term": "Mesmo projeto ou dois repositórios: quando o editor descobre a mudança?",
            "text": "Neste lab, DataLab.tsx usa o tipo de procedures, definido em src/lib/stock-router.ts no mesmo projeto. Ao editar a entrada do procedimento, a próxima checagem já considera a mudança. Em repositórios separados, uma opção é a API publicar esse tipo em um pacote versionado. O editor da tela lê a versão instalada no frontend. O simples deploy da API não altera essa versão.",
            "tree": "1. estoque-ui usa o contrato v1 → stock.query(0) compila.\n2. estoque-api publica o contrato v2 → a tela ainda usa v1.\n3. estoque-ui instala v2 → o editor aponta o depósito ausente.\n4. O time corrige as chamadas e testa a integração."
          },
          {
            "term": "O que é um pacote interno? É o mesmo que um SDK?",
            "text": "Pense em instalar zod pelo npm. Sua empresa também pode publicar um pacote com nome e versão, num registro privado acessível ao time. No exemplo abaixo, @empresa/estoque-contrato é um nome fictício: ele entrega o tipo AppRouter, que descreve as operações. O import type só participa da checagem de tipos. Quem monta e envia o HTTP no navegador é @trpc/client. Uma biblioteca que já entrega métodos executáveis para consumir a API costuma ser chamada de cliente de API ou SDK.",
            "tree": "// No projeto da API, o pacote expõe o tipo:\nexport type AppRouter = typeof procedures;\n\n// No projeto da tela, o cliente usa o tipo instalado:\nimport type { AppRouter } from \"@empresa/estoque-contrato\";\nimport { createTRPCClient, httpLink } from \"@trpc/client\";\nconst api = createTRPCClient<AppRouter>({\n  links: [httpLink({ url: \"/trpc\" })],\n});"
          },
          {
            "term": "Quem atualiza o pacote e o que acontece durante o deploy?",
            "text": "O time pode configurar o CI da API para publicar a nova versão e uma ferramenta como Renovate para abrir um PR atualizando a dependência no frontend. O CI do PR roda o TypeScript e aponta as telas incompatíveis. Isso exige configuração do time. Se a API já exigir depósito em produção enquanto o navegador ainda executar a tela v1, a chamada antiga pode falhar. Uma migração possível é oferecer a nova operação mantendo a antiga, publicar a tela atualizada e retirar a antiga quando os clientes tiverem migrado."
          },
          {
            "term": "Como isso se compara ao Swagger que eu usava com FastAPI?",
            "text": "Ao abrir /docs no FastAPI, você vê a interface Swagger UI. O documento que a alimenta, normalmente em /openapi.json, também pode ser lido por um programa. Uma ferramenta como Orval pode usar esse documento para gerar um cliente TypeScript com métodos e tipos. O time pode gerar esse cliente no próprio frontend ou distribuí-lo como pacote interno. Esse fluxo também dá autocomplete e aponta chamadas incompatíveis depois de atualizar o cliente. A diferença é de onde vem o contrato: o documento OpenAPI na API REST, ou o tipo do router no tRPC.",
            "tree": "FastAPI → documento OpenAPI → gerar cliente TS → usar na tela\nAPI tRPC → tipo AppRouter → tipar @trpc/client → usar na tela"
          }
        ],
        "more": "Para treinar a explicação, imagine que a API publicou o contrato v2 às 9h, mas a sua tela continua com v1 instalada. O que acontece ao abrir o editor às 10h? Ele continua aceitando a chamada antiga. Agora instale v2 e execute a checagem de tipos. É nessa etapa que o campo obrigatório aparece como ausente. Se o significado do saldo mudar sem alterar seu tipo, o compilador não detecta a diferença: testes de integração e comunicação entre os times continuam importantes.",
        "studyCase": {
          "question": "Uma mudança no servidor sempre quebra o build de quem consome o contrato?",
          "answer": "A checagem acusa incompatibilidades que aparecem nos tipos que o frontend conhece. Se o servidor passar a exigir depósito e o frontend receber o tipo atualizado, o compilador encontra chamadas antigas. Se o servidor mudar o significado do saldo mantendo o retorno number, a assinatura pode continuar válida. A integração também precisa de testes com exemplos de negócio.",
          "check": "Explique como verificaria uma mudança de “saldo total” para “saldo disponível”. Diga quais problemas apareceriam no compilador e quais só apareceriam com dados de teste."
        },
        "questions": [
          {
            "question": "Como uma alteração de contrato chega a um frontend em outro repositório?",
            "answer": "Uma opção é publicar os tipos do router em um pacote interno versionado. Ao atualizar o pacote e verificar os tipos, o frontend detecta usos incompatíveis."
          },
          {
            "question": "Quando tRPC é melhor que REST?",
            "answer": "Quando o mesmo time controla cliente e servidor e quer tipos compartilhados. Para integrações independentes, APIs públicas e sistemas corporativos, REST pode ser mais adequado."
          }
        ]
      },
      {
        "title": "Mutation, invalidação e rollback",
        "why": "Imagine que o sistema mostra 5 unidades de café e chegou mais uma. “Consultar novamente” pergunta quanto há no estoque. “Receber uma unidade” pede ao servidor que mude o estoque. No TanStack Query, chamamos esse pedido de alteração de mutation. A tela pode mostrar 6 enquanto espera a resposta. Mas quem confirma que o café entrou é o servidor.",
        "act": "Abra a prática, selecione Café e anote o saldo. Em Network → Fetch/XHR, limpe a lista e deixe o filtro de texto vazio para enxergar receive e stock. Primeiro marque “Simular recusa do recebimento” e clique em “Receber uma unidade”. Depois desmarque e repita. Se o salto de saldo passar rápido, escolha uma rede lenta no DevTools e observe a mensagem de confirmação.",
        "see": "Partindo de 5 e sem outras alterações: na recusa, a tela faz 5 → 6 provisório → 5 restaurado; no sucesso, faz 5 → 6 provisório → 6 confirmado. No servidor local, cada clique envia um POST receive (tentativa de escrita) seguido de um GET stock (conferência). O rollback acontece no cache do navegador e não gera uma terceira requisição.",
        "path": "/data",
        "file": "src/pages/DataLab.tsx",
        "marker": "onMutate:",
        "angular": "Com HttpClient, um service Angular pode enviar o POST. Para reproduzir a experiência otimista, guarde o saldo de um signal antes de alterá-lo, restaure esse valor se o POST falhar e consulte a API para reconciliar o saldo. Uma alternativa mais simples é mostrar “Salvando” e só atualizar o número quando o POST for confirmado.",
        "id": "mutation-invalidacao-e-rollback",
        "concepts": [
          {
            "term": "1. O que deve acontecer se eu apenas abrir o estoque?",
            "text": "Imagine que há 5 cafés. Você abre a tela: continuam 5. Seleciona Chá e volta para Café: continuam 5. Só quando você clica em “Receber uma unidade” existe um recebimento para registrar. Mutation é o nome dessa operação de escrita. Declarar useMutation prepara a operação; chamar receive.mutate() no clique é o que a inicia. A mutationFn é a função que realmente envia o pedido ao servidor. Enquanto espera, o botão pode ler receive.isPending para mostrar “Registrando…”."
          },
          {
            "term": "Eu conseguiria enviar o mesmo pedido com useEffect?",
            "text": "Sim. Uma função dentro de um efeito também pode chamar a API. Imagine, porém, um efeito que registra uma unidade e depende de [produtoId]. Ele roda quando a tela abre e quando você troca de produto. Só de olhar o estoque de chá você poderia registrar uma entrada de chá. Para imitar o botão com um efeito, teria de guardar que houve um clique, fazer o efeito observar esse sinal e depois limpá-lo. O clique já informa exatamente quando enviar. Você pode chamar a API diretamente ali; useMutation ajuda a acompanhar a espera, o sucesso e o erro de cada tentativa.",
            "tree": "// Ação do usuário: só envia quando a pessoa clica.\nonClick={() => receive.mutate()}\n\n// Um uso de efeito na mesma tela: acompanhar avisos do produto aberto.\nuseEffect(() => {\n  const parar = assinarAvisosDeEstoque(produtoId);\n  return parar; // encerra a assinatura ao trocar de produto ou sair\n}, [produtoId]);"
          },
          {
            "term": "Se eu ainda escrevo a mensagem de erro, o que o useMutation fez por mim?",
            "text": "Separe duas tarefas: registrar o que aconteceu e mostrar isso para a pessoa. Suponha que receberCafe() envie a requisição e devolva uma Promise. Ao clicar, useMutation marca a tentativa como pendente. Se a Promise resolver, o Hook registra sucesso; se rejeitar, registra erro e guarda o erro recebido. Mesmo sem exibir uma mensagem, esse estado já existe. A tela só escolhe como apresentá-lo. useEffect serve para iniciar e limpar uma sincronização, como acompanhar o produto aberto. Se a função for chamada dentro dele, o efeito não cria um status da requisição: você precisa guardá-lo caso queira mostrá-lo. Se usar fetch, sua função deve verificar resposta.ok e lançar um erro quando o servidor recusar o pedido.",
            "tree": "const recebimento = useMutation({ mutationFn: receberCafe });\n\n<button onClick={() => recebimento.mutate()}>Receber café</button>\n{recebimento.isPending && <p>Registrando…</p>}\n{recebimento.isError && <p>Falha ao registrar.</p>}\n{recebimento.isSuccess && <p>Café recebido.</p>}"
          },
          {
            "term": "E se eu quiser manter o saldo em 5 até o servidor confirmar?",
            "text": "Use a mesma mutation. Mostre “Registrando…” e desabilite o botão com isPending. Neste fluxo alternativo, o cache só muda no sucesso, com o saldo retornado pelo servidor. Se houver recusa, mostre o erro; o saldo continua em 5. O trecho abaixo ilustra essa alternativa. A prática desta aula antecipa o saldo justamente para tornar o rollback observável.",
            "tree": "const receber = useMutation({\n  mutationFn: () => client.receive.mutate({ id, fail }),\n  onSuccess: saldoConfirmado => cache.setQueryData(key, saldoConfirmado),\n});\n\n<button disabled={receber.isPending} onClick={() => receber.mutate()}>\n  {receber.isPending ? \"Registrando…\" : \"Receber uma unidade\"}\n</button>"
          },
          {
            "term": "2. Atualização otimista · por que já apareceu 6?",
            "text": "Antes de enviar o pedido, onMutate guarda o saldo anterior (5) e escreve o saldo esperado (6) no cache do café. O componente está lendo esse cache e exibe 6 imediatamente. A palavra “otimista” significa antecipar o resultado esperado. O código também cancela consultas em andamento para essa chave: uma leitura antiga que terminasse agora poderia sobrescrever a previsão com o saldo antigo."
          },
          {
            "term": "3. Rollback · quem volta de 6 para 5?",
            "text": "Marque “Simular recusa do recebimento”. O servidor recusa antes de acrescentar a unidade. Na tela, onError recupera o 5 guardado por onMutate e o coloca de volta no cache. Isso é o rollback deste exemplo. Nenhum pedido para subtrair uma unidade é enviado ao backend: o único 6 que precisamos desfazer era a previsão mostrada pelo frontend."
          },
          {
            "term": "4. Invalidação · por que consultar depois?",
            "text": "Quando a tentativa termina, onSettled roda tanto no sucesso quanto no erro. Ele chama invalidateQueries para a chave do produto. Isso avisa que o saldo guardado precisa ser conferido, mesmo dentro dos 30 segundos de staleTime. O valor continua visível. Como a consulta do café está ativa nessa tela, o TanStack Query busca o saldo de novo e atualiza o cache com a resposta. Invalidar é marcar a consulta; refetch é executar a nova leitura."
          },
          {
            "term": "E se outra pessoa tiver alterado o saldo?",
            "text": "Suponha que, enquanto sua tela mostrava 5, outra pessoa já tivesse registrado duas unidades. A previsão do seu navegador ainda seria 6. Se o servidor aceitar o seu recebimento, o saldo real será 8. A leitura final traz esse 8. É por isso que guardar o valor anterior, desfazer uma previsão e conferir o saldo oficial são três responsabilidades distintas."
          }
        ],
        "studyCase": {
          "question": "O que fazer se o navegador perde a conexão logo depois do envio?",
          "answer": "Uma falha ao receber a resposta pode acontecer depois de o servidor ter gravado a operação. A interface pode comunicar que a confirmação ficou pendente e consultar o estado oficial. Reenviar uma entrada de estoque sem identificar a operação poderia somar a mesma unidade duas vezes. O lab simula uma recusa explícita; uma perda de conexão em produção exigiria tratar a incerteza separadamente.",
          "check": "Compare “recebimento recusado” com “ainda não consegui confirmar”. Qual mensagem seria honesta se a rede caiu depois do clique?"
        },
        "questions": [
          {
            "question": "Dá para registrar o recebimento com useEffect? Por que usar useMutation no clique?",
            "answer": "Dá para enviar a mesma requisição. A diferença é o motivo do envio. Abrir o estoque ou trocar de produto pode exigir sincronizar a tela. Registrar uma unidade exige uma ação explícita. Disparo a gravação no clique e uso useMutation para saber se ela está em andamento, terminou ou falhou. Posso esperar a confirmação antes de mostrar o novo saldo."
          },
          {
            "question": "Preciso aumentar o saldo antes da confirmação para usar useMutation?",
            "answer": "Posso manter o saldo anterior durante o envio, indicar progresso e atualizar os dados após a confirmação do servidor."
          },
          {
            "question": "Quando invalidar uma query?",
            "answer": "Depois de uma mutação que pode alterar aquele resultado, ou quando chega um evento de atualização. A chave invalidada precisa corresponder ao escopo correto."
          },
          {
            "question": "O que é optimistic update?",
            "answer": "Atualizar a interface antes da confirmação do servidor, guardando o valor anterior para rollback se a chamada falhar. Só uso quando a operação é reversível e a UX se beneficia."
          }
        ]
      },
      {
        "title": "Zustand · estado da interface",
        "why": "Imagine separar tema, filtro e menu em TemaContext, FiltroContext e MenuContext. Uma forma de resolver o mesmo problema com Zustand é reunir esses três valores numa store. Cada componente escolhe qual campo quer acompanhar. Essa analogia descreve o uso: internamente, Zustand mantém uma store com assinaturas, sem criar um Context para cada campo.",
        "act": "Selecione Alta: só o alerta de bateria permanece. Abra o menu: aparece um link e o filtro continua em Alta. Alterne o tema pelo botão da prática ou pelo cabeçalho. Agora compare com as duas prévias do exemplo de Context pelo link do menu.",
        "see": "Na store há um tema, uma severidade e um indicador de menu aberto. Mudar o tema altera a aparência geral via CSS; a seleção de severidade e o menu conservam seus próprios valores. Em React DevTools → Profiler, grave apenas a troca de severidade. Entre os três leitores, FilterReader recebe a atualização; ThemeReader e MenuReader continuam com a mesma seleção.",
        "path": "/theme",
        "file": "src/store/uiStore.ts",
        "marker": "export const useUIStore",
        "angular": "Uma implementação equivalente seria um ThemeService com providedIn: \"root\", um signal(false) e um método que chama update para inverter o valor. Cabeçalho e configurações injetam a mesma instância. Criar um provider separado em cada componente poderia dar a cada um seu próprio serviço e, portanto, temas independentes.",
        "id": "zustand",
        "concepts": [
          {
            "term": "O que é uma store? O que ela guarda aqui?",
            "text": "Em uiStore.ts, create inicializa uma única store quando o módulo é carregado. Ela guarda darkMode, severity e menuOpen, além das ações que alteram esses valores. O cabeçalho e a prática importam a mesma função useUIStore. Dois leitores que selecionam darkMode recebem o mesmo booleano, mesmo em ramos distantes da árvore."
          },
          {
            "term": "Do clique à tela: quem avisa o React?",
            "text": "O botão chama a ação. O set do Zustand entrega à função o estado atual; se darkMode era false, ela devolve darkMode: true. A store avisa seus assinantes. App lê o novo valor e aplica a classe app dark; o CSS muda as cores. A prática, que também lê darkMode, passa a mostrar true. O texto do botão no cabeçalho indica a próxima ação: quando o tema atual é escuro, ele oferece “Tema claro”."
          },
          {
            "term": "O que significa “seletor”?",
            "text": "Leia o seletor do filtro como “desta store, quero acompanhar a severidade”. Ao escolher Alta, o novo valor dispara a atualização do leitor de filtro. Para o leitor do tema, darkMode continua igual. Essa mudança de filtro não agenda um render pela assinatura do tema. Um componente ainda pode renderizar por outros motivos, como alteração de props ou estado local.",
            "tree": "// Um seletor em cada componente de src/pages/ThemeLab.tsx\nconst darkMode = useUIStore(state => state.darkMode);\nconst severity = useUIStore(state => state.severity);\nconst open = useUIStore(state => state.menuOpen);"
          },
          {
            "term": "Por que a aula de useContext também usa tema?",
            "text": "Compare duas perguntas. Context: “Qual tema o provider mais próximo forneceu para este trecho da árvore?” Por isso a prévia A pode mostrar dark e a prévia B, light. Zustand: “Qual campo desta store eu quero acompanhar?” Dois leitores de darkMode veem o mesmo valor; um leitor de severity acompanha outro campo. Com um único tema para o site inteiro, um provider na raiz também resolve. O ganho dos seletores aparece aqui porque os componentes têm interesses diferentes."
          },
          {
            "term": "Quando escolher useState, Context ou Zustand?",
            "text": "Um campo de busca usado em uma única tela pode ficar em useState. Se dois componentes irmãos precisam dele, o pai pode guardar o valor e repassá-lo por props. Para distribuir um tema simples pela árvore, Context com estado no provider também funciona. Zustand passa a valer mais quando vários componentes distantes leem e alteram partes diferentes do estado e você quer centralizar as ações e assinar cada valor com seletores. Para um único booleano, usar Zustand é uma escolha didática neste lab."
          },
          {
            "term": "Por que o tema está no Zustand e o saldo no TanStack Query?",
            "text": "O navegador pode decidir imediatamente se o tema é claro ou escuro. Já o saldo oficial pertence ao servidor e pode mudar por ação de outra pessoa. Para o saldo, são úteis chave de consulta, cache, refetch e invalidação. Para o tema deste guia, basta guardar a escolha e avisar a interface. Copiar o saldo da query para uma segunda store criaria duas cópias para manter sincronizadas."
          },
          {
            "term": "O que acontece ao navegar ou recarregar?",
            "text": "Ao trocar de aula, a aplicação continua rodando e os componentes acessam a mesma store. Um F5 inicia a aplicação novamente e darkMode volta ao valor inicial false. “Compartilhado” descreve quem pode acessar o estado; persistir a escolha para outra visita é uma decisão separada. Zustand oferece o middleware persist para projetos que desejam salvá-la, por exemplo, em localStorage."
          }
        ],
        "studyCase": {
          "question": "Se eu trocar de conta no mesmo navegador, a store muda automaticamente de dono?",
          "answer": "Uma store em memória vive enquanto a instância da aplicação vive. Uma troca de usuário dentro da mesma SPA pode preservar seus valores até que o código os redefina. Para tema global isso pode ser desejável; para filtros privados de uma conta pode ser necessário reiniciar o estado. Decida o ciclo de vida de cada valor antes de escolher persistência ou cache.",
          "check": "Use o seletor de severidade e navegue sem recarregar. Identifique qual valor pertence ao produto, qual é preferência do usuário e quando cada um deveria voltar ao inicial."
        },
        "questions": [
          {
            "question": "Como assinar apenas o tema de uma store com vários campos?",
            "answer": "Uso um seletor que retorna o tema. Mudanças em outros campos podem manter o resultado do seletor igual e evitar uma atualização por essa assinatura."
          },
          {
            "question": "Por que não guardar agentes em useState global?",
            "answer": "Seria necessário implementar manualmente cache, deduplicação, retry, refetch e invalidação. TanStack Query já modela o ciclo de vida de dados remotos."
          }
        ]
      },
      {
        "title": "Consultas dependentes, paginação e retry",
        "why": "Se você já implementou paginação no backend, aqui o exercício é do outro lado da API. A tela precisa decidir quando já tem a filial para pedir os dados, qual página mostrar quando você clica em Próxima e se vale repetir uma leitura que falhou.",
        "act": "Abra a prática e, no Network → Fetch/XHR, filtre por consultas. Comece após recarregar a aula. Clique em Carregar meu perfil, avance uma página e volte logo depois. No segundo painel, teste os três cenários de falha e conte as linhas do histórico.",
        "see": "Na primeira visita, perfil.json chega antes de centro-1.json. Avançar busca centro-2.json; voltar durante o staleTime reutiliza a página 1. O simulador de retry roda em memória: acompanhe as tentativas no histórico da tela. Uma falha temporária se recupera, uma persistente para na terceira tentativa e o parâmetro inválido falha uma única vez.",
        "path": "/queries",
        "file": "src/pages/QueriesLab.tsx",
        "marker": "const orders = useQuery",
        "angular": "No Angular, um service pode buscar o perfil com HttpClient e encadear a consulta dos pedidos com switchMap. A página entra nos parâmetros HTTP; se quiser reutilizar páginas, o service precisa guardar resultados por filial e página ou usar uma biblioteca de cache. Em RxJS, retry pode limitar tentativas e configurar o atraso conforme o erro.",
        "id": "consultas-dependentes-paginacao-e-retry",
        "concepts": [
          {
            "term": "De onde vem readPage?",
            "text": "É uma função escrita para este laboratório em src/pages/QueriesLab.tsx. Ela usa o fetch do navegador para ler um arquivo JSON. Por exemplo, readPage(\"centro-2\", signal) lê /consultas/centro-2.json. Em produção você poderia escrever uma função buscarPedidos que chama sua API Python. O TanStack Query fornece useQuery: você entrega sua função de busca na opção queryFn, e a biblioteca a executa quando a consulta precisa dos dados. O exemplo de retry usa outra função que simula erros em memória."
          },
          {
            "term": "Consulta dependente · o que preciso saber antes de buscar?",
            "text": "Imagine que o usuário pode trabalhar em filiais diferentes. A primeira consulta carrega o perfil e descobre a filial centro. A segunda usa esse ID para pedir os pedidos corretos. enabled: Boolean(branch) mantém a segunda consulta aguardando enquanto o ID é desconhecido. Assim você evita uma chamada inútil com undefined. Se duas consultas não precisam do resultado uma da outra, elas podem rodar em paralelo.",
            "tree": "Perfil → resposta com filial \"centro\" → pedidos de centro\nAntes: branch = undefined → enabled = false\nDepois: branch = \"centro\" → enabled = true"
          },
          {
            "term": "Paginação · o que muda quando clico em Próxima página?",
            "text": "Uma página é uma fatia do resultado. Aqui a primeira traz os pedidos 101 e 102; a segunda traz 103 e 104. A página entra tanto no pedido à origem quanto na queryKey. Isso permite ao cache guardar as duas respostas separadamente. Ao voltar à primeira dentro de 30 segundos, a tela pode reaproveitar seus pedidos. Em uma API real, é o servidor que limita a quantidade devolvida. Também pode devolver um cursor, um marcador usado para pedir a próxima fatia.",
            "tree": "[\"pedidos-da-filial\", \"centro\", 1] → [101, 102]\n[\"pedidos-da-filial\", \"centro\", 2] → [103, 104]"
          },
          {
            "term": "Retry · vale repetir exatamente a mesma consulta?",
            "text": "Se o serviço está temporariamente indisponível (503), repetir depois de uma pausa pode funcionar. Se o parâmetro é inválido (400), repeti-lo tende a produzir o mesmo erro. Na prática abaixo, a função de busca lança um erro e a política de retry inspeciona seu status. Para 503, permitimos duas repetições além da tentativa inicial, com pausas de meio segundo e um segundo. Para 400, encerramos na primeira falha. Essa é uma política escolhida para a aula.",
            "tree": "503 → espera → 200: duas tentativas ao todo\n503 → espera → 503 → espera → 503: limite atingido\n400: uma tentativa; é preciso corrigir a entrada"
          },
          {
            "term": "Retry, refetch ou próxima página?",
            "text": "Retry tenta recuperar uma leitura que falhou, com a mesma chave e os mesmos parâmetros. Refetch pede uma nova leitura mesmo que a anterior tenha dado certo, como o botão de atualizar o saldo. Próxima página pede outros registros e usa outra chave. Aqui repetimos leituras. Para repetir uma gravação como receber estoque, também é preciso garantir que uma resposta perdida não faça a operação ser aplicada duas vezes."
          }
        ],
        "studyCase": {
          "question": "Por que uma tela lenta pode piorar quando encadeio várias queries?",
          "answer": "Uma dependência real, como precisar do ID da filial, impõe uma espera. Se dois catálogos independentes forem colocados na mesma cadeia por conveniência, o segundo vai esperar sem necessidade. Num caminho crítico, um endpoint que já conhece o usuário autenticado também poderia devolver sua primeira página diretamente. A decisão depende do custo da viagem e da reutilização dos dados. Imagine a consulta de pedidos da filial 7. Enquanto o ID da filial estiver indefinido, enabled mantém a busca aguardando. Quando o ID chega, a tela pede a página 1. Ao avançar, inclua filial e página na queryKey para que a página 2 tenha seu próprio resultado. Se essa leitura falhar com um erro temporário, retry permite repetir a mesma leitura com um limite. Um erro de permissão exige resolver o acesso antes de tentar outra vez.",
          "check": "Desenhe perfil → filial → pedidos e tente remover uma seta sem perder a informação necessária. Depois explique por que o retry da página 2 preserva tanto a filial quanto o número da página."
        },
        "questions": [
          {
            "question": "Uma tentativa de carregar a página 2 falhou. Qual página repetir?",
            "answer": "Repito a leitura da mesma filial e página se a falha for temporária. A chave deve identificar ambas para preservar o contexto da tentativa."
          },
          {
            "question": "Como evitar uma query com ID indefinido?",
            "answer": "Use uma queryKey que inclua o ID e enabled: Boolean(id). A busca só começa quando a dependência necessária estiver disponível."
          },
          {
            "question": "Como tratar uma lista com milhões de registros?",
            "answer": "Não carregaria tudo. Usaria paginação ou cursor no backend, queryKey com os parâmetros da página, prefetch da próxima página e virtualização no frontend quando necessário."
          }
        ]
      }
    ],
    "inspect": "No localhost em desenvolvimento, visite Café e Chá. Em Inspecionar → Console, execute console.table(cacheEstoque()) para ver as chaves e os saldos. Repita após receber uma unidade. Para explorar cada entrada visualmente, abra o ícone TanStack Query no canto inferior direito da página e selecione a consulta. No servidor local, filtre por stock em Network → Fetch/XHR e compare com Consultar novamente. Para observar REST em Network, abra o laboratório de agentes."
  },
  {
    "id": "streaming",
    "title": "Streaming e estados parciais",
    "phase": "Produto interativo",
    "goal": "Acompanhe uma execução que entrega resultados aos poucos. Investigue quem pode enviar mensagens, como o cliente reconhece um evento completo e o que acontece com a conexão ao sair da tela.",
    "lessons": [
      {
        "title": "SSE · progresso por HTTP",
        "why": "SSE significa Server-Sent Events. O navegador abre uma requisição HTTP e o servidor mantém a resposta aberta para escrever mensagens conforme surgem. Na tela do agente, uma única requisição permite acompanhar várias etapas. Cada mensagem tem significado para o produto: consultar um perfil, receber o resultado ou pedir aprovação.",
        "act": "Abra Network antes de iniciar o agente, filtre por /stream e confira Content-Type nos cabeçalhos. Em Sources, localize o callback onEvent em streamExecution e adicione um logpoint para observar cada mensagem. Compare 20%, 45% e 70% com a timeline. Ao aprovar a revisão, procure a nova requisição POST.",
        "see": "O progresso muda antes que o stream termine. O último passo aguarda aprovação.",
        "path": "/agents",
        "file": "src/lib/api.ts",
        "marker": "export async function streamExecution",
        "angular": "Um service Angular pode expor EventSource ou fetch como Observable.",
        "id": "sse",
        "studyCase": {
          "question": "Como a timeline cresce enquanto a execução ainda está em andamento?",
          "answer": "Imagine um relatório que demora vinte segundos. O servidor pode manter uma resposta HTTP aberta e escrever eventos conforme termina cada etapa. O cliente lê o fluxo, identifica as mensagens completas e acrescenta cada etapa à tela. Um pedaço recebido da rede pode conter metade de uma mensagem ou várias mensagens juntas. Por isso o leitor precisa respeitar os delimitadores do protocolo.",
          "check": "Com o backend ativo, abra Network antes de iniciar a execução. Observe a timeline crescer enquanto a mesma requisição de streaming continua aberta."
        },
        "questions": [
          {
            "question": "Como o cliente sabe onde termina um evento SSE?",
            "answer": "O formato separa eventos por uma linha em branco. Um trecho de bytes recebido da rede pode conter apenas parte de um evento."
          },
          {
            "question": "Quando escolher SSE em vez de WebSocket?",
            "answer": "Para fluxo predominantemente servidor→cliente, como progresso, notificações ou streaming de resposta. WebSocket quando há comunicação bidirecional contínua."
          },
          {
            "question": "Um HTTP 200 seguido pelo fim do stream comprova que a execução terminou com sucesso?",
            "answer": "O status confirma a abertura da resposta. A UI precisa interpretar o estado do domínio. Neste lab o último evento pede aprovação, então o usuário ainda precisa agir. Em caso de interrupção, um snapshot permite conferir o estado conhecido pelo servidor."
          }
        ],
        "concepts": [
          {
            "term": "Por que o HTTP 200 chega antes de a tarefa terminar?",
            "text": "O status e os cabeçalhos chegam no início da resposta. O 200 informa que o endpoint aceitou abrir o stream. O corpo ainda está chegando. No FastAPI, o gerador faz um yield por etapa; no React, cada etapa recebida pode atualizar a timeline. Neste lab o stream chega a 70% e termina aguardando revisão. A aprovação é um POST separado. Assim, abrir a conexão, terminar a resposta e concluir a operação são três acontecimentos distintos."
          },
          {
            "term": "O que delimita uma mensagem?",
            "text": "O corpo é texto UTF-8. O exemplo abaixo mostra duas mensagens simplificadas do lab. A linha em branco encerra cada uma. data contém o conteúdo, que escolhemos escrever como JSON. O protocolo também permite nomear o evento com event e indicar um cursor com id. No lab, type e eventId ficam dentro do JSON e são interpretados pela aplicação.",
            "tree": "data: {\"type\":\"tool_call\",\"progress\":20}\n\ndata: {\"type\":\"tool_result\",\"progress\":45}\n\n"
          },
          {
            "term": "Por que o frontend acumula um buffer?",
            "text": "Imagine que a primeira leitura termina no meio da palavra progress. JSON.parse ainda falharia. O leitor em src/lib/api.ts decodifica os bytes com TextDecoder, junta o texto ao restante da leitura anterior e só interpreta os blocos completos. Se duas mensagens chegarem juntas, processa ambas. O parser didático espera o formato do nosso backend: uma linha data por mensagem e quebras de linha LF. Um parser SSE de uso geral também precisa tratar outras terminações de linha e várias linhas data no mesmo evento."
          },
          {
            "term": "Quando escolher EventSource ou fetch?",
            "text": "EventSource é a API do navegador dedicada a SSE. Ela interpreta o formato e pode reconectar automaticamente após uma queda. Com fetch, como no lab, temos acesso à resposta HTTP, ao leitor do corpo e ao AbortSignal, além de poder configurar cabeçalhos da requisição. Em troca, o código do cliente precisa decidir como interpretar as mensagens e se vai reabrir a conexão. Receber text/event-stream por fetch, sozinho, não implementa retomada."
          },
          {
            "term": "Como investigar quando o progresso aparece todo de uma vez?",
            "text": "Observe três horários: quando o backend emitiu a etapa, quando o leitor no navegador recebeu bytes e quando a UI mostrou o progresso. Se o backend emite aos poucos e os bytes chegam juntos, investigue buffering no proxy. O lab envia X-Accel-Buffering: no para intermediários que respeitam esse cabeçalho. Se os bytes chegam cedo, mas a UI demora, confira o delimitador e o processamento no cliente. Em conexões longas que passam minutos sem dados, um comentário SSE periódico pode ajudar a evitar timeout por inatividade."
          }
        ]
      },
      {
        "title": "Timeline e limpeza",
        "why": "Um evento acrescenta uma etapa e altera o progresso sem substituir toda a execução. AbortController libera a leitura quando o componente sai.",
        "act": "Execute e saia antes do fim; confira a requisição no Network.",
        "see": "A leitura do navegador é interrompida. Cancelamento de uma tarefa no servidor exigiria um comando de domínio.",
        "path": "/agents",
        "file": "src/pages/AgentPage.tsx",
        "marker": "const controller =",
        "angular": "Um Observable pode encerrar o transporte no teardown.",
        "id": "timeline-e-limpeza",
        "studyCase": {
          "question": "O que acontece se eu sair da execução A e abrir B enquanto A ainda envia eventos?",
          "answer": "Cada conexão pertence a uma execução. A limpeza encerra a leitura anterior. Conferir a identidade da execução também protege a tela de uma resposta que já estava a caminho. Dentro da execução, o ID de cada evento permite reconhecer uma entrega repetida. Garantir a ordem exigiria ainda uma sequência ou outra regra definida pelo servidor.",
          "check": "No arquivo indicado, localize o cancelamento e a comparação de IDs. Explique qual deles impede um evento antigo de aparecer em B e qual impede duas linhas iguais em A."
        },
        "questions": [
          {
            "question": "Por que verificar o ID do evento ao atualizar a timeline?",
            "answer": "Ele permite reconhecer uma entrega repetida e evitar acrescentar a mesma etapa duas vezes."
          },
          {
            "question": "Como evitar perder eventos ao reconectar?",
            "answer": "O servidor precisa manter eventos ou um snapshot e aceitar cursor/last event id. O cliente recomeça a partir do último evento confirmado e deduplica pelo ID."
          },
          {
            "question": "O que acontece ao desmontar um componente que abriu stream?",
            "answer": "Cancelo a requisição com AbortController ou fecho a conexão. Sem cleanup, posso atualizar estado de componente desmontado e deixar conexões abertas."
          }
        ],
        "concepts": [
          {
            "term": "A conexão caiu entre 45% e 70%. O que o cliente sabe?",
            "text": "Ele sabe que recebeu 45%. O silêncio pode significar uma etapa demorada ou uma conexão interrompida. Ao recuperar o contato, há duas perguntas diferentes: “qual é o estado agora?” e “quais eventos perdi?”. Consultar um snapshot resolve a primeira. Para reconstruir a sequência, o servidor precisa conservar o histórico e oferecer leitura a partir de um cursor. Um snapshot que também contém o histórico pode atender às duas necessidades."
          },
          {
            "term": "Como funcionaria uma retomada por cursor?",
            "text": "Imagine eventos com sequência 41, 42 e 43. Se a conexão caiu depois de 41, o cliente informa esse cursor e o servidor procura os eventos seguintes no histórico. EventSource pode enviar Last-Event-ID na reconexão quando o servidor usou o campo id do protocolo. O servidor ainda precisa interpretar o cabeçalho e oferecer replay. Neste laboratório, reabrir o GET inicia o gerador de etapas novamente, com novos IDs. Para conferir o que aconteceu, use a consulta ao snapshot."
          },
          {
            "term": "Quem encerra a conexão quando troco de tela?",
            "text": "No React, o efeito cria um AbortController para a execução aberta. A limpeza chama abort ao sair ou trocar de execução. A atualização funcional do estado verifica se a mensagem pertence à execução atual e se seu eventId já apareceu. Isso evita misturar duas timelines ou repetir uma entrega com o mesmo ID. Em um sistema com tarefas em segundo plano, cancelar a tarefa de negócio exigiria um comando próprio."
          }
        ]
      },
      {
        "title": "WebSocket · enviar, receber e reconectar",
        "why": "SSE é suficiente para acompanhar o progresso. Em um editor com cursores nos dois sentidos, WebSocket transportaria mensagens de ambos os lados. Para retomar após falha, o servidor precisa oferecer replay por cursor e o consumidor reconhecer IDs já aplicados.",
        "act": "Envie uma mensagem de revisão e abra Network → WS → Messages. Desconecte, reconecte e envie outra.",
        "see": "O texto enviado e a confirmação viajam pelo mesmo socket. Reconectar abre uma nova conexão; recuperar mensagens antigas exigiria persistência e replay.",
        "path": "/socket",
        "file": "src/pages/SocketLab.tsx",
        "marker": "const ws = new WebSocket",
        "angular": "RxJS webSocket oferece uma interface bidirecional. A política de replay pertence ao protocolo.",
        "id": "websocket",
        "studyCase": {
          "question": "Quando faz sentido manter uma conexão que fala nos dois sentidos?",
          "answer": "Em um chat o navegador envia mensagens e também precisa receber as dos colegas assim que chegam. Após a abertura do WebSocket, as duas pontas podem enviar mensagens pela conexão. Se a rede cair, a aplicação precisa decidir como reconectar e recuperar o que foi perdido. O eco do laboratório permite estudar o transporte antes de introduzir essas regras.",
          "check": "Em Network, selecione Socket, abra a conexão do lab e envie dois textos. Compare as mensagens enviadas e recebidas dentro da mesma conexão."
        },
        "questions": [
          {
            "question": "Após reconectar, as mensagens perdidas chegam automaticamente?",
            "answer": "A aplicação precisa definir como recuperar o intervalo perdido, por exemplo usando um número de sequência e consultando o histórico."
          },
          {
            "question": "Quando faz sentido manter uma conexão que fala nos dois sentidos?",
            "answer": "Em um chat o navegador envia mensagens e também precisa receber as dos colegas assim que chegam. Após a abertura do WebSocket, as duas pontas podem enviar mensagens pela conexão. Se a rede cair, a aplicação precisa decidir como reconectar e recuperar o que foi perdido. O eco do laboratório permite estudar o transporte antes de introduzir essas regras."
          }
        ]
      }
    ],
    "inspect": "Abra Network e filtre por stream. No Chrome, acompanhe a resposta e o tempo de download. O laboratório requer o FastAPI local na porta 8000."
  },
  {
    "id": "ai-ui",
    "title": "Interfaces para agentes",
    "phase": "Produto interativo",
    "goal": "Leia a timeline como alguém que precisa aprovar uma ação. Identifique o que o agente propôs, qual evidência foi obtida e quando o sistema pode afirmar que a ação foi concluída.",
    "lessons": [
      {
        "title": "Ferramentas e evidências",
        "why": "Uma ferramenta expõe uma operação delimitada com argumentos e retorno. O backend verifica permissões antes de executá-la. Aqui o FastAPI simula as etapas e as evidências para estudar a interface.",
        "act": "Inicie uma execução e acompanhe tool_call, resultado e evidência.",
        "see": "A timeline distingue a intenção, a resposta e a revisão. A demonstração usa dados simulados.",
        "path": "/agents",
        "file": "src/pages/AgentPage.tsx",
        "marker": "const tools =",
        "angular": "Services e componentes Angular podem separar catálogo de ferramentas, timeline e evidências.",
        "id": "ferramentas-e-evidencias",
        "studyCase": {
          "question": "Como distinguir uma ação proposta pelo agente de um resultado confirmado?",
          "answer": "Imagine que o usuário peça os imóveis disponíveis. Uma proposta de buscar imóveis contém os argumentos da ferramenta. A resposta da ferramenta traz os registros encontrados. A interface pode mostrar separadamente a proposta, a execução e a evidência recebida. Isso permite explicar de onde veio um resultado e comunicar falhas sem anunciar sucesso antecipadamente.",
          "check": "Na execução simulada, acompanhe a sequência e identifique qual informação você mostraria ao usuário como evidência. O backend do lab simula o fluxo do agente."
        },
        "questions": [
          {
            "question": "Quem valida os argumentos sugeridos pelo modelo?",
            "answer": "O backend valida formato, permissões e regras de negócio antes de executar a ferramenta."
          },
          {
            "question": "O modelo pode executar SQL diretamente?",
            "answer": "Não. O modelo solicita uma ferramenta limitada; o backend usa queries e permissões controladas, valida entradas e registra a chamada."
          },
          {
            "question": "Como exibir uma decisão explicável?",
            "answer": "Mostrar timeline, evidências e status reais, distinguindo parcial de final e evitando transformar uma inferência do frontend em fato auditável."
          }
        ]
      },
      {
        "title": "Aprovação e idempotência",
        "why": "Uma escrita pode ser repetida por duplo clique ou retry. A interface desabilita a ação durante a espera, e o mock guarda a execução aprovada em memória. Em produção com vários pods, essa decisão precisaria de persistência e atomicidade.",
        "act": "Aguarde a revisão e aprove. Inspecione a requisição POST e a chave enviada.",
        "see": "A execução chega a completed e a ação de aprovar desaparece.",
        "path": "/agents",
        "file": "src/lib/api.ts",
        "marker": "export async function approveExecution",
        "angular": "HttpClient.post pode anexar a mesma chave. A garantia de idempotência depende do servidor.",
        "id": "aprovacao-e-idempotencia",
        "studyCase": {
          "question": "Se a aprovação chegou ao servidor e a resposta se perdeu, posso tentar de novo?",
          "answer": "Imagine aprovar uma visita e receber um timeout. O navegador desconhece o resultado. Ao reenviar a mesma intenção com a mesma chave de idempotência, o servidor pode reconhecer a repetição. Em produção, a verificação e a gravação do efeito precisam resistir a concorrência e reinícios. Desabilitar o botão melhora a experiência, mas protege apenas aquela tela.",
          "check": "Inspecione a requisição de aprovação e procure a chave nos cabeçalhos. No backend, acompanhe onde ela é consultada e considere o que aconteceria com uma chave guardada apenas em memória após reiniciar o processo."
        },
        "questions": [
          {
            "question": "Que chave usar ao repetir uma aprovação após timeout?",
            "answer": "Reutilizo a chave da intenção original para que o servidor possa reconhecer a repetição."
          },
          {
            "question": "Como impedir que um agente agende duas vezes?",
            "answer": "Confirmação explícita, botão protegido, idempotency key e constraint/estado no backend. O frontend sozinho não garante isso."
          }
        ]
      }
    ],
    "inspect": "Em Network, examine o POST de aprovação, o header Idempotency-Key e o status final. Execute o backend local para esta aula."
  },
  {
    "id": "design",
    "title": "Design system e acessibilidade",
    "phase": "Produto interativo",
    "goal": "Percorra um diálogo usando apenas o teclado. Observe quais responsabilidades pertencem ao navegador, quais a biblioteca de componentes assume e quais decisões visuais ficam com a equipe.",
    "lessons": [
      {
        "title": "Radix UI · diálogo e foco",
        "why": "Radix UI oferece componentes de interação para React. No exemplo “Revisar pedido”, nós estilizamos o botão com classes do Tailwind: bg-teal-700 dá a cor e rounded-lg arredonda os cantos. O Dialog.Trigger do Radix faz desse botão o acionador da janela. O Dialog também cuida do foco e do fechamento com Escape.",
        "act": "Use Tab até “Revisar pedido” e pressione Enter. Digite uma observação e percorra o diálogo com Tab e Shift+Tab. Feche com Escape e, sem tocar no mouse, pressione Enter outra vez. Depois, no arquivo indicado, altere Dialog.Title e confira o nome do diálogo em Elements → Accessibility.",
        "see": "O diálogo tem nome acessível, limita o foco a seus controles e o devolve ao gatilho ao fechar.",
        "path": "/design",
        "file": "src/pages/DesignLab.tsx",
        "marker": "<Dialog.Root",
        "angular": "Se você conhece Angular, pense no Angular CDK Dialog: uma base de interação sobre a qual a equipe monta seus próprios componentes. Para a revisão de um pedido, um componente Angular forneceria o formulário e o visual, e o serviço Dialog do CDK abriria o conteúdo. Nas duas abordagens, a aplicação implementa validação, persistência e tratamento de erro.",
        "id": "radix-ui",
        "studyCase": {
          "question": "Por que um diálogo precisa de mais do que uma caixa desenhada sobre a página?",
          "answer": "Ao abrir uma confirmação, quem usa teclado precisa entrar no diálogo, percorrer os controles e voltar ao acionador ao fechar. O Radix fornece essa coordenação de foco e os papéis acessíveis. A equipe escolhe o texto, a aparência e o que confirmar. Com asChild, o botão do design system recebe o comportamento de acionador.",
          "check": "Abra o diálogo pelo teclado, use Tab, pressione Escape e veja onde fica o foco. Em Elements, encontre o diálogo e verifique como ele recebe um nome."
        },
        "questions": [
          {
            "question": "O que é Radix UI? Pode dar um exemplo?",
            "answer": "No projeto, usamos o Dialog do Radix para controlar a interação da janela de revisão, como abrir, fechar e devolver o foco ao botão. Nós definimos a aparência do botão com classes do Tailwind."
          },
          {
            "question": "Como testar o foco ao fechar um diálogo?",
            "answer": "Abro pelo teclado, fecho com Escape e verifico se o foco voltou ao acionador, permitindo continuar a navegação."
          },
          {
            "question": "Por que escolher uma primitive de diálogo?",
            "answer": "Ela já implementa partes delicadas como foco, teclado e semântica. A equipe define o conteúdo, os estilos e testa a jornada com teclado."
          },
          {
            "question": "Que problema aparece se o botão de salvar fechar o diálogo imediatamente?",
            "answer": "Uma falha da API pode aparecer depois de a pessoa perder o contexto do formulário. Para essa regra de produto, controlo open e fecho após a confirmação. Enquanto aguardo, mostro o andamento; se der erro, mantenho os dados disponíveis para correção."
          }
        ],
        "concepts": [
          {
            "term": "Se eu usar só o mouse, o que o Radix ainda faz?",
            "text": "No laboratório, clique em “Revisar pedido”. Trigger pede a abertura, e Content mostra a janela. Clique em “Concluir revisão”: Close pede o fechamento. São três peças que trabalham juntas mesmo sem apertar uma tecla. Em outros componentes há comportamentos diferentes. Um Popover pode posicionar uma caixa junto ao botão e mudar de lado se faltar espaço. Em Tabs, clicar em uma aba seleciona o painel correspondente. Você fornece o conteúdo, escolhe as classes do Tailwind e programa as ações do produto, como gravar o pedido."
          },
          {
            "term": "O que significam primitive e headless?",
            "text": "Uma primitive é uma peça reutilizável de interface, como um diálogo, um menu ou um conjunto de abas. Headless, aqui, significa que a peça oferece comportamento e permite que a equipe escolha a apresentação. No nosso botão, as classes do Tailwind definem cor e espaçamento. Mudar a cor altera o visual; a navegação por teclado do diálogo continua funcionando. O pacote usado no exercício é @radix-ui/react-dialog."
          },
          {
            "term": "O que acontece ao pressionar Enter em “Revisar pedido”?",
            "text": "O navegador já sabe acionar um button focado pelo teclado. Dialog.Trigger recebe essa ativação e solicita a abertura. Dialog.Root coordena as peças; Content reúne os controles da janela. Ao abrir, o foco entra no diálogo modal. Use Tab e Shift+Tab: você percorre os controles da revisão sem cair no menu da página ao fundo. Escape fecha a janela e o foco volta ao botão de origem. Isso permite continuar a tarefa sem procurar novamente onde você estava."
          },
          {
            "term": "Como o meu botão recebe esse comportamento?",
            "text": "Com asChild, Trigger usa o ReviewButton que você forneceu como acionador. Observe o HTML: há um único botão “Revisar pedido”. ReviewButton precisa repassar ao button real as propriedades recebidas, incluindo eventos, atributos de acessibilidade e a referência usada para devolver o foco. Neste projeto React 19, esse repasse acontece com ...props. Se você só copiar as cores e ignorar as propriedades, o botão pode parecer correto e falhar ao abrir o diálogo.",
            "tree": "<Dialog.Trigger asChild>\n  <ReviewButton>Revisar pedido</ReviewButton>\n</Dialog.Trigger>"
          },
          {
            "term": "Portal, Overlay, Title e Description: o que vejo no DOM?",
            "text": "Portal monta a janela em outro ponto do DOM, por padrão em document.body. Isso ajuda a exibi-la fora de um painel com overflow que poderia recortá-la. Overlay é a camada de fundo que estilizamos para indicar que existe uma tarefa em primeiro plano. Title dá um nome ao diálogo, e Description explica a tarefa. Em Elements, procure role=\"dialog\". Na aba Accessibility, confira se o nome calculado é “Revisão do pedido”. Esse nome orienta quem usa leitor de tela."
          },
          {
            "term": "Se Radix abre a janela, para que serve useState?",
            "text": "No lab o diálogo é controlado: open diz se ele está aberto, e onOpenChange recebe o próximo valor solicitado. A aplicação guarda esse valor em useState. Isso permite decidir quando fechar. Hoje “Concluir revisão” usa Dialog.Close e apenas fecha a janela. Imagine que amanhã seja preciso salvar o endereço: no envio você chamaria a API, manteria o formulário aberto em caso de erro e faria setOpen(false) após a confirmação. Num diálogo simples, você também pode deixar o próprio Root guardar o estado de abertura.",
            "tree": "<Dialog.Root open={open} onOpenChange={setOpen}>"
          },
          {
            "term": "Quando eu escolheria uma primitive em um produto?",
            "text": "Para uma página de preferências com um campo simples, um label e um input HTML já resolvem boa parte do trabalho. Para revisar um pedido numa janela modal, várias peças precisam cooperar: abertura, saída, foco e identificação para leitores de tela. Usar Dialog permite reutilizar essa interação com a identidade visual da empresa. Em outros produtos, Tabs serve para alternar painéis, e DropdownMenu para oferecer ações de um item. Escolha a peça pela tarefa que a pessoa precisa realizar."
          }
        ]
      },
      {
        "title": "Tailwind CSS e design system",
        "why": "Framework utility-first para escrever estilos por classes, como flex, gap, p-4 e text-sm. A vantagem é velocidade e consistência via tokens/configuração; o risco é markup difícil de ler e duplicação se não houver componentes e convenções. Não é o mesmo que CSS puro nem substitui acessibilidade. Um componente de botão pode centralizar essas classes e expor uma API para o produto.",
        "act": "Altere bg-teal-700 para bg-blue-700 em ReviewButton. Abra o diálogo e compare seus dois botões.",
        "see": "O gatilho e a ação compartilham a mudança visual; o comportamento de foco continua com o Radix.",
        "path": "/design",
        "file": "src/pages/DesignLab.tsx",
        "marker": "function ReviewButton",
        "angular": "Angular também aceita Tailwind. Um componente de botão pode centralizar os tokens.",
        "id": "tailwind-css-e-design-system",
        "studyCase": {
          "question": "Ter classes Tailwind já garante que todos os botões serão consistentes?",
          "answer": "Com utilitários, cada classe descreve uma decisão visual, como espaçamento ou cor. Se dez telas escolhem suas próprias combinações, continuam podendo divergir. Um botão compartilhado concentra essas escolhas, expõe as variações aceitas e preserva o comportamento de um botão HTML. Assim uma revisão visual pode beneficiar vários usos.",
          "check": "Encontre ReviewButton no exemplo, mude temporariamente uma classe de espaçamento e abra o diálogo. Observe quais usos herdam a alteração."
        },
        "questions": [
          {
            "question": "Como evitar copiar uma combinação de classes por várias telas?",
            "answer": "Concentro o estilo e as variantes num componente reutilizável, com um contrato pequeno e estados de interação consistentes."
          },
          {
            "question": "Onde muda o visual de todos os botões de revisão?",
            "answer": "No componente de design system. Um consumidor usa a API do componente e recebe a aparência definida por ele."
          }
        ]
      }
    ],
    "inspect": "Em Elements → Accessibility, inspecione o nome do diálogo; navegue com Tab e Escape. Em Styles, veja as utilities aplicadas."
  },
  {
    "id": "collaboration",
    "title": "Grafo, editor e colaboração",
    "phase": "Produto interativo",
    "goal": "Imagine um editor de regras de pedidos. Uma pessoa desenha as etapas, escreve a condição de revisão e quer editar com uma colega. React Flow cuida do desenho, CodeMirror oferece o editor de texto e Yjs combina edições concorrentes. Você vai experimentar cada peça isoladamente para entender que parte do produto ela resolve.",
    "lessons": [
      {
        "title": "React Flow · nós e arestas",
        "why": "Um grafo é uma forma de representar coisas e as relações entre elas. No nosso pedido, cada caixa é uma etapa e a ligação diz qual etapa vem depois. React Flow transforma esses dados em um diagrama que a pessoa pode explorar e editar com o mouse.",
        "act": "Anote as coordenadas de “Revisar risco”, arraste a caixa para baixo e observe a ligação. Depois mova apenas a área de visualização arrastando o fundo. Compare os dois resultados no indicador de coordenadas.",
        "see": "Arrastar o nó muda os números daquele nó. Arrastar o fundo muda o enquadramento do desenho e preserva as coordenadas dos nós. Nos dois casos a mesma ligação conecta as mesmas etapas.",
        "path": "/collaboration#grafo",
        "file": "src/pages/CollaborationLab.tsx",
        "marker": "function Workflow",
        "angular": "Em Angular, um editor de grafo também separa o modelo serializável dos componentes visuais.",
        "id": "react-flow",
        "studyCase": {
          "question": "O que muda nos dados quando arrasto um nó de um fluxo?",
          "answer": "O desenho é uma representação de nós e conexões. Cada nó tem identidade e posição. Uma conexão guarda os IDs da origem e do destino. Ao arrastar um nó, o estado recebe novas coordenadas e o desenho acompanha a mudança. Para reabrir o mesmo desenho outro dia, seria preciso persistir esses dados.",
          "check": "Arraste um nó, confira as coordenadas e observe a conexão acompanhá-lo. Recarregue a página e verifique se o exercício persiste a posição."
        },
        "questions": [
          {
            "question": "Que dados guardar para reabrir um diagrama?",
            "answer": "Identidades, posições e dados dos nós, além das conexões com origem e destino. O formato persistido deve preservar essas referências."
          },
          {
            "question": "Quando escolher React Flow para uma interface?",
            "answer": "Quando o usuário precisa perceber ou editar relações entre entidades, como etapas de uma automação com ramificações. Para acompanhar pedidos em ordem cronológica, uma lista já pode comunicar tudo de que ele precisa."
          }
        ],
        "concepts": [
          {
            "term": "Como ler o desenho como dados?",
            "text": "Nó é o nome da peça que representa uma coisa. Aresta é o nome da ligação. Na tela você lê “Receber pedido” e “Revisar risco”; por baixo, cada etapa tem um ID estável. Leia o exemplo como uma frase: a ligação passo sai de input e chega a review. É essa relação que define a direção do fluxo.",
            "tree": "{ id: \"passo\", source: \"input\", target: \"review\" }"
          },
          {
            "term": "Mover uma caixa muda a ordem da revisão?",
            "text": "Faça uma previsão: se arrastar “Revisar risco” para antes da primeira caixa, a revisão começa mais cedo? A posição x/y só descreve onde desenhar o nó. O React Flow comunica o arrasto por onNodesChange; useNodesState aplica a mudança ao estado. A aresta continua apontando para review. Para mudar o caminho do pedido, seria preciso editar a conexão."
          },
          {
            "term": "Quem executaria esse fluxo em produção?",
            "text": "Um editor de fluxos pode deixar alguém desenhar “Receber → Revisar → Aprovar”. Para publicar isso como uma automação, a aplicação precisa salvar a definição e verificar regras, como se as etapas referenciadas existem e se um ciclo é permitido. Um executor precisa interpretar a definição quando um pedido real chegar. No exercício, o resultado do arrasto é um desenho atualizado em memória."
          }
        ]
      },
      {
        "title": "CodeMirror · editor imperativo",
        "why": "CodeMirror permite editar o texto da regra. Neste exercício, a função explainRule da aplicação dá significado ao texto e simula uma decisão para um pedido. Mudar uma letra ou um operador já permite observar a diferença entre edição, interpretação e resultado.",
        "act": "Comece com total > 100 e um pedido de 120 reais. Mude o pedido para 100. Depois altere a regra para total >= 100. Por fim, apague o limite.",
        "see": "A sequência é revisão, sem revisão, revisão e regra inválida. Apagar o limite produz uma mensagem diferente de uma comparação válida com resultado falso.",
        "path": "/collaboration#editor",
        "file": "src/pages/CollaborationLab.tsx",
        "marker": "function RuleEditor",
        "angular": "Em Angular, o componente também pode reservar um elemento para o EditorView, montar a instância após a view existir, atualizar um signal no listener e liberar o editor via DestroyRef. A lógica de edição continua no CodeMirror.",
        "id": "codemirror",
        "studyCase": {
          "question": "Por que o editor precisa sobreviver às renderizações do componente?",
          "answer": "Enquanto alguém edita uma regra, o editor mantém o documento, a seleção e o cursor. Recriá-lo a cada tecla poderia perder esse contexto. O componente monta uma instância no elemento reservado, escuta atualizações e libera a instância ao sair. O contador do lab é um dado que o React consegue mostrar a partir dessas atualizações.",
          "check": "Posicione o cursor no meio da regra, digite um caractere e observe a posição do cursor e o contador. Localize a criação e a destruição de EditorView no arquivo."
        },
        "questions": [
          {
            "question": "Como manter o cursor durante uma atualização da tela?",
            "answer": "Mantenho a instância do editor enquanto o componente está montado e aplico mudanças pelo mecanismo de atualização do editor."
          },
          {
            "question": "Se o editor realça uma regra, ela já pode ser aplicada aos pedidos?",
            "answer": "Destaque é uma ajuda visual. A aplicação ainda precisa interpretar a expressão, validar os campos permitidos e decidir quando salvar e executar a regra."
          }
        ],
        "concepts": [
          {
            "term": "Por que escolher um editor em vez de um campo de texto?",
            "text": "Para uma observação curta, um textarea costuma ser suficiente. Para escrever regras ao longo do dia, pode valer a pena oferecer numeração de linhas, destaque da linguagem ou sugestões por meio de extensões. No laboratório o listener entrega o texto editado à aplicação. A simulação roda localmente, sem salvar a regra ou aprovar pedidos reais."
          },
          {
            "term": "O que significa “editor imperativo” neste exemplo?",
            "text": "React cria o espaço onde o editor ficará. Depois que esse elemento existe, o efeito cria um EditorView e lhe entrega o elemento da ref. É como dizer “monte o editor aqui”. Quando o usuário move o cursor, a instância já sabe onde está a seleção. Quando sai da tela, o efeito chama view.destroy() para liberar aquela instância.",
            "tree": "React monta a div → o efeito cria EditorView → a pessoa edita → a limpeza chama destroy()"
          },
          {
            "term": "Como React fica sabendo de uma edição?",
            "text": "A cada edição, o listener lê o documento com update.state.doc.toString() e entrega esse texto ao estado React. A tela passa a regra e o total digitado para explainRule. Mover o cursor preserva o texto. Alterar o total recalcula a decisão sem precisar recriar o editor."
          },
          {
            "term": "Como o computador entende total >= 100?",
            "text": "Nós definimos uma linguagem pequena. total identifica o valor digitado para o pedido; >= significa maior ou igual; 100 é o limite. A função explainRule reconhece essas partes, converte os valores em números e faz a comparação. Com R$ 100, total > 100 é falso e total >= 100 é verdadeiro. Ao digitar frete > 100, você vê um erro de regra porque esse campo não faz parte da linguagem."
          }
        ]
      },
      {
        "title": "Yjs · alterações concorrentes",
        "why": "Yjs ajuda pessoas a editar o mesmo conteúdo sem precisar esperar a outra terminar. Cada pessoa edita sua própria cópia, chamada réplica. Quando as mudanças são trocadas, Yjs combina o que aconteceu para que todos cheguem ao mesmo documento.",
        "act": "Escreva A e B antes de sincronizar. Sincronize duas vezes.",
        "see": "As duas réplicas locais chegam ao mesmo texto e a segunda troca não duplica caracteres. Transporte e persistência seriam responsabilidades separadas.",
        "path": "/collaboration#replicas",
        "file": "src/pages/CollaborationLab.tsx",
        "marker": "function Replicas",
        "angular": "Y.Doc também funciona em um service Angular; cursores e presença pertencem ao awareness.",
        "id": "yjs",
        "studyCase": {
          "question": "Se duas pessoas editam desconectadas, qual texto vence?",
          "answer": "Neste exercício cada pessoa tem sua própria réplica de um texto compartilhado. O Yjs representa as edições como operações que podem ser combinadas. Depois que as duas réplicas recebem as mesmas atualizações, convergem. A entrega dessas atualizações entre computadores exige um transporte. No lab ela acontece localmente pelo botão de sincronização.",
          "check": "Acrescente conteúdo nas duas réplicas antes de sincronizar. Compare os textos, sincronize e repita a sincronização. Confira se o segundo clique duplica caracteres."
        },
        "questions": [
          {
            "question": "Um documento Yjs já envia mudanças pela rede sozinho?",
            "answer": "É preciso transportar as atualizações entre as réplicas. O laboratório permite observar a sincronização entre dois documentos locais."
          },
          {
            "question": "Yjs elimina conflitos de negócio?",
            "answer": "Ele resolve convergência de operações no documento, mas regras de domínio, autorização e validação continuam sendo responsabilidade do sistema."
          },
          {
            "question": "Se duas réplicas concordam, podemos publicar a regra imediatamente?",
            "answer": "Convergência garante que os dois lados reconstruíram o mesmo conteúdo. Ambos podem concordar sobre um texto incompleto como “total >”. Publicar exige validar a regra e a permissão de quem a publica."
          }
        ],
        "concepts": [
          {
            "term": "Por que enviar apenas o texto final pode perder trabalho?",
            "text": "Imagine uma nota vazia. Ana escreve A sem conexão e Bia escreve B na sua cópia. Se um servidor simplesmente substituir a nota pela última string recebida, poderá guardar só B. No laboratório, cada lado insere sua letra em um Y.Text. O documento guarda informação suficiente sobre as inserções para reconhecer as duas quando as cópias voltarem a se comunicar."
          },
          {
            "term": "O que significa CRDT na prática?",
            "text": "É a sigla de Conflict-free Replicated Data Type: uma estrutura de dados com regras para combinar mudanças feitas em réplicas. As duas letras podem ter sido inseridas na mesma posição. O Yjs resolve a ordem de forma consistente. O que podemos prever é que as duas cópias terão o mesmo texto com ambas as letras, sem precisar adivinhar se será AB ou BA. Reaplicar a mesma atualização preserva o resultado: essa propriedade se chama idempotência."
          },
          {
            "term": "O que o botão Sincronizar realmente envia?",
            "text": "Cada lado tem seu próprio Y.Doc e ambos usam o nome “nota” para o texto compartilhado. O botão codifica o estado de cada documento como uma atualização binária e aplica essa atualização no outro lado. A troca ocorre na mesma aba. Entre computadores, um provider poderia transportar os updates via WebSocket; autenticação, permissões e armazenamento também precisam ser projetados. Ver o cursor de uma colega é outro tipo de dado, chamado presença, com duração diferente do texto salvo."
          },
          {
            "term": "Como essas três bibliotecas trabalhariam juntas?",
            "text": "Em um produto, CodeMirror poderia mostrar uma regra e uma integração com Y.Text poderia levar cada edição ao documento compartilhado. React Flow continuaria exibindo as etapas. Para tornar o arrasto colaborativo, seria preciso também representar e sincronizar as posições dos nós. Neste laboratório, sincronizar as letras não altera a regra nem move o grafo: são três práticas independentes."
          }
        ]
      }
    ],
    "inspect": "Observe as coordenadas, a edição no DOM e os textos das duas réplicas. A sincronização desta aula ocorre em memória na mesma aba."
  },
  {
    "id": "i18n",
    "title": "Internacionalização",
    "phase": "Produto interativo",
    "goal": "Troque a língua mantendo o mesmo pedido. Observe separadamente os textos traduzidos, a concordância com a quantidade e a apresentação do valor monetário.",
    "lessons": [
      {
        "title": "Lingui · catálogo e locale",
        "why": "Locale é a configuração de idioma e convenções regionais usada pela tela. Por exemplo, pt-BR significa português do Brasil. Você escolhe o locale uma vez no seletor. A partir daí o orçamento busca cada mensagem no catálogo daquele idioma e usa as convenções da região para apresentar os valores.",
        "act": "Selecione dois itens e troque pt-BR por en-US. Compare o título, o aviso de entrega e a apresentação do preço.",
        "see": "O título e o aviso vêm do catálogo inglês. A quantidade continua 2 e a moeda continua BRL; o locale também orienta o formato do valor. O seletor controla a prévia do orçamento.",
        "path": "/locale",
        "file": "src/pages/LocaleLab.tsx",
        "marker": "const messages",
        "angular": "Angular i18n também trabalha com mensagens e catálogos.",
        "id": "lingui",
        "studyCase": {
          "question": "Por que trocar o idioma da interface não exige duplicar o componente?",
          "answer": "O componente identifica a mensagem que quer apresentar. O catálogo do idioma ativo fornece o texto correspondente. Isso separa a lógica da tela do trabalho de tradução e permite que cada língua use sua própria ordem das palavras. Neste lab os dois catálogos já estão disponíveis em memória.",
          "check": "Alterne português e inglês mantendo a mesma quantidade. Localize o identificador de uma mensagem nos dois catálogos e altere apenas a tradução inglesa."
        },
        "questions": [
          {
            "question": "Qual a vantagem de identificar mensagens por uma chave?",
            "answer": "A tela escolhe a mensagem pelo significado e o catálogo ativo fornece a tradução. O mesmo componente pode atender vários idiomas."
          },
          {
            "question": "Por que não usar if (locale === 'en')?",
            "answer": "Isso espalha traduções e regras de idioma pelos componentes. Catálogos centralizam mensagens e permitem extrair, revisar e testar traduções."
          },
          {
            "question": "Como testar i18n?",
            "answer": "Renderize em pt-BR e en-US, verifique mensagens-chave, plural e ausência de IDs sem tradução. E2E deve trocar locale em uma jornada crítica."
          }
        ],
        "concepts": [
          {
            "term": "Preciso traduzir palavra por palavra?",
            "text": "Cadastre uma entrada por mensagem que faça sentido sozinha. Um título curto como “Orçamento” pode ser uma mensagem inteira. O aviso “A entrega está prevista para amanhã.” também é uma mensagem inteira. No código, i18n._(\"deliveryEstimate\") procura esse aviso no catálogo ativo. Em inglês aparece “Your order should arrive tomorrow.”. Traduzir a frase inteira permite escolher palavras e ordem naturais em cada língua. Os textos são escritos nos catálogos; trocar o seletor apenas escolhe quais mostrar."
          },
          {
            "term": "E para traduzir o sistema inteiro?",
            "text": "Percorra cada tela e identifique os textos da interface, inclusive os que só aparecem em caso de erro. Em um cadastro há o rótulo “Telefone”, a ação “Salvar” e o erro “Informe um telefone válido”. São três mensagens. O erro inteiro recebe uma tradução, mesmo que a palavra telefone já apareça no rótulo. Se dez telas usam o mesmo botão Salvar com o mesmo sentido, elas podem usar a mesma mensagem. Para “Pedido 102 enviado”, use uma mensagem com o número como variável: ela também atende os pedidos 103 e 104. Em um projeto com extração configurada, o Lingui pode reunir no catálogo as mensagens marcadas no código; a equipe revisa e fornece as traduções."
          }
        ]
      },
      {
        "title": "Plural e formatação",
        "why": "A categoria de plural varia por idioma; Intl.PluralRules escolhe a categoria, Lingui resolve a mensagem e Intl.NumberFormat formata o preço. A moeda vem do domínio.",
        "act": "Teste 0, 1 e 2 itens nos dois idiomas e observe R$ ou BRL.",
        "see": "O texto segue as regras de plural do locale. O mesmo valor monetário usa separadores locais.",
        "path": "/locale",
        "file": "src/pages/LocaleLab.tsx",
        "marker": "const category",
        "angular": "Angular oferece mensagens ICU e CurrencyPipe.",
        "id": "plural-e-formatacao",
        "studyCase": {
          "question": "Trocar o idioma para inglês deveria converter o preço para dólares?",
          "answer": "Idioma controla como o valor é apresentado. A moeda faz parte do dado de negócio. Uma compra de dois itens de R$ 12,50 continua totalizando 25 reais nas duas línguas. Intl.NumberFormat cuida da apresentação e Intl.PluralRules indica a categoria gramatical aplicável à quantidade.",
          "check": "Teste quantidades 1 e 2 nos dois idiomas. Separe o que mudou no rótulo, nos separadores e no valor numérico da compra."
        },
        "questions": [
          {
            "question": "Devo converter reais em dólares ao mudar a interface para inglês?",
            "answer": "A moeda vem da compra. O idioma muda sua apresentação. Conversão monetária exige taxa e regra de negócio próprias."
          },
          {
            "question": "O que precisa ser decidido além do texto?",
            "answer": "Fallback, carregamento do catálogo, pluralização, datas, moeda, direção do texto, conteúdo vindo do backend e SEO/SSR."
          }
        ]
      }
    ],
    "inspect": "Inspecione lang e o texto do orçamento em Elements. Estes catálogos já estão no módulo; trocar o idioma não requer outra chamada."
  },
  {
    "id": "performance",
    "title": "Build, publicação e performance",
    "phase": "Entrega e engenharia",
    "goal": "Siga o caminho de um projeto novo: prepare o ambiente para executar ferramentas, instale as dependências, escreva a interface e gere os arquivos que serão publicados. Depois investigue o que o navegador baixa e quanto tempo leva para responder.",
    "lessons": [
      {
        "id": "runtime",
        "title": "1. Executar JavaScript · Node.js ou Bun",
        "why": "Runtime é o ambiente que executa seu código. Pense em rodar python arquivo.py no terminal. Para um arquivo JavaScript, node arquivo.js e bun arquivo.js são duas opções. O navegador também possui um ambiente JavaScript próprio.",
        "concepts": [
          {
            "term": "Por que instalar um runtime se o Chrome já executa JavaScript?",
            "text": "O navegador executa a interface do usuário. No seu computador e no CI, você também quer executar scripts, ferramentas de desenvolvimento e testes sem abrir uma página. É nesse segundo contexto que entram Node.js e Bun. Eles também podem executar um backend JavaScript; o backend deste laboratório usa Python."
          },
          {
            "term": "Experimento: execute a mesma expressão",
            "text": "Com Node instalado, o primeiro comando imprime 5. Com Bun instalado, o segundo faz a mesma conta. Nenhum deles precisa de React, de um pacote instalado no projeto ou de uma página aberta.",
            "tree": "node -p \"2 + 3\"\nbun -p \"2 + 3\""
          },
          {
            "term": "E npm?",
            "text": "O instalador usual do Node traz o comando npm junto. Isso explica por que os nomes aparecem lado a lado: node executa JavaScript e npm oferece comandos para trabalhar com os pacotes e scripts do projeto. Bun tem os dois recursos no mesmo programa."
          }
        ],
        "act": "Execute node -p \"2 + 3\" no terminal. Se Bun estiver disponível, repita com bun -p \"2 + 3\".",
        "see": "O resultado aparece no terminal antes de você iniciar o servidor do frontend.",
        "path": "/performance",
        "file": "quality/layers.test.ts",
        "marker": "from \"bun:test\"",
        "angular": "Ferramentas do Angular CLI também dependem de um ambiente de execução compatível no computador do desenvolvedor.",
        "studyCase": {
          "question": "O cliente precisa instalar Node.js para abrir uma SPA publicada?",
          "answer": "O navegador já consegue executar os arquivos JavaScript entregues pela hospedagem.",
          "check": "Identifique onde rodam o comando de build e o clique do cliente."
        },
        "questions": [
          {
            "question": "Qual é a comparação direta para Node.js?",
            "answer": "Ao comparar runtimes JavaScript, Node.js e Bun desempenham esse papel."
          },
          {
            "question": "Quando vale trocar de runtime?",
            "answer": "Quando há um motivo concreto e os scripts, as dependências e a infraestrutura foram validados no ambiente escolhido."
          }
        ]
      },
      {
        "id": "bun",
        "title": "2. Instalar dependências · npm ou Bun",
        "why": "Uma dependência é código de outro pacote que o projeto usa. O gerenciador de pacotes lê o package.json, resolve as versões necessárias e instala os arquivos. Nesta etapa a comparação é npm install e bun install.",
        "concepts": [
          {
            "term": "O que muda ao baixar um projeto existente?",
            "text": "O repositório traz o manifesto e normalmente um lockfile. Aqui usamos package-lock.json. Em uma instalação limpa, npm ci reproduz as dependências registradas. Em um projeto que adotou Bun e seu lockfile, bun install --frozen-lockfile atende ao mesmo objetivo."
          },
          {
            "term": "E para acrescentar uma dependência?",
            "text": "npm install nome-do-pacote e bun add nome-do-pacote registram e instalam a dependência. Escolha o gerenciador adotado pela equipe para manter o lockfile consistente."
          },
          {
            "term": "Que escolha faria neste projeto e em um projeto novo?",
            "text": "Este lab já possui package-lock.json. Para reproduzir as versões registradas numa instalação limpa, eu usaria npm ci. O exercício que importa bun:test pede Bun separadamente. Em um projeto novo eu consideraria Bun se a equipe quiser usar suas ferramentas ou reduzir o tempo de instalação. Antes de adotá-lo, mediria esse tempo no CI e rodaria os testes, o build e os scripts de instalação das dependências. Depois a equipe padronizaria o lockfile e o comando de instalação."
          }
        ],
        "act": "Abra package.json e encontre react e react-dom em dependencies. Na raiz do lab execute npm ls react react-dom --depth=0 para conferir as versões instaladas.",
        "see": "O manifesto declara as versões aceitas e o comando mostra as versões presentes no projeto. O package-lock.json registra a resolução usada com npm.",
        "path": "/performance",
        "file": "package.json",
        "marker": "\"dependencies\":",
        "angular": "A decisão de usar um runtime ou gerenciador de pacotes pertence ao ambiente do projeto. Em um workspace Angular, confira as versões e ferramentas suportadas pelo CLI que a equipe utiliza.",
        "studyCase": {
          "question": "Se instalei os pacotes, a página já está rodando?",
          "answer": "Os arquivos ficam disponíveis no projeto. Iniciar o servidor de desenvolvimento é outra ação: npm run dev lê o script dev e chama a ferramenta indicada ali.",
          "check": "Compare as seções dependencies e scripts do package.json."
        },
        "questions": [
          {
            "question": "Qual a diferença entre npm install e npm run dev?",
            "answer": "O primeiro instala as dependências; o segundo executa o script dev definido pelo projeto."
          },
          {
            "question": "Bun aparece nesta aula e na anterior por quê?",
            "answer": "O mesmo programa inclui um runtime e um gerenciador de pacotes. bun arquivo.js executa código e bun install instala pacotes."
          }
        ]
      },
      {
        "title": "3. Construir a interface · React e TypeScript",
        "why": "JavaScript é a linguagem que executa a lógica da página no navegador. TypeScript é JavaScript com um sistema de tipos: ele permite descrever quais dados seu código espera e conferir, enquanto você programa, se as partes da aplicação combinam entre si.",
        "act": "Abra o trecho indicado e leia a declaração de PedidoProps. Identifique o tipo esperado para cada propriedade. Depois abra a prática e observe quando o React atualiza a tela.",
        "see": "No código você consegue identificar os dados esperados pelo componente antes de executá-lo. No navegador, ao clicar no botão, o JavaScript da aplicação executa a mudança de estado e o React atualiza o texto.",
        "path": "/jsx",
        "file": "src/pages/JsxLab.tsx",
        "marker": "type PedidoProps",
        "angular": "Angular também usa TypeScript. A classe e o template descrevem a interface, e o Angular atualiza o DOM quando os dados mudam. No fluxo do CLI, ng serve inicia o ambiente de desenvolvimento e ng build prepara os arquivos para publicar. São os papéis mais próximos de npm run dev e npm run build neste lab. A escolha de npm ou Bun para executar scripts é uma decisão de tooling separada da escolha da biblioteca de UI.",
        "id": "react-19-typescript-vite-e-bun",
        "concepts": [
          {
            "term": "Eu instalo React e Angular?",
            "text": "Sim, como dependências do projeto durante o desenvolvimento. Para uma interface React no navegador, os pacotes principais são react e react-dom. Em um projeto existente já declarado, instalar as dependências basta. Para iniciar um projeto Angular, ng new cria a estrutura e por padrão instala os pacotes, incluindo @angular/core. Se usar Bun como gerenciador em um projeto React, os pacotes React continuam os mesmos.",
            "tree": "# React em um projeto web, com npm\nnpm install react react-dom\n\n# Novo projeto Angular com o CLI via npm\nnpx @angular/cli new meu-app"
          },
          {
            "term": "O que significa “tipo”?",
            "text": "Um tipo descreve quais valores um dado pode assumir e quais operações fazem sentido para ele. Texto, número e booleano são tipos. Um objeto também pode ter um tipo que descreve seus campos. Esses tipos já existem quando o JavaScript executa. O TypeScript permite raciocinar sobre eles antes da execução."
          },
          {
            "term": "O que o TypeScript faz enquanto eu programo?",
            "text": "O TypeScript lê o código e compara o tipo de cada valor com o tipo esperado por quem vai usá-lo. Essa análise se chama verificação estática porque pode acontecer sem executar a aplicação. Você pode declarar o tipo explicitamente; em muitos casos a ferramenta consegue deduzi-lo pelo contexto. O editor usa essa informação para apontar incompatibilidades e sugerir campos e operações disponíveis."
          },
          {
            "term": "O que acontece quando publico?",
            "text": "Neste projeto, o build verifica os tipos e gera JavaScript para o navegador. As anotações de tipo são removidas. Por isso, declarar o tipo de uma resposta da API descreve o que seu código espera receber; conferir se os dados recebidos realmente têm aquele formato exige uma validação durante a execução."
          },
          {
            "term": "React 19 · quem atualiza a tela depois do clique?",
            "text": "React é a biblioteca de interface; 19 é sua versão principal. Em src/pages/JsxLab.tsx, o pai guarda pago em useState e passa esse valor ao ResumoPedido. Quando o usuário clica, o handler chama setPago. React calcula a nova representação da interface e o React DOM aplica a alteração ao documento: o texto do pedido 102 passa de Pendente para Pago. Esse clique funciona com o JavaScript já carregado, sem recompilar o projeto."
          }
        ],
        "studyCase": {
          "question": "Quem encontra um erro de tipo e quem executa a tela no navegador?",
          "answer": "Ao editar TSX, você escreve componentes React com verificações de TypeScript. Neste projeto o comando de build chama o compilador para verificar os tipos e chama o Vite para preparar os arquivos publicados. Bun pode executar ferramentas e testes no ambiente de desenvolvimento. O usuário final recebe os recursos da aplicação e seu navegador executa JavaScript.",
          "check": "Leia scripts.build em package.json. Introduza temporariamente um tipo incorreto em uma prop e execute o build. Corrija e compare os arquivos gerados com os fontes TSX."
        },
        "questions": [
          {
            "question": "Qual é a diferença entre JavaScript e TypeScript?",
            "answer": "JavaScript executa a lógica da aplicação. TypeScript acrescenta uma verificação durante o desenvolvimento para conferir se os valores usados pelo código correspondem aos tipos esperados. O navegador recebe JavaScript."
          },
          {
            "question": "Quem verifica os tipos neste build?",
            "answer": "O script chama o compilador TypeScript antes de executar o Vite. Os tipos são verificados durante o desenvolvimento ou build."
          },
          {
            "question": "Se a tela abriu com npm run dev, por que npm run build pode falhar?",
            "answer": "O Vite transforma o TSX para servir a tela rapidamente. Neste projeto o build também chama tsc, que verifica contratos como os tipos das props. Uma tela pode abrir em desenvolvimento e ainda conter uma incompatibilidade detectada nessa verificação."
          }
        ]
      },
      {
        "id": "vite",
        "title": "4. Vite e webpack · desenvolvimento e build",
        "why": "Vite é uma ferramenta de desenvolvimento e build para aplicações web. Na prática, é um programa instalado no projeto que você executa pelo terminal. Ele reúne duas peças: um servidor local, que entrega ao navegador o código que você está editando, e um sistema de build, que prepara os arquivos da versão que será publicada.",
        "concepts": [
          {
            "term": "O que inicia quando digito npm run dev?",
            "text": "O npm lê o script dev do package.json e encontra vite. Vite abre um servidor local. Quando o navegador pede um componente TSX, o servidor transforma o módulo em JavaScript e resolve seus imports. O navegador consegue assim executar a página que você está editando.",
            "tree": "\"dev\": \"vite\""
          },
          {
            "term": "Por que vejo mudanças sem recarregar a página?",
            "text": "Ao salvar um arquivo, o servidor identifica os módulos afetados. HMR significa substituição de módulos durante a execução. O plugin do React consegue aplicar muitas edições de componentes preservando o estado. Algumas mudanças exigem remontar o componente ou recarregar a página."
          },
          {
            "term": "O que eu publico?",
            "text": "No script de produção, tsc verifica os tipos primeiro. Se passar, vite build segue os imports a partir da entrada e gera dist/index.html e os assets da aplicação. Neste projeto com Vite 5, Rollup monta os bundles. Um nome com hash permite identificar que o conteúdo daquele arquivo mudou. O deploy disponibiliza dist na hospedagem; gerar a pasta é uma etapa anterior.",
            "tree": "\"build\": \"tsc -b && vite build\""
          },
          {
            "term": "Webpack também consegue fazer isso?",
            "text": "Sim. Webpack é um bundler: parte das entradas, segue os imports e gera arquivos para publicar. Com webpack-dev-server também pode servir o projeto localmente e atualizar módulos enquanto você edita. Vite oferece servidor de desenvolvimento e build com uma configuração inicial integrada. Durante o desenvolvimento, o Vite deste lab serve os módulos da aplicação sob demanda; no build de produção, esta versão usa Rollup. Nos dois ambientes você escreve componentes React e publica HTML, JavaScript, CSS e outros assets."
          },
          {
            "term": "Quando escolher Vite e quando manter webpack?",
            "text": "Para iniciar uma SPA React com TypeScript, eu escolheria Vite se o plugin React, o proxy de API e a divisão de chunks atenderem ao produto. Já num portal webpack com loaders próprios ou Module Federation para integrar vários frontends, manteria a configuração que já entrega esse comportamento. Se o motivo da migração for lentidão, compararia tempo de inicialização, atualização após salvar e build do CI com uma rota representativa. Também conferiria carregamento dos chunks e caminhos de assets na hospedagem."
          },
          {
            "term": "Quando a publicação acontece?",
            "text": "Neste projeto vite build escreve os arquivos em dist. A publicação acontece depois, quando seu pipeline copia esses arquivos para a hospedagem. Ao abrir a URL, o navegador baixa o HTML e os assets necessários, inclusive o código React usado pela aplicação."
          }
        ],
        "act": "Na raiz, rode npm run build e depois npm exec vite preview. Abra o endereço anunciado. Em Network, filtre por JS e compare os arquivos de assets com os pedidos de módulos que aparecem ao abrir a mesma página no servidor de desenvolvimento.",
        "see": "O preview serve os arquivos do último build. Edite um título no fonte: o servidor de desenvolvimento reflete a edição; para vê-la no preview, gere dist novamente. Restaure o título ao terminar.",
        "path": "/performance",
        "file": "vite.config.ts",
        "marker": "export default defineConfig",
        "angular": "No Angular CLI, ng serve e ng build correspondem aos dois momentos. O CLI coordena as ferramentas conforme o builder configurado.",
        "studyCase": {
          "question": "Por que a tela pode abrir no dev e o build falhar?",
          "answer": "Transformar TSX em JavaScript e verificar os tipos são tarefas diferentes. No lab o script de build executa tsc antes do Vite.",
          "check": "Leia scripts.dev e scripts.build em package.json e identifique qual deles chama tsc."
        },
        "questions": [
          {
            "question": "O que é Vite e onde ele roda?",
            "answer": "É um programa que prepara o frontend para o navegador. Durante o desenvolvimento, roda no meu computador como servidor local. Para gerar uma versão, pode rodar no meu computador ou na máquina do pipeline. Neste projeto o navegador do usuário executa o JavaScript que foi preparado pelo Vite."
          },
          {
            "question": "Para que serve Vite?",
            "answer": "Uso Vite para desenvolver com atualização rápida e gerar os arquivos de produção do frontend."
          },
          {
            "question": "vite preview publica o site?",
            "answer": "Ele serve o build localmente para conferência. A publicação acontece quando a hospedagem passa a servir esses arquivos."
          },
          {
            "question": "O navegador do cliente precisa de Vite ou webpack?",
            "answer": "Para esta aplicação estática, essas ferramentas rodam no desenvolvimento e no build. A hospedagem entrega os arquivos gerados e o navegador executa o JavaScript."
          },
          {
            "question": "Trocaria webpack por Vite em qualquer aplicação React?",
            "answer": "Eu avaliaria quais integrações precisam continuar funcionando e qual problema quero resolver. Para um projeto novo, a configuração do Vite pode simplificar o início. Para um portal com integrações específicas de webpack, a migração precisa justificar o custo."
          }
        ]
      },
      {
        "id": "publicacao",
        "title": "5. Publicação · do localhost à produção",
        "why": "Servir significa responder a pedidos do navegador. Isso acontece no seu computador e também em produção. Fazer o build significa gerar os arquivos da versão. Publicar significa disponibilizar essa versão na hospedagem para que o endereço do produto passe a entregá-la. Você consegue fazer o build e testar tudo localmente antes de publicar.",
        "concepts": [
          {
            "term": "Estou programando. De onde vem a tela no localhost?",
            "text": "npm run dev inicia o servidor de desenvolvimento do Vite. O navegador solicita a página e seus módulos ao seu computador. O Vite lê os fontes e transforma o necessário conforme os módulos são solicitados. Editar um componente atualiza sua sessão de desenvolvimento. Quem visita a versão publicada continua recebendo os arquivos da versão que está na hospedagem."
          },
          {
            "term": "Fechei a tarefa. O que o build gera e onde salva?",
            "text": "Na raiz do laboratório, npm run build chama tsc para verificar os tipos e depois vite build para escrever dist/ no disco da máquina que executou o comando. Em um pipeline esse disco é o do agente de CI. Abra dist/index.html: ele indica qual JavaScript iniciar e qual CSS carregar. Em dist/assets ficam arquivos com nomes que incluem o hash do conteúdo. Recursos de public/ também são copiados, como os JSONs do exercício de consultas.",
            "tree": "dist/\n  index.html\n  assets/      JavaScript, CSS e chunks\n  consultas/   arquivos JSON da prática"
          },
          {
            "term": "Como conferir exatamente o que seria entregue?",
            "text": "Depois do build, execute npm exec vite preview e abra o endereço impresso no terminal. Você continua em localhost, mas dessa vez o navegador recebe o conteúdo gerado em dist. Essa é uma prévia dos arquivos. O proxy de desenvolvimento e o middleware de preview podem ter comportamentos próprios; publicar arquivos estáticos não instala esses serviços no servidor."
          },
          {
            "term": "Como esses arquivos chegam à produção neste modelo?",
            "text": "O Dockerfile demonstra um caminho concreto. No primeiro estágio, Node instala dependências e executa o build em /app. No segundo, Docker copia /app/dist para /usr/share/nginx/html, dentro da imagem que contém Nginx. Em um deploy com contêineres, o pipeline construiria a imagem, enviaria uma versão identificada a um registro e atualizaria o serviço da aplicação para executar essa versão. O domínio público encaminharia o tráfego até esse serviço. Outra opção é enviar o conteúdo de dist para uma hospedagem estática. O destino e a liberação da versão são escolhas da infraestrutura.",
            "tree": "Código → build em /app/dist → imagem com Nginx → registro → serviço em produção"
          },
          {
            "term": "AWS · depois do build, onde ficam os arquivos?",
            "text": "Imagine a publicação de uma nova versão do guia. O pipeline executa npm ci e npm run build e envia o conteúdo de dist para um bucket S3. O index.html fica na raiz do bucket e os arquivos JS e CSS ficam em assets/. O S3 é a origem: guarda a cópia que o CloudFront consulta. O CloudFront é a CDN: recebe os pedidos dos navegadores e pode responder a partir de uma cópia em cache próxima do visitante. Neste desenho o bucket é privado e a distribuição usa Origin Access Control (OAC) para ler os objetos pelo endpoint S3.",
            "tree": "PUBLICAÇÃO\nGit → pipeline → dist/ → bucket S3 privado\n\nVISITA\nNavegador → HTTPS → CloudFront\n                      ├─ cache válido → responde ao navegador\n                      └─ precisa do arquivo → lê do S3 → responde"
          },
          {
            "term": "AWS · como o usuário recebe a versão nova?",
            "text": "Para a raiz do site, configure index.html como objeto padrão da distribuição. Ao abrir o site, o navegador lê esse HTML e pede o JS indicado nele. Publique os assets novos antes de substituir o HTML e mantenha os antigos por um período para atender abas já abertas. Use cache longo nos arquivos com hash e uma política que permita revalidar o HTML no CloudFront. Se for preciso antecipar a renovação, invalide as entradas de HTML em cache. Para links diretos da SPA, configure uma reescrita das rotas de página para index.html; preserve caminhos de arquivos e de API.",
            "tree": "Versão A: index.html aponta para /assets/app-A.js\nVersão B: primeiro sobe app-B.js; depois index.html passa a apontar para B"
          },
          {
            "term": "Azure · como publicar o mesmo dist com Azure DevOps?",
            "text": "Um caminho gerenciado é Azure Static Web Apps. Um commit no Azure Repos inicia um Azure Pipeline configurado para executar npm ci e npm run build. Na etapa de deploy, a tarefa do Static Web Apps pode receber dist como aplicação já compilada, com skip_app_build habilitado. O serviço publica essa versão e fornece um endereço HTTPS com distribuição global de conteúdo estático. Aqui o pipeline faz o build e o Static Web Apps hospeda e entrega a versão. Para usar domínio próprio, associe o domínio ao serviço e configure o DNS.",
            "tree": "PUBLICAÇÃO\nAzure Repos → Azure Pipelines → dist/ → Azure Static Web Apps\n\nVISITA\nNavegador → domínio HTTPS → Static Web Apps → index.html\nNavegador → /assets/app-B.js → React monta a tela"
          },
          {
            "term": "Azure · o que corresponde a S3 e CloudFront?",
            "text": "Se a equipe quiser configurar armazenamento e distribuição separadamente, outro desenho usa Azure Blob Storage com site estático habilitado e Azure Front Door como CDN. O pipeline envia o conteúdo de dist ao contêiner especial $web. Front Door atende o domínio e busca os arquivos no endpoint de site estático da conta quando necessário. No caminho gerenciado com Static Web Apps, configure navigationFallback em staticwebapp.config.json para devolver index.html ao abrir diretamente uma rota do React. Em qualquer desenho, as chamadas /api do lab precisam chegar a um serviço de backend publicado.",
            "tree": "Alternativa no Azure\nPipeline → Blob Storage ($web)\nVisitante → Azure Front Door → origem estática no Blob Storage"
          },
          {
            "term": "O que acontece quando alguém abre o endereço?",
            "text": "O navegador pede o documento por HTTPS. O servidor entrega index.html. Ao ler as referências, o navegador solicita os arquivos JS e CSS, que podem vir de um cache. O JavaScript inicia o React no elemento root e monta a tela. Ao navegar para uma funcionalidade lazy, pode ocorrer outro pedido por um chunk. Uma rota como /guide também precisa funcionar ao ser colada em uma aba vazia: a configuração do Nginx devolve index.html para o roteador do frontend interpretar o endereço."
          },
          {
            "term": "E o backend em Python?",
            "text": "A tela já carregada pode fazer outra requisição, agora para obter dados. O FastAPI roda em um serviço separado. O nginx.conf do exemplo ensina a servir a SPA; para usar /api em produção é necessário encaminhar esse caminho ao serviço de API na infraestrutura ou configurar a aplicação para usar seu endereço. O endpoint didático /trpc oferecido pelo Vite também precisaria de um serviço correspondente. Um HTML carregando corretamente confirma a entrega do frontend, mas as integrações exigem verificação própria."
          },
          {
            "term": "Por que bundler e deploy são assuntos separados?",
            "text": "O bundler resolve imports e organiza o código em arquivos durante o build. O deploy escolhe qual versão desses arquivos chega às pessoas. Se um botão mudou no localhost mas continua antigo na URL pública, investigue três lugares: o arquivo gerado, a versão que foi efetivamente liberada e o HTML recebido pelo navegador. No Nginx do lab, o HTML pede revalidação e os assets com hash aceitam cache longo."
          }
        ],
        "act": "Na raiz, rode npm run build. Abra dist/index.html e anote o nome do JS de entrada. Rode npm exec vite preview e visite o endereço informado. Em Network, abra DevTools antes de recarregar: selecione Doc para ver o HTML e depois JS para encontrar o mesmo arquivo de entrada. Abra uma aula e acompanhe as requisições adicionais.",
        "see": "Você consegue seguir a mesma referência no disco, no HTML e na requisição do navegador. Em Docker, o mesmo conteúdo estático é servido a partir do diretório indicado pelo COPY abaixo.",
        "path": "/performance",
        "file": "Dockerfile",
        "marker": "COPY --from=build",
        "angular": "Num projeto Angular, ng serve atende o desenvolvimento e ng build gera o resultado no diretório configurado. Para uma aplicação estática, a etapa seguinte também é publicar esses arquivos em uma hospedagem preparada para suas rotas.",
        "studyCase": {
          "question": "Rodei npm run build com sucesso. Meus clientes já veem a mudança?",
          "answer": "O sucesso informa que a máquina gerou a versão. Os clientes a recebem depois que a infraestrutura publica os arquivos ou passa a servir a imagem dessa versão.",
          "check": "Identifique no Dockerfile a linha que gera o build e a que copia a saída para o diretório do servidor web."
        },
        "questions": [
          {
            "question": "Quem executa React na primeira visita a esta SPA?",
            "answer": "O navegador baixa o JavaScript e o executa. Nginx responde às requisições pelos arquivos."
          },
          {
            "question": "Preciso manter npm run dev ativo depois do deploy?",
            "answer": "Neste modelo de produção o Nginx serve o build. Encerrar o Vite local só encerra a sessão de desenvolvimento."
          },
          {
            "question": "Por que testar a URL de uma rota e uma chamada de API separadamente?",
            "answer": "O roteamento da SPA precisa do HTML de entrada no acesso direto. Já a API precisa alcançar o serviço que devolve os dados."
          },
          {
            "question": "No painel Network, ver um único domínio significa que HTML, JS e API estão no mesmo servidor?",
            "answer": "Não necessariamente. Uma CDN pode encaminhar assets à origem estática e /api a outra origem configurada. Para explicar a arquitetura, sigo cada caminho até quem produz a resposta."
          }
        ],
        "diagram": {
          "title": "Da sua máquina à primeira visita",
          "src": "/guia/publicacao.svg",
          "alt": "Build no CI — O Vite escreve HTML, CSS e JS em dist/. Publicação — O pipeline envia esses arquivos à hospedagem. Visita — O navegador lê o HTML e solicita os assets"
        }
      },
      {
        "title": "Bundler",
        "why": "Bundler é o programa que lê os imports da aplicação, descobre quais arquivos dependem uns dos outros e organiza esse código em um ou mais arquivos de saída. Pense no laboratório de colaboração: você escreveu uma tela, mas ela precisa de React, do editor CodeMirror e de estilos. O bundler segue essas ligações para preparar o que o navegador vai carregar.",
        "act": "Na raiz, execute npm run build e npm exec vite preview. Abra o endereço do preview na aula de Bundler. Em Network, marque Disable cache, recarregue e filtre por JS. Observe os arquivos da primeira visita. Sem limpar o histórico, vá à aula de React Flow e clique em “Praticar nesta aula”. Procure CollaborationLab e veja quais requisições surgiram nesse momento.",
        "see": "Em dist/assets o código de colaboração já existe antes de você abrir a prática. Em Network você observa quando ele foi solicitado. O painel Sources ou a resposta da requisição permite distinguir o chunk executável de um pequeno módulo que o guia usa apenas para exibir texto de código-fonte.",
        "path": "/performance",
        "file": "src/labs.tsx",
        "marker": "const Collaboration =",
        "angular": "Angular CLI/esbuild executa a mesma categoria de transformação.",
        "id": "bundler",
        "studyCase": {
          "question": "Por que o navegador não precisa baixar tudo que existe em node_modules?",
          "answer": "O build começa nos pontos de entrada e segue os imports necessários à aplicação. Ferramentas usadas só para testar ou compilar normalmente ficam fora dos arquivos publicados. Bibliotecas importadas pelo código de produção podem aumentar o download. O tamanho relevante para a primeira visita é o dos recursos efetivamente solicitados pela página.",
          "check": "Gere o build e compare dist/assets com node_modules. Abra o build de produção e observe em Network quais arquivos o navegador realmente solicitou na entrada."
        },
        "questions": [
          {
            "question": "Como você explicaria o que é um bundler em uma entrevista?",
            "answer": "É a ferramenta de build que segue os imports do projeto e organiza os módulos e suas dependências em arquivos para o navegador. No nosso lab, por exemplo, o editor é preparado no build e seu código pode ser baixado quando a pessoa abre a prática de colaboração."
          },
          {
            "question": "Qual o ponto de partida para descobrir o que vai para o build?",
            "answer": "O bundler parte das entradas e percorre os imports para montar os arquivos que a aplicação precisa entregar."
          },
          {
            "question": "Depois do build tudo vira um único JavaScript?",
            "answer": "Não. Pode haver vários chunks JS, CSS, fontes e imagens. Lazy routes e manual chunks controlam como o navegador baixa o código."
          }
        ],
        "concepts": [
          {
            "term": "O que ele recebe e o que ele entrega?",
            "text": "Um módulo é um arquivo de código que pode importar ou exportar funções, componentes e outros valores. O build do lab começa pelo index.html, que aponta para a entrada da aplicação. A partir dela a ferramenta encontra um import, resolve onde está o arquivo ou pacote correspondente e repete o processo com os imports encontrados ali. Esse mapa é o grafo de dependências. Um pedaço de código gerado a partir dele é chamado de chunk. Um chunk pode conter código que você escreveu e código vindo de pacotes."
          },
          {
            "term": "Siga um import real: quem precisa do CodeMirror?",
            "text": "Em src/labs.tsx, o componente Collaboration aponta para o arquivo da tela por meio de import(). Dentro de CollaborationLab.tsx existe um import de EditorView, que vem do pacote @codemirror/view. Assim o build descobre que precisa preparar o código do editor. A dependência é definida no nível do módulo: como os três exercícios de colaboração estão no mesmo arquivo, mostrar apenas o grafo pode carregar também código de edição. Separar visualmente os exercícios não cria automaticamente três downloads independentes.",
            "tree": "src/labs.tsx\n  → import(\"./pages/CollaborationLab\")\n     → import { EditorView } from \"@codemirror/view\""
          },
          {
            "term": "O que acontece no build e o que acontece na visita?",
            "text": "Durante o build, os arquivos das aulas já são gerados em dist/assets. Durante a visita, o navegador começa pelo HTML e pelo código inicial. Quando React precisa renderizar Collaboration pela primeira vez, o import dinâmico permite solicitar o chunk preparado para essa tela. Um import estático participa das dependências necessárias ao módulo que o importou. Dependências compartilhadas podem ficar em arquivos separados: neste projeto, manualChunks em vite.config.ts agrupa parte do código React."
          },
          {
            "term": "Empacotar, verificar tipos, otimizar e publicar: em que etapa estou?",
            "text": "Ao rodar npm run build neste lab, tsc verifica os tipos. Em seguida, Vite coordena a transformação dos fontes e usa Rollup para o empacotamento de produção. Tree shaking pode retirar código que a análise identifica como dispensável; minificação reduz a representação do código que fica. O deploy vem depois e entrega a pasta gerada à hospedagem. “Build” é o processo mais amplo; o bundler resolve como organizar e ligar os módulos dentro dele."
          }
        ],
        "diagram": {
          "title": "Como os imports viram arquivos",
          "src": "/guia/bundler.svg",
          "alt": "Entrada — A rota importa CollaborationLab. Dependência — A tela importa o editor CodeMirror. Saída do build — O grafo de imports orienta os chunks JS e CSS"
        }
      },
      {
        "title": "Tree shaking",
        "why": "Elimina exports não utilizados em módulos ES. Funciona melhor com imports estáticos e bibliotecas sem efeitos colaterais indevidos.",
        "act": "Crie um export não usado, faça build e compare o bundle.",
        "see": "Um export sem uso e sem efeitos observáveis pode desaparecer do bundle de produção. Procure uma string exclusiva em dist/assets.",
        "path": "/performance",
        "file": "vite.config.ts",
        "marker": "rollupOptions:",
        "angular": "Build do Angular também elimina código não alcançável.",
        "id": "tree-shaking",
        "studyCase": {
          "question": "Se eu importar só uma função, o pacote inteiro desaparece do build?",
          "answer": "O bundler analisa os imports e exports e pode remover partes cujo resultado nunca é usado. Código que executa algo ao importar, como registrar um componente globalmente, pode precisar permanecer. A estrutura do pacote interfere no resultado. Por isso tamanho de dependência instalada e tamanho final entregue medem coisas diferentes.",
          "check": "Compare dois builds de produção, antes e depois de usar um export até então sem uso. Confira os arquivos emitidos e procure o comportamento adicionado."
        },
        "questions": [
          {
            "question": "Por que um import com efeitos colaterais pode permanecer no bundle?",
            "answer": "Executá-lo pode alterar o comportamento do programa mesmo que nenhum export seja lido, como ao registrar um recurso global."
          },
          {
            "question": "Tree shaking e minificação são a mesma coisa?",
            "answer": "Não. Tree shaking remove módulos/exportações não usados; minificação reduz a representação do código que permaneceu."
          }
        ],
        "concepts": [
          {
            "term": "Como o bundler decide o que pode sair?",
            "text": "Imagine um módulo de preços com duas funções exportadas. O checkout importa apenas calcularTotal. O bundler percorre os imports estáticos e pode remover aplicarDesconto quando nenhum ponto de entrada usa a função e sua remoção preserva o comportamento. O arquivo-fonte continua intacto. O que muda é o JavaScript gerado para publicação.",
            "tree": "// precos.ts\nexport const calcularTotal = (q: number, preco: number) => q * preco;\nexport const aplicarDesconto = (v: number) => v * 0.9;\n\n// checkout.ts\nimport { calcularTotal } from \"./precos\";\nconsole.log(calcularTotal(2, 15));"
          },
          {
            "term": "Por que um módulo sem export usado ainda pode ficar?",
            "text": "Uma instrução que roda no momento da importação pode alterar a página. Isso é um efeito colateral. Abra o import de CSS do React Flow: mesmo sem receber uma variável, ele pede que os estilos façam parte da tela. Marcar um pacote inteiro como livre de efeitos sem verificar esse caso pode fazer estilos desaparecerem.",
            "tree": "import \"@xyflow/react/dist/style.css\";"
          }
        ],
        "diagram": {
          "title": "Dois exports, um uso",
          "src": "/guia/tree-shaking.svg",
          "alt": "No fonte — precos.ts exporta calcularTotal e aplicarDesconto. No checkout — Só calcularTotal é importada. No build — aplicarDesconto pode ser eliminada"
        }
      },
      {
        "title": "Minificação",
        "why": "Remove espaços e reduz o código. Compressão gzip/Brotli é uma etapa diferente de transporte.",
        "act": "Compare tamanho normal e gzip exibidos pelo Vite.",
        "see": "O tamanho minificado mede o artefato. A estimativa gzip mede outra etapa.",
        "path": "/performance",
        "file": "package.json",
        "marker": "\"build\":",
        "angular": "ng build --configuration production aplica otimizações.",
        "id": "minificacao",
        "studyCase": {
          "question": "Como um arquivo menor pode continuar fazendo exatamente a mesma coisa?",
          "answer": "O minificador reescreve o JavaScript preservando seu comportamento observável. Pode encurtar nomes locais e retirar espaços e comentários. Na transferência, gzip ou Brotli podem reduzir ainda mais os bytes enviados. São etapas diferentes, e o navegador precisa interpretar o JavaScript depois de receber o arquivo.",
          "check": "Abra um JS de produção em Network, veja Response e compare o tamanho transferido com o tamanho do recurso. Confira Content-Encoding para saber se houve compressão HTTP."
        },
        "questions": [
          {
            "question": "Que diferença existe entre minificar e comprimir com Brotli?",
            "answer": "A minificação reescreve o código. Brotli comprime os bytes para a transferência e o navegador os descomprime."
          },
          {
            "question": "Como um arquivo menor pode continuar fazendo exatamente a mesma coisa?",
            "answer": "O minificador reescreve o JavaScript preservando seu comportamento observável. Pode encurtar nomes locais e retirar espaços e comentários. Na transferência, gzip ou Brotli podem reduzir ainda mais os bytes enviados. São etapas diferentes, e o navegador precisa interpretar o JavaScript depois de receber o arquivo."
          }
        ],
        "concepts": [
          {
            "term": "Como o código fica menor sem mudar o resultado?",
            "text": "A versão de produção pode remover espaços, usar nomes locais menores e simplificar expressões equivalentes. Imagine calcular o total de três unidades a dez reais. As duas versões abaixo devolvem 30. O formato exato varia com o minificador e suas opções.",
            "tree": "// Antes\nfunction total(quantidade, preco) {\n  return quantidade * preco;\n}\n// Uma saída possível\nfunction total(t,n){return t*n}"
          },
          {
            "term": "Como distinguir minificação de compressão no DevTools?",
            "text": "Execute o build, abra o preview e selecione um JS em Network. Em Response, observe o texto minificado; o botão de formatação do inspetor ajuda a lê-lo. Em Headers, Content-Encoding informa se houve compressão no transporte. Compare tamanho transferido e tamanho do recurso numa visita sem cache. Um JS já minificado também pode viajar comprimido se o servidor estiver configurado para isso.",
            "tree": "Fonte legível → minificação no build → arquivo JS\nServidor → compressão HTTP → navegador descomprime → executa JS"
          }
        ],
        "diagram": {
          "title": "O mesmo cálculo, menos caracteres",
          "src": "/guia/minificacao.svg",
          "alt": "Fonte — return quantidade * preco;. Minificado — return t*n. Resultado — 3 unidades × 10 reais = 30 reais nos dois casos"
        }
      },
      {
        "title": "Lazy loading",
        "why": "Divide o bundle em chunks e baixa uma rota apenas quando necessário. Reduz o JavaScript inicial, mas exige fallback e tratamento de erro ao carregar chunk.",
        "act": "Abra Network e navegue para Performance; identifique o chunk novo.",
        "see": "Na primeira visita, a tela carrega seu módulo. No dev, Vite serve módulos individuais; compare com npm run build e npm exec vite preview.",
        "path": "/performance",
        "file": "src/labs.tsx",
        "marker": "const PerformancePage",
        "angular": "loadComponent/loadChildren no Router.",
        "id": "lazy-loading",
        "studyCase": {
          "question": "O menu de relatórios deve baixar o editor inteiro assim que o usuário entra?",
          "answer": "Uma importação dinâmica permite gerar um arquivo separado para uma funcionalidade. O código que decide quando importar determina quando começa o download. Na primeira abertura pode haver espera, então a interface precisa mostrar um estado de carregamento. Separar demais também pode introduzir uma sequência de pequenas esperas.",
          "check": "Abra o build em uma nova sessão com Network gravando. Entre em uma rota carregada sob demanda e procure o novo JS. Volte e abra a rota outra vez."
        },
        "questions": [
          {
            "question": "O que o usuário vê enquanto um componente lazy está baixando?",
            "answer": "Em React, um limite de Suspense pode mostrar seu fallback enquanto aguarda o código do componente."
          },
          {
            "question": "O menu de relatórios deve baixar o editor inteiro assim que o usuário entra?",
            "answer": "Uma importação dinâmica permite gerar um arquivo separado para uma funcionalidade. O código que decide quando importar determina quando começa o download. Na primeira abertura pode haver espera, então a interface precisa mostrar um estado de carregamento. Separar demais também pode introduzir uma sequência de pequenas esperas."
          }
        ],
        "concepts": [
          {
            "term": "Quando o download da tela realmente começa?",
            "text": "O build prepara o chunk antes da publicação. React.lazy recebe uma função que chama import(); React a invoca quando tenta renderizar o componente pela primeira vez. Enquanto a promessa está pendente, o limite Suspense pode exibir o fallback. A demora depende de rede, cache e processamento. Em outras configurações, preload também pode antecipar o download.",
            "tree": "const Editor = lazy(() => import(\"./pages/CollaborationLab\"));\n// Dentro do componente, depois que a pessoa abre a prática:\n<Suspense fallback={<p>Carregando editor…</p>}>\n  {aberto && <Editor />}\n</Suspense>"
          },
          {
            "term": "Uma imagem também pode carregar sob demanda?",
            "text": "Sim. Aqui a decisão é do navegador: loading=\"lazy\" permite adiar uma imagem distante da área visível. Ele pode começar antes de ela aparecer. Reserve espaço com as dimensões para evitar que o conteúdo pule. Para uma imagem de destaque já visível ao abrir a página, adiar o download pode piorar o LCP.",
            "tree": "<img src=\"/performance-placeholder.svg\" width=\"640\" height=\"360\"\n     loading=\"lazy\" alt=\"Prévia do dashboard\" />"
          }
        ],
        "diagram": {
          "title": "Quando o editor é carregado?",
          "src": "/guia/lazy-loading.svg",
          "alt": "Build — O chunk do editor já existe em dist/assets. Primeira visita — O navegador abre a página inicial. Abrir editor — import() solicita o chunk se ainda necessário"
        }
      },
      {
        "title": "CDN e cache",
        "why": "CDN distribui assets geograficamente. Nomes com hash permitem Cache-Control longo e immutable; index.html usa cache curto para descobrir novos hashes.",
        "act": "Leia Cache-Control e explique por que JS e index têm políticas diferentes.",
        "see": "A configuração Nginx envia immutable em /assets/ e revalida o HTML. Vite local usa seus próprios headers.",
        "path": "/performance",
        "file": "nginx.conf",
        "marker": "location /assets/",
        "angular": "Deploy Angular usa CDN/Nginx/Front Door com a mesma estratégia.",
        "id": "cdn-e-cache",
        "studyCase": {
          "question": "Como publicar uma correção sem deixar usuários presos ao JavaScript antigo?",
          "answer": "Um JS cujo nome contém o hash do conteúdo pode ter cache longo. Alterar o conteúdo gera outro endereço. O HTML aponta para o arquivo novo, por isso sua política deve permitir revalidação. Uma CDN pode servir cópias próximas ao usuário. Em deploys, manter arquivos antigos por algum tempo protege quem já estava com a aplicação aberta.",
          "check": "Compare o nome do JS referenciado pelo HTML com o arquivo em dist/assets. No exemplo de configuração do servidor, encontre as políticas de HTML e de assets."
        },
        "questions": [
          {
            "question": "Como atualizar um arquivo publicado com cache longo?",
            "answer": "Publico o conteúdo novo com outro hash no nome e atualizo o HTML para referenciá-lo. O HTML precisa de uma política de revalidação adequada."
          },
          {
            "question": "Por que index.html não deve ter o mesmo cache longo dos assets?",
            "answer": "Porque ele aponta para os nomes dos chunks. Cache longo poderia manter a aplicação referenciando arquivos antigos depois do deploy."
          }
        ],
        "concepts": [
          {
            "term": "Quem responde quando alguém abre o site?",
            "text": "Primeiro o navegador verifica sua própria cópia de acordo com os cabeçalhos. Se precisar de rede, pede o arquivo à CDN. A CDN consulta seu cache e, quando necessário, a origem. São caches distintos. Duas pessoas têm caches de navegador separados e ainda podem receber o mesmo arquivo de uma borda da CDN.",
            "tree": "Navegador → borda da CDN → origem (por exemplo, S3)"
          },
          {
            "term": "O que muda no segundo deploy?",
            "text": "Imagine que o HTML antigo aponta para app-A.js. Publique app-B.js antes do HTML que o referencia. Use revalidação para o HTML e cache longo para assets identificados pelo conteúdo. no-cache permite armazenar, mas requer revalidação antes do reúso; um 304 permite reaproveitar o corpo já guardado. Conserve os assets antigos por um período para abas abertas. Confira os cabeçalhos na hospedagem com Nginx ou CDN; vite preview pode usar outra política.",
            "tree": "index.html      Cache-Control: no-cache\nassets/app-B.js Cache-Control: public, max-age=31536000, immutable"
          }
        ],
        "diagram": {
          "title": "Caminho de uma leitura",
          "src": "/guia/cdn-e-cache.svg",
          "alt": "Cache do navegador — Uma cópia fresca pode atender localmente. Borda da CDN — Se houver pedido, procura uma cópia válida. Origem — Fornece o arquivo quando a CDN precisar"
        }
      },
      {
        "title": "Web Vitals",
        "why": "LCP mede conteúdo principal, INP responsividade e CLS estabilidade visual. Use DevTools e métricas reais antes de otimizar.",
        "act": "Rode Lighthouse e relacione a imagem com dimensões ao CLS.",
        "see": "LCP mede quando aparece o maior conteúdo visível; INP mede latência de interação e CLS mede instabilidade de layout. A imagem reserva espaço antes de carregar.",
        "path": "/performance",
        "file": "src/pages/PerformancePage.tsx",
        "marker": "className=\"demo-image\"",
        "angular": "Medição no navegador é igual; framework não muda a métrica.",
        "id": "web-vitals",
        "studyCase": {
          "question": "A página abriu rápido, mas digitar nela trava. Qual problema devo investigar?",
          "answer": "LCP ajuda a medir quando o principal conteúdo aparece. INP mede a demora percebida entre uma interação e a próxima pintura. CLS mede deslocamentos inesperados. Uma lista grande pode prejudicar a interação, enquanto uma imagem sem espaço reservado pode deslocar os controles. Cada sintoma pede uma medição específica.",
          "check": "Grave uma interação no painel Performance. Procure tarefas longas durante a interação e confira se a imagem tem dimensões reservadas. Uma gravação local ajuda a investigar um caso individual."
        },
        "questions": [
          {
            "question": "Qual métrica investigar quando a página demora a reagir ao clique?",
            "answer": "INP descreve a latência das interações até a próxima pintura. Uma gravação no painel Performance ajuda a localizar o trabalho demorado."
          },
          {
            "question": "A página abriu rápido, mas digitar nela trava. Qual problema devo investigar?",
            "answer": "LCP ajuda a medir quando o principal conteúdo aparece. INP mede a demora percebida entre uma interação e a próxima pintura. CLS mede deslocamentos inesperados. Uma lista grande pode prejudicar a interação, enquanto uma imagem sem espaço reservado pode deslocar os controles. Cada sintoma pede uma medição específica."
          }
        ],
        "concepts": [
          {
            "term": "LCP · quando o conteúdo principal aparece?",
            "text": "Largest Contentful Paint mede quando o maior elemento de conteúdo elegível visível na janela é pintado. Imagine uma página cujo destaque é a foto de um produto. Abra Performance, grave a carga e identifique o elemento associado ao LCP. Se for a imagem, investigue quando ela foi descoberta, seu tamanho e o tempo de resposta. Use prioridade alta apenas quando a imagem realmente for crítica.",
            "tree": "<img src=\"/produto.webp\" width=\"800\" height=\"600\"\n     fetchpriority=\"high\" alt=\"Produto em destaque\" />"
          },
          {
            "term": "INP · quanto tempo leva para a tela reagir?",
            "text": "Interaction to Next Paint observa a latência de interações ao longo da visita. Ao digitar no filtro do lab, o navegador pode esperar a thread principal ficar livre, executar o handler e pintar a resposta. Grave a digitação em Performance e procure tarefas longas. Limitar a lista a 30 itens reduz os nós renderizados; neste exemplo o filter ainda percorre todos os registros.",
            "tree": "const visible = records.filter(matchesQuery).slice(0, 30);"
          },
          {
            "term": "CLS · por que o botão escapou do clique?",
            "text": "Cumulative Layout Shift mede a instabilidade visual causada por deslocamentos inesperados. Exemplo: a imagem chega depois do texto, ocupa espaço e empurra um botão para baixo. Informar largura e altura permite reservar a proporção desde o início. Use a trilha de layout shifts em Performance para encontrar o elemento deslocado e investigar o que o empurrou.",
            "tree": "<img src=\"/produto.webp\" width=\"800\" height=\"600\" alt=\"Produto\" />"
          },
          {
            "term": "Como interpretar os três números?",
            "text": "Os limites da faixa boa são referências para o percentil 75 das visitas reais, avaliando celular e desktop separadamente. Uma gravação local ajuda a reproduzir uma causa; sozinha não descreve a experiência de toda a base. CLS é uma pontuação sem unidade de tempo.",
            "tree": "LCP ≤ 2,5 segundos     INP ≤ 200 milissegundos     CLS ≤ 0,1"
          }
        ],
        "diagram": {
          "title": "Três sintomas observáveis",
          "src": "/guia/web-vitals.svg",
          "alt": "LCP · abertura — Quando a foto principal aparece?. INP · interação — Quando a tela reage ao toque?. CLS · estabilidade — O botão mudou de lugar inesperadamente?"
        }
      }
    ],
    "inspect": "Em Network, desative o cache, saia de Performance, recarregue e abra o lab. No preview de produção filtre por JS para identificar o chunk."
  },
  {
    "id": "architecture",
    "title": "Arquitetura e qualidade",
    "phase": "Entrega e engenharia",
    "goal": "Escolha uma mudança pequena e pergunte onde ela pertence, qual regra poderia quebrar e qual teste perceberia a falha. Use essas respostas para relacionar a organização das pastas às verificações automáticas.",
    "lessons": [
      {
        "title": "Feature-Sliced Design e fitness functions",
        "why": "Feature-Sliced Design (FSD) é uma convenção de arquitetura para organizar o código do frontend. Sim, ele propõe uma estrutura de pastas. Também define o que pertence a cada pasta e em que direção os módulos podem depender uns dos outros. Fitness function é outro conceito: uma verificação automatizada que mede se uma característica desejada da arquitetura continua sendo atendida.",
        "act": "Abra a prática. Inverta as camadas no primeiro simulador. Depois, no exemplo do rogue-skydogg-ui, compare dois imports reais e uma mudança hipotética. Veja o resultado, a configuração ESLint proposta e o comando para verificar os arquivos no CI.",
        "see": "O primeiro par é permitido; o segundo é bloqueado. O teste usa o mesmo predicado do simulador.",
        "path": "/architecture",
        "file": "src/lib/layers.ts",
        "marker": "function allowsImport",
        "angular": "Em Angular, comece pela área de negócio que mudou. Se a alteração afeta só pedidos, procure em pedidos/. Extraia um componente para shared quando houver um contrato reutilizável que dispense conhecer pedidos. A árvore desta aula é uma aplicação possível da orientação do framework.",
        "id": "feature-sliced-design-e-fitness-functions",
        "studyCase": {
          "question": "Como detectar que uma mudança criou dependência na direção errada?",
          "answer": "Suponha que um botão compartilhado importe a página de pedidos. Agora reutilizar o botão também leva junto uma dependência de negócio. Organizar por camadas deixa clara a direção permitida. Uma fitness function transforma essa decisão em uma verificação executável. Uma regra sobre dois nomes de camadas só fiscaliza os imports reais quando há uma etapa que os analisa.",
          "check": "Abra o teste de allowsImport, identifique um par permitido e um proibido e preveja o resultado ao inverter a direção."
        },
        "questions": [
          {
            "question": "Como tornar uma fronteira entre camadas verificável?",
            "answer": "Defino a direção permitida dos imports e automatizo a verificação para detectar dependências proibidas durante a integração."
          },
          {
            "question": "Como evitar uma pasta shared que vira depósito?",
            "answer": "Defino fronteiras e dependências permitidas. Algo entra em shared quando é reutilizável e não conhece uma regra de negócio específica."
          },
          {
            "question": "O que é uma fitness function?",
            "answer": "Uma verificação automatizada de uma regra arquitetural, como impedir import de uma camada proibida ou garantir limite de bundle."
          },
          {
            "question": "Que diferença existe entre um teste funcional e uma fitness function neste exemplo?",
            "answer": "Um teste funcional verifica se clicar em Cancelar envia o pedido correto. A fitness function verifica se o botão compartilhado ficou independente de pedidos. O fluxo pode funcionar para o usuário e a arquitetura ainda assim violar a regra."
          }
        ],
        "concepts": [
          {
            "term": "No Angular eu abro pedidos/. E no FSD, onde ficam o model e o service?",
            "text": "Imagine que você está programando a lista de pedidos. Os únicos consumidores do tipo Pedido e da função listarPedidos são os arquivos dessa página. Pode mantê-los juntos também no FSD. A pasta model guarda os tipos ou regras locais; api guarda o código que conversa com o backend. Os nomes abaixo mostram duas organizações possíveis para os mesmos três arquivos.",
            "tree": "Angular · uma área funcional\npedidos/\n  lista-pedidos.ts          componente\n  pedido.model.ts           tipo Pedido\n  pedidos.service.ts        lista os pedidos\n\nFSD · uma fatia na camada pages\npages/orders/\n  ui/OrdersPage.tsx         componente\n  model/pedido.ts           tipo Pedido\n  api/listarPedidos.ts      lista os pedidos"
          },
          {
            "term": "O que muda quando uma segunda tela também precisa disso?",
            "text": "Agora imagine que a lista e o detalhe precisam do mesmo tipo Pedido e ambos oferecem Cancelar. Em FSD, o tipo compartilhado pode passar para entities/order/model. A ação reutilizada pode virar features/cancel-order, com seu próprio botão em ui/ e a chamada que cancela no backend em api/. Cada tela importa as peças de que precisa. Decida pelo uso: uma função HTTP exclusiva da lista pode continuar junto da lista. O nome service, por si só, não determina a camada."
          },
          {
            "term": "Que outros modelos de pastas existem?",
            "text": "Compare onde você procuraria o cancelamento de um pedido em três projetos. Por tipo técnico, o botão pode estar em components/ e a chamada HTTP em services/. Por área funcional, comece em pedidos/ e encontre ali tela, serviço e testes relacionados. No FSD, comece pela responsabilidade: a ação pode ficar em features/cancel-order/ e a tela que a usa em pages/order-detail/. O nome da pasta expressa uma decisão sobre o que deve ficar junto."
          },
          {
            "term": "Qual é o padrão no Angular? E no React?",
            "text": "O guia de estilo do Angular recomenda agrupar por área funcional, como pedidos/ e clientes/, mantendo arquivos relacionados próximos. A equipe decide as subdivisões conforme o tamanho da aplicação. Não há exigência de criar pastas com os nomes features, entities e widgets. React também permite que a equipe escolha a organização. FSD é uma dessas escolhas."
          },
          {
            "term": "Fitness function é uma pasta do FSD?",
            "text": "É um teste de uma decisão arquitetural. Se decidimos que um botão genérico não deve depender de pedidos, uma ferramenta pode examinar os imports e reprovar uma mudança que introduza essa dependência. Essa ideia funciona tanto numa estrutura FSD quanto num projeto Angular organizado por áreas."
          },
          {
            "term": "Onde eu colocaria o cancelamento no FSD?",
            "text": "Leia features/cancel-order/ui de fora para dentro. A camada features diz que é uma ação do produto. A fatia (slice) cancel-order reúne o que pertence à ação de cancelar. O segmento ui contém a interface dessa ação; api contém a comunicação com o servidor. A página monta o fluxo, a entidade representa o pedido e o botão genérico pode servir a várias funcionalidades. Um widget faria sentido se surgisse um bloco maior reutilizado, como um painel de resumo do pedido.",
            "tree": "src/\n  app/                         configuração de rotas\n  pages/order-detail/          monta a tela do pedido\n  features/cancel-order/\n    ui/CancelOrderButton.tsx   pede confirmação\n    api/cancelOrder.ts         envia o cancelamento\n  entities/order/model/        tipo e estado do pedido\n  shared/ui/Button.tsx         botão genérico"
          },
          {
            "term": "Como leio a seta features → shared?",
            "text": "A seta parte de quem escreve o import e aponta para quem é importado. CancelOrderButton pode usar Button. Se Button importasse cancelOrder, até o botão de login dependeria de pedidos. A solução é o botão receber uma ação por propriedade; quem conhece o pedido fornece a ação de cancelar. Dentro da mesma fatia, ui pode usar api. Para compor duas funcionalidades independentes, a página pode importar ambas.",
            "tree": "// Dentro da funcionalidade de cancelamento\n<Button onClick={() => cancelar(pedido.id)}>Cancelar pedido</Button>"
          },
          {
            "term": "Como normalmente organizaria a mesma mudança em Angular?",
            "text": "O guia de estilo Angular recomenda organizar por área funcional. Uma possibilidade é começar por pedidos: quem trabalha nessa área encontra a rota, a página, o serviço e seus testes próximos. O componente de detalhe pode injetar PedidosApi para solicitar o cancelamento. O botão compartilhado recebe o texto e comunica o clique; a tela decide qual serviço chamar. Uma equipe pode adotar FSD também em Angular, mas usar Angular não exige reproduzir as camadas do FSD.",
            "tree": "src/app/\n  app.routes.ts\n  pedidos/\n    pedidos.routes.ts\n    detalhe-pedido/\n      detalhe-pedido.ts\n      detalhe-pedido.html\n      detalhe-pedido.spec.ts\n    pedidos-api.ts\n  shared/ui/botao/\n    botao.ts"
          },
          {
            "term": "Como transformo essa convenção em uma fitness function?",
            "text": "Expresse uma condição que possa passar ou falhar: “código de shared não pode importar pedidos”. No laboratório, allowsImport compara a posição de duas camadas conhecidas e o teste verifica os dois sentidos. Em um projeto Angular organizado pela árvore acima, uma regra de lint sobre dependências pode examinar imports reais de src/app/shared e falhar se o destino estiver em src/app/pedidos. Rodar essa verificação no CI dá feedback já no pull request, mesmo que o botão ainda funcione perfeitamente.",
            "tree": "allowsImport(\"features\", \"shared\")  // true\nallowsImport(\"shared\", \"features\")  // false"
          }
        ]
      },
      {
        "title": "Teste unitário · Bun e Angular com Jasmine e Karma",
        "why": "Um teste unitário exercita uma regra pequena com uma entrada conhecida e confere o resultado. Essa ideia é a mesma em React e Angular. O que muda nos dois projetos é a ferramenta usada para escrever o teste e o ambiente que o executa.",
        "act": "Com Bun instalado, rode bun test quality/layers.test.ts. Inverta uma expectativa e restaure o teste.",
        "see": "O terminal identifica o par de camadas que violou a expectativa.",
        "path": "/architecture",
        "file": "quality/layers.test.ts",
        "marker": "test(",
        "angular": "No Spotlight, procure test em package.json, o builder de test em angular.json e frameworks e browsers em karma.conf.js. Esse projeto usa Jasmine e Karma. Projetos novos do Angular CLI usam Vitest por padrão; confira sempre a configuração do projeto em que vai trabalhar.",
        "id": "teste-unitario",
        "studyCase": {
          "question": "O que ganho testando uma função que cabe em poucas linhas?",
          "answer": "Uma regra pequena pode ter efeito sobre dezenas de telas. O teste registra uma entrada, executa a regra e compara o retorno com a decisão esperada. Um caso permitido e outro proibido ajudam a detectar uma implementação que sempre devolve o mesmo valor. Uma função pura torna esses casos baratos de executar.",
          "check": "No teste indicado, altere temporariamente a regra para sempre permitir. Execute o teste e identifique qual requisito deixou de ser protegido."
        },
        "questions": [
          {
            "question": "Para que servem Jasmine e Karma no seu projeto Angular?",
            "answer": "Escrevo os casos e as expectativas com Jasmine. Quando rodo ng test, o CLI aciona Karma, que coordena a execução no Chrome e entrega os resultados. No teste de uma função pura, posso chamar a função diretamente."
          },
          {
            "question": "Por que testar um caso permitido e outro proibido?",
            "answer": "Uma função que sempre responde “permitido” passaria apenas no caso positivo. O contraexemplo verifica se a regra realmente distingue as situações."
          },
          {
            "question": "O que ganho testando uma função que cabe em poucas linhas?",
            "answer": "Uma regra pequena pode ter efeito sobre dezenas de telas. O teste registra uma entrada, executa a regra e compara o retorno com a decisão esperada. Um caso permitido e outro proibido ajudam a detectar uma implementação que sempre devolve o mesmo valor. Uma função pura torna esses casos baratos de executar."
          }
        ],
        "concepts": [
          {
            "term": "Bun · como funciona no laboratório?",
            "text": "O arquivo quality/layers.test.ts importa test e expect de bun:test. test dá nome ao caso. expect compara o resultado da função com o esperado. Ao rodar bun test quality/layers.test.ts, o próprio Bun executa o arquivo e relata as falhas no terminal. Esse exercício usa uma função TypeScript pura; o restante da suíte do lab usa Vitest."
          },
          {
            "term": "Jasmine · como escreveria a mesma regra no Angular?",
            "text": "Em uma suíte Jasmine, describe agrupa casos, it descreve um comportamento e expect verifica a expectativa. No exemplo, a primeira asserção protege a direção permitida; a segunda protege a direção proibida. Como allowsImport só recebe valores e devolve um booleano, o teste pode chamar a função diretamente. TestBed entraria se precisássemos, por exemplo, montar um componente com seu template ou resolver dependências do Angular.",
            "tree": "// layers.spec.ts, ao lado da implementação\nimport { allowsImport } from \"./layers\";\n\ndescribe(\"fronteiras de importação\", () => {\n  it(\"permite que features use shared e impede o inverso\", () => {\n    expect(allowsImport(\"features\", \"shared\")).toBe(true);\n    expect(allowsImport(\"shared\", \"features\")).toBe(false);\n  });\n});"
          },
          {
            "term": "Karma · o que acontece quando digito npm test no Spotlight?",
            "text": "No spotlight-ui-angular-17, package.json chama ng test. O Angular CLI lê o alvo test do angular.json, que seleciona o builder de Karma. Em karma.conf.js, o projeto indica Jasmine como framework e Chrome como navegador. Karma inicia o navegador configurado, carrega a suíte com o adaptador de Jasmine e reúne os resultados. Se a regra quebrar, a expectativa escrita com Jasmine falha e você vê o resultado no terminal.",
            "tree": "npm test → ng test → Karma inicia Chrome → Jasmine executa os casos → resultado no terminal"
          }
        ]
      },
      {
        "title": "Testing Library · componente",
        "why": "Testa comportamento próximo ao usuário usando role, label e texto, em vez de classes e detalhes internos.",
        "act": "Rode npm test. Altere temporariamente a legenda esperada no teste indicado.",
        "see": "A asserção falha quando o texto renderizado diverge do esperado.",
        "path": "/architecture",
        "file": "src/components/SectionLabel.test.tsx",
        "marker": "render(<",
        "angular": "Angular Testing Library e TestBed também permitem verificar o DOM.",
        "id": "testing-library",
        "studyCase": {
          "question": "Como testar o componente sem acoplar o teste à sua implementação?",
          "answer": "Pense em um botão de confirmação. O comportamento importante é conseguir encontrá-lo por nome, acioná-lo e ler o resultado. Consultas pelo papel e pelo nome aproximam o teste da experiência de uso. Para um rótulo simples como o do laboratório, verificar o texto renderizado já cobre o contrato daquele componente.",
          "check": "Abra o teste do rótulo e altere o texto esperado. Observe a mensagem de falha e o DOM apresentado. Depois explique que interação adicional testaria em um botão."
        },
        "questions": [
          {
            "question": "Como encontrar o botão Salvar em um teste de componente?",
            "answer": "Uso getByRole com papel button e nome acessível Salvar. Isso aproxima o teste da forma como a interface é reconhecida pelo usuário."
          },
          {
            "question": "Como testar o componente sem acoplar o teste à sua implementação?",
            "answer": "Pense em um botão de confirmação. O comportamento importante é conseguir encontrá-lo por nome, acioná-lo e ler o resultado. Consultas pelo papel e pelo nome aproximam o teste da experiência de uso. Para um rótulo simples como o do laboratório, verificar o texto renderizado já cobre o contrato daquele componente."
          }
        ]
      },
      {
        "title": "Playwright · jornada de navegação",
        "why": "Playwright é uma ferramenta de automação de navegadores. Você escreve um roteiro que abre a aplicação, interage com a tela e verifica o resultado. Pense no que faria manualmente antes de publicar: abrir Pedidos, filtrar os pagos, entrar no pedido 102 e atualizar a página para conferir se ele continua ali. Com Playwright Test, você salva esse roteiro em código e pode repeti-lo a cada mudança.",
        "act": "Abra o teste no trecho indicado. Antes de executá-lo, preveja o que deve aparecer depois de clicar em Somente pagos, recarregar o pedido 102 e voltar pelo histórico. Compare a previsão com as asserções e execute a jornada pelo comando acima.",
        "see": "O teste verifica o filtro na URL, a ausência do pedido 101, o detalhe do 102 após recarregar, o filtro após voltar e a mensagem de pedido inexistente.",
        "path": "/routing",
        "file": "e2e/study.spec.ts",
        "marker": "test(",
        "angular": "Em Angular, o mesmo roteiro pode abrir a aplicação servida pelo ng serve. No Spotlight, Jasmine descreve expectativas e Karma coordena a execução da suíte no Chrome. A diferença importante é o alcance: um teste de componente pode montar uma tela isolada com TestBed; neste roteiro, Playwright abre a aplicação pela URL e atravessa várias telas.",
        "id": "playwright",
        "studyCase": {
          "question": "Que falha pode escapar de um teste de componente e aparecer no navegador?",
          "answer": "Uma tela isolada pode renderizar corretamente mesmo quando o link do menu aponta para a aula errada. O Playwright abre um navegador e percorre a sequência real. Assim o teste observa a integração entre clique, URL, carregamento e conteúdo final. Esperar por um resultado visível torna o teste menos sensível à velocidade da máquina.",
          "check": "No teste de navegação indicado, siga a mesma sequência manualmente. Identifique qual asserção detectaria um link que abriu a página errada com HTTP 200."
        },
        "questions": [
          {
            "question": "Como explicaria Playwright com um exemplo?",
            "answer": "É uma ferramenta que controla o navegador para repetir uma jornada e verificar seu resultado. Posso abrir um pedido, recarregar a página e confirmar que o mesmo pedido continua visível. Isso protege a navegação que a pessoa realmente usa."
          },
          {
            "question": "Como esperar os resultados depois de clicar em Buscar?",
            "answer": "Aguardo uma condição observável, como a linha esperada ficar visível, usando uma asserção que o Playwright repete até o limite."
          },
          {
            "question": "O que um teste E2E deve cobrir?",
            "answer": "Fluxos críticos e integração real entre navegador, frontend e backend. Não tento testar cada variação de componente no E2E; isso fica nos testes de componente."
          }
        ],
        "concepts": [
          {
            "term": "Como leio um teste Playwright?",
            "text": "page representa uma aba do navegador. getByRole localiza um elemento pela função e pelo nome acessível. click e reload são ações. expect descreve o resultado que precisa ser observado para o teste passar. Este trecho do laboratório verifica uma promessa concreta do produto: depois de recarregar a URL do detalhe, o usuário continua vendo o pedido que escolheu.",
            "tree": "await page.getByRole(\"link\", { name: \"Pedido 102\" }).click();\nawait page.reload();\nawait expect(page.getByRole(\"heading\", { name: \"Pedido 102\" })).toBeVisible();"
          },
          {
            "term": "O que esse teste descobre que um teste unitário deixaria passar?",
            "text": "A função que filtra pedidos pode acertar todos os casos e o link do pedido ainda apontar para a URL errada. A jornada exercita filtro, link, roteador e tela de detalhes juntos. Neste teste os pedidos vêm de uma coleção local: passar comprova a navegação com esses dados. Para verificar também a integração com uma API real, essa API teria de participar da execução."
          },
          {
            "term": "E se a tela levar um pouco mais para aparecer?",
            "text": "Antes do clique, o Playwright verifica se consegue interagir com o elemento. Ao usar await expect(...).toBeVisible(), ele volta a verificar a condição até encontrá-la ou atingir o limite de espera. Assim o teste descreve o que precisa acontecer. Se falhar, veja qual passo falhou: link ausente, URL incorreta e título errado apontam para problemas diferentes."
          },
          {
            "term": "Como acompanhar um teste real no terminal?",
            "text": "Com o frontend ativo e Google Chrome instalado, execute na raiz do lab o comando abaixo. --grep escolhe apenas o roteiro de pedidos; --headed mostra o navegador. A configuração usa 5174 por padrão. A variável LAB_URL abaixo aponta para 5173: ajuste-a se seu localhost estiver em outra porta.",
            "tree": "LAB_URL=http://localhost:5173 npm run test:e2e -- --grep \"do guia à URL de um pedido\" --headed"
          }
        ]
      },
      {
        "title": "Biome, SonarQube e quality gate",
        "why": "Ferramenta rápida para formatter e lint de JavaScript/TypeScript. Ela automatiza estilo e encontra problemas simples antes do review; deve rodar localmente e como quality gate no CI. Plataforma de análise estática e qualidade que agrega bugs, vulnerabilidades, code smells, cobertura e duplicação. Não substitui testes; cria um sinal de risco para o pipeline bloquear regressões conforme um Quality Gate.",
        "act": "Exercício de CI: ordene typecheck, testes e build. Escreva uma condição que bloqueie um import proibido.",
        "see": "Diferencie formatter, teste de arquitetura e gate de métricas. Biome e SonarQube são estudados conceitualmente.",
        "path": "/architecture",
        "file": "package.json",
        "marker": "\"scripts\":",
        "angular": "O pipeline Angular também pode incluir lint, compilação e testes.",
        "id": "biome-sonarqube-e-quality-gate",
        "studyCase": {
          "question": "Como uma equipe decide automaticamente se uma alteração pode seguir para entrega?",
          "answer": "Biome pode apontar padrões no código e aplicar formatação durante o desenvolvimento. SonarQube analisa o projeto segundo regras e métricas configuradas. O quality gate é uma decisão sobre os resultados dessa análise. O pipeline precisa consumir essa decisão para bloquear uma entrega. Passar no gate cobre apenas os critérios configurados.",
          "check": "Escolha um requisito como cobertura de código novo. Explique separadamente quem produz a medição, quem compara com o limite e qual etapa deveria impedir a publicação."
        },
        "questions": [
          {
            "question": "Um quality gate reprovado já impede uma publicação?",
            "answer": "O pipeline precisa consultar o resultado e condicionar a publicação à aprovação."
          },
          {
            "question": "Como uma equipe decide automaticamente se uma alteração pode seguir para entrega?",
            "answer": "Biome pode apontar padrões no código e aplicar formatação durante o desenvolvimento. SonarQube analisa o projeto segundo regras e métricas configuradas. O quality gate é uma decisão sobre os resultados dessa análise. O pipeline precisa consumir essa decisão para bloquear uma entrega. Passar no gate cobre apenas os critérios configurados."
          }
        ]
      }
    ],
    "inspect": "Confira o par de camadas no simulador. Para testes e build, o resultado observável fica no terminal."
  },
  {
    "id": "angular",
    "title": "React versus Angular",
    "phase": "Síntese para entrevista",
    "goal": "Compare as duas abordagens usando o mesmo requisito de produto. Para cada decisão, identifique o recurso disponível, o que a equipe precisa escolher e quanto custaria manter essa escolha.",
    "lessons": [
      {
        "title": "React",
        "why": "Biblioteca focada na camada de UI. Em um SaaS ou dashboard, o time combina React Router, TanStack Query, React Hook Form, Zod e Zustand conforme o problema. Isso dá flexibilidade e exige decisões explícitas de arquitetura.",
        "act": "Abra o diálogo e identifique a biblioteca que gerencia o foco.",
        "see": "Você identifica a escolha de primitive e de estilo.",
        "path": "/design",
        "file": "src/pages/DesignLab.tsx",
        "marker": "function ReviewButton",
        "angular": "CDK e Material oferecem componentes e primitives.",
        "id": "react",
        "studyCase": {
          "question": "Em um portal com equipe React, quais decisões ainda precisam ser tomadas?",
          "answer": "React organiza a interface em componentes que recebem dados e descrevem o que mostrar. Em um portal de pedidos, isso resolve como compor tabela, filtros e detalhes. A equipe ainda escolhe como identificar a página pela URL, buscar dados, guardar cache e validar formulários. Essas escolhas têm custos de integração e manutenção.",
          "check": "Siga uma busca no lab e nomeie o responsável por renderizar o botão, guardar o resultado remoto e validar o dado recebido."
        },
        "questions": [
          {
            "question": "Por que a escolha de React deixa decisões para a equipe?",
            "answer": "React fornece a camada de componentes. Rotas, cache remoto e validação podem ser implementados por bibliotecas escolhidas para o projeto."
          },
          {
            "question": "React é framework?",
            "answer": "React é uma biblioteca de UI. Frameworks como Next.js adicionam roteamento, renderização e outras convenções ao ecossistema React."
          }
        ]
      },
      {
        "title": "Angular",
        "why": "Framework integrado com Router, HttpClient, Dependency Injection, Forms, CLI, RxJS e convenções oficiais. Em um sistema corporativo com muitos times, isso reduz escolhas diferentes e cria um caminho padronizado, embora aumente o acoplamento ao framework.",
        "act": "Envie o formulário vazio e identifique as bibliotecas usadas.",
        "see": "Compare o arranjo com Reactive Forms e Validators.",
        "path": "/forms",
        "file": "src/components/AgentForm.tsx",
        "marker": "useForm<",
        "angular": "Reactive Forms, Router e HttpClient vêm do ecossistema oficial.",
        "id": "angular",
        "studyCase": {
          "question": "Que vantagem prática um conjunto integrado de ferramentas pode trazer?",
          "answer": "Imagine três equipes mantendo módulos do mesmo sistema corporativo. Um padrão comum para rotas, formulários e serviços injetáveis facilita mudar de módulo sem reaprender cada convenção. Em troca, quem entra precisa aprender conceitos próprios do framework e a equipe precisa coordenar atualizações dessas peças.",
          "check": "Escolha uma tela com formulário e rota. Liste quais responsabilidades poderiam ficar no componente, no serviço e na configuração de rotas Angular."
        },
        "questions": [
          {
            "question": "O que a equipe ganha com Angular Router e Reactive Forms no mesmo framework?",
            "answer": "Convenções comuns para navegação e formulários facilitam compartilhar práticas entre equipes e módulos."
          },
          {
            "question": "Que vantagem prática um conjunto integrado de ferramentas pode trazer?",
            "answer": "Imagine três equipes mantendo módulos do mesmo sistema corporativo. Um padrão comum para rotas, formulários e serviços injetáveis facilita mudar de módulo sem reaprender cada convenção. Em troca, quem entra precisa aprender conceitos próprios do framework e a equipe precisa coordenar atualizações dessas peças."
          }
        ]
      },
      {
        "title": "hooks versus lifecycle",
        "why": "React hooks são funções para conectar estado e efeitos. Angular tem lifecycle hooks como ngOnInit/ngOnDestroy, além de services, RxJS e Signals; não é uma equivalência um-para-um.",
        "act": "Observe a montagem e a limpeza do timer.",
        "see": "Sair e voltar inicia uma nova montagem.",
        "path": "/hooks#useEffect",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function EffectExample",
        "angular": "ngOnInit e ngOnDestroy delimitam a vida da instância; useEffect pode ressincronizar conforme dependências.",
        "id": "hooks-versus-lifecycle",
        "studyCase": {
          "question": "Um useEffect com dependências corresponde a qual momento no Angular?",
          "answer": "Uma assinatura de estoque depende do depósito selecionado. Ela começa quando há um depósito, precisa trocar de origem quando o depósito muda e precisa terminar ao sair. Em React o efeito expressa essa sincronização com dependências e limpeza. No Angular inicialização, reação a entradas e destruição podem envolver mecanismos distintos, como ngOnChanges e DestroyRef.",
          "check": "Desenhe a sequência abrir A, trocar para B e sair. Marque em qual ponto abrir e encerrar cada assinatura nas duas implementações."
        },
        "questions": [
          {
            "question": "Por que useEffect com uma dependência vai além da inicialização?",
            "answer": "Ele sincroniza de novo quando a dependência muda e permite limpar o recurso anterior. Uma inicialização isolada cobre apenas a entrada do componente."
          },
          {
            "question": "Qual o equivalente de hooks no Angular?",
            "answer": "Não há cópia direta. Lifecycle hooks, services, RxJS e Signals resolvem partes diferentes do problema."
          }
        ]
      },
      {
        "title": "one-way versus two-way",
        "why": "React usa principalmente value + onChange. Angular pode separar [value] e (input) ou combinar ambos em [(ngModel)]. A questão sênior é manter uma fonte de verdade clara.",
        "act": "Edite o telefone e acompanhe o estado.",
        "see": "O valor desce e a edição retorna por um evento.",
        "path": "/bindings#two-way",
        "file": "src/pages/BindingLabPage.tsx",
        "marker": "function TwoWayExample",
        "angular": "[(ngModel)] reúne escrita e notificação.",
        "id": "one-way-versus-two-way",
        "studyCase": {
          "question": "O que acontece com o nome do cliente quando alguém digita no campo?",
          "answer": "Num input controlado React, o estado fornece o valor exibido e o handler pede a atualização do estado. No Angular a combinação de property binding e evento pode explicitar os mesmos dois caminhos. A sintaxe de two-way binding reúne leitura e escrita em uma expressão compatível, como ngModel em um campo.",
          "check": "No exemplo, localize a expressão que escreve o valor no campo e a que leva a edição de volta ao modelo. Imagine remover apenas esse segundo caminho."
        },
        "questions": [
          {
            "question": "Como expressar em React os dois caminhos de ngModel?",
            "answer": "value lê o estado para preencher o campo e onChange recebe a edição e chama o setter."
          },
          {
            "question": "O que acontece com o nome do cliente quando alguém digita no campo?",
            "answer": "Num input controlado React, o estado fornece o valor exibido e o handler pede a atualização do estado. No Angular a combinação de property binding e evento pode explicitar os mesmos dois caminhos. A sintaxe de two-way binding reúne leitura e escrita em uma expressão compatível, como ngModel em um campo."
          }
        ]
      },
      {
        "title": "Router",
        "why": "Angular já inclui Angular Router, guards, resolvers, lazy routes e navegação integrada. Em React, a biblioteca de UI não traz router; o time normalmente escolhe React Router ou Next.js e define proteção, lazy loading e convenções.",
        "act": "Filtre pedidos e recarregue.",
        "see": "O filtro permanece na URL.",
        "path": "/routing",
        "file": "src/pages/RoutingLab.tsx",
        "marker": "const list =",
        "angular": "ActivatedRoute e routerLink lidam com a URL.",
        "id": "router",
        "studyCase": {
          "question": "Quando o usuário cola uma URL de detalhes, quem descobre qual pedido abrir?",
          "answer": "O servidor de hospedagem precisa entregar a aplicação para aquela URL. Em seguida o roteador reconhece o caminho, extrai o parâmetro e seleciona a tela. TanStack Router e Angular Router oferecem mecanismos para associar carregamento e verificações à navegação. A API ainda precisa verificar se aquele usuário pode acessar aquele pedido.",
          "check": "Abra a rota de um pedido diretamente e atualize o navegador. Troque o identificador por um inexistente e observe qual etapa continua funcionando e qual precisa tratar o erro."
        },
        "questions": [
          {
            "question": "Qual responsabilidade é comum ao Angular Router e ao TanStack Router?",
            "answer": "Reconhecer uma URL e relacioná-la à tela correspondente, com parâmetros que identificam o recurso solicitado."
          },
          {
            "question": "Quando o usuário cola uma URL de detalhes, quem descobre qual pedido abrir?",
            "answer": "O servidor de hospedagem precisa entregar a aplicação para aquela URL. Em seguida o roteador reconhece o caminho, extrai o parâmetro e seleciona a tela. TanStack Router e Angular Router oferecem mecanismos para associar carregamento e verificações à navegação. A API ainda precisa verificar se aquele usuário pode acessar aquele pedido."
          }
        ]
      },
      {
        "title": "HTTP e APIs REST",
        "why": "Angular entrega HttpClient, interceptors, typed responses e integração com DI. React não inclui cliente HTTP: usamos fetch, Axios ou uma função própria, e para estado remoto escolhemos TanStack Query, que acrescenta cache, loading, retry, refetch e invalidação. Isso se relaciona diretamente às APIs REST exigidas pela vaga.",
        "act": "Leia o contrato de GET /api/agents.",
        "see": "O schema valida o JSON.",
        "path": "/agents",
        "file": "src/lib/api.ts",
        "marker": "async function request",
        "angular": "HttpClient pode usar interceptors.",
        "id": "http-e-apis-rest",
        "studyCase": {
          "question": "Por que tratar erros HTTP pode exigir código diferente ao migrar uma busca?",
          "answer": "Com fetch, uma resposta HTTP 404 normalmente resolve a Promise com um objeto Response. O chamador precisa verificar o status. No Angular, HttpClient normalmente entrega respostas HTTP malsucedidas no canal de erro do Observable. Nos dois casos a interface precisa decidir como apresentar ausência de dados, falha temporária e carregamento.",
          "check": "No cliente do exercício localize a verificação de status. Explique como a tela deveria reagir a um pedido inexistente e a uma conexão interrompida."
        },
        "questions": [
          {
            "question": "Um 404 sempre cai no catch de fetch?",
            "answer": "fetch normalmente resolve a Promise quando recebe uma resposta HTTP. O código deve conferir response.ok ou o status."
          },
          {
            "question": "Por que tratar erros HTTP pode exigir código diferente ao migrar uma busca?",
            "answer": "Com fetch, uma resposta HTTP 404 normalmente resolve a Promise com um objeto Response. O chamador precisa verificar o status. No Angular, HttpClient normalmente entrega respostas HTTP malsucedidas no canal de erro do Observable. Nos dois casos a interface precisa decidir como apresentar ausência de dados, falha temporária e carregamento."
          }
        ]
      },
      {
        "title": "Dependency Injection",
        "why": "Angular tem DI como parte central: services podem ser providos no root ou em uma árvore e injetados com constructor/inject. React não possui DI oficial; usamos props, Context, providers, hooks e bibliotecas de container quando necessário. Context resolve dependência da árvore, não substitui automaticamente uma arquitetura de services.",
        "act": "Alterne o valor fornecido pelo provider.",
        "see": "O intermediário não precisa encaminhar a prop.",
        "path": "/hooks#useContext",
        "file": "src/pages/HooksLabPage.tsx",
        "marker": "function ContextChild",
        "angular": "inject resolve serviços pelo provider.",
        "id": "dependency-injection",
        "studyCase": {
          "question": "Como testar uma tela de catálogo sem acessar o serviço real?",
          "answer": "Se o componente recebe a dependência que busca o catálogo, o teste pode fornecer uma implementação previsível. No Angular um provider associa um token à implementação e seu escopo determina quem compartilha a instância. Em React uma prop ou Context pode fornecer essa dependência. O ponto de decisão é quem cria e substitui o serviço.",
          "check": "Escolha uma dependência do laboratório. Descreva a menor interface que um teste teria de implementar para simular sucesso e erro."
        },
        "questions": [
          {
            "question": "Como testar uma tela sem chamar o serviço de produção?",
            "answer": "Forneço uma implementação de teste por um provider no Angular ou por uma dependência passada ao componente React."
          },
          {
            "question": "Como testar uma tela de catálogo sem acessar o serviço real?",
            "answer": "Se o componente recebe a dependência que busca o catálogo, o teste pode fornecer uma implementação previsível. No Angular um provider associa um token à implementação e seu escopo determina quem compartilha a instância. Em React uma prop ou Context pode fornecer essa dependência. O ponto de decisão é quem cria e substitui o serviço."
          }
        ]
      },
      {
        "title": "Forms e validação",
        "why": "Angular traz FormsModule, Reactive Forms, FormGroup, FormControl, Validators e valueChanges. React exige escolha: inputs controlados, React Hook Form e Zod. Para uma vaga React, explique por que React Hook Form reduz rerenders e por que Zod valida payloads em runtime; para Angular, compare com Reactive Forms.",
        "act": "Teste o tamanho mínimo do nome.",
        "see": "O erro desaparece no envio válido.",
        "path": "/forms",
        "file": "src/components/AgentForm.tsx",
        "marker": "const schema",
        "angular": "FormControl combina required e minLength.",
        "id": "forms-e-validacao",
        "studyCase": {
          "question": "Onde colocar a regra de um campo obrigatório e onde garantir a integridade do pedido?",
          "answer": "React Hook Form acompanha os campos e eventos de envio. Zod permite descrever e verificar o formato dos dados. Angular Reactive Forms representa os campos com controles e associa validadores a eles. Em ambas as abordagens a API também precisa validar o pedido, pois uma requisição pode chegar sem passar pelo formulário.",
          "check": "Envie o formulário incompleto, corrija um campo e observe a mensagem. Indique qual parte detecta o problema e qual parte decide quando mostrá-lo."
        },
        "questions": [
          {
            "question": "Qual o equivalente de um campo de Reactive Forms em um formulário React?",
            "answer": "Um FormControl concentra valor, estado e validação. Em React esses papéis podem ser implementados com estado e handlers ou coordenados por React Hook Form."
          },
          {
            "question": "Onde colocar a regra de um campo obrigatório e onde garantir a integridade do pedido?",
            "answer": "React Hook Form acompanha os campos e eventos de envio. Zod permite descrever e verificar o formato dos dados. Angular Reactive Forms representa os campos com controles e associa validadores a eles. Em ambas as abordagens a API também precisa validar o pedido, pois uma requisição pode chegar sem passar pelo formulário."
          }
        ]
      },
      {
        "title": "estado local e global",
        "why": "Angular oferece Signals, services e pode usar NgRx; React oferece useState/useReducer/Context e bibliotecas como Zustand ou Redux. A escolha depende do escopo: estado visual local não deve virar store global sem motivo.",
        "act": "Alterne o tema e mude de rota.",
        "see": "A preferência permanece durante a navegação.",
        "path": "/data",
        "file": "src/store/uiStore.ts",
        "marker": "export const useUIStore",
        "angular": "Um service com signals pode compartilhar tema.",
        "id": "estado-local-e-global",
        "studyCase": {
          "question": "Quem deve guardar um filtro usado em apenas uma tela?",
          "answer": "Se o filtro pertence à lista de pedidos, mantê-lo perto da lista torna claro quem pode alterá-lo. Se deve sobreviver à navegação ou ser compartilhado por um link, a URL pode ser um local melhor. Uma store compartilhada faz sentido quando várias partes precisam acompanhar e modificar o mesmo estado com um ciclo de vida comum.",
          "check": "Classifique texto ainda não enviado, filtro compartilhável e preferência de tema. Para cada um, indique quem lê o valor e por quanto tempo ele precisa existir."
        },
        "questions": [
          {
            "question": "Que pergunta ajuda a decidir onde guardar o estado?",
            "answer": "Quem precisa ler ou alterar o valor e por quanto tempo ele deve existir? Um rascunho de campo costuma pertencer ao formulário."
          },
          {
            "question": "Quem deve guardar um filtro usado em apenas uma tela?",
            "answer": "Se o filtro pertence à lista de pedidos, mantê-lo perto da lista torna claro quem pode alterá-lo. Se deve sobreviver à navegação ou ser compartilhado por um link, a URL pode ser um local melhor. Uma store compartilhada faz sentido quando várias partes precisam acompanhar e modificar o mesmo estado com um ciclo de vida comum."
          }
        ]
      },
      {
        "title": "estado de servidor e cache",
        "why": "Angular não entrega automaticamente uma solução equivalente ao TanStack Query; o time combina HttpClient com RxJS, shareReplay, Signals, NgRx ou NgRx Query. React também precisa de uma escolha externa e neste projeto usamos TanStack Query para queryKey, staleTime, mutation e invalidação.",
        "act": "Alterne café e chá.",
        "see": "A consulta recente pode ser reutilizada.",
        "path": "/data",
        "file": "src/pages/DataLab.tsx",
        "marker": "const stock =",
        "angular": "Um service pode coordenar cache ou integrar TanStack Query.",
        "id": "estado-de-servidor-e-cache",
        "studyCase": {
          "question": "Por que guardar o saldo numa store não resolve sozinho a atualização de estoque?",
          "answer": "O servidor é a autoridade sobre o saldo. Guardar o último número recebido resolve a leitura local, mas exige decidir quando buscá-lo outra vez, como separar produtos e o que fazer após um recebimento. Uma biblioteca de consultas oferece essas políticas. Em Angular, usar HttpClient e um serviço próprio ainda exige definir essas decisões.",
          "check": "Abra dois produtos em sequência. Identifique o que diferencia suas chaves e qual resultado deve ser atualizado quando apenas um recebe mercadoria."
        },
        "questions": [
          {
            "question": "Por que compartilhar o saldo em um serviço Angular ainda exige uma política de cache?",
            "answer": "O serviço guarda um valor, mas a equipe precisa definir chaves, validade e quando repetir ou invalidar a consulta."
          },
          {
            "question": "Por que guardar o saldo numa store não resolve sozinho a atualização de estoque?",
            "answer": "O servidor é a autoridade sobre o saldo. Guardar o último número recebido resolve a leitura local, mas exige decidir quando buscá-lo outra vez, como separar produtos e o que fazer após um recebimento. Uma biblioteca de consultas oferece essas políticas. Em Angular, usar HttpClient e um serviço próprio ainda exige definir essas decisões."
          }
        ]
      },
      {
        "title": "RxJS e streams",
        "why": "Angular integra RxJS ao ecossistema e usa Observable para HTTP, eventos, composição, retry e cancelamento com operadores. React pode usar Promises, hooks, SSE/WebSocket e bibliotecas específicas; para streams complexos pode adotar RxJS, mas isso não vem no React.",
        "act": "Execute um agente e observe a timeline.",
        "see": "O navegador recebe eventos parciais.",
        "path": "/agents",
        "file": "src/lib/api.ts",
        "marker": "export async function streamExecution",
        "angular": "Um Observable pode representar o stream e liberar seu transporte.",
        "id": "rxjs-e-streams",
        "studyCase": {
          "question": "Como impedir que uma busca antiga substitua o resultado da busca atual?",
          "answer": "Quem digita uma palavra pode disparar várias pesquisas. A resposta do primeiro texto pode chegar depois da última. Em RxJS, switchMap troca a assinatura ativa quando chega uma entrada nova. Com fetch em React é possível cancelar a requisição anterior e proteger a atualização da tela. Isso importa mesmo quando a rede é rápida em média.",
          "check": "Desenhe duas buscas com respostas em ordem invertida. Marque qual resultado deve aparecer e em que momento a busca anterior perde relevância."
        },
        "questions": [
          {
            "question": "Em uma busca por digitação, o que switchMap faz quando chega um novo termo?",
            "answer": "Cancela a assinatura interna anterior e passa a acompanhar a busca do termo mais recente."
          },
          {
            "question": "Como impedir que uma busca antiga substitua o resultado da busca atual?",
            "answer": "Quem digita uma palavra pode disparar várias pesquisas. A resposta do primeiro texto pode chegar depois da última. Em RxJS, switchMap troca a assinatura ativa quando chega uma entrada nova. Com fetch em React é possível cancelar a requisição anterior e proteger a atualização da tela. Isso importa mesmo quando a rede é rápida em média."
          }
        ]
      },
      {
        "title": "build e CLI",
        "why": "Angular CLI padroniza criação, build, testes, schematics e configurações do projeto. React não define uma CLI oficial única: Vite, Next.js, Remix ou outra ferramenta cuidam de bundler, code splitting, SSR e deploy. Na vaga, explique lazy loading, tree shaking, minificação e CI independentemente do framework.",
        "act": "Compare a primeira e a segunda visita ao lab.",
        "see": "A tela carrega seu módulo na primeira visita.",
        "path": "/performance",
        "file": "vite.config.ts",
        "marker": "rollupOptions:",
        "angular": "loadComponent separa código por rota.",
        "id": "build-e-cli",
        "studyCase": {
          "question": "Por que executar o servidor de desenvolvimento não basta para validar uma publicação?",
          "answer": "No desenvolvimento a prioridade é ver a mudança rapidamente. Em produção é preciso verificar as saídas otimizadas, os caminhos dos arquivos e o carregamento das rotas. Angular CLI organiza esses comandos para projetos Angular. Neste projeto os scripts coordenam a verificação TypeScript e o build do Vite.",
          "check": "Leia o script de build e abra a saída de produção. Investigue qual arquivo HTML aponta para o primeiro JS e quando outro chunk passa a ser necessário."
        },
        "questions": [
          {
            "question": "Por que conferir os arquivos de produção além de abrir a aplicação em desenvolvimento?",
            "answer": "O build usa otimizações e gera arquivos para a hospedagem. Caminhos de assets e carregamento sob demanda também precisam funcionar nessa saída."
          },
          {
            "question": "Por que executar o servidor de desenvolvimento não basta para validar uma publicação?",
            "answer": "No desenvolvimento a prioridade é ver a mudança rapidamente. Em produção é preciso verificar as saídas otimizadas, os caminhos dos arquivos e o carregamento das rotas. Angular CLI organiza esses comandos para projetos Angular. Neste projeto os scripts coordenam a verificação TypeScript e o build do Vite."
          }
        ]
      },
      {
        "title": "testes e qualidade",
        "why": "Angular oferece integração tradicional com TestBed e ferramentas do ecossistema; React costuma combinar Testing Library, Vitest/Jest e Playwright. Em ambos, o senior deve testar comportamento, contratos, acessibilidade e fluxos críticos, além de typecheck, lint e build no CI.",
        "act": "Leia as asserções na jornada de pedidos.",
        "see": "O teste descreve a jornada pelo resultado observado.",
        "path": "/routing",
        "file": "e2e/study.spec.ts",
        "marker": "test(",
        "angular": "TestBed monta o componente; Playwright cobre a jornada.",
        "id": "testes-e-qualidade",
        "studyCase": {
          "question": "Que camada de teste escolher para proteger uma regra, um formulário e uma navegação?",
          "answer": "O custo cresce conforme mais peças participam. Uma regra pura pode receber entradas diretamente. Um formulário pede interação com o DOM. Uma navegação completa pede o navegador com as rotas montadas. Angular permite montar componentes com TestBed e React com Testing Library. Playwright pode exercitar o fluxo de qualquer uma das aplicações.",
          "check": "Escolha uma falha realista em cada nível e diga qual seria a primeira asserção a falhar. Use os arquivos de teste do lab como referência."
        },
        "questions": [
          {
            "question": "Quando preferir um teste de navegador a um teste de componente?",
            "answer": "Quando o risco envolve a integração real entre telas, URL e navegação. Um teste isolado pode cobrir interações menores com custo mais baixo."
          },
          {
            "question": "Que camada de teste escolher para proteger uma regra, um formulário e uma navegação?",
            "answer": "O custo cresce conforme mais peças participam. Uma regra pura pode receber entradas diretamente. Um formulário pede interação com o DOM. Uma navegação completa pede o navegador com as rotas montadas. Angular permite montar componentes com TestBed e React com Testing Library. Playwright pode exercitar o fluxo de qualquer uma das aplicações."
          }
        ]
      },
      {
        "title": "componentes e design system",
        "why": "Angular possui bibliotecas como Angular Material e CDK, além de componentes standalone; React tem um ecossistema amplo como Radix, MUI e componentes próprios. A decisão deve considerar acessibilidade, tokens, composição, bundle e consistência visual.",
        "act": "Abra o diálogo com teclado.",
        "see": "O foco retorna ao gatilho.",
        "path": "/design",
        "file": "src/pages/DesignLab.tsx",
        "marker": "<Dialog.Root",
        "angular": "CDK fornece comportamento e Material também fornece aparência.",
        "id": "componentes-e-design-system",
        "studyCase": {
          "question": "O que faz um botão compartilhado valer mais do que copiar o mesmo CSS?",
          "answer": "Um componente de produto reúne aparência e contrato de uso. Por exemplo, o acionador de uma revisão precisa aceitar foco, clique e nome acessível além de cores e espaçamento. Um wrapper React ou um componente Angular precisa preservar essas capacidades ao encaminhar propriedades e eventos ao elemento interativo.",
          "check": "Abra o diálogo pelo teclado. Considere o que deixaria de funcionar se o componente compartilhado substituísse um button por uma div sem tratamento de teclado."
        },
        "questions": [
          {
            "question": "Que contrato um botão de design system deve preservar nas duas tecnologias?",
            "answer": "Nome acessível, foco, acionamento por teclado e estados como desabilitado precisam funcionar além da aparência."
          },
          {
            "question": "O que faz um botão compartilhado valer mais do que copiar o mesmo CSS?",
            "answer": "Um componente de produto reúne aparência e contrato de uso. Por exemplo, o acionador de uma revisão precisa aceitar foco, clique e nome acessível além de cores e espaçamento. Um wrapper React ou um componente Angular precisa preservar essas capacidades ao encaminhar propriedades e eventos ao elemento interativo."
          }
        ]
      },
      {
        "id": "organizacao-de-pastas",
        "title": "Organização de pastas em React e Angular",
        "why": "Imagine receber a tarefa “adicione um filtro de severidade à lista de alertas”. Uma boa organização ajuda a prever onde abrir a tela, onde mudar a consulta e onde testar o resultado. A árvore exata depende das convenções da equipe, das ferramentas e de quais partes costumam mudar juntas.",
        "concepts": [
          {
            "term": "React · uma estrutura possível para uma SPA com Vite",
            "text": "React permite escolher onde ficam os componentes. Nesta proposta, pages monta as telas das rotas, features/alerts reúne as peças que conhecem as regras de alertas, core/http concentra a comunicação HTTP comum e components/ui contém elementos visuais reutilizáveis. O teste da consulta fica ao lado da implementação. Em frameworks com roteamento por arquivos, como Next.js, os nomes e posições dos arquivos de rota também têm significado para o framework.",
            "tree": "src/\n├── main.tsx\n├── App.tsx\n├── pages/AlertsPage.tsx\n├── features/alerts/\n│   ├── AlertIncidentPanels.tsx\n│   ├── api.ts\n│   ├── api.test.ts\n│   └── types.ts\n├── core/http/api-client.ts\n└── components/ui/button.tsx"
          },
          {
            "term": "Angular · a mesma funcionalidade por área de produto",
            "text": "O guia de estilo do Angular recomenda agrupar arquivos por funcionalidade, manter arquivos relacionados próximos e colocar os testes junto ao código testado. Neste exemplo standalone, app.config.ts configura providers e app.routes.ts liga a URL à tela. Classe, template, estilo e teste da lista ficam juntos. O serviço que conhece o endpoint de alertas também pertence a alertas. Em um projeto Angular 17, você pode encontrar nomes como lista-alertas.component.ts e alertas.service.ts. Siga a convenção adotada no repositório.",
            "tree": "src/\n├── main.ts\n└── app/\n    ├── app.config.ts\n    ├── app.routes.ts\n    ├── alertas/\n    │   ├── lista-alertas.ts\n    │   ├── lista-alertas.html\n    │   ├── lista-alertas.css\n    │   ├── lista-alertas.spec.ts\n    │   └── alertas-api.ts\n    └── shared/ui/botao/"
          },
          {
            "term": "Como reconhecer isso nos seus projetos",
            "text": "O rogue-skydogg-ui já separa a tela em src/pages/AlertsPage.tsx, o acesso aos alertas em src/features/alerts/api.ts e o transporte em src/core/http/api-client.ts. No spotlight-ui-angular-17, abra src/app: app.routes.ts e app.config.ts convivem com pages, core, shared e uma pasta de funcionalidade chamada consultar-certificado. As equipes podem combinar convenções. Antes de criar uma pasta, procure uma funcionalidade parecida e siga o caminho usado nela."
          },
          {
            "term": "O que muda quando a vaga pede Feature-Sliced Design?",
            "text": "FSD acrescenta regras de dependência entre camadas. Em uma organização FSD, a página pode compor uma feature de reconhecer um alerta; essa feature pode usar o modelo da entidade alerta e um botão de shared/ui. Se o botão importar a feature para saber qual alerta reconhecer, ele deixa de ser independente. A presença de uma pasta features por si só não demonstra que o projeto segue FSD."
          }
        ],
        "act": "Decida onde colocar três mudanças: um cliente HTTP comum, uma regra de severidade exclusiva de alertas e um botão genérico. Depois abra o laboratório de arquitetura e experimente features → shared e shared → features.",
        "see": "No exemplo React, o transporte pertence a core/http, a regra a features/alerts e o botão a components/ui. Na proposta Angular, a regra continua em alertas e o botão em shared/ui. O transporte pode ser o HttpClient injetado no serviço. No simulador FSD, features → shared é permitido e a direção inversa é bloqueada.",
        "path": "/architecture",
        "file": "src/lib/layers.ts",
        "marker": "export const layers",
        "angular": "Uma pasta core ou shared é uma convenção. O escopo de um serviço depende de onde seu provider é registrado. Mover um arquivo para core não torna o serviço singleton.",
        "studyCase": {
          "question": "Onde colocar uma confirmação de cancelamento que só existe em pedidos?",
          "answer": "Comece pelo alcance da regra. A decisão de permitir cancelar pertence ao domínio de pedidos. Um diálogo genérico pode ficar na UI compartilhada, desde que não importe regras de pedidos. Separar por funcionalidade facilita encontrar mudanças relacionadas. As fronteiras e a direção dos imports importam mais do que repetir a mesma árvore em React e Angular.",
          "check": "Escolha a pasta para um botão genérico, para a regra de cancelamento e para a página que junta ambos. Desenhe as setas de importação."
        },
        "questions": [
          {
            "question": "Onde colocar uma regra exclusiva de cancelamento de pedidos?",
            "answer": "Na funcionalidade ou domínio de pedidos. Um diálogo genérico usado por ela pode permanecer compartilhado."
          },
          {
            "question": "Como você decide se um componente pertence a shared ou a uma funcionalidade?",
            "answer": "Começo pela responsabilidade e pelas dependências. Um botão que recebe texto, estado disabled e callback pode ser compartilhado. Um botão que verifica a severidade e reconhece um alerta conhece uma regra de negócio; deixo essa ação na funcionalidade e uso nela o botão compartilhado."
          }
        ]
      },
      {
        "title": "escolha tecnológica",
        "why": "Escolha depende de equipe, ecossistema, produto, SSR, acessibilidade, performance, manutenção e custo de migração; nenhum framework vence universalmente.",
        "act": "Escolha uma stack para um backoffice com várias equipes. Repita para um editor especializado.",
        "see": "Sua decisão cita equipe, manutenção e um custo concreto.",
        "path": "/design",
        "file": "src/pages/DesignLab.tsx",
        "marker": "function ReviewButton",
        "angular": "Convenções compartilhadas e experiência prévia da equipe afetam o custo.",
        "id": "escolha-tecnologica",
        "studyCase": {
          "question": "Se as duas opções entregam a tela, como justifico a escolha numa entrevista?",
          "answer": "Comece por uma restrição concreta. Uma empresa com muitos módulos Angular e uma biblioteca de componentes acessíveis já testada ganha com reutilização e conhecimento interno. Uma equipe React que precisa acrescentar um editor a um portal existente pode aproveitar seus componentes e integrar apenas as ferramentas necessárias. Compare custo de treinamento, suporte e integração antes de decidir.",
          "check": "Escolha um produto que você conhece. Formule uma recomendação em três frases com uma restrição, uma vantagem concreta e um custo que a equipe aceitaria."
        },
        "questions": [
          {
            "question": "Que dados levantar antes de recomendar Angular ou React?",
            "answer": "Experiência da equipe, componentes disponíveis, requisitos de integração e custos de manutenção e treinamento."
          },
          {
            "question": "Quando escolher Angular?",
            "answer": "Eu escolheria Angular quando estou construindo um sistema corporativo grande, com muitos times, formulários complexos, autenticação, permissões, workflows e manutenção prevista para muitos anos. Angular já oferece Router, HttpClient, Dependency Injection, Reactive Forms, Validators, Guards, interceptors, CLI, TypeScript e convenções oficiais. Isso reduz decisões diferentes entre equipes: todos tendem a organizar features, services, guards e componentes de maneira parecida. O trade-off é maior acoplamento ao framework e menos liberdade para escolher cada peça. Um backoffice com dezenas de desenvolvedores e processos padronizados é um cenário forte para Angular."
          },
          {
            "question": "Quando escolher React?",
            "answer": "Eu escolheria React quando o produto exige uma UI muito customizada, evolui rapidamente ou precisa combinar bibliotecas especializadas. React resolve principalmente a camada de UI, então posso escolher React Router, TanStack Query para estado remoto, React Hook Form + Zod para formulários, Zustand para estado visual e uma solução própria de streaming. Isso funciona bem em SaaS, dashboards e interfaces de agentes de IA. O trade-off é que a equipe precisa definir e manter as convenções; sem disciplina, cada parte do sistema pode escolher uma abordagem diferente. React oferece flexibilidade, mas transfere mais decisões para o time."
          },
          {
            "question": "Dê um exemplo concreto de decisão.",
            "answer": "Para um backoffice corporativo com 50 desenvolvedores, muitos formulários, permissões e workflows padronizados, eu tenderia a Angular para aproveitar convenções, DI, Forms, Router e tooling integrado. Para um dashboard SaaS ou uma interface de agente de IA com timeline, streaming e experiências visuais que mudam rapidamente, eu tenderia a React com TanStack Query, React Hook Form, Zod e SSE/WebSocket. Eu não decidiria apenas por preferência: avaliaria experiência da equipe, ecossistema existente, SSR, acessibilidade, performance, integração com design system, custo de contratação e manutenção."
          }
        ]
      }
    ],
    "inspect": "Os exercícios executam React. Compare a responsabilidade de cada peça com seu equivalente Angular."
  }
];
