import React from 'react';
import { NavLink } from "react-router-dom";
import { PRIVATE_ROUTES } from "../../Rotes/rotes.jsx";
const Nav = () => {




    return (
        // Հիմնական container-ը fixed է և չի զբաղեցնում տեղ document flow-ում
        <div className={`fixed  left-0 h-[100vh] z-1 flex items-center  `}>

            {/* Navigation panel - բացվում/փակվում է smooth animation-ով */}
            <div className={`h-full bg-blue-100 flex flex-col justify-evenly items-center transition-all duration-300 overflow-hidden w-[2px] hover:w-[250px]`}>
                <ul className="text-xl space-y-4 h-full  w-full flex flex-col items-center justify-evenly ">
                    {PRIVATE_ROUTES.map((route, index) => (
                        <li key={index}>
                            <NavLink
                                to={route.path}
                                className={({ isActive }) =>
                                    `block px-4 py-2 text-blue-600 hover:text-blue-800 transition-colors rounded ${isActive ? 'font-bold bg-blue-200' : ''}`
                                }
                            >
                                {route.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
};

export default Nav;