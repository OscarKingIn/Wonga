namespace Backend.Models;

/// <summary>
/// Data returned to the client after a successful login or registration.
/// Contains the JWT token and basic user information.
/// </summary>
public class LoginResponseDto
{
    /// <summary>The JWT bearer token for subsequent authenticated requests.</summary>
    public string Token { get; set; } = string.Empty;

    /// <summary>The user's email address.</summary>
    public string Email { get; set; } = string.Empty;

    /// <summary>The user's first name.</summary>
    public string FirstName { get; set; } = string.Empty;

    /// <summary>The user's last name.</summary>
    public string LastName { get; set; } = string.Empty;
}
