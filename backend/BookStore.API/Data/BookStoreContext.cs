using BookStore.API.Models;
using Microsoft.EntityFrameworkCore;

namespace BookStore.API.Data;

public class BookStoreContext : DbContext
{
    public BookStoreContext(DbContextOptions<BookStoreContext> options) : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<Book> Books { get; set; }
    public DbSet<Author> Authors { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User configuration
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<User>()
            .HasQueryFilter(u => !u.IsDeleted);

        // Book configuration
        modelBuilder.Entity<Book>()
            .HasIndex(b => b.ISBN)
            .IsUnique();

        modelBuilder.Entity<Book>()
            .Property(b => b.Price)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Book>()
            .HasQueryFilter(b => !b.IsDeleted);

        // Order configuration
        modelBuilder.Entity<Order>()
            .Property(o => o.TotalAmount)
            .HasPrecision(18, 2);

        modelBuilder.Entity<OrderItem>()
            .Property(oi => oi.Price)
            .HasPrecision(18, 2);

        // Seed Roles
        modelBuilder.Entity<Role>().HasData(
            new Role { Id = 1, Name = "Admin" },
            new Role { Id = 2, Name = "User" }
        );

        // Seed Categories
        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Fiction", Description = "Fictional books and novels" },
            new Category { Id = 2, Name = "Non-Fiction", Description = "Non-fictional books" },
            new Category { Id = 3, Name = "Science", Description = "Science and technology books" },
            new Category { Id = 4, Name = "Biography", Description = "Biographies and memoirs" },
            new Category { Id = 5, Name = "Technology", Description = "Technology and programming books" }
        );

        // Seed Authors
        modelBuilder.Entity<Author>().HasData(
            new Author { Id = 1, Name = "J.K. Rowling", Biography = "British author, best known for Harry Potter series" },
            new Author { Id = 2, Name = "George Orwell", Biography = "English novelist and essayist" },
            new Author { Id = 3, Name = "Stephen Hawking", Biography = "Theoretical physicist and cosmologist" },
            new Author { Id = 4, Name = "Robert C. Martin", Biography = "Software engineer and author" },
            new Author { Id = 5, Name = "Malcolm Gladwell", Biography = "Canadian journalist and author" }
        );

        // Seed Books
        modelBuilder.Entity<Book>().HasData(
            new Book
            {
                Id = 1,
                Title = "Harry Potter and the Philosopher's Stone",
                Description = "The first book in the Harry Potter series",
                ISBN = "978-0439708180",
                Price = 19.99m,
                Stock = 50,
                ImageUrl = "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400",
                PublishedDate = new DateTime(1997, 6, 26),
                AuthorId = 1,
                CategoryId = 1
            },
            new Book
            {
                Id = 2,
                Title = "1984",
                Description = "A dystopian social science fiction novel",
                ISBN = "978-0451524935",
                Price = 15.99m,
                Stock = 30,
                ImageUrl = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
                PublishedDate = new DateTime(1949, 6, 8),
                AuthorId = 2,
                CategoryId = 1
            },
            new Book
            {
                Id = 3,
                Title = "A Brief History of Time",
                Description = "A landmark volume in science writing",
                ISBN = "978-0553380163",
                Price = 18.99m,
                Stock = 25,
                ImageUrl = "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
                PublishedDate = new DateTime(1988, 4, 1),
                AuthorId = 3,
                CategoryId = 3
            },
            new Book
            {
                Id = 4,
                Title = "Clean Code",
                Description = "A Handbook of Agile Software Craftsmanship",
                ISBN = "978-0132350884",
                Price = 42.99m,
                Stock = 40,
                ImageUrl = "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400",
                PublishedDate = new DateTime(2008, 8, 1),
                AuthorId = 4,
                CategoryId = 5
            },
            new Book
            {
                Id = 5,
                Title = "Outliers",
                Description = "The Story of Success",
                ISBN = "978-0316017930",
                Price = 16.99m,
                Stock = 35,
                ImageUrl = "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
                PublishedDate = new DateTime(2008, 11, 18),
                AuthorId = 5,
                CategoryId = 2
            }
        );
    }
}
