# 📱 App de Logística de Obras

## 📋 Sobre o Projeto

Este é um aplicativo web completo de gerenciamento de obras e construção civil, desenvolvido com React, TypeScript e Tailwind CSS. O sistema permite que empresários e construtores gerenciem projetos de construção de forma eficiente, com controle de materiais, cronograma, custos, atrasos e colaboração com funcionários.

## ✨ Funcionalidades Principais

### 1. **Gestão de Obras**
- Cadastro de obras com informações detalhadas:
  - Nome do projeto
  - Área em metros quadrados (m²)
  - Tipo de projeto (Casa, Edifício ou Projeto Diferente)
  - Dias estimados para conclusão
- Cálculo automático de m² por dia
- Lista de todas as obras em andamento

### 2. **Cronograma Inteligente**
- Ordem automática de uso dos materiais baseada em fases da obra:
  - **Fase 1:** Fundação
  - **Fase 2:** Estrutura/Alvenaria
  - **Fase 3:** Cobertura/Infraestrutura
  - **Fase 4:** Acabamento
- Cada material tem um dia estimado de uso
- Alertas visuais para materiais que deveriam ter sido usados

### 3. **Cálculo de Materiais**
- Cálculo automático de materiais necessários baseado em:
  - Tipo de projeto
  - Área em metros quadrados
  - Dias estimados
- Quantidade e preços unitários
- Custo total calculado automaticamente

### 4. **Progresso Automático**
- Progresso combinado baseado em:
  - **60%** progresso de materiais instalados
  - **40%** progresso temporal (dias decorridos)
- Comparação visual entre progresso esperado e real
- Metros quadrados processados por dia

### 5. **Gestão de Materiais**
- Marcar materiais como "Comprado"
- Marcar materiais como "Instalado"
- Visualização de custos:
  - Custo total
  - Custo comprado
  - Custo instalado
  - Custo pendente

### 6. **Área dos Funcionários**
- Interface exclusiva para funcionários (visual em laranja)
- Solicitação de materiais extras:
  - Nome do material
  - Quantidade e unidade
  - Preço unitário
  - Nome do solicitante
- Histórico de todas as solicitações
- Status: Pendente, Aprovado ou Comprado

### 7. **Aprovação de Materiais Extras**
- Empresário pode aprovar/rejeitar solicitações
- Materiais aprovados somam ao custo total automaticamente
- Marcar materiais extras como comprados
- Visualização de impacto no orçamento

### 8. **Sistema de Atrasos** 🚨
- **Detecção automática** de materiais atrasados
- Registro de atrasos com 5 motivos:
  - 🚚 **Entrega Atrasada:** Fornecedor não entregou no prazo
  - 📦 **Falta de Material:** Material em falta no mercado
  - 🌧️ **Clima Desfavorável:** Chuva, vento ou clima impedindo trabalho
  - 👷 **Falta de Mão de Obra:** Equipe insuficiente
  - ❓ **Outro Motivo:** Outros problemas não categorizado

- **Informações do Atraso:**
  - Material afetado
  - Motivo do atraso
  - Descrição detalhada
  - Dias de atraso
  - Data de registro
  - Status (Ativo/Resolvido)

- **Alertas e Notificações:**
  - Badge de notificação com número de atrasos ativos
  - Alertas visuais para materiais que deveriam ter sido usados
  - Sugestão automática de motivo baseado no status do material

- **Impacto no Cronograma:**
  - Cálculo de dias totais de atraso
  - Nova previsão de conclusão da obra
  - Quantidade de materiais afetados

- **Estatísticas:**
  - Total de atrasos registrados
  - Atrasos resolvidos vs ativos
  - Contagem por motivo
  - Motivo principal de atrasos

### 9. **Gráficos e Visualizações**
- Gráfico de pizza com status dos materiais
- Cards com estatísticas importantes
- Barras de progresso detalhadas:
  - Progresso temporal
  - Materiais instalados
  - Materiais comprados
  - Custo executado

