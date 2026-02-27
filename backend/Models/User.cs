using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

/// <summary>
/// Represents a registered user entity stored in the PostgreSQL database.
/// Passwords are never stored in plain text – only the BCrypt hash is persisted.
/// </summary>
public class User
{
    /// <summary>Auto-incremented primary key.</summary>
    [Key]
    public int Id { get; set; }

    /// <summary>User's first name (required, max 100 characters).</summary>
    [Required, MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    /// <summary>User's last name (required, max 100 characters).</summary>
    [Required, MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    /// <summary>User's email address – used as the login identifier (unique, required).</summary>
    [Required, MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    /// <summary>BCrypt hash of the user's password.</summary>
    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    /// <summary>Timestamp of when the account was created (UTC).</summary>
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
