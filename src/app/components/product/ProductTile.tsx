import { Link } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { serverApi } from "../../../lib/config";
import { getProductSize, isSoldOut } from "../../../lib/product";
import { Product } from "../../../lib/types/product";
import FavoriteButton from "./FavoriteButton";
import StockNote from "./StockNote";

/** Product card used on the home page and in My Page favorites */
export default function ProductTile({ product }: { product: Product }) {
  return (
    <div className={`card-wrap${isSoldOut(product) ? " sold-out" : ""}`}>
      <Link to={`/products/${product._id}`} className="card">
        <img
          className="card-img"
          src={`${serverApi}/${product.productImages[0]}`}
          alt={product.productName}
        />
        <span className="product-title">{product.productName}</span>
        <span className="product-size">{getProductSize(product)}</span>
        <span className="price">${product.productPrice}</span>
        <span className="views">
          {product.productViews} <VisibilityIcon sx={{ fontSize: 18 }} />
        </span>
        <StockNote leftCount={product.productLeftCount} />
      </Link>
      {/* outside the link: a button inside <a> is not allowed */}
      <FavoriteButton productId={product._id} className="fav-on-image" />
    </div>
  );
}
