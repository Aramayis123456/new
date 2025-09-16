import React from 'react';
import Nav from "./Nav.jsx";
import {Route, Routes,} from "react-router-dom";
import {PRIVATE_ROUTES} from "../../Rotes/rotes.jsx";


const Page = () => {
    return (
        <div className="h-[89vh] w-full bg-white flex " >

            <Nav/>
            <div className="h-full w-full bg-white flex relative">
                <Routes>
                    {PRIVATE_ROUTES.map(({ path, element }, index) => (
                        <Route key={index} path={path} element={element} />
                    ))}
                </Routes>
            </div>

        </div>
    );
};

export default Page;