using BookStore.API.DTOs;

namespace BookStore.API.Services;

public interface IAuthorService
{
    Task<IEnumerable<AuthorDto>> GetAllAuthorsAsync();
    Task<AuthorDto?> GetAuthorByIdAsync(int id);
    Task<AuthorDto> CreateAuthorAsync(CreateAuthorDto createAuthorDto);
    Task<AuthorDto> UpdateAuthorAsync(int id, UpdateAuthorDto updateAuthorDto);
    Task DeleteAuthorAsync(int id);
}
