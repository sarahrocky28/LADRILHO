const url = `https://picsum.photos/v2/list?page=12&limit=30`
const body = document.querySelector("body")
const main = document.querySelector("main")
const header = document.querySelector("header")
const Lua = document.querySelector("#Lua")



// Criação de função assincrona para buscar os dados da url
async function getDados(url) {
    // Variavel para armazenar os dados do fetch
    // O primeiro "await" dentro dos parenteses aguarda o retorno da busca
    // O segundo "await" aguarda os dados serem transformados em JSON
    const dados = await (await fetch(url)).json();

    //outro exemplo
    //const dadosRecebidos = await dados.json();
    filtrarDados(dados);
    // console.table(dados);
}
// Inicia a função getDados e passa a variável "url" como parâmetro de busca 
getDados(url);

//Função para filtrar os endereços (url's) das imagens recebidas
function filtrarDados(dados) {
    dados.forEach((elemento) => {
        inserirIMG(elemento.download_url, elemento.author);
    });
}

function estilizarMural() {
    body.className = "flex-col items-center justify-center bg-blue-200 p-10 transition-colors duration-500";
    main.classList.add("columns-1", "md:columns-2", "lg:columns-3", "*:mt-5", "gap-5");
    header.className = "flex justify-end  gap-7 "
    Lua.className = "size-13 m-5"
}

estilizarMural();


function inserirIMG(url, autor) {
    // Cria um container para agrupar imagem + nome
    let container = document.createElement("div");
    container.className = "relative"; // necessário pro texto ficar sobre a imagem

    let img = document.createElement("img");
    img.src = url;
    img.className = "w-full ";

    // Cria o elemento com o nome do autor
    let nome = document.createElement("p");
    nome.textContent = autor;
    nome.className = "absolute bottom-2 left-2 bg-black/50 text-white text-sm px-2 py-1 rounded";

    container.appendChild(img);
    container.appendChild(nome);
    main.appendChild(container);
}

//Modo escuro e claro



Lua.addEventListener("click", () => {
    const escuro = Lua.src.includes("moon-solid.png");

    if (escuro) {
        Lua.src = "./img/sun-solid.png";
        Lua.classList.add("brightness-0", "invert");//inverter a cor do sol
        body.classList.remove("bg-blue-200");
        body.classList.add("bg-blue-900");
    } else {
        Lua.src = "./img/moon-solid.png";
        Lua.classList.remove("brightness-0", "invert");
        body.classList.remove("bg-blue-900");
        body.classList.add("bg-blue-200",);
    }
});
console.log(Lua)