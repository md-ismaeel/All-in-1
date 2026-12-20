import { NavLink } from "react-router";

export default function Navlinks() {

    const nav = [
        {
            id: 1,
            title: "Home",
            link: "/",
        },
        {
            id: 2,
            title: "About",
            link: "/about",
        },
        {
            id: 3,
            title: "Services",
            link: "/services",
        },
        {
            id: 4,
            title: "Contact",
            link: "/contact",
        },
    ];

    return (
        <nav>
            <ul className="flex gap-5">
                {nav.map((n) => (
                    <li key={n.id}>
                        <NavLink
                            to={n.link}
                            className={({ isActive }) =>
                                isActive
                                    ? "text-red-500 font-bold"
                                    : "text-gray-600"
                            }
                        >
                            {n.title}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}