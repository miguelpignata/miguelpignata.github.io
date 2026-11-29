
const dadosFormacoes = {
    fundamental: {
        titulo: "Ensino Fundamental de 9 Anos",
        instituicao: "Formação Básica Concluída",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Conclusão integral do Ensino Fundamental, desenvolvendo raciocínio lógico, comunicação e base multidisciplinar.",
        imagem: "imagens/certificado-fundamental.jpg" // Coloque o arquivo aqui
    },
    quimica: {
        titulo: "Curso de Química",
        instituicao: "Formação Complementar",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Curso focado nos princípios fundamentais da química geral, reações e análise laboratorial.",
        imagem: "imagens/quimica_geral.png"
    },
        quimica: {
        titulo: "Curso de Química",
        instituicao: "Formação Complementar",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Aprofundamento teórico e prático nos fundamentos de meio ambiente, condições dos aquíferos e camadas de ozônio.",
        imagem: "imagens/quimica_ambiemntal.png"
    },
        servicenow: {
        titulo: "Desenvolvimento e Análise ServiceNow",
        instituicao: "ServiceNow / Formação Técnica",
        status: "Concluído",
        classeStatus: "concluido",
        descricao: "Capacitação na plataforma ServiceNow para automação de fluxos de trabalho, administração de instâncias e preparação para certificação.",
        imagem: "imagens/servicenow.png"
    },
    medio: {
        titulo: "Ensino Médio",
        instituicao: "SESI Amparo",
        status: "Em andamento",
        classeStatus: "andamento",
        descricao: "Cursando o Ensino Médio com foco em preparação acadêmica para o ensino superior e integração com o ensino técnico.",

    },
    senai: {
        titulo: "Técnico em Desenvolvimento de Sistemas",
        instituicao: "SENAI",
        status: "Em andamento",
        classeStatus: "andamento",
        descricao: "Formação técnica abrangendo lógica de programação, front-end, back-end (Node.js), bancos de dados relacionais e metodologias ágeis.",
        imagem: "imagens/certificado-senai.jpg" // Coloque o arquivo aqui
    },
    ingles: {
        titulo: "Aperfeiçoamento da Língua Inglesa",
        instituicao: "Curso Extracurricular",
        status: "Em andamento",
        classeStatus: "andamento",
        descricao: "Desenvolvimento de leitura técnica, conversação e compreensão auditiva voltadas ao mercado global de tecnologia.",
        imagem: "imagens/certificado-ingles.jpg" // Coloque o arquivo aqui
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