//document = o objeto que representa TODO meu documento do HTML




document.addEventListener('DOMContentLoaded', () => {//<<<< isso uma função anônima que vai indicar pra fazer o que estiver dentro das chaves assim que o bendito do evento acontecer, que no caso é o DOMContentLoaded, que indica que o HTML terminou de carregar
    //.addEventList um método que escuta basicamente u evento, e quando esse tal evento acontece vai ser executado o código que digitei dentro da função
    //DOMContentLoaded eu tive que colocar esse bendito pois de alguma forma meu documento antes não carregava o DOM completo e o javascript não funcionava. E com essa função isso indica que o HTML terminou de carregar. Garantindo que o botão e o video já carregaram junto também


    const botaoMenu = document.getElementById('menu');//essa linha vai pegar o elemento do botão de menu e armazenar na variável botaoMenu, que vai ser usada para adicionar o evento de clique no botão
    const listaNavegacao = document.querySelector('.navegacao');//essa linha vai pegar o elemento da lista de navegação e armazenar na variável listaNavegacao, que vai ser usada para adicionar ou remover a classe ativo quando o botão for clicado
    if(botaoMenu && listaNavegacao){
        botaoMenu.addEventListener('click', ()=>{
            listaNavegacao.classList.toggle('ativo');
        });
    }








    const video = document.querySelector('.video-inicio video');
    const btn = document.getElementById('btn-musica');
    //variáveis constantessss
//^^^^^ai em cima declarei as variáveis video e btn, que vão receber o elemento de vídeo e o botão de música, respectivamente. O querySelector vai pegar o primeiro elemento que ele encontrar com a classe video-inicio e dentro dele vai pegar o elemento de vídeo. Já o getElementById vai pegar o elemento com o id btn-musica.
    console.log('Video:', video);
    console.log('Btn:', btn);

    if (!video || !btn) {//se o video ou o botao não forem encontrados vai mostrar 'Elementos não encontrados' no caso se um dos doisforem, ai entra no if por causa das duas concatenações || que significa "ou" e a interrogação e nao
        console.error('Elementos não encontrados!');//mostra isso ai
        return;
    }

    video.muted = true;//podendo ser mudo ou não e força no html a começar sem o som
    btn.classList.add('mudo');

    btn.addEventListener('click', () => {
        video.muted = !video.muted;
        btn.classList.toggle('mudo');//o css que faz restante do trabalho, que é mudar o ícone do botão de mudo para não mudo e vice-versa. O toggle vai adicionar a classe se ela não estiver presente e remover se ela estiver presente
    });
});   

$(document).ready(function () {
    const $imagens = $('.imagens-dinamicas img')

    if($imagens.length > 1){
        let indiceAtual = 0;
        let camadaZ = 2;

        $imagens.css({left: '100%', zIndex: 1});
        $imagens.eq(0).css({ left: '0%', zIndex: camadaZ});

        setInterval(function (){
            indiceAtual = (indiceAtual + 1) % $imagens.length;
            camadaZ++

            $imagens.eq(indiceAtual)
            .css({left: '100%', zIndex: camadaZ})
            .animate({left:'0%'}, 800);

        }, 3500);
    }
    
});