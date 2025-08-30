// Estrutura de dados do sistema
let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
let participantes = JSON.parse(localStorage.getItem('participantes')) || [];
let resgates = JSON.parse(localStorage.getItem('resgates')) || [];

// Elementos do DOM
const clienteForm = document.getElementById('clienteForm');
const participanteForm = document.getElementById('participanteForm');
const resgateForm = document.getElementById('resgateForm');

// Função para formatar valores monetários
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Função para obter nome do tipo de resgate
function getNomeTipoResgate(tipo) {
    const tipos = {
        'pix': 'PIX',
        'conta': 'Pagamento de Contas',
        'cartao': 'Cartão',
        'voucher': 'Voucher',
        'recarga': 'Recarga de Celular',
        'produto': 'Produtos Via Varejo'
    };
    return tipos[tipo] || tipo;
}

// Função para salvar dados no localStorage
function salvarDados() {
    localStorage.setItem('clientes', JSON.stringify(clientes));
    localStorage.setItem('participantes', JSON.stringify(participantes));
    localStorage.setItem('resgates', JSON.stringify(resgates));
}

// Função para atualizar selects de clientes
function atualizarSelectsClientes() {
    const selects = ['clienteParticipante', 'clienteResgate'];
    
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const valorAtual = select.value;
            select.innerHTML = '<option value="">Selecione um cliente</option>';
            
            clientes.forEach(cliente => {
                const option = document.createElement('option');
                option.value = cliente.id;
                option.textContent = cliente.nome;
                select.appendChild(option);
            });
            
            select.value = valorAtual;
        }
    });
}

// Função para atualizar select de participantes
function atualizarSelectParticipantes() {
    const select = document.getElementById('participanteResgate');
    const clienteId = document.getElementById('clienteResgate').value;
    
    if (select) {
        const valorAtual = select.value;
        select.innerHTML = '<option value="">Selecione um participante</option>';
        
        if (clienteId) {
            const participantesCliente = participantes.filter(p => p.clienteId === clienteId);
            participantesCliente.forEach(participante => {
                const option = document.createElement('option');
                option.value = participante.id;
                option.textContent = participante.nome;
                select.appendChild(option);
            });
        }
        
        select.value = valorAtual;
    }
}

// Função para calcular estatísticas de um cliente
function calcularEstatisticasCliente(clienteId) {
    const participantesCliente = participantes.filter(p => p.clienteId === clienteId);
    const resgatesCliente = resgates.filter(r => r.clienteId === clienteId);
    
    const totalLiberado = participantesCliente.reduce((total, p) => total + p.pontos, 0);
    const totalResgatado = resgatesCliente.reduce((total, r) => total + r.valor, 0);
    const saldoDisponivel = totalLiberado - totalResgatado;
    
    return {
        totalLiberado,
        totalResgatado,
        saldoDisponivel,
        numParticipantes: participantesCliente.length
    };
}

// Função para calcular estatísticas de um participante
function calcularEstatisticasParticipante(participanteId) {
    const resgatesParticipante = resgates.filter(r => r.participanteId === participanteId);
    const totalResgatado = resgatesParticipante.reduce((total, r) => total + r.valor, 0);
    
    const participante = participantes.find(p => p.id === participanteId);
    const saldoDisponivel = participante ? participante.pontos - totalResgatado : 0;
    
    return {
        totalResgatado,
        saldoDisponivel
    };
}

// Função para atualizar dashboard
function atualizarDashboard() {
    const totalClientes = clientes.length;
    let totalLiberado = 0;
    let totalResgatado = 0;
    
    clientes.forEach(cliente => {
        const stats = calcularEstatisticasCliente(cliente.id);
        totalLiberado += stats.totalLiberado;
        totalResgatado += stats.totalResgatado;
    });
    
    const saldoDisponivel = totalLiberado - totalResgatado;
    
    document.getElementById('totalClientes').textContent = totalClientes;
    document.getElementById('totalLiberado').textContent = formatarMoeda(totalLiberado);
    document.getElementById('totalResgatado').textContent = formatarMoeda(totalResgatado);
    document.getElementById('saldoDisponivel').textContent = formatarMoeda(saldoDisponivel);
}

