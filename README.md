# Stitch Your Bag Journey

Crie uma aplicação web de Quiz Interativo de alta conversão, responsiva (mobile-first), para um treinamento digital de "Bolsas de Crochê", modelado no formato de funil de "Plano Personalizado".

### IDENTIDADE VISUAL & DESIGN
- Paleta de cores:
  - Fundo principal: Branco (#FFFFFF) e Rosa muito suave (#FDF4F6 / #F9EBEF)
  - Cor primária (títulos e destaques): Vinho/Bordô escuro (#4A192C e #6B233E)
  - Cor de ação (botões CTA): Verde vibrante de alta conversão (#16A34A com hover #15803D)
  - Texto secundário: Cinza escuro suave (#4B5563)
- Tipografia: Limpa e acolhedora (títulos elegantes serifados ou sans-serif bold, corpo em Inter/Plus Jakarta Sans).
- Estilo: Cards com cantos arredondados (rounded-2xl), sombras suaves, transições fluidas entre as telas e foco total na experiência mobile.
- Inclua uma barra de progresso discreta no topo durante as perguntas (ex: "Passo 1 de 6").

### FLUXO E ESTRUTURA DAS TELAS

#### 1. Tela Inicial (Gancho Rápido + Prova Social)
- Badge no topo: "PEÇAS FEITAS À MÃO QUE VIRARAM RENDA EXTRA EM 2026"
- Headline principal: "Descubra um jeito simples, relaxante e lucrativo de criar Bolsas de Crochê com acabamento profissional de casa — mesmo que nunca tenha feito uma peça antes."
- Subheadline: "Responda a 6 perguntas rápidas e vou montar um plano passo a passo de acordo com o seu tempo e objetivo, sem precisar investir muito no começo."
- Espaço para imagem principal (placeholder bonito/estilizado de bolsa de crochê artesanal).
- Botão CTA principal (verde, grande, pulsação sutil): "Quero montar meu plano personalizado"
- Logo abaixo do botão, uma seção de Prova Social ("Quem já começou está amando") com 3 cards de depoimentos curtos (com placeholders de avatar circular, nome, @arroba e relato curto focado em: 1) facilidade para iniciantes, 2) momento relaxante no tempo livre e 3) primeiras vendas rápidas).
- Repita o botão CTA verde no final da dobra: "Quero receber meu plano personalizado".

#### 2. Tela de Perguntas (1 pergunta por tela, avanço automático ao clicar)
Botão discreto de "Voltar" no canto superior esquerdo. Cada opção deve ser um card clicável grande com ícone ou emoji e efeito de hover/seleção em bordô.

- **Pergunta 1 (Diagnóstico):** "Qual é o seu nível hoje com crochê ou artesanato?"
  - A) Nunca fiz nada parecido, quero começar do zero absoluto
  - B) Já fiz alguns pontos básicos, mas nunca finalizei uma bolsa
  - C) Já faço crochê, mas quero melhorar o acabamento e vender mais
  - D) Só amo bolsas artesanais e quero aprender a fazer as minhas

- **Pergunta 2 (Desejo):** "O que mais te motiva a aprender a fazer bolsas de crochê agora?"
  - A) Ter uma renda extra trabalhando de casa no meu ritmo
  - B) Relaxar a mente e ter um hobby gostoso no tempo livre
  - C) Fazer bolsas exclusivas para mim e presentear quem eu amo
  - D) Juntar relaxamento + venda por encomenda

- **Pergunta 3 (Desejo Visual):** "Qual estilo de bolsa você mais gostaria de dominar primeiro?"
  - A) Bolsas práticas do dia a dia (tiracolo / transversal)
  - B) Bolsas estruturadas e elegantes para passeios ou festas
  - C) Bolsas amplas e versáteis (estilo tote / praia / rotina)
  - D) Quero variedade para testar o que vende mais rápido

- **Pergunta 4 (Objeção de Tempo):** "Quanto tempo livre por dia você consegue dedicar às suas peças?"
  - A) De 20 a 30 minutinhos por dia (enquanto descanso ou vejo TV)
  - B) Cerca de 1 hora por dia em dias alternados
  - C) Tenho mais tempo aos finais de semana
  - D) Meu tempo varia, preciso de um passo a passo fácil de retomar

- **Pergunta 5 (Objeção Técnica):** "Qual é o seu maior receio na hora de fazer uma bolsa de crochê?"
  - A) Achar os pontos difíceis ou me embolar no começo
  - B) A bolsa ficar torta, mole ou sem acabamento bonito
  - C) Não saber quais fios e materiais escolher
  - D) Não conseguir vender depois que estiver pronta

- **Pergunta 6 (Objeção Financeira):** "Como você prefere começar sua jornada nas bolsas de crochê?"
  - A) Começando simples e econômico, sem gastar muito de cara
  - B) Querendo o passo a passo completo com bônus para já lucrar mais rápido

#### 3. Tela de Carregamento / Análise (3 segundos)
- Animação circular ou barra de progresso em tom bordô/verde.
- Mensagens dinâmicas que mudam a cada 1 segundo:
  1. "Analisando seu nível e tempo disponível..."
  2. "Selecionando os modelos de bolsa ideais para o seu perfil..."
  3. "Finalizando seu plano personalizado!"

#### 4. Tela de Resultado Personalizado + Oferta
- Selo: "Seu Plano Personalizado Está Pronto!"
- Título dinâmico que usa as respostas da pessoa (ex: se ela escolheu renda extra, destaque "Foco em Renda Extra"; se escolheu hobby, destaque "Foco em Hobby e Terapia").
- Bloco de resumo visual em 3 cards curtos mostrando:
  - Seu Nível Atual (baseado na P1)
  - Ritmo Ideal (baseado na P4)
  - Estilo Recomendado (baseado na P3)
- Texto curto de conexão mostrando que ela vai superar exatamente o receio escolhido na Pergunta 5 com o método passo a passo.
- **Seção de Planos (fundo vinho escuro #4A192C):**
  - **Plano Básico:** "Acesso Essencial" — R$ 19,90 (lista simples com 3 itens + botão verde "Quero começar pelo básico" com link placeholder `#checkout-basico`).
  - **Plano Completo (DESTAQUE com selo "Mais Vendido / Recomendado" e borda dourada/verde):** "Formação Completa + 4 Bônus Exclusivos" — R$ 47,00 (lista completa com 6 itens incluindo acabamento profissional, lista de fornecedores/fios e guia de vendas + botão verde grande "Quero meu plano completo agora" com link placeholder `#checkout-completo`).
- **Selo de Garantia de 7 dias** em destaque logo abaixo dos planos.
- **Rodapé simples** com aviso legal padrão ("Os resultados podem variar de acordo com a dedicação e aplicação individual") e copyright.

### REQUISITOS TÉCNICOS
- Use React, Tailwind CSS e Lucide Icons.
- Armazene as respostas no estado (state) para personalizar a tela final de resultado.
- Não adicione menus de navegação, headers complexos ou distrações que tirem a pessoa do funil.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://stitch-your-bag-journey.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6e28edc8-ee9c-429d-905b-5f67e455edde).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
