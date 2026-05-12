const url = `https://picsum.photos/v2/list?page=10&limit=20`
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
    const urlIMG = dados.forEach((elemento) => {
        inserirIMG(elemento.download_url);
    });
}

function estilizarMural() {
    body.className = "flex-col items-center justify-center bg-yellow-400 p-10";
    main.classList.add("columns-3", "*:mt-5", "gap-5");
    header.className = "flex justify-end  gap-7 "
    Lua.className = "size-13 m-5"
}

estilizarMural();


function inserirIMG(url) {

    //Cria o elemento IMG 
    let img = document.createElement("img")
    //Adiciona o valor da url recebida dentro da propidade src (source)
    img.src = url

    main.appendChild(img)
}

//Modo escuro e claro



Lua.addEventListener("click", () => {
    const escuro = Lua.src.includes("moon-solid.png");

    if (escuro) {
        Lua.src = "./img/sun-solid.png";
    } else {
        Lua.src = "./img/moon-solid.png";
    }
});
console.log(Lua)