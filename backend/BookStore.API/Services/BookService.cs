using BookStore.API.Data;
using BookStore.API.DTOs;
using BookStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace BookStore.API.Services;

public class BookService : IBookService
{
    private readonly BookStoreContext _context;

    public BookService(BookStoreContext context)
    {
        _context = context;
    }

    public async Task<PaginatedBooksDto> GetBooksAsync(int pageNumber, int pageSize, string? searchTerm = null, int? categoryId = null)
    {
        var query = _context.Books
            .Include(b => b.Author)
            .Include(b => b.Category)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            query = query.Where(b => b.Title.Contains(searchTerm) || b.Description.Contains(searchTerm));
        }

        if (categoryId.HasValue)
        {
            query = query.Where(b => b.CategoryId == categoryId.Value);
        }

        var totalCount = await query.CountAsync();
        var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

        var books = await query
            .OrderBy(b => b.Title)
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .Select(b => new BookDto
            {
                Id = b.Id,
                Title = b.Title,
                Description = b.Description,
                ISBN = b.ISBN,
                Price = b.Price,
                Stock = b.Stock,
                ImageUrl = b.ImageUrl,
                PublishedDate = b.PublishedDate,
                AuthorName = b.Author.Name,
                CategoryName = b.Category.Name,
                AuthorId = b.AuthorId,
                CategoryId = b.CategoryId
            })
            .ToListAsync();

        return new PaginatedBooksDto
        {
            Books = books,
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize,
            TotalPages = totalPages
        };
    }

    public async Task<BookDto?> GetBookByIdAsync(int id)
    {
        var book = await _context.Books
            .Include(b => b.Author)
            .Include(b => b.Category)
            .FirstOrDefaultAsync(b => b.Id == id);

        if (book == null) return null;

        return new BookDto
        {
            Id = book.Id,
            Title = book.Title,
            Description = book.Description,
            ISBN = book.ISBN,
            Price = book.Price,
            Stock = book.Stock,
            ImageUrl = book.ImageUrl,
            PublishedDate = book.PublishedDate,
            AuthorName = book.Author.Name,
            CategoryName = book.Category.Name,
            AuthorId = book.AuthorId,
            CategoryId = book.CategoryId
        };
    }

    public async Task<BookDto> CreateBookAsync(CreateBookDto createBookDto)
    {
        var book = new Book
        {
            Title = createBookDto.Title,
            Description = createBookDto.Description,
            ISBN = createBookDto.ISBN,
            Price = createBookDto.Price,
            Stock = createBookDto.Stock,
            ImageUrl = createBookDto.ImageUrl,
            PublishedDate = createBookDto.PublishedDate,
            AuthorId = createBookDto.AuthorId,
            CategoryId = createBookDto.CategoryId
        };

        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        return (await GetBookByIdAsync(book.Id))!;
    }

    public async Task<BookDto> UpdateBookAsync(int id, UpdateBookDto updateBookDto)
    {
        var book = await _context.Books.FindAsync(id);
        if (book == null || book.IsDeleted)
            throw new Exception("Book not found");

        book.Title = updateBookDto.Title;
        book.Description = updateBookDto.Description;
        book.ISBN = updateBookDto.ISBN;
        book.Price = updateBookDto.Price;
        book.Stock = updateBookDto.Stock;
        book.ImageUrl = updateBookDto.ImageUrl;
        book.PublishedDate = updateBookDto.PublishedDate;
        book.AuthorId = updateBookDto.AuthorId;
        book.CategoryId = updateBookDto.CategoryId;

        await _context.SaveChangesAsync();

        return (await GetBookByIdAsync(book.Id))!;
    }

    public async Task DeleteBookAsync(int id)
    {
        var book = await _context.Books.FindAsync(id);
        if (book == null || book.IsDeleted)
            throw new Exception("Book not found");

        book.IsDeleted = true;
        await _context.SaveChangesAsync();
    }
}