// Função para atualizar tabela de clientes
function atualizarTabelaClientes() {
    const tbody = document.getElementById('clientesTableBody');
    tbody.innerHTML = '';
    
    clientes.forEach(cliente => {
        const stats = calcularEstatisticasCliente(cliente.id);
        const row = tbody.insertRow();
        
        row.innerHTML = `
            <td><strong>${cliente.nome}</strong></td>
            <td class="valor-positivo">${formatarMoeda(stats.totalLiberado)}</td>
            <td class="valor-negativo">${formatarMoeda(stats.totalResgatado)}</td>
            <td class="valor-positivo">${formatarMoeda(stats.saldoDisponivel)}</td>
            <td>${stats.numParticipantes}</td>
        `;
    });
}

// Função para atualizar tabela de participantes
function atualizarTabelaParticipantes() {
    const tbody = document.getElementById('participantesTableBody');
    tbody.innerHTML = '';
    
    participantes.forEach(participante => {
        const cliente = clientes.find(c => c.id === participante.clienteId);
        const stats = calcularEstatisticasParticipante(participante.id);
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td><strong>${cliente ? cliente.nome : 'N/A'}</strong></td>
            <td>${participante.nome}</td>
            <td class="valor-positivo">${formatarMoeda(participante.pontos)}</td>
            <td class="valor-negativo">${formatarMoeda(stats.totalResgatado)}</td>
            <td class="valor-positivo">${formatarMoeda(stats.saldoDisponivel)}</td>
        `;
    });
}

// Função para atualizar tabela de resgates
function atualizarTabelaResgates() {
    const tbody = document.getElementById('resgatesTableBody');
    tbody.innerHTML = '';
    
    resgates.sort((a, b) => new Date(b.data) - new Date(a.data)).forEach(resgate => {
        const cliente = clientes.find(c => c.id === resgate.clienteId);
        const participante = participantes.find(p => p.id === resgate.participanteId);
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${new Date(resgate.data).toLocaleDateString('pt-BR')}</td>
            <td><strong>${cliente ? cliente.nome : 'N/A'}</strong></td>
            <td>${participante ? participante.nome : 'N/A'}</td>
            <td><span class="tipo-${resgate.tipo}">${getNomeTipoResgate(resgate.tipo)}</span></td>
            <td class="valor-negativo">${formatarMoeda(resgate.valor)}</td>
        `;
    });
}

// Função para atualizar todas as visualizações
function atualizarTodasVisualizacoes() {
    atualizarDashboard();
    atualizarTabelaClientes();
    atualizarTabelaParticipantes();
    atualizarTabelaResgates();
    atualizarSelectsClientes();
}

// Event Listeners
clienteForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nomeCliente').value.trim();
    const valorInicial = parseFloat(document.getElementById('valorInicial').value);
    
    if (nome && valorInicial >= 0) {
        const novoCliente = {
            id: Date.now().toString(),
            nome: nome,
            valorInicial: valorInicial,
            dataCriacao: new Date().toISOString()
        };
        
        clientes.push(novoCliente);
        salvarDados();
        atualizarTodasVisualizacoes();
        
        // Limpar formulário
        clienteForm.reset();
        
        // Mostrar mensagem de sucesso
        alert(`Cliente "${nome}" cadastrado com sucesso!`);
    }
});

participanteForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const clienteId = document.getElementById('clienteParticipante').value;
    const nome = document.getElementById('nomeParticipante').value.trim();
    const pontos = parseFloat(document.getElementById('pontosParticipante').value);
    
    if (clienteId && nome && pontos >= 0) {
        const novoParticipante = {
            id: Date.now().toString(),
            clienteId: clienteId,
            nome: nome,
            pontos: pontos,
            dataCriacao: new Date().toISOString()
        };
        
        participantes.push(novoParticipante);
        salvarDados();
        atualizarTodasVisualizacoes();
        
        // Limpar formulário
        participanteForm.reset();
        
        // Mostrar mensagem de sucesso
        alert(`Participante "${nome}" cadastrado com sucesso!`);
    }
});

resgateForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const clienteId = document.getElementById('clienteResgate').value;
    const participanteId = document.getElementById('participanteResgate').value;
    const tipo = document.getElementById('tipoResgate').value;
    const valor = parseFloat(document.getElementById('valorResgate').value);
    
    if (clienteId && participanteId && tipo && valor > 0) {
        const participante = participantes.find(p => p.id === participanteId);
        const stats = calcularEstatisticasParticipante(participanteId);
        
        if (valor > stats.saldoDisponivel) {
            alert('Valor do resgate excede o saldo disponível do participante!');
            return;
        }
        
        const novoResgate = {
            id: Date.now().toString(),
            clienteId: clienteId,
            participanteId: participanteId,
            tipo: tipo,
            valor: valor,
            data: new Date().toISOString()
        };
        
        resgates.push(novoResgate);
        salvarDados();
        atualizarTodasVisualizacoes();
        
        // Limpar formulário
        resgateForm.reset();
        
        // Mostrar mensagem de sucesso
        alert(`Resgate de ${formatarMoeda(valor)} registrado com sucesso!`);
    }
});

// Event listener para atualizar participantes quando cliente for selecionado
document.getElementById('clienteResgate').addEventListener('change', atualizarSelectParticipantes);

// Inicialização do sistema
document.addEventListener('DOMContentLoaded', function() {
    // Carregar dados salvos
    atualizarTodasVisualizacoes();
    
    // Adicionar dados de exemplo se não houver dados
    if (clientes.length === 0) {
        // Cliente de exemplo
        const clienteExemplo = {
            id: '1',
            nome: 'Empresa ABC Ltda',
            valorInicial: 10000,
            dataCriacao: new Date().toISOString()
        };
        
        // Participante de exemplo
        const participanteExemplo = {
            id: '1',
            clienteId: '1',
            nome: 'João Silva',
            pontos: 500,
            dataCriacao: new Date().toISOString()
        };
        
        // Resgate de exemplo
        const resgateExemplo = {
            id: '1',
            clienteId: '1',
            participanteId: '1',
            tipo: 'pix',
            valor: 100,
            data: new Date().toISOString()
        };
        
        clientes.push(clienteExemplo);
        participantes.push(participanteExemplo);
        resgates.push(resgateExemplo);
        
        salvarDados();
        atualizarTodasVisualizacoes();
    }
});

