import { useState, useEffect } from 'react';
import { authorService, Author, CreateAuthorData } from '../services/authorService';
import { toast } from 'react-toastify';

export const AdminAuthorsPage = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [formData, setFormData] = useState<CreateAuthorData>({
    name: '',
    biography: '',
  });

  useEffect(() => {
    loadAuthors();
  }, []);

  const loadAuthors = async () => {
    try {
      const data = await authorService.getAuthors();
      setAuthors(data);
    } catch (error) {
      toast.error('Failed to load authors');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAuthor) {
        await authorService.updateAuthor(editingAuthor.id, formData);
        toast.success('Author updated successfully');
      } else {
        await authorService.createAuthor(formData);
        toast.success('Author created successfully');
      }
      resetForm();
      loadAuthors();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (author: Author) => {
    setEditingAuthor(author);
    setFormData({
      name: author.name,
      biography: author.biography,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this author?')) {
      try {
        await authorService.deleteAuthor(id);
        toast.success('Author deleted successfully');
        loadAuthors();
      } catch (error) {
        toast.error('Failed to delete author');
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingAuthor(null);
    setFormData({ name: '', biography: '' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Authors</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add Author'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {editingAuthor ? 'Edit Author' : 'Add New Author'}
          </h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-4"
              required
            />
            <textarea
              placeholder="Biography"
              value={formData.biography}
              onChange={(e) => setFormData({ ...formData, biography: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg mb-4"
              rows={4}
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {editingAuthor ? 'Update Author' : 'Create Author'}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {authors.map((author) => (
          <div key={author.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">{author.name}</h3>
            <p className="text-gray-600 mb-4 line-clamp-3">{author.biography}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(author)}
                className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(author.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
