import api from './api';

export interface Book {
  id: number;
  title: string;
  description: string;
  isbn: string;
  price: number;
  stock: number;
  imageUrl: string;
  publishedDate: string;
  authorName: string;
  categoryName: string;
  authorId: number;
  categoryId: number;
}

export interface PaginatedBooks {
  books: Book[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface CreateBookData {
  title: string;
  description: string;
  isbn: string;
  price: number;
  stock: number;
  imageUrl: string;
  publishedDate: string;
  authorId: number;
  categoryId: number;
}

export const bookService = {
  getBooks: async (
    pageNumber: number = 1,
    pageSize: number = 10,
    searchTerm?: string,
    categoryId?: number
  ): Promise<PaginatedBooks> => {
    const params = new URLSearchParams({
      pageNumber: pageNumber.toString(),
      pageSize: pageSize.toString(),
    });
    if (searchTerm) params.append('searchTerm', searchTerm);
    if (categoryId) params.append('categoryId', categoryId.toString());

    const response = await api.get(`/books?${params}`);
    return response.data;
  },

  getBookById: async (id: number): Promise<Book> => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  createBook: async (data: CreateBookData): Promise<Book> => {
    const response = await api.post('/books', data);
    return response.data;
  },

  updateBook: async (id: number, data: CreateBookData): Promise<Book> => {
    const response = await api.put(`/books/${id}`, data);
    return response.data;
  },

  deleteBook: async (id: number): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
};
