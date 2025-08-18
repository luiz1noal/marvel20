import React, { useState } from "react";

export function Produto({ produto, preco, descricao, onComprar }) {
  const [quantidade, setQuantidade] = useState(1);

  return (
    <article className="card">
      <div
        className="product-image"
        style={{ backgroundImage: `url(imagens/img${produto}.jpg)` }}
      ></div>
      <h3>{produto}</h3>
      <p>
        R$ <span className="bold">{preco.toFixed(2).replace(".", ",")}</span>
      </p>
      <input
        type="number"
        min="1"
        max="10"
        value={quantidade}
        onChange={(e) => setQuantidade(Number(e.target.value))}
      />
      <button onClick={() => onComprar(produto, descricao, quantidade, preco)}>
        Comprar
      </button>
    </article>
  );
}
