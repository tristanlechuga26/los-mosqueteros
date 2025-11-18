function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12 mt-20" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <div className="icon-book-open text-2xl text-[var(--primary-color)]"></div>
              <span className="text-2xl font-bold">BookStore</span>
            </div>
            <p className="text-gray-400 max-w-2xl">
              BookStore es tu destino online para descubrir los mejores libros. Ofrecemos una amplia selección de títulos, 
              desde los últimos lanzamientos hasta clásicos atemporales. Encuentra tu próxima gran lectura con nosotros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Redes Sociales</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white flex items-center space-x-2">
                  <div className="icon-facebook text-lg"></div>
                  <span>Facebook</span>
                </a></li>
                <li><a href="#" className="text-gray-400 hover:text-white flex items-center space-x-2">
                  <div className="icon-twitter text-lg"></div>
                  <span>Twitter</span>
                </a></li>
                <li><a href="#" className="text-gray-400 hover:text-white flex items-center space-x-2">
                  <div className="icon-instagram text-lg"></div>
                  <span>Instagram</span>
                </a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Productos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Nuevos Lanzamientos</a></li>
                <li><a href="#" className="hover:text-white">Bestsellers</a></li>
                <li><a href="#" className="hover:text-white">Ofertas Especiales</a></li>
                <li><a href="#" className="hover:text-white">Libros Digitales</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Contacto</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <div className="icon-mail text-lg"></div>
                  <span>info@bookstore.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="icon-phone text-lg"></div>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="icon-map-pin text-lg"></div>
                  <span>123 Book Street, Ciudad</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 BookStore. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}