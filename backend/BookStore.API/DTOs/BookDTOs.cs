using System.ComponentModel.DataAnnotations;

namespace BookStore.API.DTOs;

public class BookDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string ISBN { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public DateTime PublishedDate { get; set; }
    public string AuthorName { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
    public int AuthorId { get; set; }
    public int CategoryId { get; set; }
}

public class CreateBookDto
{
    [Required]
    public string Title { get; set; } = string.Empty;
    
    [Required]
    public string Description { get; set; } = string.Empty;
    
    [Required]
    public string ISBN { get; set; } = string.Empty;
    
    [Required]
    [Range(0.01, double.MaxValue)]
    public decimal Price { get; set; }
    
    [Required]
    [Range(0, int.MaxValue)]
    public int Stock { get; set; }
    
    public string ImageUrl { get; set; } = string.Empty;
    
    [Required]
    public DateTime PublishedDate { get; set; }
    
    [Required]
    public int AuthorId { get; set; }
    
    [Required]
    public int CategoryId { get; set; }
}

public class UpdateBookDto
{
    [Required]
    public string Title { get; set; } = string.Empty;
    
    [Required]
    public string Description { get; set; } = string.Empty;
    
    [Required]
    public string ISBN { get; set; } = string.Empty;
    
    [Required]
    [Range(0.01, double.MaxValue)]
    public decimal Price { get; set; }
    
    [Required]
    [Range(0, int.MaxValue)]
    public int Stock { get; set; }
    
    public string ImageUrl { get; set; } = string.Empty;
    
    [Required]
    public DateTime PublishedDate { get; set; }
    
    [Required]
    public int AuthorId { get; set; }
    
    [Required]
    public int CategoryId { get; set; }
}

public class PaginatedBooksDto
{
    public List<BookDto> Books { get; set; } = new();
    public int TotalCount { get; set; }
    public int PageNumber { get; set; }
    public int PageSize { get; set; }
    public int TotalPages { get; set; }
}
