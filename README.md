<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Transformação do Murilo</title>
    <style>
        /* Reset da página */
        *{
            margin:0;
            padding:0;
            box-sizing:border-box;
        }

        /* Fundo principal */
        #sc_murilo_body{
            min-height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            font-family:Arial, Helvetica, sans-serif;
            background:linear-gradient(135deg,#141414,#2f2f2f);
            overflow:hidden;
            transition:0.7s ease;
        }

        /* Luz decorativa */
        .sc_murilo_luz{
            position:absolute;
            width:550px;
            height:550px;
            background:crimson;
            border-radius:50%;
            filter:blur(150px);
            opacity:0.25;
        }

        /* Container principal */
        .sc_murilo_container{
            width:100%;
            display:flex;
            justify-content:center;
            padding:20px;
            position:relative;
        }

        /* Card principal */
        .sc_murilo_card{
            width:390px;
            padding:30px;
            border-radius:30px;
            background:rgba(255,255,255,0.08);
            backdrop-filter:blur(14px);
            border:1px solid rgba(255,255,255,0.1);
            color:white;
            box-shadow:0px 10px 40px rgba(0,0,0,0.5);
            transition:transform 0.4s ease, opacity 0.4s ease, box-shadow 0.4s ease;
        }

        /* Efeito da transformação */
        .sc_murilo_animacao{
            transform:scale(0.96);
            opacity:0.6;
        }

        /* Topo */
        .sc_murilo_topo{
            text-align:center;
        }

        /* Foto */
        .sc_murilo_topo img{
            width:180px;
            height:180px;
            border-radius:50%;
            object-fit:cover;
            border:4px solid white;
            margin-bottom:15px;
            transition:0.5s ease;
        }

        /* Nome */
        .sc_murilo_topo h1{
            margin-bottom:10px;
        }

        /* Descrição */
        .sc_murilo_topo p{
            opacity:0.8;
            line-height:22px;
        }

        /* Área das informações */
        .sc_murilo_infos{
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:14px;
            margin-top:28px;
        }

        /* Cards internos */
        .sc_murilo_info{
            background:rgba(255,255,255,0.07);
            padding:15px;
            border-radius:18px;
            text-align:center;
            transition:0.3s ease;
        }

        /* Hover */
        .sc_murilo_info:hover{
            transform:translateY(-4px);
        }

        /* Título */
        .sc_murilo_info h3{
            margin-bottom:8px;
            color:#ff4d73;
        }

        /* Botão */
        #sc_murilo_btn{
            width:100%;
            margin-top:25px;
            padding:15px;
            border:none;
            border-radius:18px;
            background:linear-gradient(to right,crimson,#ff4d73);
            color:white;
            font-size:16px;
            cursor:pointer;
            transition:0.3s ease;
        }

        /* Hover botão */
        #sc_murilo_btn:hover{
            transform:translateY(-2px);
            box-shadow:0px 0px 20px rgba(255,0,0,0.5);
        }

        /* Responsividade */
        @media(max-width:500px){
            .sc_murilo_card{
                width:100%;
            }
            .sc_murilo_infos{
                grid-template-columns:1fr;
            }
            .sc_murilo_topo img{
                width:145px;
                height:145px;
            }
        }
    </style>
</head>
<body id="sc_murilo_body">
    <div class="sc_murilo_container">
        <div class="sc_murilo_card" id="sc_murilo_card">
            <div class="sc_murilo_topo">
                <img id="sc_murilo_imagem" src="murilo.jpeg" alt="Foto do Murilo">
                <h1 id="sc_murilo_nome">Murilo Almeida</h1>
                <p id="sc_murilo_desc">Gosto de futebol, tecnologia e jogos.</p>
            </div>

            <div class="sc_murilo_infos">
                <div class="sc_murilo_info">
                    <h3>Idade</h3>
                    <p id="sc_murilo_idade">18 anos</p>
                </div>
                <div class="sc_murilo_info">
                    <h3>Hobby</h3>
                    <p id="sc_murilo_hobby">Jogar bola</p>
                </div>
                <div class="sc_murilo_info">
                    <h3>Comida</h3>
                    <p id="sc_murilo_comida">Bife à cavalo</p>
                </div>
                <div class="sc_murilo_info">
                    <h3>Time</h3>
                    <p id="sc_murilo_time">Santos</p>
                </div>
            </div>

            <button id="sc_murilo_btn" onclick="sc_murilo_transformar()">Transformar!</button>
        </div>
    </div>

    <script>
        let sc_murilo_transformado = false;

        function sc_murilo_transformar(){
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

            card.classList.add("sc_murilo_animacao");

            setTimeout(() => {
                if(!sc_murilo_transformado){
                    nome.innerHTML = "Gelado";
                    idade.innerHTML = "30";
                    hobby.innerHTML = "Deixar os outros frios";
                    comida.innerHTML = "Pizza";
                    time.innerHTML = "Metroville";
                    descricao.innerHTML = "Soltar gelo, fica frio ai";
                    imagem.src = "homemaranha.jpeg";
                    body.style.background = "linear-gradient(135deg,#5a0000,#001f5a)";
                    btn.innerHTML = "Voltar";
                    sc_murilo_transformado = true;
                } else {
                    nome.innerHTML = "Murilo Almeida";
                    idade.innerHTML = "18 anos";
                    hobby.innerHTML = "Jogar bola";
                    comida.innerHTML = "Bife à cavalo";
                    time.innerHTML = "Santos";
                    descricao.innerHTML = "Gosto de futebol, tecnologia e jogos.";
                    imagem.src = "murilo.jpeg";
                    body.style.background = "linear-gradient(135deg,#141414,#2f2f2f)";
                    btn.innerHTML = "Transformar!";
                    sc_murilo_transformado = false;
                }
                card.classList.remove("sc_murilo_animacao");
            }, 250);
        }
    </script>
</body>
</html>
