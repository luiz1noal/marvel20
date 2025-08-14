
class GerenciadorProdutos {
    constructor() {
        this.article = null;
        this.div = null;
        this.div2 = null;
        this.h3 = null;
        this.p1 = null;
        this.input = null;
        this.p2 = null;
        this.span = null;
        this.aLink = null;
        this.main = null;
        this.section = null;
        this.footer = null;
        this.h2 = null;
        this.p3 = null;
        this.span2 = null;
        this.aLink2 = null;

        this.produto = JSON.parse(localStorage.getItem('prodArr')) || [];
        this.cod = JSON.parse(localStorage.getItem('codArr')) || [];
        this.preco = JSON.parse(localStorage.getItem('precoArr')) || [];
        this.link = JSON.parse(localStorage.getItem('linkArr')) || [];
        this.descricao = JSON.parse(localStorage.getItem('descArr')) || [];
        this.qtd = JSON.parse(localStorage.getItem('qtdArr')) || [];
        this.totalCompra = JSON.parse(localStorage.getItem('totCompArr')) || [];
    }

    criarElementos() {
        this.article = document.createElement('article');
        this.div = document.createElement('div');
        this.div2 = document.createElement('div');
        this.h3 = document.createElement('h3');
        this.p1 = document.createElement('p');
        this.input = document.createElement('input');
        this.p2 = document.createElement('p');
        this.span = document.createElement('span');
        this.aLink = document.createElement('a');
        this.main = document.createElement('main');
        this.section = document.createElement('section');
        this.footer = document.createElement('footer');
        this.h2 = document.createElement('h2');
        this.p3 = document.createElement('p');
        this.span2 = document.createElement('span');
        this.aLink2 = document.createElement('a');
    }
}

const gerenciador = new GerenciadorProdutos();
gerenciador.criarElementos();

gerenciador.h3.textContent = "Título do produto";
gerenciador.article.appendChild(gerenciador.h3);
document.body.appendChild(gerenciador.article);

class GetDados {
    constructor() {
        this.login = '';
        this.senha = '';
        this.qtdCont = 0;
        this.valor = 0;
        this.totalGeral = 0;
        this.cesta = null;
        this.loginAut = null;

        this.usr = JSON.parse(localStorage.getItem("usrArr")) || [];
        this.snh = JSON.parse(localStorage.getItem("snhArr")) || [];

        this.produto = JSON.parse(localStorage.getItem("prodArr")) || [];
        this.cod = JSON.parse(localStorage.getItem("codArr")) || [];
        this.preco = JSON.parse(localStorage.getItem("precoArr")) || [];
        this.link = JSON.parse(localStorage.getItem("linkArr")) || [];
        this.descricao = JSON.parse(localStorage.getItem("descArr")) || [];

        this.qtd = JSON.parse(localStorage.getItem("qtdArr")) || [];
        this.totalCompra = JSON.parse(localStorage.getItem("totCompArr")) || [];
    }

    salvarLocalStorage() {
        localStorage.setItem("prodArr", JSON.stringify(this.produto));
        localStorage.setItem("codArr", JSON.stringify(this.cod));
        localStorage.setItem("precoArr", JSON.stringify(this.preco));
        localStorage.setItem("linkArr", JSON.stringify(this.link));
        localStorage.setItem("descArr", JSON.stringify(this.descricao));
        localStorage.setItem("qtdArr", JSON.stringify(this.qtd));
        localStorage.setItem("totCompArr", JSON.stringify(this.totalCompra));
        localStorage.setItem("usrArr", JSON.stringify(this.usr));
        localStorage.setItem("snhArr", JSON.stringify(this.snh));
    }

    adicionarProduto(prod, codig, prec, lnk, descri) {
        if (!prod || !codig || isNaN(prec)) {
            alert("Preencha todos os campos corretamente antes de adicionar o produto!");
            return;
        }

        const precoNum = Number(prec);
        const qtdInicial = 1;

        this.produto.push(prod);
        this.cod.push(codig);
        this.preco.push(precoNum);
        this.link.push(lnk);
        this.descricao.push(descri);
        this.qtd.push(qtdInicial);
        this.totalCompra.push(Number((precoNum * qtdInicial).toFixed(2)));

        this.salvarLocalStorage();
        alert(`Produto "${prod}" adicionado com sucesso!`);
    }
}


/////////////////


class Carrinho {
    constructor() {
        this.itens = JSON.parse(localStorage.getItem('carrinho')) || [];
        this.container = document.getElementById('carrinhoContainer');
    }

    adicionar(produto, descricao, quantidade, preco) {
        const index = this.itens.findIndex(item => item.produto === produto);
        if (index >= 0) {
            this.itens[index].quantidade += quantidade;
            this.itens[index].total = this.itens[index].quantidade * preco;
        } else {
            this.itens.push({
                produto,
                descricao,
                quantidade,
                preco,
                total: quantidade * preco
            });
        }
        this.salvar();
        this.render();
    }
    limpar() {
        this.itens = [];
        this.salvar();
        this.render();
    }

