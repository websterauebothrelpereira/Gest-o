# 🏆 Sistema de Premiação - Catálogo

Sistema completo para gerenciar um catálogo de premiação onde clientes liberam pontuações para participantes das campanhas, que realizam resgates em diversos formatos.

## ✨ Funcionalidades

### 📋 Gestão de Clientes
- Cadastro de novos clientes
- Definição de valores iniciais para premiação
- Visualização de estatísticas por cliente

### 👥 Gestão de Participantes
- Cadastro de participantes vinculados a clientes
- Atribuição de pontuações/valores
- Controle de saldo disponível

### 💳 Sistema de Resgates
- Registro de resgates com diferentes tipos:
  - **PIX** - Transferências bancárias
  - **Pagamento de Contas** - Contas e boletos
  - **Cartão** - Cartões de crédito/débito
  - **Voucher** - Vouchers e vales
  - **Recarga de Celular** - Recargas telefônicas
  - **Produtos Via Varejo** - Produtos físicos

### 📊 Dashboard Consolidado
- Total de clientes cadastrados
- Valor total faturado no sistema
- Valor total créditado
- Saldo disponível para resgates
- Estatísticas consolidadas

## 🚀 Como Usar

### 1. Primeiro Acesso
1. Abra o arquivo `index.html` em seu navegador
2. O sistema criará automaticamente dados de exemplo para demonstração

### 2. Cadastrando um Cliente
1. Preencha o nome do cliente
2. Defina o valor inicial disponível para premiação
3. Clique em "Adicionar Cliente"

### 3. Cadastrando um Participante
1. Selecione o cliente responsável
2. Digite o nome do participante
3. Defina a pontuação/valor disponível
4. Clique em "Adicionar Participante"

### 4. Registrando um Resgate
1. Selecione o cliente
2. Escolha o participante (filtrado por cliente)
3. Selecione o tipo de resgate
4. Informe o valor a ser resgatado
5. Clique em "Registrar Resgate"

## 📱 Características Técnicas

- **Frontend**: HTML5, CSS3 e JavaScript puro
- **Armazenamento**: LocalStorage do navegador
- **Responsivo**: Funciona em dispositivos móveis e desktop
- **Sem dependências**: Não requer instalação de bibliotecas
- **Menu Lateral**: Navegação intuitiva entre seções
- **Exportação**: Exportação para Excel (CSV) e JSON

## 🎨 Interface

- Design moderno com gradientes e sombras
- Animações suaves e transições
- Cores diferenciadas para valores positivos e negativos
- Ícones intuitivos para melhor experiência
- Layout responsivo para diferentes tamanhos de tela

## 📊 Relatórios Disponíveis

### Tabela de Clientes
- Nome do cliente
- Total faturado
- Total créditado
- Saldo disponível
- Número de participantes

### Tabela de Participantes
- Cliente responsável
- Nome do participante
- Pontuação/valor inicial
- Total resgatado
- Saldo disponível

### Histórico de Resgates
- Data do resgate
- Cliente e participante
- Tipo de resgate
- Valor resgatado

## 🔧 Personalização

O sistema pode ser facilmente personalizado editando:
- `styles.css` - Para alterar cores, fontes e layout
- `script.js` - Para modificar lógica de negócio
- `index.html` - Para alterar estrutura da interface

## 📊 Exportação de Dados

O sistema oferece múltiplas opções de exportação:
- **Clientes**: Exporta dados dos clientes com estatísticas
- **Participantes**: Exporta dados dos participantes e seus saldos
- **Resgates**: Exporta histórico completo de resgates
- **Todos**: Exporta todos os dados em uma única planilha
- **Formato**: Arquivos CSV compatíveis com Excel

## 💾 Persistência de Dados

Todos os dados são salvos automaticamente no navegador usando LocalStorage:
- Clientes cadastrados
- Participantes e suas pontuações
- Histórico completo de resgates
- Estatísticas e relatórios

## 🚨 Validações

O sistema inclui validações para:
- Campos obrigatórios
- Valores numéricos válidos
- Saldo disponível para resgates
- Integridade dos dados

## 📈 Benefícios

- **Controle Total**: Acompanhe todos os movimentos de premiação
- **Transparência**: Visualize saldos e histórico em tempo real
- **Flexibilidade**: Múltiplos tipos de resgate
- **Relatórios**: Dashboard consolidado com todas as informações
- **Simplicidade**: Interface intuitiva e fácil de usar

## 🆘 Suporte

Para dúvidas ou sugestões:
1. Verifique se todos os arquivos estão na mesma pasta
2. Abra o `index.html` em um navegador moderno
3. Verifique o console do navegador para possíveis erros

---

**Desenvolvido com ❤️ para gestão eficiente de sistemas de premiação**
