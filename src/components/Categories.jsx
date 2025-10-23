import { useState } from "react"

const Categories = ({selectedCatNum, setSelectedCatNum}) => {
  return (
    <div className="categorias">
        <p className={"categoria" 
        + (selectedCatNum === 0 ? " categoria--selecionada" : "")
        } 
        onClick={() => setSelectedCatNum(0)}>
          Pratos principais
        </p>
        <p className={"categoria"
        + (selectedCatNum === 1? " categoria--selecionada"
        : "")
        } 
        onClick={() => setSelectedCatNum(1)}>
          Sobremesas
        </p>
        <p className={"categoria"
        + (selectedCatNum === 2? " categoria--selecionada"
        : "")
        } 
        onClick={() => setSelectedCatNum(2)}>
          Bebidas
        </p>
    </div>
  )
}

export default Categories