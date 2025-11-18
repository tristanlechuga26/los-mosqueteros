function Header({ cartCount }) {
  try {
    const [searchOpen, setSearchOpen] = React.useState(false);

    return (
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="icon-book-open text-2xl text-[var(--primary-color)]"></div>
                <span className="text-2xl font-bold text-[var(--primary-color)]">BookStore</span>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <a href="#inicio" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Inicio</a>
                <a href="#nuevo" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Nuevo</a>
                <a href="#proximos" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Próximos</a>
                <a href="#disponibilidad" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Disponibilidad</a>
                <a href="#ofertas" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] transition-colors">Ofertas</a>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <div className="icon-search text-xl text-[var(--text-primary)]"></div>
              </button>
              
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <div className="icon-help-circle text-xl text-[var(--text-primary)]"></div>
              </button>
              
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <div className="icon-shopping-cart text-xl text-[var(--text-primary)]"></div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[var(--accent-color)] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4">
              <input
                type="text"
                placeholder="Buscar libros..."
                className="w-full px-4 py-2 border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
          )}
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}