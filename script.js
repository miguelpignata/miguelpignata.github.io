const dadosFormacoes = {
    fundamental: {
        titulo: "Ensino Fundamental de 9 Anos",
        instituicao: "SESI",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Conclusão integral do Ensino Fundamental, desenvolvendo raciocínio lógico, comunicação e base multidisciplinar.",
        imagem: "https://raw.githubusercontent.com/miguelpignata/miguelpignata.github.io/refs/heads/main/Imagens/fundamental.png" 
    },
    quimica_geral: {
        titulo: "Curso de Química Geral",
        instituicao: "Formação Complementar",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Curso focado nos princípios fundamentais da química geral, reações e análise laboratorial.",
        imagem: "Imagens/quimica_geral.png"
    },
    quimica_ambiental: {
        titulo: "Curso de Química Ambiental",
        instituicao: "Formação Complementar",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Aprofundamento teórico e prático nos fundamentos de meio ambiente, condições dos aquíferos e camadas de ozônio.",
        imagem: "Imagens/quimica_ambiental.png"
    },
        servicenow: {
        titulo: "Desenvolvimento e Análise ServiceNow",
        instituicao: "ServiceNow",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Capacitação na plataforma ServiceNow para automação de fluxos de trabalho, administração de instâncias e preparação para certificação.",
        imagem: "https://raw.githubusercontent.com/miguelpignata/miguelpignata.github.io/refs/heads/main/Imagens/servicenow.png"
    },
        ia_github: {
        titulo: "IA no GitHub",
        instituicao: "GitHub / Formação Complementar",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Aplicação de recursos de inteligência artificial no desenvolvimento, revisão e organização de projetos no GitHub.",
        imagem: "Imagens/IA_no_github.png"
    },
        intersesi2024: {
        titulo: "Intersesi 2024",
        instituicao: "SESI",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Certificado de honra ao mérito em reconhecimento ao empenho e dedicação, contribuindo coletivamente para o time",
        imagem: "Imagens/intersesi2024.jpeg"
    }
};

const modal = document.getElementById("modal-certificado");
const btnFechar = document.getElementById("fechar-modal");
const cardsClicaveis = document.querySelectorAll(".card-clicavel");

const modalTitulo = document.getElementById("modal-titulo");
const modalInstituicao = document.getElementById("modal-instituicao");
const modalStatus = document.getElementById("modal-status");
const modalDescricao = document.getElementById("modal-descricao");
const certificadoContainer = document.getElementById("certificado-container");
const modalDownload = document.getElementById("modal-download");

cardsClicaveis.forEach(card => {
    card.addEventListener("click", () => {
        const chave = card.getAttribute("data-cert");
        const info = dadosFormacoes[chave];

        if (!info) return;

        modalTitulo.textContent = info.titulo;
        modalInstituicao.textContent = info.instituicao;
        modalStatus.textContent = info.status;
        modalStatus.className = `status ${info.classeStatus}`;
        modalDescricao.textContent = info.descricao;

        certificadoContainer.innerHTML = "";
        const img = document.createElement("img");
        img.src = info.imagem;
        img.alt = `Certificado de ${info.titulo}`;

        img.onerror = () => {
            certificadoContainer.innerHTML = `
                <div class="certificado-placeholder">
                    <i class="fa-regular fa-image"></i>
                    <p>Imagem ainda não adicionada.<br>Salve o arquivo em: <strong>${info.imagem}</strong></p>
                </div>
            `;
            modalDownload.style.display = "none";
        };

        img.onload = () => {
            modalDownload.href = info.imagem;
            modalDownload.style.display = "inline-flex";
        };

        certificadoContainer.appendChild(img);
        modal.classList.add("ativo");
        modal.setAttribute("aria-hidden", "false");
    });
});

function fecharModal() {
    modal.classList.remove("ativo");
    modal.setAttribute("aria-hidden", "true");
}

btnFechar.addEventListener("click", fecharModal);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        fecharModal();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modal.classList.contains("ativo")) {
        fecharModal();
    }
});

const formContato = document.getElementById("form-contato");
if (formContato) {
    formContato.addEventListener("submit", (evento) => {
        evento.preventDefault();
        alert("Mensagem enviada, muito obrigado!");
        formContato.reset();
    });
}