## 🗂️ Estrutura do Projeto

```
/src/app
├── components/          # Componentes reutilizáveis
├── pages/              # Páginas do aplicativo
│   ├── Home.tsx        # Lista de obras
│   ├── NewProject.tsx  # Criar nova obra
│   ├── ProjectDetails.tsx    # Detalhes da obra
│   ├── WorkerView.tsx  # Área dos funcionários
│   └── DelaysManagement.tsx  # Gestão de atrasos
├── types/              # Definições TypeScript
│   ├── project.ts      # Tipos do projeto
│   └── atraso.ts       # Tipos de atrasos
├── utils/              # Funções utilitárias
│   ├── progress.ts     # Cálculos de progresso
│   └── atrasos.ts      # Lógica de atrasos
├── data/               # Dados e configurações
│   └── materials.ts    # Base de materiais
├── routes.ts           # Configuração de rotas
└── App.tsx             # Componente principal
```

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 18+ instalado
- npm ou pnpm

### Passo 1: Instalar Dependências
```bash
npm install
# ou
pnpm install
```

### Passo 2: Executar em Desenvolvimento
```bash
npm run dev
# ou
pnpm dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Passo 3: Build para Produção
```bash
npm run build
# ou
pnpm build
```

## 📱 Como Usar o Aplicativo

### 1. Criar uma Nova Obra

1. Na tela inicial, clique em **"Nova Obra"**
2. Preencha:
   - Nome do projeto (ex: "Casa da Praia")
   - Área em m² (ex: 120)
   - Dias para conclusão (ex: 180)
   - Tipo de projeto (Casa, Edifício ou Projeto Diferente)
3. Clique em **"Criar Obra"**

O sistema calculará automaticamente:
- m² por dia
- Lista de materiais necessários
- Cronograma de uso dos materiais
- Custo total estimado

### 2. Gerenciar Materiais

Na tela de detalhes da obra:

**Aba Materiais:**
- Veja todos os materiais necessários
- Clique em **"Marcar Comprado"** ao adquirir o material
- Clique em **"Marcar Instalado"** ao utilizar o material
- Visualize custos em tempo real

**Aba Cronograma:**
- Veja a ordem de uso dos materiais
- Identifique em que dia cada material será necessário
- Acompanhe quais fases da obra estão em andamento
- Receba alertas de materiais atrasados

### 3. Solicitar Materiais Extras (Funcionários)

1. Na tela de detalhes, clique no ícone laranja 👥 **"Funcionários"**
2. Preencha:
   - Seu nome
   - Nome do material extra
   - Quantidade e unidade
   - Preço unitário
3. Clique em **"Enviar Solicitação"**

A solicitação ficará pendente até o empresário aprovar.

### 4. Aprovar Materiais Extras (Empresário)

1. Acesse a aba **"Extras"** na obra
2. Veja todas as solicitações pendentes
3. Clique em **"Aprovar"** para aceitar
4. Materiais aprovados somam ao custo automaticamente
5. Marque como **"Comprado"** após adquirir

### 5. Gerenciar Atrasos 🚨

**Acessar Gestão de Atrasos:**
1. Na tela de detalhes da obra, clique no ícone vermelho ⚠️
2. O badge mostra quantos materiais estão atrasados

**Registrar um Atraso:**
1. Clique no botão **+** (canto superior direito)
2. Selecione:
   - Material afetado
   - Motivo do atraso
   - Dias de atraso
   - Descrição detalhada
3. Clique em **"Registrar"**

**Atrasos Detectados Automaticamente:**
- O sistema detecta materiais que deveriam ter sido usados
- Sugere o motivo provável baseado no status
- Clique em "Registrar este atraso" para adicionar rapidamente

**Resolver um Atraso:**
1. Na lista de atrasos registrados
2. Clique em **"Marcar como Resolvido"**
3. O sistema atualiza automaticamente:
   - Estatísticas
   - Impacto no cronograma
   - Nova previsão de conclusão

**Visualizar Impacto:**
- **Dias de Atraso:** Total acumulado
- **Materiais Afetados:** Quantidade impactada
- **Nova Previsão:** Data estimada de conclusão atualizada
- **Estatísticas:** Análise por motivo de atraso

### 6. Acompanhar Progresso

**Progresso Automático:**
- O sistema calcula automaticamente baseado em:
  - Dias decorridos (40%)
  - Materiais instalados (60%)
- Atualização em tempo real
- Comparação visual entre progresso temporal e de materiais

**Gráficos:**
- Acesse a aba **"Gráficos"**
- Veja visualizações em pizza
- Analise estatísticas detalhadas
- Acompanhe dias restantes

## 🎨 Código de Cores

- **Azul** 🔵: Interface principal do empresário
- **Laranja** 🟠: Área dos funcionários
- **Vermelho** 🔴: Gestão de atrasos e alertas
- **Verde** 🟢: Materiais instalados/concluídos
- **Amarelo** 🟡: Materiais pendentes/alertas

## 🔧 Tecnologias Utilizadas

- **React 18.3**: Framework principal
- **TypeScript**: Tipagem estática
- **React Router 7**: Navegação entre páginas
- **Tailwind CSS 4**: Estilização
- **Recharts**: Gráficos e visualizações
- **Lucide React**: Ícones
- **Vite**: Build tool
- **localStorage**: Persistência de dados local

## 💾 Armazenamento de Dados

Os dados são armazenados localmente no navegador usando `localStorage`. Isso significa:
- ✅ Funciona offline
- ✅ Dados persistem entre sessões
- ✅ Privacidade garantida
- ⚠️ Dados são locais ao navegador (não sincronizam entre dispositivos)

## 📊 Fluxo de Trabalho Completo

```
1. Empresário cria obra
   ↓
