function denuncia() { 
    let secao = document.getElementById("comoDenunciar");
    secao.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

}

    let botao = document.getElementById("denunciar");
    botao.addEventListener("click", denuncia);  
    

