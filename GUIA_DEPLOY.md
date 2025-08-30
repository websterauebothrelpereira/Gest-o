# 🚀 Guia de Deploy - GitHub + Vercel

## 📋 **Pré-requisitos**

- Conta no [GitHub](https://github.com)
- Conta no [Vercel](https://vercel.com)
- Git instalado no computador
- Editor de código (VS Code recomendado)

---

## 🔧 **Passo 1: Preparar o Projeto Local**

### 1.1 Inicializar Git
```bash
# Abra o terminal na pasta do projeto
cd "CURSO IA - CAUE"

# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer primeiro commit
git commit -m "🎉 Primeira versão do Sistema de Premiação"
```

### 1.2 Verificar arquivos
Certifique-se de que todos estes arquivos estão na pasta:
- ✅ `index.html`
- ✅ `styles.css`
- ✅ `script.js`
- ✅ `README.md`
- ✅ `.gitignore`
- ✅ `package.json`
- ✅ `vercel.json`

---

## 🌐 **Passo 2: Criar Repositório no GitHub**

### 2.1 Acessar GitHub
1. Vá para [github.com](https://github.com)
2. Faça login na sua conta
3. Clique no botão **"New"** (verde)

### 2.2 Configurar Repositório
```
Repository name: sistema-premiacao
Description: Sistema completo para gerenciar catálogo de premiação
Visibility: Public (ou Private se preferir)
Initialize with: NÃO marque nenhuma opção
```

### 2.3 Clonar Repositório
```bash
# Copie a URL do repositório (exemplo: https://github.com/seu-usuario/sistema-premiacao.git)
git remote add origin https://github.com/SEU-USUARIO/sistema-premiacao.git

# Enviar código para o GitHub
git branch -M main
git push -u origin main
```

---

## 🚀 **Passo 3: Deploy no Vercel**

### 3.1 Acessar Vercel
1. Vá para [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em **"New Project"**

### 3.2 Importar Repositório
1. Selecione o repositório `sistema-premiacao`
2. Clique em **"Import"**

### 3.3 Configurar Projeto
```
Project Name: sistema-premiacao (ou nome personalizado)
Framework Preset: Other
Root Directory: ./
Build Command: npm run build (ou deixar vazio)
Output Directory: ./
Install Command: npm install (ou deixar vazio)
```

### 3.4 Deploy
1. Clique em **"Deploy"**
2. Aguarde o processo (geralmente 1-2 minutos)
3. ✅ **Projeto publicado com sucesso!**

---

## 🔄 **Passo 4: Atualizações Futuras**

### 4.1 Fazer Alterações
```bash
# Editar arquivos conforme necessário
# Testar localmente

# Adicionar alterações
git add .

# Commit das alterações
git commit -m "✨ Nova funcionalidade: [descrição]"

# Enviar para GitHub
git push origin main
```

### 4.2 Deploy Automático
- ✅ O Vercel detecta automaticamente as mudanças
- ✅ Faz deploy automático em 1-2 minutos
- ✅ URL sempre atualizada

---

## 🌍 **URLs do Projeto**

### GitHub
```
https://github.com/SEU-USUARIO/sistema-premiacao
```

### Vercel (Live)
```
https://sistema-premiacao.vercel.app
```

---

## 🛠️ **Comandos Úteis**

### Git
```bash
# Ver status
git status

# Ver histórico
git log --oneline

# Ver branches
git branch

# Fazer pull das alterações
git pull origin main
```

### Vercel
```bash
# Instalar Vercel CLI (opcional)
npm i -g vercel

# Deploy manual
vercel

# Deploy para produção
vercel --prod
```

---

## 🔍 **Solução de Problemas**

### Erro de Build
- Verifique se todos os arquivos estão no GitHub
- Confirme se o `vercel.json` está correto
- Verifique o console do Vercel para erros

### Erro de Git
```bash
# Resetar repositório local
git reset --hard HEAD

# Clonar novamente
git clone https://github.com/SEU-USUARIO/sistema-premiacao.git
```

### Erro de Deploy
- Verifique se o repositório está público
- Confirme se o Vercel tem acesso ao GitHub
- Aguarde alguns minutos e tente novamente

---

## 📱 **Testando o Deploy**

1. **Acesse a URL do Vercel**
2. **Teste todas as funcionalidades:**
   - ✅ Cadastro de clientes
   - ✅ Cadastro de participantes
   - ✅ Registro de resgates
   - ✅ Dashboard
   - ✅ Exportação
   - ✅ Menu lateral

3. **Verifique em diferentes dispositivos**
4. **Teste a responsividade**

---

## 🎯 **Próximos Passos**

- **Customizar domínio** (opcional)
- **Configurar analytics** (Google Analytics)
- **Adicionar mais funcionalidades**
- **Implementar banco de dados** (se necessário)
- **Configurar CI/CD** avançado

---

## 📞 **Suporte**

- **GitHub Issues**: Para bugs e melhorias
- **Vercel Support**: Para problemas de deploy
- **Documentação**: README.md e EXEMPLO_USO.md

---

**🎉 Parabéns! Seu sistema está agora online e acessível para qualquer pessoa!**

