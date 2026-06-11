document.addEventListener("DOMContentLoaded", function() {
    
    // Lista com as 8 perguntas completas
    const todasPerguntas = [
        // --- FASE 1 (0 a 3) ---
        {
            q: "1. Qual é o principal foco da Agricultura Sustentável?",
            opcoes: ["Aumentar o uso de produtos químicos.", "Reduzir os impactos ambientais no campo.", "Abandonar completamente as máquinas agrícolas."],
            correta: 1
        },
        {
            q: "2. Qual o papel social e econômico da produção no campo?",
            opcoes: ["Fornecer alimentos para a população e gerar empregos.", "Apenas exportar produtos sem abastecer o país.", "Substituir todas as florestas por cidades."],
            correta: 0
        },
        {
            q: "3. O que está entre as ações de Preservação Ambiental?",
            opcoes: ["Proteger florestas, rios e a biodiversidade.", "Gastar mais água para limpar o solo.", "Focar apenas no lucro imediato."],
            correta: 0
        },
        {
            q: "4. Como podemos produzir sem esgotar a natureza?",
            opcoes: ["Não é possível produzir sem destruir tudo.", "Ignorando o futuro e focando só no hoje.", "Mantendo o equilíbrio com o meio ambiente."],
            correta: 2
        },
        // --- FASE 2 (4 a 7) ---
        {
            q: "5. Na adubação orgânica, o que é utilizado para enriquecer o solo?",
            opcoes: ["Produtos sintéticos concentrados.", "Restos de folhas, cascas e matéria orgânica.", "Plásticos e metais triturados."],
            correta: 1
        },
        {
            q: "6. Qual a importância de rotacionar as culturas (mudar a plantação) no solo?",
            opcoes: ["Evitar o desgaste dos nutrientes do solo.", "Deixar o campo esteticamente mais bonito.", "Aumentar a quantidade de pragas."],
            correta: 0
        },
        {
            q: "7. O uso consciente da água na irrigação serve para:",
            opcoes: ["Inundar o solo para garantir que não seque.", "Evitar o desperdício desse recurso vital.", "Acelerar o crescimento com química."],
            correta: 1
        },
        {
            q: "8. Quem se beneficia a longo prazo com a conservação do solo?",
            opcoes: ["Ninguém, pois o solo se recupera sozinho.", "Apenas os animais que vivem na floresta.", "Toda a sociedade e as futuras gerações."],
            correta: 2
        }
    ];

    let faseAtual = 1;
    let pontuacaoTotal = 0;
    let quizConcluido = false; // Controla se o jogo terminou

    const quizContainer = document.getElementById("quiz-container");
    const btnEnviar = document.getElementById("btn-enviar-quiz");
    const resultadoDiv = document.getElementById("resultado-quiz");
    const faseTitulo = document.getElementById("fase-titulo");
    const faseDescricao = document.getElementById("fase-descricao");

    // Retorna apenas as perguntas da fase em que o usuário está
    function obterPerguntasDaFase() {
        return faseAtual === 1 ? todasPerguntas.slice(0, 4) : todasPerguntas.slice(4, 8);
    }

    function carregarFase() {
        if (!quizContainer) return;
        
        // Limpa a tela para a nova fase
        quizContainer.innerHTML = "";
        resultadoDiv.style.display = "none";

        // Atualiza os textos do topo
        faseTitulo.innerText = `Desafio Solo Vivo: Fase ${faseAtual}`;
        faseDescricao.innerText = faseAtual === 1 
            ? "Responda às 4 primeiras perguntas para liberar a próxima fase!"
            : "Você chegou à fase final! Responda às últimas 4 perguntas.";
        
        btnEnviar.innerText = faseAtual === 1 ? "Avançar para Fase 2" : "Finalizar Quiz";

        const perguntasFase = obterPerguntasDaFase();

        perguntasFase.forEach((item, indexP) => {
            const bloco = document.createElement("div");
            bloco.classList.add("pergunta-bloco");

            const titulo = document.createElement("p");
            titulo.innerText = item.q;
            bloco.appendChild(titulo);

            item.opcoes.forEach((opcao, indexO) => {
                const label = document.createElement("label");
                label.classList.add("opcoes-label");

                const radio = document.createElement("input");
                radio.type = "radio";
                
                // Nome único baseado no índice global da pergunta para não chocar as fases
                const indiceGlobal = faseAtual === 1 ? indexP : indexP + 4;
                radio.name = `pergunta${indiceGlobal}`;
                radio.value = indexO;

                label.appendChild(radio);
                label.appendChild(document.createTextNode(opcao));
                bloco.appendChild(label);
            });

            quizContainer.appendChild(bloco);
        });
        
        // Rola a página suavemente para o topo do quiz
        window.scrollTo({ top: quizContainer.offsetTop - 100, behavior: 'smooth' });
    }

    if (btnEnviar) {
        btnEnviar.addEventListener("click", function() {
            // Se o quiz já terminou e o usuário clicou em reiniciar
            if (quizConcluido) {
                faseAtual = 1;
                pontuacaoTotal = 0;
                quizConcluido = false;
                btnEnviar.style.backgroundColor = "#2e693b"; 
                carregarFase();
                return;
            }

            const perguntasFase = obterPerguntasDaFase();
            let acertouNestaFase = 0;
            let tudoRespondido = true;

            perguntasFase.forEach((item, indexP) => {
                const indiceGlobal = faseAtual === 1 ? indexP : indexP + 4;
                const selecionado = document.querySelector(`input[name="pergunta${indiceGlobal}"]:checked`);
                
                if (!selecionado) {
                    tudoRespondido = false;
                } else if (parseInt(selecionado.value) === item.correta) {
                    acertouNestaFase++;
                }
            });

            if (!tudoRespondido) {
                alert("Por favor, responda todas as perguntas desta fase antes de continuar!");
                return;
            }

            pontuacaoTotal += acertouNestaFase;

            if (faseAtual === 1) {
                // Transição para a Fase 2
                faseAtual = 2;
                alert(`Boa! Você concluiu a Fase 1 acertando ${acertouNestaFase} de 4. Vamos para a Fase 2!`);
                carregarFase();
            } else {
                // Fim do Jogo Local (SEM REDIRECIONAR)
                quizContainer.innerHTML = ""; // Limpa as perguntas
                faseTitulo.innerText = "Desafio Concluído! 🎉";
                faseDescricao.innerText = "Obrigado por jogar e aprender sobre conservação ambiental.";

                resultadoDiv.style.display = "block";
                resultadoDiv.innerHTML = `🌱 Parabéns!<br>Sua pontuação final foi de <strong>${pontuacaoTotal} acertos</strong> de um total de 8 perguntas.`;
                
                // Transforma o botão em uma opção para reiniciar o jogo
                quizConcluido = true;
                btnEnviar.innerText = "Jogar Novamente";
                btnEnviar.style.backgroundColor = "#1b3d22"; // Muda a cor para indicar reinício
            }
        });
    }

    // Inicializa a primeira fase
    carregarFase();
});