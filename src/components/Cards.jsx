import Card from "./Card";
import {pratosPrincipais, sobremesas, bebidas} from "../assets/cardapio";

const Cards = ({selectedCatNum}) => {
    const itemCategories = [pratosPrincipais, sobremesas, bebidas];
    const selectedCategory = itemCategories[selectedCatNum];
    
    return (
        <div className="cards">
            {selectedCategory.map(item => 
            <Card
                titulo={item.nome}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
            />
            )}            
        </div>
    )
}

export default Cards