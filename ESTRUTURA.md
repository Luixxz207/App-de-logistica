# 🗂️ ESTRUTURA DE ARQUIVOS DO PROJETO

## 📋 Visão Geral

Este documento mostra a estrutura completa de arquivos e pastas do projeto, com descrição de cada item.

## 🌳 Árvore Completa

```
app-logistica-obras/
│
├── 📄 README.md                    # Documentação principal
├── 📄 INSTALACAO.md                # Guia de instalação
├── 📄 ARQUITETURA.md               # Documentação técnica
├── 📄 GUIA_ATRASOS.md              # Guia do sistema de atrasos
├── 📄 RESUMO_EXECUTIVO.md          # Resumo para empresários
├── 📄 EXEMPLOS.md                  # Exemplos práticos
├── 📄 INDEX.md                     # Índice da documentação
│
├── 📄 package.json                 # Dependências do projeto
├── 📄 package-lock.json            # Lock de versões (npm)
├── 📄 pnpm-lock.yaml              # Lock de versões (pnpm)
│
├── 📄 tsconfig.json                # Configuração TypeScript
├── 📄 vite.config.ts              # Configuração Vite
├── 📄 tailwind.config.js          # Configuração Tailwind (gerado)
│
├── 📂 node_modules/                # Bibliotecas instaladas (não editar)
│
├── 📂 public/                      # Arquivos públicos
│   ├── favicon.ico                # Ícone do site
│   └── vite.svg                   # Logo Vite
│
└── 📂 src/                         # Código fonte
    ├── 📄 main.tsx                # Ponto de entrada
    ├── 📄 vite-env.d.ts          # Tipos do Vite
    │
    ├── 📂 app/                     # Aplicação React
    │   │
    │   ├── 📄 App.tsx             # Componente principal
    │   ├── 📄 routes.ts           # Configuração de rotas
    │   │
    │   ├── 📂 pages/               # Páginas do aplicativo
    │   │   ├── 📄 Home.tsx        # Lista de obras
    │   │   ├── 📄 NewProject.tsx  # Criar nova obra
    │   │   ├── 📄 ProjectDetails.tsx    # Detalhes da obra
    │   │   ├── 📄 WorkerView.tsx  # Área dos funcionários
    │   │   └── 📄 DelaysManagement.tsx  # Gestão de atrasos
    │   │
    │   ├── 📂 components/          # Componentes reutilizáveis
    │   │   └── 📂 figma/
    │   │       └── 📄 ImageWithFallback.tsx  # (protegido)
    │   │
    │   ├── 📂 types/               # Definições TypeScript
    │   │   ├── 📄 project.ts      # Tipos do projeto
    │   │   └── 📄 atraso.ts       # Tipos de atrasos
    │   │
    │   ├── 📂 utils/               # Funções utilitárias
    │   │   ├── 📄 progress.ts     # Cálculos de progresso
    │   │   └── 📄 atrasos.ts      # Lógica de atrasos
    │   │
    │   └── 📂 data/                # Dados e configurações
    │       └── 📄 materials.ts    # Base de materiais
    │
    └── 📂 styles/                  # Estilos CSS
        ├── 📄 main.css            # CSS principal
        ├── 📄 theme.css           # Tema personalizado
        └── 📄 fonts.css           # Importações de fontes
```

## 📁 Descrição Detalhada por Pasta

### 🗂️ Raiz do Projeto (`/`)

| Arquivo | Tipo | Descrição | Pode Editar? |
|---------|------|-----------|--------------|
| README.md | Docs | Documentação principal | ✅ Sim |
| INSTALACAO.md | Docs | Guia de instalação | ✅ Sim |
| ARQUITETURA.md | Docs | Documentação técnica | ✅ Sim |
| GUIA_ATRASOS.md | Docs | Guia de atrasos | ✅ Sim |
| RESUMO_EXECUTIVO.md | Docs | Resumo executivo | ✅ Sim |
| EXEMPLOS.md | Docs | Exemplos práticos | ✅ Sim |
| INDEX.md | Docs | Índice de navegação | ✅ Sim |
| package.json | Config | Dependências do projeto | ⚠️ Cuidado |
| tsconfig.json | Config | Config TypeScript | ⚠️ Cuidado |
| vite.config.ts | Config | Config Vite | ⚠️ Cuidado |
| node_modules/ | Sistema | Bibliotecas (gerado) | ❌ Não |

### 📂 src/app/pages/ (Páginas)

