import { NavLink } from "react-router-dom";
function Products(){
    return(
        <>

            This is the Products Page!
            Here is the list of the products!
            <p>
                <NavLink to="/products/1">Mobile</NavLink>
            </p>
            <p>
                <NavLink to="/products/2">Laptop</NavLink>
            </p>
        </>
    );
}
export default Products;
