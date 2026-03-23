# 📖 GUIA COMPLETO DE INSTALAÇÃO E CONFIGURAÇÃO

## 🎯 Introdução

Este guia explica passo a passo como instalar, configurar e executar o aplicativo de Logística de Obras em seu ambiente de desenvolvimento.

## 📋 Requisitos do Sistema

### Obrigatórios:
- **Node.js**: versão 18.0.0 ou superior
- **npm**: versão 9.0.0 ou superior (vem com Node.js)
- **Navegador moderno**: Chrome, Firefox, Safari ou Edge (última versão)

### Recomendados:
- **VS Code**: Editor de código recomendado
- **Git**: Para controle de versão
- **pnpm**: Alternativa mais rápida ao npm (opcional)

## 🔧 Instalação Passo a Passo

### Passo 1: Verificar Node.js

Abra o terminal e execute:

```bash
node --version
```

Deve mostrar algo como: `v18.0.0` ou superior

Se não tiver Node.js instalado, baixe em: https://nodejs.org

### Passo 2: Clonar ou Baixar o Projeto

Duas opções:

**Opção A - Com Git:**
```bash
git clone <url-do-repositorio>
cd app-logistica-obras
```

**Opção B - Download manual:**
1. Baixe o projeto como ZIP
2. Extraia para uma pasta
3. Abra a pasta no terminal

### Passo 3: Instalar Dependências

No diretório do projeto, execute:

```bash
npm install
```

Isso instalará todas as bibliotecas necessárias:
- React
- React Router
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- E outras...

Aguarde até que todas as dependências sejam instaladas (pode levar alguns minutos).

### Passo 4: Executar em Modo Desenvolvimento

```bash
npm run dev
```

Você verá algo como:

```
VITE v6.3.5  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Passo 5: Abrir no Navegador

Abra o navegador e acesse: `http://localhost:5173`

Pronto! O aplicativo está rodando! 🎉

## 🖥️ Usando VS Code

### Instalação do VS Code:
1. Baixe em: https://code.visualstudio.com/
2. Instale normalmente
3. Abra o projeto: `File > Open Folder`

### Extensões Recomendadas:

Instale estas extensões para melhor experiência:

1. **ESLint** - Identifica erros no código
2. **Tailwind CSS IntelliSense** - Auto-complete para Tailwind
3. **TypeScript Vue Plugin (Volar)** - Suporte TypeScript
4. **Prettier** - Formatação de código

Para instalar:
1. Clique no ícone de extensões (quadrado com 4 partes)
2. Busque pelo nome
3. Clique em "Install"

### Atalhos Úteis:

- `Ctrl + ` ` (Control + Til): Abre o terminal integrado
- `Ctrl + P`: Busca rápida de arquivos
- `Ctrl + B`: Abre/fecha barra lateral
- `F5`: Inicia debug

## 📁 Estrutura de Pastas Explicada

```
projeto/
│
├── node_modules/        # Bibliotecas instaladas (NÃO EDITAR)
│
├── public/              # Arquivos públicos estáticos
│
├── src/                 # Código fonte principal
│   ├── app/            # Aplicativo React
│   │   ├── components/ # Componentes reutilizáveis
│   │   ├── pages/      # Páginas do app
│   │   │   ├── Home.tsx              # Lista de obras
│   │   │   ├── NewProject.tsx        # Criar obra
│   │   │   ├── ProjectDetails.tsx    # Detalhes
│   │   │   ├── WorkerView.tsx        # Funcionários
│   │   │   └── DelaysManagement.tsx  # Atrasos
│   │   ├── types/      # Definições TypeScript
│   │   ├── utils/      # Funções auxiliares
│   │   ├── data/       # Dados dos materiais
│   │   ├── routes.ts   # Rotas do app
│   │   └── App.tsx     # Componente raiz
│   │
│   ├── styles/         # Estilos CSS
│   └── main.tsx        # Ponto de entrada
│
├── package.json        # Configurações e dependências
├── tsconfig.json       # Configurações TypeScript
├── vite.config.ts      # Configurações Vite
├── tailwind.config.js  # Configurações Tailwind
└── README.md           # Documentação
```

## 🎨 Personalização

### Mudar Cores do Tema:

Edite `/src/styles/theme.css`:

```css
:root {
  --color-primary: #3b82f6;  /* Azul principal */
  --color-secondary: #f97316; /* Laranja */
  --color-danger: #ef4444;    /* Vermelho */
  --color-success: #10b981;   /* Verde */
}
```

### Adicionar Novos Tipos de Materiais:

Edite `/src/app/data/materials.ts`:

```typescript
const materiaisBase: Record<ProjectType, MaterialBase[]> = {
  casa: [
    { nome: 'Novo Material', quantidadePorM2: 1.0, unidade: 'unid', precoUnitario: 50.00, fase: 1 },
    // ... outros materiais
  ],
  // ...
};
```

### Modificar Dias por Fase:

Em `/src/app/data/materials.ts`, ajuste o cálculo:

```typescript
const diasPorFase = diasEstimados / 4; // Mudar número de fases
```

## 🐛 Resolução de Problemas

### Erro: "Module not found"

**Solução:**
```bash
rm -rf node_modules
npm install
```

### Erro: "Port 5173 is already in use"

**Solução:**
1. Feche outros apps na porta 5173
2. Ou mude a porta em `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    port: 3000 // Nova porta
  }
})
```

### Erro: "npm: command not found"

**Solução:**
Instale Node.js de: https://nodejs.org

### Aplicativo não carrega no navegador

**Soluções:**
1. Limpe cache do navegador (Ctrl + Shift + Delete)
2. Tente modo anônimo
3. Verifique se há erros no console (F12)

### Dados não salvam

**Causa:** localStorage pode estar desabilitado

**Solução:**
1. Verifique configurações de privacidade do navegador
2. Não use modo anônimo/privado
3. Teste em outro navegador

## 🚀 Build para Produção

### Gerar build otimizado:

```bash
npm run build
```

Isso cria uma pasta `dist/` com os arquivos otimizados.

### Testar o build localmente:

```bash
npm run preview
```

### Deploy em um servidor:

Copie todo o conteúdo da pasta `dist/` para seu servidor web.

**Opções de hospedagem gratuita:**
- Vercel (recomendado): https://vercel.com
- Netlify: https://netlify.com
- GitHub Pages: https://pages.github.com

## 📱 Executar como PWA (Progressive Web App)

O app já está configurado para funcionar como PWA. Para instalar no celular:

1. Abra o app no navegador móvel
2. No menu do navegador, escolha "Adicionar à tela inicial"
3. O app funcionará como um app nativo!

## 🔄 Atualizações

Para atualizar o projeto:

```bash
git pull origin main  # Se usando Git
npm install           # Instala novas dependências
```

## 📊 Monitoramento de Performance

### Ver tamanho do bundle:

```bash
npm run build -- --report
```

### Analisar performance:

1. Abra DevTools (F12)
2. Aba "Performance"
3. Clique em "Record"
4. Use o app normalmente
5. Pare gravação e analise

## 🧪 Testes (Futuro)

Atualmente o projeto não tem testes automatizados, mas você pode adicionar:

### Instalar Jest:

```bash
npm install --save-dev jest @testing-library/react
```

### Criar teste exemplo:

`src/app/pages/Home.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import Home from './Home';

