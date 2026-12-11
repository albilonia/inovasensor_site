---
titulo: "Como confirmar consulta no WhatsApp? Modelos prontos"
descricao: "Como confirmar consulta no WhatsApp: modelo da véspera e do dia, regra de modelo de utilidade da Meta e o que não escrever na mensagem."
categoria: recepcao-e-whatsapp
publicado: 2026-12-11
atualizado: 2026-12-11
palavraChave: "como confirmar consulta no WhatsApp"
resposta: "Envie duas mensagens: a véspera, pedindo confirmação, e no dia, com horário e local. Fora da janela de 24 horas, a Meta só permite modelo aprovado. Numa revisão Cochrane de 2013, o lembrete por SMS aumentou o comparecimento (risco relativo 1,14)."
faq:
  - p: "Quando mandar a confirmação de consulta pelo WhatsApp?"
    r: "Uma mensagem na véspera, pedindo confirmação, e outra no dia, com horário e local. São duas mensagens curtas. Troque o horário de envio uma vez e compare as respostas e as faltas antes e depois."
  - p: "A Meta permite mandar confirmação sem o paciente pedir?"
    r: "Pode, se a Meta aprovar o modelo como utilidade, a pessoa tiver aceitado receber mensagens da clínica e o texto tratar só da consulta dela, sem oferta."
  - p: "Posso citar o procedimento na mensagem de confirmação?"
    r: "Não. Dado de saúde é dado pessoal sensível pela LGPD (art. 5º, II). A mensagem fala em consulta, dia e horário, sem procedimento, diagnóstico ou resultado de exame."
  - p: "A IA confirma a consulta sozinha?"
    r: "A IA envia os modelos que a clínica aprovou e responde o que a diretriz liberar. Remarcação, exceção e qualquer dúvida clínica passam para a equipe."
fontes:
  - titulo: "Gurol-Urganci I, de Jongh T, Vodopivec-Jamsek V, Atun R, Car J. Mobile phone messaging reminders for attendance at healthcare appointments. Cochrane Database of Systematic Reviews, 2013"
    url: "https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments"
  - titulo: "Meta. Template categorization. WhatsApp Business Platform, documentação para desenvolvedores"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
  - titulo: "Meta. Service messages (janela de atendimento de 24 horas). WhatsApp Business Platform, documentação para desenvolvedores"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages"
  - titulo: "Meta. Pricing on the WhatsApp Business Platform. WhatsApp Business Platform, documentação para desenvolvedores, vigente desde 1º de outubro de 2026"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
  - titulo: "Brasil. Lei nº 13.709, de 14 de agosto de 2018 (LGPD), art. 5º. Planalto"
    url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
---

**Em resumo**

- Duas mensagens bastam: a véspera pede confirmação, e o dia confirma horário e local.
- Fora da janela de 24 horas, a Meta só permite modelo aprovado. O modelo precisa ser de utilidade, sem oferta.
- A mensagem não cita procedimento nem diagnóstico. Dado de saúde é dado pessoal sensível pela LGPD.

## O que a revisão Cochrane de 2013 mostra sobre lembrete por SMS?

A revisão estudou SMS e MMS, não o WhatsApp. Ela reuniu oito ensaios randomizados com 6.615 participantes. Em sete deles (5.841 participantes), o lembrete por mensagem de texto aumentou o comparecimento em relação a não enviar lembrete: risco relativo de 1,14 (intervalo de 95%: 1,03 a 1,26). As taxas médias da revisão foram 67,8% sem lembrete e 78,6% com lembrete por mensagem.

Na comparação com ligação telefônica, o comparecimento ficou parecido (risco relativo 0,99). Dois estudos relataram custo por comparecimento 55% e 65% menor que o da ligação. A qualidade da evidência é de moderada a baixa, e nenhum estudo relatou com detalhe a perda de privacidade. A revisão não testou o tamanho da mensagem nem o texto usado. Por isso, a clínica precisa medir o efeito no próprio caso, com a tabela do passo 6.

## Como escrever a mensagem da véspera?

Use um modelo cadastrado na Meta, com as variáveis entre chaves. Exemplo de texto:

> Olá, {{1}}. Sua consulta na {{2}} é amanhã, {{3}}, às {{4}}. Responda 1 para confirmar ou 2 para remarcar.

A resposta do paciente abre uma janela de 24 horas. Dentro dela, a clínica pode responder com texto livre, como "qual horário você prefere?". Isso é o que deixa a remarcação fluir sem um novo modelo.

