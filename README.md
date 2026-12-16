# Tecelã — Fio a fio, tecendo as linhas da vida escolar

Versão 1.20 · Autor e idealizador: Márcio Willians Barreto de Andrade · marciowillians@gmail.com
Software livre: GNU GPL versão 3, com termos adicionais (arquivo `LICENSE`). Toda cópia deve manter visível o aviso “Tecelã — criada por Márcio Willians Barreto de Andrade”, e versões modificadas devem se identificar como diferentes da original e informar que o autor original não tem responsabilidade sobre as alterações. Bibliotecas e fontes: veja no app, em Ajuda → Créditos e licenças.

A Tecelã é um app em um único arquivo HTML, offline, para a professora ou o professor de classe Waldorf registrar anotações, observações do período, atas, vivências, perfis, o conselho de classe, o planejamento e o acompanhamento das crianças e das famílias, e tecer com esses fios o Boletim Descritivo de cada criança.

## Baixar e atualizar

A versão mais recente fica em <https://github.com/MarcioWillians/tecela/releases/latest>. Para atualizar: salve o seu arquivo (💾 Salvar), baixe o novo `Tecela.html` e substitua o antigo na mesma pasta, com o mesmo nome. Sugestões, problemas e pedidos: marciowillians@gmail.com. Não envie dados de crianças, seus ou da entidade, nem prints com nomes.

## Como usar

1. Abra `dist/Tecela.html` com dois cliques, em qualquer navegador atual. Funciona sem internet.
2. Na tela inicial, escolha: Continuar, Abrir um arquivo da Tecelã (`.tecela`), Novo, Novo a partir de boletins anteriores (`.docx`), Modelo de demonstração ou Computador de terceiros.
3. O que você digita é gravado sozinho neste navegador; use **💾 Salvar** (Ctrl+S) com frequência para gravar tudo no seu arquivo `.tecela`, a cópia que vale. De tempos em tempos (a Tecelã lembra a cada 5 dias), faça também a **🛟 cópia de segurança**, sempre com senha, e guarde-a fora do computador: pendrive, Google Drive, OneDrive ou o seu e-mail.
4. No celular Android, abra a Tecelã pelo endereço <https://marciowillians.github.io/tecela/Tecela.html>: aberto pelo gerenciador de arquivos (`content://`), o navegador não entrega à página o arquivo `.tecela` escolhido. No celular, o “Salvar” baixa uma cópia nova do arquivo.
5. Mantenha o `Tecela.html` sempre no mesmo lugar: o navegador associa os dados ao local do arquivo.

Para trocar material com colegas, use **Ajustes e arquivo → Partilha pedagógica**: o arquivo `.tecela-partilha` leva só planejamentos, repertório, modelos, comunicados, vivências e festas, sem dados de crianças, famílias, professoras ou da escola, e só acrescenta itens em quem recebe.

Fotos e documentos escaneados (a ata assinada, a caderneta, bilhetes) ficam em **A turma → Digitalizados**, em álbuns, ligados à criança, à ata, à vivência ou à reunião; as fotos são reduzidas sozinhas e o PDF vai até 3 MB. São, de longe, o que mais ocupa espaço no arquivo: a Tecelã mostra o peso ao incluir e em Ajustes → Armazenamento. Eles nunca entram na partilha.

A **busca** (no alto de todas as telas, ou Ctrl+K) mostra uma linha por lugar onde a palavra aparece, com o nome do lugar (“Boletim · Matemática”); ao tocar, o registro abre já no campo, com a seção destacada e o cursor logo depois da palavra.

As **faltas** ficam num só lugar, a **lista de frequência** (Dia a dia → Faltas), no formato da lista de papel da escola: todos os dias do mês, os dias sem aula sombreados, um toque por dia (• presente → F falta → J falta justificada), nomes fixos à esquerda e Total e % fixos à direita. Há também a **chamada do dia**, uma criança por linha com • P, F e J, que é como a tela abre no celular. Dela saem o boletim (assiduidade), o conselho, os perfis e os relatórios, e a lista do mês e o resumo do ano, para imprimir e assinar.

