using System.ComponentModel.DataAnnotations;

namespace BookStore.API.DTOs;

public class AuthorDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Biography { get; set; } = string.Empty;
}

public class CreateAuthorDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    
    public string Biography { get; set; } = string.Empty;
}

public class UpdateAuthorDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    
    public string Biography { get; set; } = string.Empty;
}
