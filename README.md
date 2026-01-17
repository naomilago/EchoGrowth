# EchoGrowth
### RAG para Análise de Feedback de Clientes

<br>

<img src='assets/EchoGrowth - Marketing Intelligence Copilot.png' />

<br>

Este repositório contém a implementação de um **sistema RAG (Retrieval-Augmented Generation)** para análise de feedbacks de clientes, com foco em **confiabilidade, rastreabilidade e suporte à tomada de decisão**.

O projeto simula um cenário real de aplicação de IA generativa em dados textuais não estruturados (reviews, NPS e tickets), priorizando **engenharia de sistemas**, **controle de qualidade** e **boas práticas de IA responsável**.

<br>

---

<br>

## Objetivo Técnico

- Construir um chatbot RAG capaz de responder perguntas analíticas sobre feedbacks de clientes
- Garantir que as respostas sejam baseadas exclusivamente no contexto recuperado
- Reduzir hallucinations por meio de controle de contexto, prompts restritivos e fallback explícito
- Estruturar o sistema de forma modular e extensível

<br>

---

<br>

## Escopo do Sistema

O sistema responde perguntas como:
- Quais são as principais dores relatadas pelos clientes?
- Quais fatores estão associados ao risco de churn?
- Quais oportunidades de melhoria aparecem nos feedbacks?

Cada resposta contém:
- Síntese objetiva do padrão identificado
- Evidências literais extraídas dos feedbacks
- Implicações práticas, quando suportadas pelo contexto

<br>

---

<br>

## Arquitetura

A arquitetura foi desenhada para separar claramente **recuperação, ranking e geração**, reduzindo acoplamento e facilitando avaliação.

<br>

<img src='assets/EchoGrowth - Architecture.png' />

<br>

### Princípios de Arquitetura

- **Separação de responsabilidades**
- **Rastreabilidade das respostas**
- **Facilidade de evolução**
- **Avaliação independente por estágio**

<br>

## Pipeline de Execução

1. **Query do usuário**
2. **Reescrita da query**
   - Conversão de pergunta em afirmação otimizada para busca vetorial
3. **Recuperação inicial**
   - Similaridade vetorial no AstraDB
4. **Reranking**
   - Reordenação dos trechos mais relevantes
5. **Seleção de contexto**
   - Top-k trechos com score acima do threshold
6. **Geração do rascunho (Passo 1)**
   - Extração factual baseada exclusivamente no contexto
7. **Refinamento da resposta (Passo 2)**
   - Melhoria de clareza e organização, sem alterar conteúdo factual

<br>

---

<br>

## Estratégia de Prompting

### Prompt do Sistema
Define papel, limites e responsabilidade do modelo:
- uso exclusivo do contexto
- proibição de inferências não suportadas
- citação obrigatória de evidências

### Prompt de Geração (Passo 1)
- Identifica padrões recorrentes
- Diferencia feedbacks positivos e negativos
- Produz resposta factual e rastreável

### Prompt de Revisão (Passo 2)
- Refina clareza e fluidez
- Não adiciona nem remove informação
- Preserva exatamente o significado original

### Prompt de Segurança
- Fallback explícito quando não há dados suficientes

<br>

---

<br>

## Preparação e Segmentação dos Dados

- Cada feedback é tratado como uma unidade semântica independente
- Metadados (segmento, churn risk, NPS, data) são preservados
- Chunks são mantidos pequenos para evitar mistura de temas
- IDs efêmeros são utilizados durante o reranking para controle interno

<br>

---

<br>

## Avaliação da Qualidade

A avaliação do sistema é orientada a critérios técnicos e de uso real.

<br>

### Critérios avaliados:

- **Faithfulness**
  - A resposta não introduz informações externas ao contexto
- **Answer Relevance**
  - A resposta aborda diretamente a intenção da pergunta
- **Context Precision**
  - Apenas trechos realmente relevantes são utilizados na geração

A arquitetura foi projetada para ser compatível com frameworks de avaliação automática (ex.: RAGAS), embora a avaliação neste projeto seja predominantemente qualitativa.

<br>

---

<br>

## Stack Tecnológica

- **Langflow** — prototipação e iteração do fluxo
- **LangChain** — orquestração do pipeline
- **AstraDB** — armazenamento vetorial
- **Cohere** — reranking semântico
- **LLMs open/free** — geração de texto
- **HMTL/CSS/JS** — interface de interação e comunicação com endpoint da API local

> OBS.: Considerando que se trata de um protótipo, pensando na produtização algumas tecnologias poderiam ser consideradas:
> - **Langsmith**: monitoramento e versionamento de fluxos
> - **Langwatch**: monitoramento de desempenho e segurança
> - **Modelos pagos (ex.: GPT-4, Claude 3)**: maior capacidade e contexto

<br>

---

<br>

## Limitações Conhecidas

- Dataset simulado
- Avaliação qualitativa manual
- Modelos gratuitos com limitações de contexto

Essas limitações foram decisões conscientes para manter o escopo focado em engenharia e confiabilidade.

<br>

---

<br>

## Possíveis Evoluções

- Avaliação automática com RAGAS
- Classificação de temas por clustering
- Análise temporal de feedbacks
- Arquitetura multi-agente (analista + crítico)
- Integração com dados reais de produção

---

## Autoria

**Naomi Lago**  
Data Scientist


**E-mail:** naomi.lago@icloud.com
<br>
**LinkedIn:** https://www.linkedin.com/in/naomilago/