    toggle() {
        const container = document.getElementById('carrinhoContainer');
        container.classList.toggle('aberto');
        this.render();
    }
    

    render() {
        if (!this.container) this.container = document.getElementById('carrinhoContainer');
        this.container.innerHTML = '';

        if (this.itens.length === 0) {
            this.container.innerHTML = '<p>Seu carrinho está vazio!</p>';
            return;
        }

        this.itens.forEach(item => {
            const div = document.createElement('div');
            div.className = 'item-carrinho';
            div.innerHTML = `
                ${item.quantidade} x ${item.produto} - R$ ${item.total.toFixed(2).replace('.', ',')}
            `;
            this.container.appendChild(div);
        });

        const totalGeral = this.itens.reduce((acc, i) => acc + i.total, 0);
        const totalDiv = document.createElement('div');
        totalDiv.className = 'total-carrinho';
        totalDiv.innerHTML = `<b>Total: R$ ${totalGeral.toFixed(2).replace('.', ',')}</b>`;
        this.container.appendChild(totalDiv);
    }

    salvar() {
        localStorage.setItem('carrinho', JSON.stringify(this.itens));
    }
}



////////////////////////


class Loja {
    constructor() {
        // Produtos
        this.produto = JSON.parse(localStorage.getItem('prodArr')) || [];
        this.cod = JSON.parse(localStorage.getItem('codArr')) || [];
        this.preco = JSON.parse(localStorage.getItem('precoArr')) || [];
        this.link = JSON.parse(localStorage.getItem('linkArr')) || [];
        this.descricao = JSON.parse(localStorage.getItem('descArr')) || [];

        // Usuários e senhas
        this.usr = JSON.parse(localStorage.getItem('usrArr')) || [];
        this.snh = JSON.parse(localStorage.getItem('snhArr')) || [];

        // Carrinho
        this.qtd = JSON.parse(localStorage.getItem('qtdArr')) || Array(this.produto.length).fill(0);
        this.totalCompra = JSON.parse(localStorage.getItem('totCompArr')) || Array(this.produto.length).fill(0);
        this.totalGeral = 0;

        this.carrinho = new Carrinho();
    }

    montaHTML() {
        let main = document.createElement('main');
        main.className = 'container';
        document.body.appendChild(main);

        let section = document.createElement('section');
        section.className = 'products-container';
        main.appendChild(section);

        for (let i = 0; i < this.produto.length; i++) {
            let article = document.createElement('article');
            article.className = 'card';
            section.appendChild(article);

            // Imagem
            let div = document.createElement('div');
            div.className = 'product-image';
            div.id = 'img-' + i;
            div.style.backgroundImage = `url(imagens/img${i}.jpg)`;
            div.onclick = () => this.abreLink(i);
            article.appendChild(div);

            // Nome
            let h3 = document.createElement('h3');
            h3.id = 'nome' + i;
            h3.innerText = this.produto[i];
            article.appendChild(h3);

            // Preço
            let p2 = document.createElement('p');
            p2.innerText = 'R$ ';
            let span = document.createElement('span');
            span.id = 'preco-' + i;
            span.className = 'bold';
            span.innerText = this.preco[i].toFixed(2).replace('.', ',');
            p2.appendChild(span);
            article.appendChild(p2);

            // Input de quantidade
            let input = document.createElement('input');
            input.type = 'number';
            input.min = 1;
            input.max = 10;
            input.value = 1;
            input.id = 'qtd-' + i; //id consistente não aguento mais!
            article.appendChild(input);



            // Botão de comprar
            let aLink = document.createElement('a');
            aLink.className = 'btn';
            aLink.href = '#';
            aLink.innerText = 'Comprar';
            aLink.onclick = () => this.compra(i);//aaaaaaaaa!!!
            article.appendChild(aLink);

        }

        // Rodapé ele ta fora do loop
        let footer = document.createElement('footer');
        footer.id = 'rodape';
        document.body.appendChild(footer);

        let h2 = document.createElement('h2');
        h2.innerText = 'Informações sobre o site';
        footer.appendChild(h2);

        let p3 = document.createElement('p');
        p3.innerHTML = '&copy; 2023 ';
        footer.appendChild(p3);

        let span2 = document.createElement('span');
        span2.className = 'bold';
        span2.innerText = 'Loja dos Nerds';
        p3.appendChild(span2);

        let aLink2 = document.createElement('a');
        aLink2.id = 'adm';
        aLink2.href = 'atualizacao.html';
        aLink2.innerText = 'Administração';
        footer.appendChild(aLink2);

        // Login
        let logA = localStorage.getItem('loginAutenticado');
        let logBtn = document.getElementById("log");
        if (logBtn) {
            logBtn.innerText = (!logA || logA === "null") ? 'login' : `Bem-vindo, ${logA}`;
        }
    }


    criaLogin() {
        let novoUsr = prompt("Login:");
        this.usr.push(novoUsr);
        localStorage.setItem('usrArr', JSON.stringify(this.usr));

        let novaSnh = prompt("Senha:");
        this.snh.push(novaSnh);
        localStorage.setItem('snhArr', JSON.stringify(this.snh));

        if (this.usr.includes(novoUsr) && this.snh.includes(novaSnh)) {
            alert("Login criado com sucesso!");
        } else {
            alert("Login não pode ser criado!");
        }
    }

