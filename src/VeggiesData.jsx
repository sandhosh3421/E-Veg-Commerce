import { useEffect, useState } from 'react';
import useFetch from './useFetch.jsx';
import Veggie from './Veggie.jsx';
import VeggieModal from './VeggieModal.jsx';
import Footer from './Footer.jsx'
import {Link} from "react-router-dom"
import {useCart} from "./CartContext.jsx"

const API_URL = "http://localhost:3000/vegetables";

function VeggiesData() {
    const {
        cart,
        handleAddToCart,
        handleUpdateQty
    } = useCart();
    const [veggiesData,error] = useFetch(API_URL);

    const [veggies, setVeggies] = useState([]);
    const [filterString, setFilterString] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedVeggie, setSelectedVeggie] = useState(null);
    const [saveError, setSaveError] = useState("");
    const [sortOption, setSortOption] = useState("name-asc");

    useEffect(() => {
        if (veggiesData) {
            setVeggies(veggiesData);
        }
    }, [veggiesData]);

    function handleAddClick() {
        setSelectedVeggie(null);
        setSaveError("");
        setShowModal(true);
    }

    function handleEditClick(veggie) {
        setSelectedVeggie(veggie);
        setSaveError("");
        setShowModal(true);
    }

    function handleCloseModal() {
        setShowModal(false);
        setSelectedVeggie(null);
        setSaveError("");
    }

    async function handleSave(vegetable){
        setSaveError("");

        const isEditing = Boolean(selectedVeggie);

        const url = isEditing? `${API_URL}/${selectedVeggie.id}`: API_URL;
        try {
            const response = await fetch(url, {
                method : isEditing?"PATCH":"POST",
                headers : {"Content-Type":"application/json",},
                body : JSON.stringify(vegetable),
            });

            if (!response.ok) {
                throw new Error("Could not save the vegetable");
            }

            const savedVeggie = await response.json();

            if (isEditing) {
                setVeggies(currentVeggie => currentVeggie.map(item =>
                    String(item.id) === String(savedVeggie.id) ? savedVeggie : item ));
            } else {
                setVeggies(currentVeggie => [...currentVeggie, savedVeggie,]);
            }
            handleCloseModal();
        } catch (error) {
            setSaveError(error.message);
        }
    }

    async function handleDelete(veggie){
        const confirmed = window.confirm(`Are you sure! you want to delete ${veggie.name}?`);
        if (!confirmed) return;

        setSaveError("");

        try {
            const response = await fetch(`${API_URL}/${veggie.id}`, {method: "DELETE"});

            if (!response.ok) throw new Error("Could not delete the vegetable");

            setVeggies(currentVeggie => currentVeggie.filter(item =>
                String(item.id) !== String(veggie.id)));
        } catch (error) {
            setSaveError(error.message)
        }
    }


    if(!veggiesData){
        return(
        <>
            {!error && <p>Loading...</p>}
            {error && <p>{error}</p>}
        </>
        )
    }

    const filteredVeggies = veggies.filter(veggie => 
        veggie.name.toLowerCase().includes(filterString.trim().toLocaleLowerCase()))
        .toSorted((a,b)=>{
            switch (sortOption) {
                case "name-asc":
                    return a.name.localeCompare(b.name);
                case "name-desc":
                    return b.name.localeCompare(a.name);
                case "price-asc":
                    return Number(a.price) - Number(b.price);           
                case "price-desc":
                    return Number(b.price) - Number(a.price);
                default:
                    return 0;
            }
        });

    const veggiesList = filteredVeggies.map(veggie => {
        const cartItem = cart.find(item => String(item.id) === String(veggie.id));
        return(
            <Veggie key={veggie.id} image={veggie.image} name={veggie.name} price={veggie.price}
                quantity={cartItem ? cartItem.quantity : 0} onAddToCart={() => handleAddToCart(veggie)}
                onDecrease={() => handleUpdateQty(veggie.id, -1)} onIncrease={() => handleUpdateQty(veggie.id, 1)}
                onEdit={() => handleEditClick(veggie)} onDelete={() => handleDelete(veggie)}/>
        )
    });


    return (
        <>
            <div className='shopToolbar'>
                <input value={filterString} onChange={event => setFilterString(event.target.value)} 
                type="search" id='searchBar' placeholder='search items..' />
                <select
                    value={sortOption}
                    onChange={event => setSortOption(event.target.value)}
                    className="form-select ms-2 rounded-pill"
                    style={{ width: "220px" }}
                    aria-label="Sort vegetables"
                >
                    <option value="name-asc">Name: A–Z</option>
                    <option value="name-desc">Name: Z–A</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
                <button type="button" className='btn btn-success' onClick={handleAddClick}>Add Item</button>
            </div>
            <div className='d-flex justify-content-end mx-5'>
                
            </div>
            <div className='veggiesGrid'>
                {filteredVeggies.length > 0 ? (veggiesList) : (<h4>No vegetables found!</h4>)}
            </div>
            {showModal && (<VeggieModal veggie={selectedVeggie} onSave={handleSave} onClose={handleCloseModal} />)}
            {cart.length > 0 && (<Link to="/cart" className='btn btn-success rounded-pill shadow'
                                    style={{position:"fixed", bottom:"25px", right:"25px", zIndex:1000, padding:"8px 12px"}}>
                                        Go to Cart ({cart.length})
                                    </Link>)}
            <Footer />
        </>
    )
}

export default VeggiesData