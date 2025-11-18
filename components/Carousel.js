function Carousel({ books, onProductClick }) {
  try {
    const [currentIndex, setCurrentIndex] = React.useState(0);

    const nextSlide = () => {
      setCurrentIndex((prev) => (prev + 1) % books.length);
    };

    const prevSlide = () => {
      setCurrentIndex((prev) => (prev - 1 + books.length) % books.length);
    };

    const getVisibleBooks = () => {
      const visible = [];
      for (let i = 0; i < 3; i++) {
        visible.push(books[(currentIndex + i) % books.length]);
      }
      return visible;
    };

    return (
      <div className="container mx-auto px-4 py-12" data-name="carousel" data-file="components/Carousel.js">
        <div className="relative">
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100"
          >
            <div className="icon-chevron-left text-xl text-[var(--text-primary)]"></div>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-12">
            {getVisibleBooks().map((book, idx) => (
              <div
                key={idx}
                onClick={() => onProductClick(book)}
                className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              >
                <img src={book.image} alt={book.title} className="w-full h-80 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{book.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-2">{book.author}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[var(--primary-color)]">${book.price} MXN</span>
                    {book.discount && (
                      <span className="bg-[var(--accent-color)] text-white px-2 py-1 rounded text-sm">
                        -{book.discount}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100"
          >
            <div className="icon-chevron-right text-xl text-[var(--text-primary)]"></div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Carousel component error:', error);
    return null;
  }
}