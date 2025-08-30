@echo off
echo 🚀 Script de Deploy - Sistema de Premiação
echo ===========================================
echo.

echo 📋 Verificando arquivos...
if not exist "index.html" (
    echo ❌ Erro: index.html não encontrado!
    pause
    exit /b 1
)
if not exist "styles.css" (
    echo ❌ Erro: styles.css não encontrado!
    pause
    exit /b 1
)
if not exist "script.js" (
    echo ❌ Erro: script.js não encontrado!
    pause
    exit /b 1
)
echo ✅ Todos os arquivos principais encontrados!
echo.

echo 🔧 Inicializando Git...
if not exist ".git" (
    git init
    echo ✅ Git inicializado!
) else (
    echo ✅ Git já inicializado!
)
echo.

echo 📝 Adicionando arquivos ao Git...
git add .
echo ✅ Arquivos adicionados!
echo.

echo 💾 Fazendo commit...
git commit -m "🚀 Deploy automático - $(date /t)"
echo ✅ Commit realizado!
echo.

echo 🌐 Configurando repositório remoto...
echo.
echo ⚠️  IMPORTANTE: Execute os seguintes comandos manualmente:
echo.
echo 1. Crie um repositório no GitHub chamado 'sistema-premiacao'
echo 2. Execute: git remote add origin https://github.com/SEU-USUARIO/sistema-premiacao.git
echo 3. Execute: git branch -M main
echo 4. Execute: git push -u origin main
echo.
echo 🔗 Depois, acesse vercel.com e conecte com o GitHub para fazer o deploy!
echo.

echo 📚 Arquivos criados para o deploy:
echo ✅ .gitignore
echo ✅ package.json
echo ✅ vercel.json
echo ✅ GUIA_DEPLOY.md
echo.

echo 🎯 Próximos passos:
echo 1. Execute os comandos Git acima
echo 2. Acesse vercel.com
echo 3. Conecte com GitHub
echo 4. Importe o repositório
echo 5. Deploy automático!
echo.

pause

