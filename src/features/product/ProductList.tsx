import { Products } from "./data";
import ProductCart from "./ProductCart";


const ProductList = ({ setCarts }: { setCarts: any }) => {
    return (
        <div className="grid grid-cols-4 gap-2 p-3 w-full overflow-y-scroll">

            {Products.map(product => <ProductCart setCarts={setCarts} key={product.id} product={product} />)}



        </div>);
}

export default ProductList;