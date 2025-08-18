import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles.css";

export default function Loja() {
  const [produtos, setProdutos] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [login, setLogin] = useState(localStorage.getItem("loginAutenticado") || null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  useEffect(() => {
    const produtosLS = JSON.parse(localStorage.getItem("prodArr")) || [];
    setProdutos(produtosLS);

    const carrinhoLS = JSON.parse(localStorage.getItem("carrinho")) || [];
    setCarrinho(carrinhoLS);
  }, []);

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

  const toggleCarrinho = () => setCarrinhoAberto(!carrinhoAberto);

  const totalGeral = carrinho.reduce((acc, i) => acc + i.preco * i.quantidade, 0);

  return (
    <div>
      <header>
        <div id="hcont">
          <div className="login-buttons">
            {!login && <button onClick={() => alert("Crie login")}>Crie seu login</button>}
            {!login && <button onClick={() => alert("Login")}>Login</button>}
            {login && <span>Bem-vindo, {login}</span>}
            <Link to="/admin">
              <button>Admin</button>
            </Link>
          </div>
          <h1>Loja dos Nerds <br /> Vingadores x Liga da Justiça</h1>
          <button className="btn carrinho-btn" onClick={toggleCarrinho}>
            {carrinhoAberto ? "Fechar Carrinho" : "Abrir Carrinho"}
          </button>
        </div>
      </header>

      <main className="container">
        <section className="products-container">
          {produtos.map((p, i) => (
            <article className="card" key={i}>
              {p.imagem && (
                <div
                  className="product-image"
                  style={{ backgroundImage: `url(${p.imagem})` }}
                />
              )}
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
