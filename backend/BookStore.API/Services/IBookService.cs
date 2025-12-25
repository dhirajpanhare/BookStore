using BookStore.API.DTOs;

namespace BookStore.API.Services;

public interface IBookService
{
    Task<PaginatedBooksDto> GetBooksAsync(int pageNumber, int pageSize, string? searchTerm = null, int? categoryId = null);
    Task<BookDto?> GetBookByIdAsync(int id);
    Task<BookDto> CreateBookAsync(CreateBookDto createBookDto);
    Task<BookDto> UpdateBookAsync(int id, UpdateBookDto updateBookDto);
    Task DeleteBookAsync(int id);
}
