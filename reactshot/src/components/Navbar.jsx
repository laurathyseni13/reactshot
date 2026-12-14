import { Link, NavLink } from 'react-router-dom'

function Navbar() {
    const links = [
        { name: 'Home', to: '/' },
        { name: 'Products', to: '/products' },
        { name: 'Cart', to: '/cart' },
        { name: 'Login', to: '/login' },
        { name: 'Register', to: '/register' },
    ]
  return (
   <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 py-4
      sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xl font-bold text-slate-900">
          My Shop
        </Link>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium ">
                {links.map((link) => (
                    <li key={link.to}>
                        <NavLink to={link.to} end>
                            {link.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
           {/* me bo push edhe commit finished routing */}
      </nav>
    </header>
  )
}

export default Navbar;