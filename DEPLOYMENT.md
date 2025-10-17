# 🚀 Deploy no Render - Guia Completo

Este guia explica como fazer deploy da sua aplicação portfolio no Render.

## 📋 Pré-requisitos

1. Conta no [Render.com](https://render.com) (gratuito)
2. Repositório Git (GitHub, GitLab ou Bitbucket)
3. Código commitado e enviado para o repositório

## 🔧 Preparação

### 1. Certifique-se que o código está no Git

```bash
# Inicialize o repositório (se ainda não fez)
git init

# Adicione todos os arquivos
git add .

# Faça o commit
git commit -m "Preparando para deploy no Render"

# Adicione o repositório remoto (GitHub, GitLab, etc)
git remote add origin https://github.com/seu-usuario/seu-repositorio.git

# Envie o código
git push -u origin main
```

### 2. Verifique o arquivo package.json

O arquivo `package.json` já está configurado corretamente com:
- ✅ Script de build: `npm run build`
- ✅ Script de start: `npm start`
- ✅ Todas as dependências necessárias

## 🌐 Deploy no Render

### Opção 1: Deploy com render.yaml (Recomendado)

O arquivo `render.yaml` já está incluído no projeto. Este método é mais rápido:

1. Acesse [dashboard.render.com](https://dashboard.render.com)
2. Clique em **"New +"** → **"Blueprint"**
3. Conecte seu repositório GitHub/GitLab
4. O Render detectará automaticamente o arquivo `render.yaml`
5. Clique em **"Apply"**
6. Aguarde o deploy (5-10 minutos)

### Opção 2: Deploy Manual

1. Acesse [dashboard.render.com](https://dashboard.render.com)
2. Clique em **"New +"** → **"Web Service"**
3. Conecte seu repositório
4. Configure as seguintes opções:

   **Configurações Básicas:**
   - **Name**: `portfolio-website` (ou o nome que preferir)
   - **Region**: Escolha a região mais próxima (ex: Oregon - US West)
   - **Branch**: `main` (ou sua branch principal)
   - **Runtime**: `Node`

   **Build & Deploy:**
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`

   **Plano:**
   - **Instance Type**: `Free` (512 MB RAM, 0.1 CPU)

5. Clique em **"Advanced"** para adicionar variáveis de ambiente

6. Adicione as seguintes variáveis de ambiente:
   - `NODE_ENV` = `production`
   - `SESSION_SECRET` = (clique em "Generate" para criar uma chave aleatória segura)

7. Clique em **"Create Web Service"**

## 🔐 Variáveis de Ambiente

O Render permite adicionar variáveis de ambiente com segurança:

### Variáveis Obrigatórias:
- `NODE_ENV` → `production`
- `SESSION_SECRET` → Gere uma chave aleatória segura

### Variáveis Opcionais (se usar banco de dados):
- `DATABASE_URL` → String de conexão do PostgreSQL

Para adicionar/editar variáveis:
1. Vá em **Dashboard** → Seu serviço
2. Clique em **"Environment"**
3. Adicione ou edite variáveis
4. Clique em **"Save Changes"** (isso reinicia o serviço automaticamente)

## 📊 Monitoramento

### Ver Logs em Tempo Real
1. Acesse seu serviço no Dashboard do Render
2. Clique na aba **"Logs"**
3. Os logs aparecem em tempo real

### Status do Deploy
- **Building**: Instalando dependências e compilando
- **Live**: Aplicação funcionando
- **Failed**: Erro no deploy (verifique os logs)

## 🔄 Deploy Automático

Após a configuração inicial:
- ✅ Cada `git push` para a branch conectada faz deploy automático
- ✅ Se o build falhar, a versão anterior continua funcionando
- ✅ Você recebe notificações por email sobre o status do deploy

## 🌍 Acessar sua Aplicação

Após o deploy bem-sucedido, sua aplicação estará disponível em:
```
https://seu-app-name.onrender.com
```

### Domínio Personalizado (Opcional)
1. Vá em **Settings** → **Custom Domains**
2. Adicione seu domínio (ex: `portfolio.seudominio.com`)
3. Configure os registros DNS conforme instruído
4. SSL/HTTPS é fornecido gratuitamente

## ⚠️ Limitações do Plano Gratuito

- **Sleep após inatividade**: Apps gratuitos "dormem" após 15 minutos sem requisições
- **Tempo de despertar**: Primeira requisição após dormir leva ~30 segundos
- **Horas mensais**: 750 horas/mês (suficiente para 1 app 24/7)

### Solução para evitar Sleep:
Use um serviço de cron gratuito para fazer ping no seu app a cada 10-14 minutos:
- [UptimeRobot](https://uptimerobot.com) (gratuito)
- [Cron-job.org](https://cron-job.org) (gratuito)

Ou faça upgrade para um plano pago ($7/mês) para manter o app sempre ativo.

## 🐛 Solução de Problemas

### Build Falhou
**Erro comum**: Módulos faltando
- ✅ Verifique se todas as dependências estão em `package.json`
- ✅ Rode `npm install` localmente para testar

### App não inicia
**Erro comum**: Porta incorreta
- ✅ Certifique-se que o código usa `process.env.PORT`
- ✅ O código já está configurado corretamente em `server/index.ts`

### Erro de Banco de Dados
- ✅ Verifique a variável `DATABASE_URL`
- ✅ Para PostgreSQL, crie um banco de dados no Render
- ✅ Conecte o banco ao seu serviço

## 📁 Arquivos de Configuração

Este projeto inclui:
- ✅ `render.yaml` - Configuração automática do Render
- ✅ `.env.example` - Template de variáveis de ambiente
- ✅ `DEPLOYMENT.md` - Este guia (você está aqui!)

## 🆘 Suporte

- **Documentação Oficial**: [render.com/docs](https://render.com/docs)
- **Status do Render**: [status.render.com](https://status.render.com)
- **Comunidade**: [community.render.com](https://community.render.com)

## 🎉 Pronto!

Sua aplicação portfolio agora está no ar! Compartilhe o link e mostre seu trabalho para o mundo! 🚀

---

**Dica**: Faça commits pequenos e frequentes. Cada push para a branch principal fará um novo deploy automaticamente.
