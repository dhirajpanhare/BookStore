using BookStore.API.Data;
using BookStore.API.DTOs;
using BookStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace BookStore.API.Services;

public class AuthorService : IAuthorService
{
    private readonly BookStoreContext _context;

    public AuthorService(BookStoreContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<AuthorDto>> GetAllAuthorsAsync()
    {
        return await _context.Authors
            .Where(a => !a.IsDeleted)
            .Select(a => new AuthorDto
            {
                Id = a.Id,
                Name = a.Name,
                Biography = a.Biography
            })
            .ToListAsync();
    }

    public async Task<AuthorDto?> GetAuthorByIdAsync(int id)
    {
        var author = await _context.Authors
            .Where(a => !a.IsDeleted && a.Id == id)
            .FirstOrDefaultAsync();

        if (author == null) return null;

        return new AuthorDto
        {
            Id = author.Id,
            Name = author.Name,
            Biography = author.Biography
        };
    }

    public async Task<AuthorDto> CreateAuthorAsync(CreateAuthorDto createAuthorDto)
    {
        var author = new Author
        {
            Name = createAuthorDto.Name,
            Biography = createAuthorDto.Biography
        };

        _context.Authors.Add(author);
        await _context.SaveChangesAsync();

        return new AuthorDto
        {
            Id = author.Id,
            Name = author.Name,
            Biography = author.Biography
        };
    }

    public async Task<AuthorDto> UpdateAuthorAsync(int id, UpdateAuthorDto updateAuthorDto)
    {
        var author = await _context.Authors.FindAsync(id);
        if (author == null || author.IsDeleted)
            throw new Exception("Author not found");

        author.Name = updateAuthorDto.Name;
        author.Biography = updateAuthorDto.Biography;

        await _context.SaveChangesAsync();

        return new AuthorDto
        {
            Id = author.Id,
            Name = author.Name,
            Biography = author.Biography
        };
    }

    public async Task DeleteAuthorAsync(int id)
    {
        var author = await _context.Authors.FindAsync(id);
        if (author == null || author.IsDeleted)
            throw new Exception("Author not found");

        author.IsDeleted = true;
        await _context.SaveChangesAsync();
    }
}