| Arquivo | Linhas | Descrição | Funcionalidade |
|---------|--------|-----------|----------------|
| Home.tsx | ~120 | Página inicial | Lista todas as obras |
| NewProject.tsx | ~200 | Criar obra | Formulário de criação |
| ProjectDetails.tsx | ~600 | Detalhes | Gestão completa da obra |
| WorkerView.tsx | ~300 | Funcionários | Solicitação de materiais |
| DelaysManagement.tsx | ~400 | Atrasos | Gestão de atrasos |

### 📂 src/app/types/ (Tipos)

| Arquivo | Descrição | Interfaces Principais |
|---------|-----------|----------------------|
| project.ts | Tipos do projeto | Project, Material, MaterialExtra |
| atraso.ts | Tipos de atrasos | MotivoAtraso, RegistroAtraso |

### 📂 src/app/utils/ (Utilitários)

| Arquivo | Funções Principais | Uso |
|---------|-------------------|-----|
| progress.ts | calcularProgressoAutomatico() | Cálculo de progresso |
| | calcularDiasDecorridos() | Dias desde início |
| | calcularCustoTotal() | Soma de custos |
| atrasos.ts | detectarMateriaisAtrasados() | Detecção automática |
| | calcularImpactoAtrasos() | Impacto no cronograma |
| | gerarEstatisticasAtrasos() | Estatísticas |

### 📂 src/app/data/ (Dados)

| Arquivo | Descrição | Conteúdo |
|---------|-----------|----------|
| materials.ts | Base de materiais | Materiais por tipo de obra |
| | calcularMateriais() | Função de cálculo |

## 🔐 Arquivos Protegidos (NÃO EDITAR)

### Arquivos do Sistema:
- ❌ `node_modules/` - Bibliotecas instaladas
- ❌ `package-lock.json` - Lock do npm
- ❌ `pnpm-lock.yaml` - Lock do pnpm

### Arquivos Especiais:
- ❌ `src/app/components/figma/ImageWithFallback.tsx` - Componente do sistema

## ✅ Arquivos que Você Pode/Deve Editar

### Para Customização:

#### 🎨 Estilos:
```
src/styles/
├── ✅ theme.css       # Cores, fontes, temas
├── ✅ main.css        # Estilos globais
└── ✅ fonts.css       # Fontes personalizadas
```

#### 📊 Dados:
```
src/app/data/
└── ✅ materials.ts    # Adicionar materiais, mudar preços
```

#### 🎯 Funcionalidades:
```
src/app/pages/
├── ✅ Home.tsx              # Customizar lista
├── ✅ NewProject.tsx        # Mudar formulário
├── ✅ ProjectDetails.tsx    # Adicionar features
├── ✅ WorkerView.tsx        # Customizar área funcionários
└── ✅ DelaysManagement.tsx  # Adicionar motivos de atraso
```

## 📊 Estatísticas do Código

### Por Tipo de Arquivo:

```
TypeScript (.tsx, .ts): 85%
CSS (.css):            10%
Config (.json, .js):    3%
Documentação (.md):     2%
```

### Linhas de Código:

```
src/app/pages/             ~1620 linhas
src/app/utils/              ~150 linhas
src/app/data/               ~150 linhas
src/app/types/               ~70 linhas
src/app/components/          ~50 linhas
src/app/ (outros)            ~50 linhas
src/styles/                  ~100 linhas
─────────────────────────────────────
TOTAL:                     ~2190 linhas
```

### Por Funcionalidade:

```
Interface (UI):           45%
Lógica de Negócio:       30%
Tipos e Definições:      10%
Utilitários:              8%
Estilos:                  5%
Configuração:             2%
```

## 🗺️ Mapa de Dependências

### Fluxo de Importações:

```
main.tsx
  └─> App.tsx
       └─> routes.ts
            ├─> pages/Home.tsx
            │    ├─> types/project.ts
            │    └─> utils/progress.ts
            │
            ├─> pages/NewProject.tsx
            │    ├─> types/project.ts
            │    └─> data/materials.ts
            │
            ├─> pages/ProjectDetails.tsx
            │    ├─> types/project.ts
            │    ├─> utils/atrasos.ts
            │    └─> recharts (biblioteca)
            │
            ├─> pages/WorkerView.tsx
            │    └─> types/project.ts
            │
            └─> pages/DelaysManagement.tsx
                 ├─> types/project.ts
                 ├─> types/atraso.ts
                 └─> utils/atrasos.ts
```

