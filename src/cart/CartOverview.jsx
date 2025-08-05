import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/helpers";

function CartOverview() {
  const totalCartPrice = useSelector((state)=> state.cart.cart.reduce((sum,item) => sum + item.totalPrice,0));
  const totalCartQuantity = useSelector((state)=> state.cart.cart.reduce((sum,item) => sum + item.quantity,0 ));

  if(!totalCartQuantity) return null;
  return (
    <div className="bg-stone-800 uppercase text-stone-200 px-4 py-4 sm:px-6 text-sm md:text-base flex items-center justify-between">
      <p className="font-semibold text-stone-300 space-x-4 sm:space-x-6">
        <span>{totalCartQuantity} Pizzas</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>
      <Link to="./cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
