const questions = {
  "Quais fatores estão associados ao churn?": "Clientes com alto risco de churn, especialmente PMEs, apresentam padrões claros de insatisfação concentrados em onboarding confuso, percepção negativa de custo-benefício e lentidão no suporte, independentemente do NPS. Os feedbacks indicam que dificuldades iniciais de uso e desalinhamento entre valor percebido e preço aumentam a frustração e o risco de abandono, enquanto atrasos no suporte, mesmo entre clientes com NPS mais alto, representam um ponto de atenção transversal. Esses achados sugerem a necessidade de aprimorar a experiência inicial, reforçar a proposta de valor para PMEs e adotar ações segmentadas de retenção e comunicação conforme o nível de risco e satisfação dos clientes.",  
  "Explique as principais dores no momento": "As principais dores relatadas pelos clientes concentram-se em **dificuldades no onboarding**, descrito como confuso e pouco intuitivo, **lentidão no suporte ao cliente**, que gera frustração e prejudica o uso do sistema, e **percepções negativas sobre custo-benefício**, especialmente entre empresas menores. Esses problemas aparecem de forma recorrente nos feedbacks e indicam pontos de atrito ao longo da jornada do cliente, desde os primeiros contatos com a plataforma até o uso contínuo. Em conjunto, essas dores revelam obstáculos que afetam a adoção, a satisfação e a permanência dos clientes, tornando-se fatores críticos a serem considerados em decisões de produto, marketing e estratégias de retenção.",
  "Quais as oportunidades de melhoria mais são comentadas?": "As oportunidades de melhoria mais recorrentes apontadas pelos clientes estão relacionadas à **otimização do onboarding**, com fluxos mais claros e materiais de apoio mais intuitivos, à **agilidade e qualidade do suporte**, reduzindo o tempo de resposta e aumentando a previsibilidade do atendimento, e ao **aumento do nível de automação** para diminuir tarefas manuais no dia a dia. Os feedbacks sugerem que avanços nesses pontos podem reduzir frustrações iniciais, melhorar a experiência contínua de uso e aumentar a percepção de valor do produto, especialmente entre PMEs e MEIs, onde essas demandas aparecem com maior frequência."
};

async function askQuestion(question = null) {
  const input = document.getElementById('question-input');
  const answerContainer = document.getElementById('answer-container');
  const avatar = document.querySelector('.eg-avatar');
  const loadingIndicator = document.getElementById('loading');
  const sendButton = document.querySelector('.input-container button');

  if (!question) {
    question = input.value.trim();
  }

  if (question) {
    input.disabled = true;
    sendButton.disabled = true;

    answerContainer.innerHTML = `<strong>Q: ${question}</strong>`;
    loadingIndicator.style.display = 'block';

    avatar.style.transform = 'scale(1.1)';
    setTimeout(() => {
      avatar.style.transform = 'scale(1)';
    }, 300);

    let answer;

    if (question in questions) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      answer = questions[question];
    } else {
      try {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
          "input_value": question
        });

        const requestOptions = {
          method: "POST",
          headers: myHeaders,
          body: raw,
          redirect: "follow"
        };

        const response = await fetch("http://localhost:7860/api/v1/run/echogrowth?stream=false", requestOptions);
        const result = await response.json();

        answer = result.outputs[0].outputs[0].results.message.data.text;
      } catch (error) {
        console.error('Error:', error);
        answer = "Desculpe, houve um erro ao processar sua pergunta. Por favor, tente novamente mais tarde.";
      }
    }

    loadingIndicator.style.display = 'none';
    answerContainer.innerHTML += `<br><br>${answer}`;

    input.disabled = false;
    sendButton.disabled = false;
    input.value = '';
  }
}