# Portfolio Website - Creative Portfolio

## Visão Geral

Site de portfolio profissional construído com React, Express.js e Tailwind CSS. Design moderno e responsivo com foco em apresentar trabalhos criativos através de uma galeria de imagens filtráveis.

## Estrutura do Projeto

### Frontend (React + TypeScript)
- **Framework**: React 18 com TypeScript
- **Roteamento**: Wouter
- **Estilização**: Tailwind CSS + Shadcn UI
- **Animações**: Framer Motion
- **State Management**: TanStack Query

### Backend (Express.js)
- **Framework**: Express.js
- **TypeScript**: Configurado para type safety
- **Porta**: 5000 (configurável via `PORT` env var)
- **Vite**: Integrado para dev/build

## Páginas Principais

1. **Home** (`/`)
   - Hero section com imagem de impacto
   - Galeria de projetos em destaque
   - Preview da seção "Sobre"

2. **Portfolio** (`/portfolio`)
   - Galeria completa de projetos
   - Filtros por categoria (Branding, Digital, Photography, Design)
   - Grid responsivo masonry-style

3. **About** (`/about`)
   - Biografia e informações pessoais
   - Skills e ferramentas
   - Histórico profissional

4. **Contact** (`/contact`)
   - Formulário de contato funcional
   - Links de redes sociais
   - Informações de disponibilidade

## Características

- ✅ Design responsivo mobile-first
- ✅ Dark mode / Light mode
- ✅ Lazy loading de imagens
- ✅ Animações suaves
- ✅ SEO otimizado
- ✅ Performance otimizada
- ✅ Acessibilidade (ARIA labels)

## Desenvolvimento

### Comandos Principais

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start
```

### Variáveis de Ambiente

Ver `.env.example` para configuração completa:
- `NODE_ENV`: development/production
- `PORT`: Porta do servidor (padrão: 5000)
- `SESSION_SECRET`: Chave para sessões

## Deploy

### Render (Recomendado)

O projeto está configurado para deploy fácil no Render:

1. **Arquivos de configuração**:
   - `render.yaml` - Blueprint automático
   - `.env.example` - Template de variáveis
   - `DEPLOYMENT.md` - Guia completo em português

2. **Processo**:
   - Push para GitHub
   - Conectar repositório no Render
   - Deploy automático via Blueprint

Ver **DEPLOYMENT.md** para instruções detalhadas.

## Personalização

### Atualizar Conteúdo

1. **Projetos**: Edite arrays em:
   - `client/src/pages/HomePage.tsx`
   - `client/src/pages/PortfolioPage.tsx`

2. **Informações Pessoais**:
   - `client/src/pages/AboutPage.tsx`
   - `client/src/components/AboutSection.tsx`

3. **Imagens**: Substitua em `attached_assets/generated_images/`

### Cores e Tema

Cores definidas em `client/src/index.css`:
- Variáveis CSS para light/dark mode
- Esquema de cores coerente
- Aplicação automática em todos componentes

## Componentes Principais

### Reutilizáveis
- `Header.tsx` - Navegação principal
- `Footer.tsx` - Rodapé com links sociais
- `ThemeToggle.tsx` - Switch dark/light mode
- `ProjectCard.tsx` - Card de projeto individual
- `PortfolioGallery.tsx` - Galeria com filtros
- `AboutSection.tsx` - Seção sobre
- `ContactForm.tsx` - Formulário de contato

### Layout
- Design system baseado em Shadcn UI
- Componentes acessíveis via Radix UI
- Estilização consistente com Tailwind

## Performance

- Bundle otimizado com Vite
- Code splitting automático
- Lazy loading de imagens
- Assets minificados
- CSS otimizado

## Próximos Passos Sugeridos

1. **Adicionar Blog**: Sistema de posts/artigos
2. **Video Support**: Embed de vídeos nos projetos
3. **CMS Integration**: Gerenciar conteúdo sem código
4. **Analytics**: Rastreamento de visitantes
5. **Newsletter**: Sistema de email marketing

## Recursos

- **Documentação Completa**: Ver `README.md`
- **Guia de Deploy**: Ver `DEPLOYMENT.md`
- **Checklist**: Ver `DEPLOY-CHECKLIST.md`
- **Design Guidelines**: Ver `design_guidelines.md`

## Stack Tecnológico

**Frontend**:
- React 18
- TypeScript
- Tailwind CSS
- Wouter
- Framer Motion
- TanStack Query
- Radix UI
- Lucide Icons

**Backend**:
- Express.js
- Node.js 20+
- TypeScript

**Build/Dev**:
- Vite
- esbuild
- tsx

## Notas de Desenvolvimento

- Servidor usa porta 5000 (única porta não bloqueada)
- Frontend e backend servidos na mesma porta
- Hot reload configurado para desenvolvimento
- Build gera `dist/` para produção