    abreTelaLogin() {
        let login = prompt("Login:");
        let senha = prompt("Senha:");
        let indUsr = this.usr.indexOf(login);

        if (this.usr[indUsr] === login && this.snh[indUsr] === senha) {
            localStorage.setItem('loginAutenticado', login);
            document.getElementById("log").innerHTML = `Bem-vindo, ${login}`;
        } else {
            alert("Digite um usuário/senha válidos!\nOu crie um login no link ao lado");
        }
    }

    compra(posArr) {
        const qtdElement = document.getElementById('qtd-' + posArr);
        if (!qtdElement) {
            alert("Erro: input de quantidade não encontrado!");
            return;
        }

        const quantidade = parseInt(qtdElement.value);
        if (isNaN(quantidade) || quantidade <= 0) {
            alert("Quantidade inválida!");
            return;
        }

        this.carrinho = this.carrinho || new Carrinho();
        this.carrinho.adicionar(
            this.produto[posArr],
            this.descricao[posArr],
            quantidade,
            this.preco[posArr]
        );

        alert("Produto adicionado no carrinho!");
    }






    abreLink(posArr) {
        localStorage.setItem('produtoIndividual', this.produto[posArr]);
        localStorage.setItem('descricaoIndividual', this.descricao[posArr]);

        if (!window.location.href.includes("produto.html")) {
            window.location.href = "produto.html";
        }
    }

    calculaCesta() {
        let loginAut = localStorage.getItem('loginAutenticado');
        if (!this.usr.includes(loginAut)) {
            alert("Você não está logado!");
            return;
        }

        let textoCarrinho = '';
        this.totalGeral = 0;
        for (let i = 0; i < this.qtd.length; i++) {
            if (this.qtd[i] > 0) {
                this.totalGeral += this.totalCompra[i];
                textoCarrinho += `${this.qtd[i]} x ${this.produto[i]} - R$ ${this.totalCompra[i].toFixed(2).replace('.', ',')}\n`;
            }
        }

        if (this.totalGeral > 0) {
            if (confirm(`${textoCarrinho}\nTotal da compra: R$ ${this.totalGeral.toFixed(2).replace('.', ',')}\nConfirme a compra?`)) {
                alert("Compra efetuada com sucesso!");
                this.qtd.fill(0);
                localStorage.setItem('qtdArr', JSON.stringify(this.qtd));
                window.location.reload();
            } else {
                alert("Sua compra não foi realizada!");
            }
        } else {
            alert("Seu carrinho está vazio!");
        }
    }

    carregaProduto() {
        let produtoCompra = localStorage.getItem('produtoIndividual');
        let descCompra = localStorage.getItem('descricaoIndividual');
        let pos = this.produto.indexOf(produtoCompra);

        document.getElementById("tituloProduto").innerHTML = produtoCompra;
        document.getElementById("descProduto").innerHTML = descCompra;
        document.getElementById('imgProd').style.backgroundImage = `url(imagens/img${pos}.jpg)`;

        let div2 = document.createElement('div');
        div2.setAttribute('id', 'divProd');
        div2.setAttribute('class', 'card');
        document.body.append(div2);

        let p1 = document.createElement('p');
        p1.innerHTML = 'Qtd: ';
        div2.append(p1);

        let input = document.createElement('input');
        input.setAttribute('type', 'number');
        input.setAttribute('value', '1');
        input.setAttribute('min', '1');
        input.setAttribute('max', '10');
        input.setAttribute('id', 'qtd-' + pos);
        p1.append(input);

        let p2 = document.createElement('p');
        p2.innerHTML = 'R$ ';
        let span = document.createElement('span');
        span.setAttribute('id', this.cod[pos]);
        span.setAttribute('class', 'bold');
        span.innerHTML = this.preco[pos].toFixed(2).replace('.', ',');
        p2.append(span);
        div2.append(p2);

        let aLink = document.createElement('a');
        aLink.className = 'btn';
        aLink.href = '#';
        aLink.innerHTML = 'Comprar';
        aLink.onclick = () => {
            // Adiciona o produto ao carrinho
            this.compra(pos);
            // Renderiza visualmente o carrinho
            this.carrinho.render();
        };
        div2.append(aLink);


    }

    getDadosClientes() {
        let select = document.getElementById("uf");
        let opcaoTexto = select.options[select.selectedIndex].text;
        let opcaoValor = select.options[select.selectedIndex].value;
        let email = document.getElementById("email").value;
        let senha = document.getElementById("senha").value;
        let nome = document.getElementById("nome").value;

        const dadosCliente = { email, senha, nome, uf: opcaoValor };
        alert(`Email: ${dadosCliente.email}, Senha: ${dadosCliente.senha}, Nome: ${dadosCliente.nome}, UF: ${opcaoTexto}`);
    }

}


const loja = new Loja();
window.onload = () => loja.montaHTML();