2. Sistema calcula materiais e cronograma
   ↓
3. Funcionários solicitam materiais extras (se necessário)
   ↓
4. Empresário aprova materiais extras
   ↓
5. Materiais são comprados
   ↓
6. Materiais são instalados
   ↓
7. Sistema detecta atrasos automaticamente
   ↓
8. Empresário registra motivo do atraso
   ↓
9. Atraso é resolvido
   ↓
10. Progresso atualiza automaticamente
    ↓
11. Obra é concluída
```

## 🔐 Segurança

- Todos os dados ficam armazenados localmente
- Não há envio de informações para servidores externos
- Não coleta dados pessoais sensíveis
- Ideal para uso interno de construtoras

## 🌟 Principais Diferenciais

1. **Detecção Automática de Atrasos**: O sistema identifica materiais atrasados sem intervenção manual
2. **Progresso Inteligente**: Combina tempo e materiais para cálculo preciso
3. **Cronograma por Fases**: Organiza materiais pela sequência real de uso na obra
4. **Colaboração**: Funcionários podem solicitar materiais extras
5. **Gestão de Custos**: Tracking completo de gastos com materiais principais e extras
6. **Visual Intuitivo**: Interface mobile-first com código de cores

## 🎯 Casos de Uso

- **Construtoras pequenas e médias**: Gerenciar múltiplas obras simultaneamente
- **Pedreiros autônomos**: Controlar materiais e prazos
- **Engenheiros**: Acompanhar cronograma e custos
- **Mestres de obras**: Coordenar equipe e materiais

## 📈 Roadmap Futuro

- [ ] Exportar relatórios em PDF
- [ ] Integração com fornecedores
- [ ] Notificações push
- [ ] Modo offline completo
- [ ] Fotos do progresso da obra
- [ ] Chat entre empresário e funcionários
- [ ] Backup na nuvem
- [ ] App mobile nativo (React Native)

## 🤝 Contribuindo

Este é um projeto de código aberto. Contribuições são bem-vindas!

## 📄 Licença

Este projeto está sob licença MIT.

---

**Desenvolvido com ❤️ para facilitar a gestão de obras e construções**
