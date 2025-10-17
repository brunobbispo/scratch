# ✅ Checklist de Deploy - Render

Use este checklist para garantir que tudo está pronto antes do deploy.

## Antes de Fazer Deploy

### 1. Código no Git
- [ ] Código commitado: `git add . && git commit -m "Deploy ready"`
- [ ] Push para GitHub/GitLab: `git push origin main`
- [ ] Repositório público ou conectado ao Render

### 2. Verificar Arquivos
- [x] `render.yaml` existe ✅ (já criado)
- [x] `.env.example` existe ✅ (já criado)
- [x] `package.json` com scripts corretos ✅ (já configurado)
- [ ] `.gitignore` inclui `.env` e `node_modules`

### 3. Teste Local
- [ ] Build funciona: `npm run build`
- [ ] Produção funciona: `npm start`
- [ ] Todas as páginas carregam corretamente
- [ ] Formulário de contato funciona

## Durante o Deploy no Render

### 4. Configuração Inicial
- [ ] Conta criada no [render.com](https://render.com)
- [ ] Repositório conectado
- [ ] Método escolhido:
  - [ ] Blueprint (com render.yaml) - **Recomendado**
  - [ ] Manual (Web Service)

### 5. Variáveis de Ambiente
- [ ] `NODE_ENV` = `production`
- [ ] `SESSION_SECRET` = (gerado automaticamente ou inserido)
- [ ] Outras variáveis necessárias (se houver)

### 6. Aguardar Deploy
- [ ] Build iniciou
- [ ] Build completou sem erros
- [ ] Serviço marcado como "Live"

## Após o Deploy

### 7. Testes de Produção
- [ ] Site abre no URL do Render
- [ ] Página inicial carrega
- [ ] Navegação funciona (Home, Portfolio, About, Contact)
- [ ] Filtros do portfolio funcionam
- [ ] Dark mode funciona
- [ ] Mobile responsivo está correto
- [ ] Formulário de contato funciona

### 8. Configurações Opcionais
- [ ] Domínio customizado configurado (se aplicável)
- [ ] DNS atualizado (se usando domínio customizado)
- [ ] SSL/HTTPS funcionando
- [ ] Uptime monitor configurado (para evitar sleep)

## Solução Rápida de Problemas

### Se o Build Falhar:
1. Verifique os logs no Render Dashboard
2. Confirme que `npm run build` funciona localmente
3. Verifique se todas as dependências estão em `package.json`

### Se o App Não Iniciar:
1. Verifique se `npm start` funciona localmente
2. Confirme que o código usa `process.env.PORT`
3. Verifique variáveis de ambiente no Render

### Se as Imagens Não Aparecerem:
1. Confirme que as imagens estão em `attached_assets/`
2. Verifique se o build incluiu os assets
3. Confira os caminhos de import nos componentes

## URLs Importantes

- **Render Dashboard**: https://dashboard.render.com
- **Seu App**: `https://seu-app-name.onrender.com`
- **Logs**: Dashboard → Seu Serviço → Logs
- **Variáveis**: Dashboard → Seu Serviço → Environment

## Próximos Passos

Após deploy bem-sucedido:
1. ✅ Teste todas as funcionalidades
2. 📱 Compartilhe o link
3. 🔄 Configure auto-deploy (já ativo por padrão)
4. 📊 Configure monitoramento (opcional)
5. 🌐 Adicione domínio customizado (opcional)

---

**Dica**: Mantenha este checklist à mão para futuros deploys e atualizações!
