
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});


const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

let userInput = [];


window.addEventListener('keydown', (e) => {

    userInput.push(e.key);


    console.log('Tecla pressionada:', e.key);


    if (userInput.length > konamiCode.length) {
        userInput.shift();
    }


    if (userInput.join('') === konamiCode.join('')) {
        console.log('Konami Code ativado!');


        document.body.classList.toggle('party-mode');


        if (document.body.classList.contains('party-mode')) {
            alert('Modo Festa Ativado!');
        } else {
            alert('Modo Festa Desativado!');
        }


        userInput = [];
    }
});