test('renders home page', () => {
  render(<Home />);
  const heading = screen.getByText(/Minhas Obras/i);
  expect(heading).toBeInTheDocument();
});
```

## 📝 Scripts Disponíveis

No `package.json`, você encontra:

```json
{
  "scripts": {
    "dev": "vite",              // Inicia servidor de desenvolvimento
    "build": "vite build",      // Cria build de produção
    "preview": "vite preview"   // Preview do build
  }
}
```

Para executar:

```bash
npm run <script-name>
```

## 🔐 Variáveis de Ambiente

Se precisar adicionar configurações sensíveis, crie `.env`:

```env
VITE_API_URL=https://api.exemplo.com
VITE_APP_VERSION=1.0.0
```

Acesse no código:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 📚 Recursos de Aprendizado

### React:
- Documentação oficial: https://react.dev
- Tutorial interativo: https://react.dev/learn

### TypeScript:
- Handbook: https://www.typescriptlang.org/docs/

### Tailwind CSS:
- Documentação: https://tailwindcss.com/docs

### React Router:
- Guia: https://reactrouter.com/en/main

## 💡 Dicas para Desenvolvedores

### 1. Hot Reload:
O Vite atualiza automaticamente quando você salva arquivos. Não precisa recarregar!

### 2. TypeScript:
Se o VS Code mostrar erros TypeScript, verifique o arquivo `tsconfig.json`.

### 3. Console do Navegador:
Sempre mantenha o Console aberto (F12) para ver erros.

### 4. React DevTools:
Instale a extensão React DevTools para debug:
- Chrome: https://chrome.google.com/webstore
- Firefox: https://addons.mozilla.org

### 5. Componentes:
Crie componentes reutilizáveis em `/src/app/components/`.

### 6. Estado Global:
Para estado compartilhado, considere usar Context API ou Zustand.

## 🎓 Próximos Passos

Após instalar e executar:

1. **Explore o código**: Comece por `App.tsx`
2. **Teste funcionalidades**: Crie uma obra de exemplo
3. **Personalize**: Ajuste cores e textos
4. **Adicione features**: Use este projeto como base
5. **Faça deploy**: Publique online!

## 🆘 Suporte

Se encontrar problemas:

1. Verifique o console do navegador (F12)
2. Leia os erros com atenção
3. Procure no Google a mensagem de erro
4. Consulte a documentação oficial das bibliotecas

## ✅ Checklist de Verificação

Antes de começar a desenvolver:

- [ ] Node.js instalado e funcionando
- [ ] Dependências instaladas (`npm install`)
- [ ] Servidor rodando (`npm run dev`)
- [ ] App abrindo no navegador
- [ ] VS Code configurado (opcional)
- [ ] Extensões instaladas (opcional)
- [ ] Consegue criar uma obra de teste
- [ ] localStorage funcionando

Tudo marcado? Você está pronto para desenvolver! 🚀

---

**Precisa de ajuda? Consulte o README.md principal ou a documentação das tecnologias utilizadas.**
