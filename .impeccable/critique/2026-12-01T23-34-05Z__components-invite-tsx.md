---
target: convite
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:c:\\Users\\isaia\\OneDrive\\Área de Trabalho\\Nova pasta\\components\\Invite.tsx"
target_fingerprint: "sha256:ba21c684019d353c07aee1a860fe55da68c6ff4d04de547803b83d90a19ded54"
target_path: "c:\\Users\\isaia\\OneDrive\\Área de Trabalho\\Nova pasta\\components\\Invite.tsx"
timestamp: 2026-12-01T23-34-05Z
slug: components-invite-tsx
---
Method: dual-agent (A: acc43c29-79a7-42c8-acb4-db204828f822 · B: e7457172-54f6-47d3-87fa-8ba284590004)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | "Presença registrada" esvazia o formulário e some ao reabrir a página. |
| 2 | Match System / Real World | 2 | O hero promete culto e confraternização; o programa mostra solenidade e jantar. |
| 3 | User Control and Freedom | 2 | O varal não pausa, e a assinatura não tem desfazer. |
| 4 | Consistency and Standards | 2 | Três verbos para o mesmo ato: confirmar, confirme, assinar. |
| 5 | Error Prevention | 2 | Nome curto e duplicado são barrados; o jantar pode ser confirmado sem lugar visível. |
| 6 | Recognition Rather Than Recall | 2 | Data e 21h voltam no formulário; o lugar do jantar só existe no link do mapa. |
| 7 | Flexibility and Efficiency | n/a | Convite de um uso. Não há caminho de especialista a acelerar. |
| 8 | Aesthetic and Minimalist Design | 3 | Pouco chrome e fotos reais. A coluna das 21h está vazia de lugar. |
| 9 | Error Recovery | 3 | O erro de nome é claro e o texto digitado permanece. O campo não é marcado, e não há como retirar uma assinatura. |
| 10 | Help and Documentation | n/a | Uma rolagem só. A frase do jantar já diz o que fazer. |
| **Total** | | **18/32** | **Aceitável** |

## Design Specificity Verdict

**LLM assessment:** As fotos, a paleta e o varal são desta formatura. A estrutura é de convite genérico: nome em script, hero partido, faixa animada, programa em duas colunas, galeria e formulário. A frase "Com alegria e orgulho, convido você a celebrar este marco" caberia em outra cerimônia. O que é só desta noite — o jantar das 21h, único ato do convidado — chega sem lugar, enquanto a solenidade traz o Ginásio do ASBAC por extenso.

**Deterministic scan:** O detector de código saiu limpo: 0 achados em Invite, RsvpForm, Clothesline, MapPin, page, layout e confirmados. No navegador, a injeção de detect.js encontrou três coisas que o código estático não vê: um brilho radial em `.hero-copy`, a palavra "dia." sozinha no fim do parágrafo do hero, e o loop infinito `.line-track` (animação `line-pass`). Nenhum é falso positivo. Os destaques apareceram na aba de inspeção; um recarregar limpa, porque o servidor do overlay foi encerrado.

## Overall Impression

O retrato e o papel funcionam. O convidado ainda não consegue, numa leitura, saber onde é o jantar e se o nome chegou na anfitriã. Esse é o maior buraco.

## What's Working

- No desktop, "Beatriz", o título e o retrato de uniforme branco dividem a primeira tela. O creme sobre o espresso mede cerca de 9:1.
- No celular, "O dia" empilha 19h e 21h em numerais grandes, com o endereço do Ginásio do ASBAC legível.
- O varal (corda, prendedor, polaroide) e os fios de Nome e Sobrenome são o mesmo objeto de papel. O formulário não cai num card genérico.

## Priority Issues

### [P1] A frase "Presença registrada" promete um envio que esta página não faz
- **Why it matters:** Quem veio do WhatsApp encerra achando que o jantar está garantido. O nome fica só neste aparelho, o formulário esvazia, e ao reabrir parece que nada foi feito.
- **Fix:** Dizer que o nome ficou neste telefone e ainda não foi enviado à anfitriã. Ao reabrir, mostrar o nome salvo e permitir corrigir. A palavra "registrada" espera o envio de verdade, que fica no outro sistema.
- **Suggested command:** /impeccable harden

