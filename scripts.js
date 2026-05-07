





function adicionarTarefa() {
    let lista = document.querySelector("input").value

    let li = document.createElement("li")
    li.innerHTML = lista + '<span onclick="deletarTarefa(this)">❌</span>'

    document.querySelector("ul").appendChild(li)

    lista = ""
}

function deletarTarefa(li) {
    li.parentElement.remove()
}