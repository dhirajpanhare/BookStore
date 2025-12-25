import { Link } from 'react-router-dom';

export const AdminDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/books"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
        >
          <h2 className="text-2xl font-bold mb-2">📚 Manage Books</h2>
          <p className="text-gray-600">Add, edit, or delete books</p>
        </Link>

        <Link
          to="/admin/categories"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
        >
          <h2 className="text-2xl font-bold mb-2">📁 Manage Categories</h2>
          <p className="text-gray-600">Add, edit, or delete categories</p>
        </Link>

        <Link
          to="/admin/authors"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
        >
          <h2 className="text-2xl font-bold mb-2">✍️ Manage Authors</h2>
          <p className="text-gray-600">Add, edit, or delete authors</p>
        </Link>
      </div>
    </div>
  );
};
