import { Link } from "react-router-dom"
import CartItem from "./CartItem.jsx"
import { useCart } from "./CartContext.jsx";

function Cart(){
    const {cart, totalItems, totalCost, handleUpdateQty} = useCart();

    return(
        <div className="container my-4">
            <h2 className="mb-4">Shopping Cart</h2>
            {cart.length === 0 ? (
                <div className="text-center my-5">
                    <h4>Your cart is empty!</h4>
                    <p>Add some items to get started.</p>
                    <Link to='/' className="btn btn-success">Add Some Items</Link>
                </div>
            ):(
                <>
                    {/* Cart Items */}
                    <div className="table-responsive">
                        <table className="table table-bordered table-hover align-middle">
                            <thead className="table-success">
                                <tr>
                                    <th>Vegetable</th>
                                    <th>$ per Unit</th>
                                    <th>Quantity</th>
                                    <th>SubTotal</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map(item => (
                                    <CartItem key={item.id} item={item} onUpdateQty={handleUpdateQty} />
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <th colSpan="2" className="text-end">Total Items: </th>
                                    <td className="text-center">{totalItems}</td>
                                    <th colSpan="2">${totalCost.toFixed(2)}</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <Link to='/' className="btn btn-success">Add More Items</Link>
                            <h4>Total Costs: ${totalCost.toFixed(2)}</h4>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart