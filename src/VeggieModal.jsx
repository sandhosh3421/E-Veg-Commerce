import { useEffect, useState } from "react";

function VeggieModal({veggie, onSave, onClose}){

    const isEditing = Boolean(veggie);

    const [vegName, setVegName] = useState("");
    const [vegPrice, setVegPrice] = useState("");

    useEffect(() => {
        setVegName(veggie?.name ?? "");
        setVegPrice(veggie?.price ?? "");
    }, [veggie]);

    function handleSubmit(event) {
        event.preventDefault();

        const vegetable = {
            name: vegName.trim(),
            price: Number(vegPrice),
        };

        if (isEditing) {
            onSave({
                ...veggie,
                ...vegetable,
            });
        } else{
            onSave({
                ...vegetable,
                image: "/assets/veggies.webp"
            });
        }
    }
    return(
        <>
            <div className="modal d-block" tabIndex="-1" role="dialog">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <form onSubmit={handleSubmit}>
                            <div className="modal-header">
                                <h5 className="modal-title">{isEditing?"Update Item":"Add Item"}</h5>
                                <button type="button" className="btn-close" aria-label="Close" 
                                onClick={onClose}></button>
                            </div>
                            <div className="modal-body">
                                <label htmlFor="vegName">Name:</label>
                                <input type="text" name="vegName" id="vegName" className="form-control mb-3" 
                                value={vegName} onChange={(event) => setVegName(event.target.value)} required/><br />
                                <label htmlFor="vegPrice">Price per Unit:</label>
                                <input type="number" name="vegPrice" id="vegPrice" className="form-control" 
                                value={vegPrice} onChange={(event) => setVegPrice(event.target.value)} min="0" step="any" required/><br />
                            </div>
                            <div className="modal-footer">
                                <button type="submit" className="btn btn-primary">{isEditing? "Update Item" : "Add Item"}</button>
                                <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default VeggieModal