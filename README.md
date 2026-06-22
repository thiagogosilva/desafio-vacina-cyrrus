# Plataforma de Acompanhamento de Saúde Infantil - Módulo de Vacinação

Desafio técnico desenvolvido para a etapa de seleção de estágio da Cyrrus. A solução consiste em um aplicativo mobile e web responsivo focado em facilitar o acompanhamento do histórico vacinal infantil de forma clara e intuitiva.

## 🚀 Tecnologias Utilizadas
- **Ionic Framework** (v7)
- **Angular Framework**
- **TypeScript**
- **Sass (SCSS)** para estilização global e aplicação de paleta de cores personalizada

## 🛠️ Cenários Atendidos

1. **Cenário 1 (Vacinas Realizadas e Previstas):** Na tela de detalhes de cada criança, as vacinas já aplicadas e as previstas para a faixa etária são listadas com identificadores visuais semânticos de fácil leitura.
2. **Cenário 2 (Vacinas com Data Ultrapassada):** Utilização do status `OVERDUE` (Atrasada) com destaque em cor de alerta visual crítico (Laranja) para chamar a atenção imediata do responsável.
3. **Cenário 3 (Campanhas de Vacinação):** Inclusão de um componente de destaque na tela inicial que exibe campanhas ativas direcionadas ao público infantil relevante.
4. **Cenário 4 (Múltiplas Crianças):** Arquitetura estruturada para suportar múltiplos dependentes na mesma conta, permitindo que o responsável filtre e visualize o histórico individual de cada filho isoladamente, sem misturar informações.

## 🎨 Decisões de Design e UX
- **Paleta de Cores Obrigatória:** Integração total dos códigos `#ABC270` (Verde para vacinas aplicadas/em dia), `#FEC868` (Amarelo para pendências futuras no prazo), `#FDA769` (Laranja para atrasos críticos) e `#473C33` (Marrom escuro para elementos estruturais e tipografia de contraste).
- **Responsividade Nativa:** Interface planejada para se adaptar dinamicamente de telas mobile a desktops utilizando os componentes de Grid e utilitários do Ionic.

## 🏗️ Arquitetura e Boas Práticas
- **Programação Orientada a Objetos (POO):** Criação de modelos fortemente tipados (`Child`, `Vaccine`, `Campaign`) por meio de interfaces estruturadas.
- **Camada de Serviço (DataService):** Centralização e gerenciamento do estado dos dados através de um Service Angular dedicado, simulando de forma limpa a estrutura de coleções de um banco de dados NoSQL (como o Firestore), facilitando a futura integração real.
- **Componentização e Reutilização:** Divisão limpa de responsabilidades entre módulos, rotas e páginas.