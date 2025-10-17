# 🎨 Portfolio Criativo

Um site de portfolio moderno e responsivo com galeria de imagens filtráveis, construído com React, Express e Tailwind CSS.

## ✨ Características

- 🖼️ Galeria de portfolio com filtros por categoria
- 📱 Design 100% responsivo (mobile-first)
- 🌓 Modo escuro/claro
- ⚡ Carregamento rápido com lazy loading
- 🎭 Animações suaves e profissionais
- 📄 Páginas: Home, Portfolio, Sobre, Contato
- 🎨 Design clean e moderno focado no trabalho criativo

## 🚀 Deploy no Render

### Método Rápido (Recomendado)

1. **Push o código para o GitHub**:
   ```bash
   git add .
   git commit -m "Preparando para deploy"
   git push origin main
   ```

2. **Acesse [render.com](https://render.com)** e faça login

3. **Clique em "New +" → "Blueprint"**

4. **Conecte seu repositório** e clique em "Apply"

5. **Aguarde o deploy** (5-10 minutos)

6. **Acesse sua aplicação** em `https://seu-app.onrender.com`

### Documentação Completa

Para instruções detalhadas, veja: **[DEPLOYMENT.md](./DEPLOYMENT.md)**

## 🛠️ Desenvolvimento Local

### Pré-requisitos

- Node.js 20+ instalado
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em: `http://localhost:5000`

## 📁 Estrutura do Projeto

```
├── client/                  # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   └── lib/            # Utilitários
│   └── index.html
├── server/                  # Backend Express
│   ├── index.ts            # Servidor principal
│   └── routes.ts           # Rotas da API
├── shared/                  # Código compartilhado
│   └── schema.ts           # Schemas de dados
├── render.yaml             # Configuração do Render
├── .env.example            # Template de variáveis de ambiente
└── DEPLOYMENT.md           # Guia detalhado de deploy
```

## 🎨 Personalização

### Atualizar Conteúdo

Para personalizar o portfolio com seu próprio conteúdo:

1. **Imagens**: Substitua as imagens em `attached_assets/generated_images/`
2. **Projetos**: Edite os arrays de projetos em:
   - `client/src/pages/HomePage.tsx`
   - `client/src/pages/PortfolioPage.tsx`
3. **Informações Pessoais**: Atualize em:
   - `client/src/pages/AboutPage.tsx`
   - `client/src/components/AboutSection.tsx`

### Cores e Tema

As cores são definidas em `client/src/index.css`:
- Modifique as variáveis CSS para light e dark mode
- As cores são automaticamente aplicadas em todos os componentes

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar versão de produção
npm start

# Verificar tipos TypeScript
npm run check
```

## 🌐 Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
NODE_ENV=development
PORT=5000
SESSION_SECRET=sua-chave-secreta-aqui
```

**Importante**: Nunca commite o arquivo `.env` para o Git!

## 📱 Páginas

- **Home** (`/`) - Hero section + projetos em destaque
- **Portfolio** (`/portfolio`) - Galeria completa com filtros
- **Sobre** (`/about`) - Biografia e experiência
- **Contato** (`/contact`) - Formulário de contato

## 🎯 Tecnologias Utilizadas

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Wouter (roteamento)
- Framer Motion (animações)
- Radix UI (componentes)

### Backend
- Express.js
- Node.js
- TypeScript

## 📦 Build de Produção

O projeto usa Vite para o frontend e esbuild para o backend:

1. Frontend é compilado para `dist/public`
2. Backend é bundled para `dist/index.js`
3. Servidor Express serve os arquivos estáticos em produção

## 🔒 Segurança

- Variáveis de ambiente para dados sensíveis
- Sessões seguras com express-session
- HTTPS automático no Render
- Headers de segurança configurados

## 📈 Performance

- Lazy loading de imagens
- Code splitting automático
- Assets otimizados
- Caching de arquivos estáticos
- Minificação de CSS/JS

## 🐛 Solução de Problemas

### Erro ao iniciar o servidor
```bash
# Limpe node_modules e reinstale
rm -rf node_modules
npm install
```

### Porta já em uso
```bash
# Mude a porta no .env
PORT=3000
```

### Build falha
```bash
# Verifique a versão do Node
node --version  # Deve ser 20+

# Limpe o cache
rm -rf dist
npm run build
```

## 📄 Licença

MIT

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests

## 📞 Suporte

- **Deploy no Render**: Ver [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Issues**: Abra uma issue no GitHub
- **Dúvidas**: Entre em contato através do formulário no site

---

**Feito com ❤️ para criativos e designers**
