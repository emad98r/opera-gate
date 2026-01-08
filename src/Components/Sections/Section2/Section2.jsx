import { products } from "../../../Data/ProductCartData";
import ProductCard from "../../../Components/ProductCard/ProductCard";
import "./section2.scss";

const ProductsSection = () => {
  return (
    <div className="products-section">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
};

export default ProductsSection;
