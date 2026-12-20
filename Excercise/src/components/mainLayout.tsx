import { Outlet } from "react-router";
// import Navlinks from "./navlinks";

export default function MainLayout() {
    return (
        <div>
            {/* <Navlinks /> */}

            <main>
                <Outlet />
            </main>
        </div>
    );
}