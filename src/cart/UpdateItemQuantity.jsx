import { useDispatch } from "react-redux";
import Button from "../ui/Button";
import PropTypes from 'prop-types';
import { decreaseItemQuantity, increasesItemQuantity } from "./cartSlice";

function UpdateItemQuantity({pizzaId,currentQuantity}) {
   const dispatch =  useDispatch()
    return (
        <div className="flex gap-1 items-center md:gap-3">
            <Button type="round" onClick={() => dispatch(decreaseItemQuantity(pizzaId))}>-</Button>
            <span className="text-sm font-medium ">{currentQuantity}</span>
            <Button type="round" onClick={() => dispatch(increasesItemQuantity(pizzaId))}>+</Button>
        </div>
    )
}

UpdateItemQuantity.propTypes = {
    pizzaId : PropTypes.number,
    currentQuantity : PropTypes.number,
}
export default UpdateItemQuantity
