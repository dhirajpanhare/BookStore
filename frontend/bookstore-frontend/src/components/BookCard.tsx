import { Link } from 'react-router-dom';
import { Book } from '../services/bookService';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      return;
    }
    addToCart(book);
    toast.success('Book added to cart!');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <Link to={`/books/${book.id}`}>
        <img
          src={book.imageUrl}
          alt={book.title}
          className="w-full h-64 object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={`/books/${book.id}`}>
          <h3 className="text-lg font-semibold mb-2 hover:text-blue-600">
            {book.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-2">by {book.authorName}</p>
        <p className="text-gray-500 text-sm mb-2">{book.categoryName}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-blue-600">
            ${book.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={book.stock === 0}
            className={`px-4 py-2 rounded ${
              book.stock === 0
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {book.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};
