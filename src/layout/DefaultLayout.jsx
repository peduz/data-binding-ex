import { Outlet } from "react-router-dom";

const DefaultLayout = () => {
    return (
        <div className="container">
            <h1>Rik & Morty - Wiki</h1>
            <Outlet />
        </div>
    )
}

export default DefaultLayout;