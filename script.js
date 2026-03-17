async function converter() {
    const reais = document.getElementById("valorReais").value;
    const campoDescricao = document.getElementById("resultado");
    //queridos alunos sua chave aqui abaixo.
    const chave = "90b86576167f239053b1e2bd"
    const url = `https://v6.exchangerate-api.com/v6/90b86576167f239053b1e2bd/latest/BRL
`;
    try{
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if(dados.result === "success") {
            campoDescricao.style.color = "green"
            //SE a API funcionou, faz a conta
            const cotacao = dados.conversion_rates.USD;
            const total = reais * cotacao;
            campoDescricao.innerHTML = "Em Dólar: $ " + total.toFixed(2);
        }else{
            //ELSE: Erro da API (ex: chave errada)
            campoDescricao.innerHTML = "Erro: Chave inválida"
        }

        } catch (erro) {
            campoDescricao.style.color = "red"
            //CATCH: Erro de rede (ex: sem internet)
            campoDescricao.innerHTML = "Erro: Sem conexão com a internet!";
        }


    
    
}