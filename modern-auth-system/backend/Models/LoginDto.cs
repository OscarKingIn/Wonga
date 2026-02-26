using System.ComponentModel.DataAnnotations;

namespace Backend.Models;

/// <summary>
/// Data transfer object for the user login endpoint.
/// </summary>
public class LoginDto
{
    /// <summary>Registered email address.</summary>
    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress(ErrorMessage = "Please provide a valid email address.")]
    public string Email { get; set; } = string.Empty;

    /// <summary>Account password.</summary>
    [Required(ErrorMessage = "Password is required.")]
    public string Password { get; set; } = string.Empty;
}
