function CartItem({item, onUpdateQty}){
    const subTotal = Number(item.price) * item.quantity;

    return(
        <tr>
            <td>{item.name}</td>
            <td>${Number(item.price).toFixed(2)}</td>
            <td>
                <div className="d-flex align-items-center gap-1">
                    <button type="button" className="btn btn-outline-secondary btn-sm"
                        onClick={()=>onUpdateQty(item.id, -1)}>-</button>
                    <span className="mx-2">{item.quantity}</span>
                    <button type="button" className="btn btn-outline-secondary btn-sm"
                        onClick={()=>onUpdateQty(item.id, 1)}>+</button>
                </div>
            </td>
            <td>${subTotal.toFixed(2)}</td>
            <td><button type="button" className="btn btn-danger btn-sm"
                        onClick={() => onUpdateQty(item.id, -item.quantity)}>Remove</button></td>
        </tr>
    );
}

export default CartItem