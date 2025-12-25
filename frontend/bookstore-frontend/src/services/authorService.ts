import api from './api';

export interface Author {
  id: number;
  name: string;
  biography: string;
}

export interface CreateAuthorData {
  name: string;
  biography: string;
}

export const authorService = {
  getAuthors: async (): Promise<Author[]> => {
    const response = await api.get('/authors');
    return response.data;
  },

  getAuthorById: async (id: number): Promise<Author> => {
    const response = await api.get(`/authors/${id}`);
    return response.data;
  },

  createAuthor: async (data: CreateAuthorData): Promise<Author> => {
    const response = await api.post('/authors', data);
    return response.data;
  },

  updateAuthor: async (id: number, data: CreateAuthorData): Promise<Author> => {
    const response = await api.put(`/authors/${id}`, data);
    return response.data;
  },

  deleteAuthor: async (id: number): Promise<void> => {
    await api.delete(`/authors/${id}`);
  },
};
