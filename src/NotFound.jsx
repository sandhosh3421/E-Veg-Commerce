import { Link } from "react-router-dom"

function NotFound(){
    return(
        <>
            <h2>OOPS! Something went wrong</h2>
            <Link className="btn btn-primary" to="/">Return Home</Link>
        </>
    )
}

export default NotFound