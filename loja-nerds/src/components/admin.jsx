import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Admin() {
  const [produto, setProduto] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("");
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const produtosLS = JSON.parse(localStorage.getItem("prodArr")) || [];
    setProdutos(produtosLS);
  }, []);

  const adicionarProduto = () => {
    if (!produto || !preco || !imagem) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoProduto = { produto, preco: parseFloat(preco), imagem };
    const novosProdutos = [...produtos, novoProduto];
    setProdutos(novosProdutos);
    localStorage.setItem("prodArr", JSON.stringify(novosProdutos));

    // Limpar campos
    setProduto("");
    setPreco("");
    setImagem("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Área do Administrador</h2>
      <Link to="/">Voltar à Loja</Link>

      <div style={{ marginTop: "20px" }}>
        <label>Nome do Produto:</label>
        <input value={produto} onChange={e => setProduto(e.target.value)} />
        <br />
        <label>Preço:</label>
        <input value={preco} onChange={e => setPreco(e.target.value)} />
        <br />
        <label>Link da imagem:</label>
        <input value={imagem} onChange={e => setImagem(e.target.value)} />
        <br /><br />
        <button onClick={adicionarProduto}>Adicionar Produto</button>
      </div>

      <h3 style={{ marginTop: "20px" }}>Produtos cadastrados:</h3>
      <ul>
        {produtos.map((p, i) => (
          <li key={i}>{p.produto} - R$ {p.preco.toFixed(2)}</li>
        ))}
      </ul>
    </div>
  );
}
