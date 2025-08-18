import React, { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [login, setLogin] = useState(localStorage.getItem("loginAutenticado") || null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  useEffect(() => {
    const produtosLS = JSON.parse(localStorage.getItem("prodArr")) || [
      { produto: "Produto 1", preco: 10, link: "imagens/img0.jpg", descricao: "Descrição do Produto 1" },
      { produto: "Produto 2", preco: 20, link: "imagens/img1.jpg", descricao: "Descrição do Produto 2" }
    ];
    setProdutos(produtosLS);

    const carrinhoLS = JSON.parse(localStorage.getItem("carrinho")) || [];
    setCarrinho(carrinhoLS);
  }, []);

  const criaLogin = () => {
    const novoUsr = prompt("Login:");
    const novaSnh = prompt("Senha:");

    const usrArr = JSON.parse(localStorage.getItem("usrArr")) || [];
    const snhArr = JSON.parse(localStorage.getItem("snhArr")) || [];

    usrArr.push(novoUsr);
    snhArr.push(novaSnh);

    localStorage.setItem("usrArr", JSON.stringify(usrArr));
    localStorage.setItem("snhArr", JSON.stringify(snhArr));

    alert("Login criado!");
  };

  const abreTelaLogin = () => {
    const loginPrompt = prompt("Login:");
    const senhaPrompt = prompt("Senha:");

    const usrArr = JSON.parse(localStorage.getItem("usrArr")) || [];
    const snhArr = JSON.parse(localStorage.getItem("snhArr")) || [];
    const index = usrArr.indexOf(loginPrompt);

    if (index >= 0 && snhArr[index] === senhaPrompt) {
      localStorage.setItem("loginAutenticado", loginPrompt);
      setLogin(loginPrompt);
      alert(`Bem-vindo, ${loginPrompt}`);
    } else {
      alert("Usuário ou senha inválidos!");
    }
  };

  const adicionarAoCarrinho = (produto) => {
    const novoCarrinho = [...carrinho];
    const index = novoCarrinho.findIndex(item => item.produto === produto.produto);
    if (index >= 0) {
      novoCarrinho[index].quantidade += 1;
    } else {
      novoCarrinho.push({ ...produto, quantidade: 1 });
    }
    setCarrinho(novoCarrinho);
    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
  };

  const limparCarrinho = () => {
    setCarrinho([]);
    localStorage.setItem("carrinho", JSON.stringify([]));
  };

  const totalGeral = carrinho.reduce((acc, i) => acc + i.preco * i.quantidade, 0);

  const toggleCarrinho = () => setCarrinhoAberto(!carrinhoAberto);

  return (
    <div>
      <header>
        <div id="hcont">
          <div className="login-buttons">
            {!login && <button id="clog" onClick={criaLogin}>Crie seu login</button>}
            {!login && <button id="log" onClick={abreTelaLogin}>Login</button>}
            {login && <span>Bem-vindo, {login}</span>}
            <button className="btn carrinho-btn" onClick={toggleCarrinho}>
            {carrinhoAberto ? "Fechar Carrinho" : "Abrir Carrinho"}
          </button>
          </div>
          <h1>Loja dos Nerds <br /> Vingadores x Liga da Justiça</h1>
          
        </div>
      </header>

      <main className="container">
        <section className="products-container">
          {produtos.map((p, i) => (
            <article className="card" key={i}>
              <div
                className="product-image"
                style={{ backgroundImage: `url(${p.link})` }}
                title={p.descricao}
              ></div>
              <h3>{p.produto}</h3>
              <p>R$ {p.preco.toFixed(2).replace('.', ',')}</p>
              <button className="btn" onClick={() => adicionarAoCarrinho(p)}>Comprar</button>
            </article>
          ))}
        </section>

        {carrinhoAberto && (
          <aside id="carrinhoContainer">
            <h2>Seu Carrinho</h2>
            {carrinho.length === 0 && <p>Vazio</p>}
            {carrinho.map((item, i) => (
              <div className="item-carrinho" key={i}>
                {item.quantidade} x {item.produto} - R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
              </div>
            ))}
            <p className="total-carrinho">Total: R$ {totalGeral.toFixed(2).replace('.', ',')}</p>
            <button onClick={limparCarrinho} className="btn">Limpar Carrinho</button>
          </aside>
        )}
      </main>
    </div>
  );
}
