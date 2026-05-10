let display = document.getElementById('display');
let expressao = '';

function adicionarNumero(num) {
    expressao += num;
    atualizarDisplay();
}

function adicionarOperador(op) {
    if (expressao !== '' && !isOperador(expressao.slice(-1))) {
        expressao += op;
        atualizarDisplay();
    }
}

function adicionarPonto() {
    const ultimoOperador = Math.max(
        expressao.lastIndexOf('+'),
        expressao.lastIndexOf('-'),
        expressao.lastIndexOf('*'),
        expressao.lastIndexOf('/')
    );
    
    const ultimoNumero = expressao.substring(ultimoOperador + 1);
    
    if (!ultimoNumero.includes('.')) {
        expressao += '.';
        atualizarDisplay();
    }
}

function deletar() {
    expressao = expressao.slice(0, -1);
    atualizarDisplay();
}

function limpar() {
    expressao = '';
    atualizarDisplay();
}

function calcular() {
    try {
        if (expressao !== '') {
            // Substituir os símbolos visuais pelos operadores
            let calc = expressao.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');
            
            // Avaliar a expressão
            let resultado = eval(calc);
            
            // Mostrar o resultado com até 10 casas decimais
            expressao = Math.round(resultado * 10000000000) / 10000000000;
            atualizarDisplay();
        }
    } catch (error) {
        display.value = 'Erro';
        expressao = '';
        setTimeout(() => {
            atualizarDisplay();
        }, 1500);
    }
}

function atualizarDisplay() {
    display.value = expressao || '0';
}

function isOperador(char) {
    return char === '+' || char === '-' || char === '*' || char === '/' || 
           char === '÷' || char === '×' || char === '−';
}

// Suporte para teclado
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        adicionarNumero(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        e.preventDefault();
        adicionarOperador(e.key);
    } else if (e.key === '.') {
        e.preventDefault();
        adicionarPonto();
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calcular();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deletar();
    } else if (e.key === 'Escape') {
        limpar();
    }
});