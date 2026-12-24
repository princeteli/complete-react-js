import { useContext } from "react";
import ProductCards from "./components/ProductCards";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import { MyShop } from "./context/MyWebsite";

const App = () => {
  const { toggle, products } = useContext(MyShop);

  return (
    <div className="h-full p-4 bg-gray-400">
      <Navbar />

      {toggle ? (
        <div className="grid grid-cols-5 gap-4 p-4  ">
          {products.map((product) => (
            <ProductCards key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <Cards />
        </div>
      )}
    </div>
  );
};

export default App;
