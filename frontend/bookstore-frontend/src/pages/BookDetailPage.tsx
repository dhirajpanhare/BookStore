import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bookService, Book } from '../services/bookService';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';

export const BookDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadBook();
  }, [id]);

  const loadBook = async () => {
    try {
      const data = await bookService.getBookById(Number(id));
      setBook(data);
    } catch (error) {
      toast.error('Failed to load book details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    if (book) {
      addToCart(book, quantity);
      toast.success('Book added to cart!');
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (!book) {
    return <div className="container mx-auto px-4 py-8">Book not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={book.imageUrl}
            alt={book.title}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">{book.title}</h1>
          <p className="text-xl text-gray-600 mb-2">by {book.authorName}</p>
          <p className="text-lg text-gray-500 mb-4">{book.categoryName}</p>
          <p className="text-gray-700 mb-6">{book.description}</p>
          
          <div className="mb-4">
            <p className="text-gray-600">ISBN: {book.isbn}</p>
            <p className="text-gray-600">
              Published: {new Date(book.publishedDate).toLocaleDateString()}
            </p>
            <p className="text-gray-600">Stock: {book.stock} available</p>
          </div>

          <div className="text-4xl font-bold text-blue-600 mb-6">
            ${book.price.toFixed(2)}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <label className="text-gray-700">Quantity:</label>
            <input
              type="number"
              min="1"
              max={book.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 px-3 py-2 border rounded-lg"
            />
          </div>

          <button
            onClick={handleAddToCart}
            disabled={book.stock === 0}
            className={`w-full py-3 rounded-lg text-white text-lg font-semibold ${
              book.stock === 0
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {book.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};
