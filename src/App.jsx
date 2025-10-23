import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import Cards from './components/Cards';
import Categories from './components/Categories';

function App() {

  const [selectedCatNum, setSelectedCatNum] = useState(0);

  return (
    <div className="container">
      <Banner/>

      <Categories 
        selectedCatNum={selectedCatNum}
        setSelectedCatNum={setSelectedCatNum}
      /> 
      <Cards
        selectedCatNum={selectedCatNum}   
      />
    </div>
  );
}

export default App
