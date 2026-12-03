function Veggie(props){
    return(
        <div className="veggieCard">
            <img className="mb-1" src={props.image} alt={props.name} />
            <p className="veggieName ">{props.name}</p>
            <p>${Number(props.price).toFixed(2)} per Kg/-</p>
            <p>Item Selected : {props.quantity}</p>
            <button type="button" className="btn btn-success mt-3" onClick={props.onAddToCart}>Add to Cart</button>
            <div className="d-flex">
                <button type="button" className="btn btn-outline-primary mx-1 btn-sm" onClick={props.onEdit}>Edit</button>
                <button type="button" className="btn btn-outline-danger mx-1 btn-sm" onClick={props.onDelete}>Delete</button>
            </div>
            
        </div>
    );
}
// Course.defaultProps = {
//     image : commonVeggieImg
// }

export default Veggie