O **Calendário da escola** (Planejar → Calendário da escola) é o programa Calendário da Escola dentro da Tecelã, sem internet: o calendário da escola toda, com os segmentos (Infantil, Fundamental, Médio), montado a partir do que já está na Tecelã ou do zero, que passa a ser a base dos dias letivos da turma. Imprime a escola toda, um segmento ou cada um em folhas separadas, com ou sem os eventos da turma (ou só eles), e exporta e importa o arquivo `.json` do programa avulso.

**No celular** (Chrome no Android ou Safari no iPhone), a Tecelã usa um cabeçalho de uma linha (turma, busca e ⋯ com Salvar, Cópia, Desfazer, Ajuda e Sair) e uma barra de baixo com quatro atalhos (Painel, Faltas, Anotações e Boletins; trocáveis em Ajustes › Atalhos do celular) e o ✎ Anotar no meio. Os dois saem da frente ao rolar para baixo e voltam ao rolar para cima; as ações menos usadas de cada tela ficam em “Mais ações ⋯”, e o Calendário da escola ocupa a tela toda.

O **termo de uso** (dados, LGPD, contratos de trabalho, Partilha pedagógica e saída da escola) aparece resumido na tela inicial e completo na Biblioteca e em Ajustes; o texto está em `src/termo.js`.

O manual completo está dentro do app, em Ajuda.

## O que tem aqui

| Caminho | Conteúdo |
|---|---|
| `dist/Tecela.html` | O aplicativo completo, num único arquivo |
| `src/` | Código-fonte (HTML, CSS e JavaScript separados); em `src/calescola/`, o programa Calendário da Escola, que o `build.py` põe dentro do app |
| `vendor/` | Biblioteca docx 9.7.1 (MIT) e sua licença |
| `assets/` | Logotipos, ícone, prancha da identidade visual e os scripts que os geram |
| `ferramentas/` | Scripts que extraem as habilidades da BNCC e da Computação dos PDFs oficiais e o conteúdo programático de referência |
| `testes/` | Testes automáticos com Playwright |
| `build.py` | Monta `dist/Tecela.html` a partir de `src/` |
| `continuar.md` | Para quem vai mexer no código: regras, mapa do código e histórico de versões |
| `Tecelã — Especificação do projeto.docx` | Para quem quer entender o produto: decisões, módulos, dados, identidade visual e créditos |

## Para alterar

1. Edite os arquivos em `src/`. O código segue o estilo do Prettier (`.prettierrc.json`; os dados gerados por `ferramentas/` ficam de fora, em `.prettierignore`): rode `prettier --write "src/*.js" "testes/*.js"` antes de entregar.
2. Rode `python3 build.py`. Se o `esbuild` estiver instalado, o `build.py` tira espaços e comentários do JavaScript, e o HTML fica menor. Sem ele, ou com `python3 build.py --legivel`, o HTML sai legível, um pouco maior, e funciona igual. O `build.py` para com erro se algum marcador (`__LOGO_H__`, `__LOGO_V__`, `__LICENCA__`) não for substituído.
3. Rode todos os testes (precisam do Playwright): `node testes/rodar.js`. Ele roda um por um, mostra um resumo e sai com erro se algum falhar; `node testes/rodar.js v114 fluxo` roda só os que têm esses pedaços no nome, e `APP=caminho/Tecela.html node testes/rodar.js` testa outro arquivo. Os registros ficam em `testes/saida/logs/`.
   - `apoio.js`: apoio comum. Os testes esperam o app ficar quieto (temporizadores curtos, banco, criptografia, leitura de arquivos, imagens e fila de gravação) em vez de tempos fixos;
   - `dados/`: arquivos `.tecela` **fictícios** gerados a partir do modelo de demonstração: pela 1.13, com digitalizados de teste, sem senha e com a senha `senha-ficticia-2026`; pela 1.18 (`modelo-1.18-sem-senha.tecela`), com faltas datadas, uma justificada e a lista dos familiares numa pauta; pela 1.19 (`modelo-1.19-sem-senha.tecela`), com o calendário da escola de 2026 montado a partir da Tecelã;
   - `teste-demo.js`: percorre o modelo e gera DOCX e PDF;
   - `teste-fluxo.js`: primeiro uso, senha, arquivo, virada do ano;
   - `teste-varredura.js`: todas as telas no computador, no celular e no tablet com tema escuro;
   - `teste-partilha.js`: Partilha pedagógica (inclusive a classificação obrigatória de toda coleção e campo);
   - `teste-novidades.js` e `teste-v12.js` a `teste-v1171.js`: as funções de cada versão (no `teste-v12`, `DOCX=pasta` com boletins **fictícios** testa o importador). O `teste-v114.js` abre os arquivos de `dados/` e confere, registro por registro, que nada se perdeu (no banco do navegador e depois de recarregar). Ele também simula falhas do navegador no meio da gravação (ao abrir arquivo, ao ligar e ao desligar a senha), a página escondida no celular, o alerta de falha, o teclado, as janelas, as caixas de texto no celular e a biblioteca do Word sob demanda.
   - `teste-v115.js`: finalizar os boletins com faltas ou sem faltas (um e todos de uma vez; a frase sai, a impressão digital confere, turma sem seção das faltas).
   - `teste-v116.js`: termo de uso (resumo e aceite na tela inicial, uma vez por aparelho e de novo se o termo mudar; texto completo na Biblioteca e em Ajustes), “Encerrar o vínculo com a escola”, aviso na Partilha pedagógica.
   - `teste-v117.js`: pautas de reunião (comunicado, canhoto, “Seguir para a ata”, busca, partilha) e a atualização do banco da versão 6 para a 7 (coleção `pautas`) sem perder dados.
   - `teste-v1171.js`: pauta e ata sem subtipo (ao criar, ao editar e ao seguir para a ata).
   - `teste-v1172.js`: arquivo `.tecela` alterado fora da Tecelã (recusado ao abrir, sem e com senha; logotipo, cor e digitalizado retirados; nenhum script executa), o modelo e os arquivos da 1.13 continuam abrindo, registro excluído logo depois de digitar não volta, falha ao excluir mostra o alerta, partilha com série adulterada.
   - `teste-v118.js`: lista de frequência (• → F → J, teclado, dias sem aula, sigla da situação, registro, “na turma desde”, falta em dia que deixou de ser letivo, ano todo, ligação com o boletim), relatórios mensal e anual (PDF e Word), arquivo da 1.13 com faltas só por período (abre igual, coluna “sem data”) e arquivo da 1.18, Painel sem a chamada, familiares convidados na pauta e na ata, virada do ano (resultado gravado, sem repetir, correção, turma duplicada).
   - Os testes das versões 1.2, 1.8.1, 1.9 e 1.10 e o `teste-fluxo.js` foram ajustados na 1.18: a chamada do Painel e os totais digitados de faltas e de dias letivos saíram.
   - `teste-v119.js`: Calendário da escola (moldura e ponte; montar a partir da Tecelã com a mesma contagem, dia a dia, na regra simples e com Dias letivos definidos; segmento da turma; exceções da turma; Lista de frequência; agenda da turma; “+ Evento da escola”; impressão sem, com e só com os eventos da turma; cada segmento e os dois modelos numa impressão; Excel sem internet; exportar; importar juntando, substituindo e de outro ano; arquivo de outra pessoa conferido; ida e volta no `.tecela`; banco da versão 7 atualizado para a 8). O `teste-v16.js` e o `teste-v117.js` foram ajustados (o menu tem um item a mais; o banco está na versão 8).
   - `teste-v120.js`: uso no celular (360 × 640 em pé, 740 × 360 deitado) e o computador sem mudanças: cabeçalho de uma linha, barra com os quatro atalhos e o ✎ Anotar, cabeçalho e barra saindo ao rolar, avisos no alto, menu ⋯, busca, janelas como folha (e com o teclado aberto), “Mais ações ⋯” sem botões repetidos, chamada do dia (F, J e •, dia letivo anterior, sábado), grade do mês com os dias à vista, agenda em cartões, Calendário da escola em tela cheia com as abas sem sobreposição, atalhos trocados em Ajustes (e fora do arquivo `.tecela`).
   - Todo teste grava uma linha `ok …` ou `ERRO …` por verificação e sai com código 1 se algo falhar; é isso que o `rodar.js` conta.
4. Antes de entregar, confira que `node testes/rodar.js` termina com “Todos os testes passaram”. As pastas `testes/saida/` (gerada pelos testes) e `__pycache__/` não vão no zip do projeto.
