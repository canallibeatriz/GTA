//algoritimo 1
//saber quem é quem
//saber que o botão foi clicado (qual botão)
// trocar a foto e o nome dos personagens

//algoritimo 2


//variaveis
// é um pedacinho de memoria do computador que guarda um valor
//exemplo:
//let nome = "Lucia"
//let idade= 27
//let altura = 1.70
// let peso = 70

//função é um bloco de código que pode ser chamado para executar uma tarefa específica
//html = document
// queryselector= selecionar um elemento do html
// () = entre parenteses vai o seletor do elemento que queremos selecionar
// quem? classe= .nomedaclasse
//console.log= servirá para mostrar algo no console do navegador

let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

// () = Capsula teletransportadora

function escolherPersonagem(nomePersonagem, imagemPersonagem, cor){

    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem
    nome.style.color = cor
    // innerHTML = colocar algo dentro do HTML
    // src = colocar algo dentro do src da imagem

}

function lerFoto(foto){



    let leitor = new FileReader()
    leitor. readAsDataURL(foto.files[0])
    leitor.onload= async function(){

      let desenho=  await puter.ai.txt2img("transforme a pessoa dessa foto em um personagem de videogame: com contorno preto grosso, cores vivas, meio corpo, mantendo rosto parecido. Fundo totalmente transparente: sem cenário, sem chão e sem sombra." , 
            {
                model: "gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium"


        })

        escolherPersonagem('voce', desenho, '#f8639c')
}
}


