document.addEventListener("DOMContentLoaded", (e) => {
    const sobre = document.querySelector("footer")
    fetch('sobre.json')
    .then(response => response.json())
    .then(dados => {
        console.log(dados)
        sobre.innerHTML = `
            <p style="text-align: center;">Desenvolvido por ${dados.autor}, em ${dados.data}.</p>
            <p style="text-align: center;">Contatos: ${dados.contatos[0]}</p>
        ` 
    })
})