import React from "react";

export function Carrinho({ itens, onLimpar }) {
  const total = itens.reduce((acc, item) => acc + item.total, 0);

  return (
    <div id="carrinhoContainer">
      <h2>Seu Carrinho</h2>
      {itens.length === 0 ? (
        <p>Seu carrinho está vazio!</p>
      ) : (
        <>
          {itens.map((item, idx) => (
            <div key={idx} className="item-carrinho">
              {item.quantidade} x {item.produto} - R$ {item.total.toFixed(2)}
            </div>
          ))}
          <div className="total-carrinho">Total: R$ {total.toFixed(2)}</div>
          <button onClick={onLimpar}>Limpar Carrinho</button>
        </>
      )}
    </div>
  );
}
