// Variável de controle
let sc_murilo_transformado = false;

// Função principal
function sc_murilo_transformar(){

    // Pegando elementos
    const nome = document.getElementById("sc_murilo_nome");
    const idade = document.getElementById("sc_murilo_idade");
    const hobby = document.getElementById("sc_murilo_hobby");
    const comida = document.getElementById("sc_murilo_comida");
    const time = document.getElementById("sc_murilo_time");
    const descricao = document.getElementById("sc_murilo_desc");
    const imagem = document.getElementById("sc_murilo_imagem");
    const body = document.getElementById("sc_murilo_body");
    const btn = document.getElementById("sc_murilo_btn");
    const card = document.getElementById("sc_murilo_card");

    // Ativa animação
    card.classList.add("sc_murilo_animacao");

    // Espera antes de trocar
    setTimeout(() => {

        // Vira herói
        if(sc_murilo_transformado == false){

            nome.innerHTML = "Gelado";
            idade.innerHTML = "30";
            hobby.innerHTML = "Deixar os outros frios";
            comida.innerHTML = "Pizza";
            time.innerHTML = "Metroville";

            descricao.innerHTML =
            "Soltar gelo, fica frio ai";

            // FOTO DO Gelado
            // Coloque a foto do herói na pasta e troque por: homemaranha.jpg
            imagem.src = "homemaranha.jpeg";

            body.style.background =
            "linear-gradient(135deg,#5a0000,#001f5a)";

            btn.innerHTML = "Voltar";

            sc_murilo_transformado = true;

        }else{

            // Volta ao normal
            nome.innerHTML = "Murilo Almeida";
            idade.innerHTML = "18 anos";
            hobby.innerHTML = "Jogar bola";
            comida.innerHTML = "Bife à cavalo";
            time.innerHTML = "Santos";

            descricao.innerHTML =
            "Gosto de futebol, tecnologia e jogos.";

            // FOTO NORMAL
            imagem.src = "murilo.jpeg";

            body.style.background =
            "linear-gradient(135deg,#141414,#2f2f2f)";

            btn.innerHTML = "Transformar!";

            sc_murilo_transformado = false;
        }

        // Remove animação
        card.classList.remove("sc_murilo_animacao");

    }, 250);
}