## 📦 Arquivos Gerados (Build)

Quando você roda `npm run build`, gera:

```
dist/
├── index.html           # HTML principal
├── assets/
│   ├── index-[hash].js  # JavaScript compilado
│   └── index-[hash].css # CSS compilado
└── vite.svg            # Assets copiados
```

**⚠️ Nunca edite arquivos em `dist/` - são gerados automaticamente!**

## 🔍 Como Encontrar Algo

### "Onde está a lógica de..."

**Cálculo de materiais?**
→ `src/app/data/materials.ts`

**Detecção de atrasos?**
→ `src/app/utils/atrasos.ts`

**Cálculo de progresso?**
→ `src/app/utils/progress.ts`

**Interface da obra?**
→ `src/app/pages/ProjectDetails.tsx`

**Lista de obras?**
→ `src/app/pages/Home.tsx`

**Área de funcionários?**
→ `src/app/pages/WorkerView.tsx`

### "Onde mudo..."

**Cores do app?**
→ `src/styles/theme.css`

**Preços de materiais?**
→ `src/app/data/materials.ts`

**Tipos de projeto?**
→ `src/app/types/project.ts` (definição)
→ `src/app/pages/NewProject.tsx` (interface)

**Motivos de atraso?**
→ `src/app/types/atraso.ts`

**Rotas do app?**
→ `src/app/routes.ts`

## 💡 Boas Práticas

### ✅ O Que Fazer:

1. **Criar novos componentes em:**
   ```
   src/app/components/
   └── NomeComponente.tsx
   ```

2. **Adicionar utilitários em:**
   ```
   src/app/utils/
   └── nome-util.ts
   ```

3. **Definir tipos em:**
   ```
   src/app/types/
   └── nome-tipo.ts
   ```

4. **Estilos globais em:**
   ```
   src/styles/
   └── custom.css
   ```

### ❌ O Que Evitar:

1. ❌ Não editar `node_modules/`
2. ❌ Não editar arquivos `.lock`
3. ❌ Não criar arquivos na raiz desnecessariamente
4. ❌ Não misturar lógica com apresentação
5. ❌ Não duplicar código (use utils/)

## 🎯 Checklist de Organização

Para manter projeto organizado:

- [ ] Cada componente em arquivo próprio
- [ ] Funções utilitárias em `/utils/`
- [ ] Tipos bem definidos em `/types/`
- [ ] CSS em `/styles/`
- [ ] Dados estáticos em `/data/`
- [ ] Nome de arquivos descritivos
- [ ] Imports organizados no topo
- [ ] Comentários onde necessário

## 📈 Crescimento do Projeto

### Como o Projeto Pode Crescer:

```
Atualmente (v1.0):
src/app/
├── pages/ (5 arquivos)
├── components/ (1 pasta)
├── types/ (2 arquivos)
├── utils/ (2 arquivos)
└── data/ (1 arquivo)

Futuro (v2.0):
src/app/
├── pages/ (10+ arquivos)
├── components/ (5+ pastas)
│   ├── ui/
│   ├── forms/
│   ├── charts/
│   └── ...
├── types/ (5+ arquivos)
├── utils/ (5+ arquivos)
├── data/ (3+ arquivos)
├── hooks/ (custom hooks)
├── context/ (estado global)
└── services/ (APIs)
```

## 🔄 Versionamento

### Estrutura de Versão:

```
v1.0.0
│ │ └─ Patch (correções)
│ └─── Minor (novas features)
└───── Major (breaking changes)

Atual: v1.0.0
```

### Histórico:

- **v1.0.0** - Lançamento inicial
  - Gestão de obras
  - Cálculo de materiais
  - Cronograma
  - Gestão de atrasos
  - Área de funcionários

---

## 📝 Notas Finais

### Sobre Este Arquivo:

- 📅 Mantido atualizado com mudanças
- 🔄 Reflete estrutura real do projeto
- 📍 Use como referência rápida
- 🎯 Facilita onboarding de novos devs

### Comandos Úteis:

```bash
# Ver árvore de arquivos (Unix/Mac)
tree -I 'node_modules|dist'

# Ver árvore (Windows)
tree /F /A

# Contar linhas de código
find src -name "*.tsx" -o -name "*.ts" | xargs wc -l

# Buscar arquivo por nome
find . -name "NomeArquivo.tsx"
```

---

**Use este guia como mapa do projeto!** 🗺️✨

*"Código bem organizado é código que escala."*
