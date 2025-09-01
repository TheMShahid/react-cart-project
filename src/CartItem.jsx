import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useGlobalContext } from "./context.jsx";

const CartItem = ({ id, img, title, price, amount }) => {
  const { removeItem, increaseItem, decreaseItem } = useGlobalContext();

  return (
    <article className="cart-item">
      {/* cart image */}
      <img src={img} alt="cart-item" className="cart-img" />
      {/* cart info */}
      <div>
        <h5 className="cart-title">{title}</h5>
        <span className="item-price">{price}</span>
        <button className="remove-btn" onClick={() => removeItem(id)}>
          remove
        </button>
      </div>
      {/* increase amount */}
      <div>
        <button className="amount-btn" onClick={() => increaseItem(id)}>
          <FaChevronUp className="amount-icon" />
        </button>
        <span className="amount">{amount}</span>
        <button className="amount-btn" onClick={() => decreaseItem(id)}>
          <FaChevronDown className="amount-icon" />
        </button>
      </div>
    </article>
  );
};

export default CartItem;
