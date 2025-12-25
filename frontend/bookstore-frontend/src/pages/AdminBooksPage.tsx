import { useState, useEffect } from 'react';
import { bookService, Book, CreateBookData } from '../services/bookService';
import { categoryService, Category } from '../services/categoryService';
import { authorService, Author } from '../services/authorService';
import { toast } from 'react-toastify';

export const AdminBooksPage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<CreateBookData>({
    title: '',
    description: '',
    isbn: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    publishedDate: '',
    authorId: 0,
    categoryId: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [booksData, categoriesData, authorsData] = await Promise.all([
        bookService.getBooks(1, 100),
        categoryService.getCategories(),
        authorService.getAuthors(),
      ]);
      setBooks(booksData.books);
      setCategories(categoriesData);
      setAuthors(authorsData);
    } catch (error) {
      toast.error('Failed to load data');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await bookService.updateBook(editingBook.id, formData);
        toast.success('Book updated successfully');
      } else {
        await bookService.createBook(formData);
        toast.success('Book created successfully');
      }
      resetForm();
      loadData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      description: book.description,
      isbn: book.isbn,
      price: book.price,
      stock: book.stock,
      imageUrl: book.imageUrl,
      publishedDate: book.publishedDate.split('T')[0],
      authorId: book.authorId,
      categoryId: book.categoryId,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(id);
        toast.success('Book deleted successfully');
        loadData();
      } catch (error) {
        toast.error('Failed to delete book');
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingBook(null);
    setFormData({
      title: '',
      description: '',
      isbn: '',
      price: 0,
      stock: 0,
      imageUrl: '',
      publishedDate: '',
      authorId: 0,
      categoryId: 0,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Books</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add Book'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {editingBook ? 'Edit Book' : 'Add New Book'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="px-4 py-2 border rounded-lg col-span-2"
              rows={3}
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price || ''}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              className="px-4 py-2 border rounded-lg"
              step="0.01"
              required
            />
            <input
              type="number"
              placeholder="Stock"
              value={formData.stock || ''}
              onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="url"
              placeholder="Image URL"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              className="px-4 py-2 border rounded-lg col-span-2"
            />
            <input
              type="date"
              value={formData.publishedDate}
              onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })}
              className="px-4 py-2 border rounded-lg"
              required
            />
            <select
              value={formData.authorId || ''}
              onChange={(e) => setFormData({ ...formData, authorId: Number(e.target.value) })}
              className="px-4 py-2 border rounded-lg"
              required
            >
              <option value="">Select Author</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
            <select
              value={formData.categoryId || ''}
              onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })}
              className="px-4 py-2 border rounded-lg"
              required
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="col-span-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {editingBook ? 'Update Book' : 'Create Book'}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Author</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Stock</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-t">
                <td className="px-4 py-3">{book.title}</td>
                <td className="px-4 py-3">{book.authorName}</td>
                <td className="px-4 py-3">{book.categoryName}</td>
                <td className="px-4 py-3">${book.price.toFixed(2)}</td>
                <td className="px-4 py-3">{book.stock}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEdit(book)}
                    className="text-blue-600 hover:underline mr-4"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
