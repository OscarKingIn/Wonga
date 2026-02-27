using Backend.Models;

namespace Backend.Services;

/// <summary>
/// Defines the contract for authentication operations.
/// Implementations handle user registration, login, and JWT token generation.
/// </summary>
public interface IAuthService
{
    /// <summary>
    /// Registers a new user with the provided details.
    /// Throws if a user with the same email already exists.
    /// </summary>
    /// <param name="request">Registration details including name, email, and password.</param>
    /// <returns>A <see cref="LoginResponseDto"/> containing the JWT token and user info.</returns>
    Task<LoginResponseDto> RegisterAsync(RegisterDto request);

    /// <summary>
    /// Authenticates a user with email and password.
    /// Throws if the credentials are invalid.
    /// </summary>
    /// <param name="request">Login credentials (email + password).</param>
    /// <returns>A <see cref="LoginResponseDto"/> containing the JWT token and user info.</returns>
    Task<LoginResponseDto> LoginAsync(LoginDto request);
}
