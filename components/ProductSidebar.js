function ProductSidebar({ product, onClose, onAddToCart }) {
  try {
    const [selectedImage, setSelectedImage] = React.useState(0);
    const [quantity, setQuantity] = React.useState(1);
    const [selectedColor, setSelectedColor] = React.useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = React.useState(product.sizes[0]);

    const finalPrice = product.discount 
      ? product.price * (1 - product.discount / 100) 
      : product.price;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" data-name="product-sidebar" data-file="components/ProductSidebar.js">
        <div className="bg-white w-full md:w-96 h-full overflow-y-auto p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Detalles del Producto</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <div className="icon-x text-xl"></div>
            </button>
          </div>

          <img src={product.images[selectedImage]} alt={product.title} className="w-full h-64 object-cover rounded-lg mb-4" />
          
          <div className="flex space-x-2 mb-6">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                onClick={() => setSelectedImage(idx)}
                className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${
                  selectedImage === idx ? 'border-[var(--primary-color)]' : 'border-gray-200'
                }`}
              />
            ))}
          </div>

          <h3 className="text-xl font-bold mb-2">{product.title}</h3>
          <p className="text-[var(--text-secondary)] mb-4">{product.author}</p>

          <div className="mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-[var(--primary-color)]">${finalPrice.toFixed(2)} MXN</span>
              {product.discount && (
                <>
                  <span className="text-lg text-gray-400 line-through">${product.price} MXN</span>
                  <span className="bg-[var(--accent-color)] text-white px-2 py-1 rounded text-sm">
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Color</label>
            <div className="flex space-x-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded border-2 ${
                    selectedColor === color ? 'border-[var(--primary-color)] bg-[var(--secondary-color)]' : 'border-gray-300'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Talla</label>
            <div className="flex space-x-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded border-2 ${
                    selectedSize === size ? 'border-[var(--primary-color)] bg-[var(--secondary-color)]' : 'border-gray-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-[var(--text-secondary)]">
              Quedan {product.stock} unidades disponibles
            </p>
          </div>

          <button
            onClick={() => onAddToCart(product, quantity, selectedColor, selectedSize)}
            className="w-full btn-primary"
          >
            Agregar al Carrito
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductSidebar component error:', error);
    return null;
  }
}