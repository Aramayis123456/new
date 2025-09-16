import Home from "../src/Pages/Home/home.jsx";
import Product from "../src/Pages/Product/product.jsx";
import About from "../src/Pages/about.jsx";
import List from "../src/Pages/list.jsx";
import Contact from "../src/Pages/contact.jsx";


export const  HOME_PAGE="/";
export const  PRODUCT_PAGE="/product";
export const  ABOUT_PAGE="/about";
export const  CONTACT_PAGE="/contact";
export const  LIST_PAGE="/list";

export const PRIVATE_ROUTES = [
    { path: HOME_PAGE, element: <Home/>, name: "Home" },
    { path: PRODUCT_PAGE, element: <Product/>, name: "Product" },
    { path: ABOUT_PAGE, element: <About/>, name: "About us" },
    { path: CONTACT_PAGE, element: <Contact/>, name: "Contact" },
    { path: LIST_PAGE, element: <List/>, name: "List" },
];