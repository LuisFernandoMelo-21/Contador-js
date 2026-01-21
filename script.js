let contador = 0;

const valor = document.getElementById('valor');
const botaomais = document.getElementById('mais');
const botaomenos = document.getElementById('menos');
const botaozerar = document.getElementById('zerar');
const botaomais5 = document.getElementById('mais5');
const botaomenos5 = document.getElementById('menos5');

function atualizarCor() {
    valor.classList.remove('positivo', 'negativo', 'zero');

    if (contador > 0) {
        valor.classList.add('positivo');
    } else if (contador < 0) {
        valor.classList.add('negativo');
    } else {
        valor.classList.add('zero');
    }
}

botaomais.addEventListener('click', () => {
    contador++;
    valor.textContent = contador;
    atualizarCor();
});

botaomenos.addEventListener('click', () => {
    contador--;
    valor.textContent = contador;
    atualizarCor();
});

botaozerar.addEventListener('click', () => {
    contador = 0;
    valor.textContent = contador;
    atualizarCor();
});

botaomais5.addEventListener('click', () => {
    contador += 5;
    valor.textContent = contador;
    atualizarCor();
});

botaomenos5.addEventListener('click', () => {
    contador -= 5;
    valor.textContent = contador;
    atualizarCor();
});

atualizarCor();