// Função para exportar dados para Excel
function exportarParaExcel(tipo) {
    let dados = [];
    let nomeArquivo = '';
    
    switch(tipo) {
        case 'clientes':
            dados = clientes.map(cliente => {
                const stats = calcularEstatisticasCliente(cliente.id);
                return {
                    'Nome do Cliente': cliente.nome,
                    'Valor Inicial': formatarMoeda(cliente.valorInicial),
                    'Total Faturado': formatarMoeda(stats.totalLiberado),
                    'Total Créditado': formatarMoeda(stats.totalResgatado),
                    'Saldo Disponível': formatarMoeda(stats.saldoDisponivel),
                    'Número de Participantes': stats.numParticipantes,
                    'Data de Criação': new Date(cliente.dataCriacao).toLocaleDateString('pt-BR')
                };
            });
            nomeArquivo = 'clientes-premiacao';
            break;
            
        case 'participantes':
            dados = participantes.map(participante => {
                const cliente = clientes.find(c => c.id === participante.clienteId);
                const stats = calcularEstatisticasParticipante(participante.id);
                return {
                    'Cliente': cliente ? cliente.nome : 'N/A',
                    'Nome do Participante': participante.nome,
                    'Pontos/Valor Inicial': formatarMoeda(participante.pontos),
                    'Total Resgatado': formatarMoeda(stats.totalResgatado),
                    'Saldo Disponível': formatarMoeda(stats.saldoDisponivel),
                    'Data de Criação': new Date(participante.dataCriacao).toLocaleDateString('pt-BR')
                };
            });
            nomeArquivo = 'participantes-premiacao';
            break;
            
        case 'resgates':
            dados = resgates.map(resgate => {
                const cliente = clientes.find(c => c.id === resgate.clienteId);
                const participante = participantes.find(p => p.id === resgate.participanteId);
                return {
                    'Data': new Date(resgate.data).toLocaleDateString('pt-BR'),
                    'Cliente': cliente ? cliente.nome : 'N/A',
                    'Participante': participante ? participante.nome : 'N/A',
                    'Tipo de Resgate': getNomeTipoResgate(resgate.tipo),
                    'Valor': formatarMoeda(resgate.valor)
                };
            });
            nomeArquivo = 'resgates-premiacao';
            break;
            
        case 'todos':
            // Exportar todos os dados em uma única planilha
            const todosDados = [];
            
            // Adicionar cabeçalho
            todosDados.push(['=== CLIENTES ===']);
            todosDados.push(['Nome', 'Valor Inicial', 'Total Faturado', 'Total Créditado', 'Saldo Disponível', 'Participantes', 'Data Criação']);
            
            clientes.forEach(cliente => {
                const stats = calcularEstatisticasCliente(cliente.id);
                todosDados.push([
                    cliente.nome,
                    cliente.valorInicial,
                    stats.totalLiberado,
                    stats.totalResgatado,
                    stats.saldoDisponivel,
                    stats.numParticipantes,
                    new Date(cliente.dataCriacao).toLocaleDateString('pt-BR')
                ]);
            });
            
            todosDados.push([]);
            todosDados.push(['=== PARTICIPANTES ===']);
            todosDados.push(['Cliente', 'Nome', 'Pontos/Valor', 'Total Resgatado', 'Saldo Disponível', 'Data Criação']);
            
            participantes.forEach(participante => {
                const cliente = clientes.find(c => c.id === participante.clienteId);
                const stats = calcularEstatisticasParticipante(participante.id);
                todosDados.push([
                    cliente ? cliente.nome : 'N/A',
                    participante.nome,
                    participante.pontos,
                    stats.totalResgatado,
                    stats.saldoDisponivel,
                    new Date(participante.dataCriacao).toLocaleDateString('pt-BR')
                ]);
            });
            
            todosDados.push([]);
            todosDados.push(['=== RESGATES ===']);
            todosDados.push(['Data', 'Cliente', 'Participante', 'Tipo', 'Valor']);
            
            resgates.forEach(resgate => {
                const cliente = clientes.find(c => c.id === resgate.clienteId);
                const participante = participantes.find(p => p.id === resgate.participanteId);
                todosDados.push([
                    new Date(resgate.data).toLocaleDateString('pt-BR'),
                    cliente ? cliente.nome : 'N/A',
                    participante ? participante.nome : 'N/A',
                    getNomeTipoResgate(resgate.tipo),
                    resgate.valor
                ]);
            });
            
            dados = todosDados;
            nomeArquivo = 'sistema-premiacao-completo';
            break;
    }
    
    // Criar arquivo Excel
    if (tipo === 'todos') {
        exportarArrayParaExcel(dados, nomeArquivo);
    } else {
        exportarObjetosParaExcel(dados, nomeArquivo);
    }
}

// Função para exportar array de arrays para Excel
function exportarArrayParaExcel(dados, nomeArquivo) {
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    
    dados.forEach(row => {
        const csvRow = row.map(cell => {
            if (typeof cell === 'string' && cell.includes(',')) {
                return `"${cell}"`;
            }
            return cell;
        }).join(',');
        csvContent += csvRow + '\r\n';
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${nomeArquivo}-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Função para exportar array de objetos para Excel
function exportarObjetosParaExcel(dados, nomeArquivo) {
    if (dados.length === 0) {
        alert('Não há dados para exportar!');
        return;
    }
    
    const headers = Object.keys(dados[0]);
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    
    // Adicionar cabeçalhos
    csvContent += headers.join(',') + '\r\n';
    
    // Adicionar dados
    dados.forEach(row => {
        const csvRow = headers.map(header => {
            let cell = row[header];
            if (typeof cell === 'string' && cell.includes(',')) {
                cell = `"${cell}"`;
            }
            return cell;
        }).join(',');
        csvContent += csvRow + '\r\n';
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${nomeArquivo}-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Função para navegação do menu lateral
function navegarParaSecao(secao) {
    // Remover classe active de todos os itens
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Adicionar classe active ao item clicado
    event.target.classList.add('active');
    
    // Rolar para a seção
    const elemento = document.getElementById(secao);
    if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth' });
    }
}

// Adicionar event listeners para o menu
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para itens do menu
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const secao = this.getAttribute('href').substring(1);
            navegarParaSecao(secao);
        });
    });
});