## E a mensagem do dia?

O modelo do dia dá o horário e o local, e pede aviso caso a pessoa não possa vir:

> Olá, {{1}}. Sua consulta é hoje, às {{2}}, na {{3}}. Se não puder vir, responda aqui para liberarmos o horário.

O lembrete do dia serve a quem não viu a mensagem da véspera. Se a pessoa avisar que não vem, a vaga pode ser oferecida a quem está na lista de encaixe, e quem decide o encaixe é a equipe.

## Por que o modelo precisa ser de utilidade?

A Meta classifica cada modelo em marketing, utilidade ou autenticação. Para ser de utilidade, o modelo não pode ter caráter promocional e precisa tratar de algo específico do cliente, como uma consulta. A confirmação de consulta pode se enquadrar nessa regra, se o texto não trouxer oferta. A classificação final é da Meta, no cadastro de cada modelo.

Um modelo que mistura as duas coisas vira marketing. A documentação da Meta dá como exemplo de marketing a atualização de pedido com uma promoção junto. A Meta também pode reclassificar um modelo de utilidade como marketing, e o custo por mensagem muda com a categoria. A página de preços da Meta diz que a cobrança acontece quando a mensagem é entregue, e que a tarifa varia pela categoria e pelo país do destinatário. As tabelas vigentes, por moeda, ficam na mesma página.

## O que a janela de 24 horas muda?

A janela de 24 horas é o período que começa quando o paciente manda uma mensagem para a clínica e se renova a cada nova mensagem dele. Dentro dela, a clínica responde com texto livre. Depois, só modelo aprovado.

Exemplo, com horário inventado só para ilustrar: o paciente responde às 18h de segunda "posso trocar para quinta?". Até as 18h de terça, a clínica pode responder com texto livre. Depois disso, a troca de horário precisa começar por um modelo.

## O que não escrever na mensagem?

| Não escreva | Por quê |
|---|---|
| "Aproveite a promoção" ou qualquer oferta | Vira marketing, com outra categoria e outro custo. |
| Nome do procedimento ou do retorno | Revela procedimento de saúde: dado pessoal sensível (LGPD, art. 5º, II). |
| "Resultado do exame já está pronto" | Dado de saúde no WhatsApp. |
| "Se não confirmar, o horário é cancelado" | Pressiona o paciente. Modelo que ameaça não entra. |
| Preço de procedimento | Publicidade de procedimento segue as regras do conselho profissional (CFO ou CFM). Confira antes de escrever. |

## Como montar a confirmação em 6 passos?

1. Cadastre dois modelos na Meta, um da véspera e um do dia, com categoria de utilidade e sem oferta.
2. Espere a aprovação. Não envie modelo reprovado nem texto improvisado para quem está fora da janela.
3. Envie só para quem aceitou receber mensagens da clínica.
4. Na véspera, mande o modelo de confirmação. No dia, mande o de lembrete.
5. Trate as respostas dentro da janela de 24 horas: confirmação registrada, remarcação oferecida, dúvida para a equipe.
6. Meça o efeito com a tabela abaixo: uma linha por mês, com os três meses antes da mudança e os três meses depois.

| Mês | Agendamentos | Faltas | Confirmações | Taxa de faltas (faltas ÷ agendamentos × 100) |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

## Onde a IA entra na confirmação?

A IA da InovaSensor envia os modelos que a clínica aprovou, na véspera e no dia, e lê as respostas. O que a diretriz da clínica liberar, ela responde. Remarcação fora da regra, exceção e qualquer pergunta clínica passam para a equipe, que decide o encaixe.

A IA não promete que o paciente vai comparecer. A mensagem fala de horário e local, e a decisão sobre a agenda continua com a recepção.

Quer a conta da sua clínica com a agenda aberta? Marque o [Diagnóstico de 1 hora, gratuito](https://www.inovasensor.com.br/#avaliacao).

## Como medir se a confirmação funcionou?

Use a mesma conta do artigo sobre [custo da falta](/blog/quanto-custa-uma-falta-na-clinica): faltas divididas pelos agendamentos do mês, multiplicado por 100. Compare três meses antes da mudança com três meses depois. Um mês isolado engana.

Para fazer a conta com os seus números, use a [calculadora de faltas](https://www.inovasensor.com.br/#faltas).

Quer a conta da sua clínica com a agenda aberta? Marque o [Diagnóstico de 1 hora, gratuito](https://www.inovasensor.com.br/#avaliacao).
