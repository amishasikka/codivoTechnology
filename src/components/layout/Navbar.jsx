export default function Navbar(props){
    return(
        <>
            <nav className="flex items-center justify-between py-6">
                {/* Logo */}
                <a href="#">
                    <img
                    src="/public/assets/image/white-logo.png"
                    alt="Codivo Technologies"
                    className="h-12 w-auto hover:scale-105 transition duration-300"
                    />
                </a>

                {/* Navigation Links */}
                <ul className="hidden md:flex items-center gap-10">
                    <li>
                    <a
                        href="#"
                        className="text-blue-500 font-medium border-b-2 border-blue-500 pb-1"
                    >
                        Home
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-blue-500 transition duration-300"
                    >
                        About
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-blue-500 transition duration-300"
                    >
                        Services
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-blue-500 transition duration-300"
                    >
                        Projects
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-blue-500 transition duration-300"
                    >
                        Technologies
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-gray-300 hover:text-blue-500 transition duration-300"
                    >
                        Contact
                    </a>
                    </li>
                </ul>

                {/* Work with us Button */}
                <a
                    href="mailto:codivotechnologies@gmail.com"
                    className="hidden md:inline-flex items-center bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-medium transition duration-300 shadow-lg hover:shadow-blue-500/30"
                >
                    Work with us →
                </a>
            </nav>
        </>
    )
}