### [P1] O jantar das 21h não tem lugar na página
- **Why it matters:** A coluna da solenidade traz o Ginásio por extenso. A das 21h repete a regra da confirmação e um link "Localização do jantar" sem nome de venue. O botão do hero ainda pula essa seção.
- **Fix:** Escrever o lugar do jantar na coluna das 21h e de novo ao lado do formulário. O texto do link nomeia o venue. Se só existir o mapa, a coluna diz isso, em vez de repetir a regra do RSVP.
- **Suggested command:** /impeccable clarify

### [P1] O hero promete um culto que o programa não mostra
- **Why it matters:** "A cerimônia, o culto e a confraternização que fecham o dia" cria um terceiro compromisso. Quem lê com cuidado procura esse horário e não acha.
- **Fix:** A frase passa a nomear solenidade às 19h e jantar às 21h, os dois eventos que estão na página.
- **Suggested command:** /impeccable clarify

### [P2] O varal não se segura
- **Why it matters:** No celular o cartão atravessa sozinho em 46s. Não há pausa no toque. Com movimento reduzido, a animação some e o recorte esconde o resto da infância.
- **Fix:** Pausar ao pressionar. Com movimento reduzido, a faixa vira uma fileira que se arrasta.
- **Suggested command:** /impeccable animate

### [P2] A primeira tela do telefone não diz quando nem pede o jantar
- **Why it matters:** A foto ocupa a maior parte dos 844px. Data, 19h, 21h e "Confirmar presença no jantar" só entram depois do scroll. Os dois links de mapa têm cerca de 26px de altura.
- **Fix:** Na largura estreita, a primeira tela inclui data, horários e o botão. A área dos links chega a 44px.
- **Suggested command:** /impeccable adapt

## Persona Red Flags

**Jordan (primeiro convite):** Lê o parágrafo do hero e procura o culto. Em "O dia", a solenidade tem endereço e o jantar tem uma regra. "Assinar confirmação do jantar" soa como documento. Depois de "Presença registrada", o formulário volta em branco e o mesmo botão pede outra assinatura.

**Casey (celular, uma mão, WhatsApp):** A primeira tela é o rosto. Data e botão pedem scroll. O varal passa e não para no dedo. O único caminho para o lugar do jantar é um link baixo que sai da página. Se a conversa corta depois da assinatura, ao voltar o formulário está vazio.

**Sam (teclado e leitor de tela):** O fluxo principal é alcançável, com `lang="pt-BR"`, `aria-live` e alts. A segunda faixa do varal está escondida da tecnologia assistiva, o que é correto. O anel de foco em bege sobre o botão creme mede cerca de 1,5:1. O erro não marca o campo. O varal não tem controle de pausa.

## Minor Observations

- A turma herda a altura dos retratos; a faixa mais baixa escrita no CSS perde a especificidade.
- No celular, o perfil vira céu e bandeiras. O rosto fica pequeno no terço de baixo.
- A galeria da formatura não tem legenda visível.
- `--font-body` no botão não está definido; Source Sans aparece por herança.
- No desktop, o rótulo "Nome" começa acima de "Confirme seu nome".
- O aviso de erro permanece enquanto a pessoa corrige.
- "Formandos e convidados." é um fragmento. "Clubes Esportivos" quebra no meio no desktop.

## Questions to Consider

- Se o jantar é o único sim da noite, o que acontece quando o lugar das 21h é a primeira linha, e a foto passa a ilustrar esse fato?
- A assinatura é um livro de visitas da família ou um recibo para a anfitriã? As duas pedem finais diferentes, e a página faz as duas pela metade.
- O varal é a Beatriz antes da farda. Ele ainda cumpre isso se a pessoa não consegue parar numa foto?

## Cognitive load

4 falhas, carga alta. Falham foco único, hierarquia no celular, uma coisa de cada vez, e memória do lugar e do nome já salvo. Nenhum ponto de decisão mostra mais de 4 opções.
