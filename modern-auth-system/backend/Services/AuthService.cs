using Backend.Data;
using Backend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Backend.Services;

/// <summary>
/// Handles user authentication: registration, login, and JWT token generation.
/// Uses BCrypt for secure password hashing and HMAC-SHA512 for JWT signing.
/// </summary>
public class AuthService : IAuthService
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthService(AppDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    /// <inheritdoc />
    public async Task<LoginResponseDto> RegisterAsync(RegisterDto request)
    {
        // Normalize email to lowercase to prevent duplicate accounts with different casing
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();

        // Check if a user with this email already exists
        if (await _context.Users.AnyAsync(u => u.Email == normalizedEmail))
            throw new InvalidOperationException("A user with this email address already exists.");

        // Create the new user entity with a securely hashed password
        var user = new User
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = normalizedEmail,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            CreatedAt = DateTime.UtcNow
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        // Return a JWT token along with user info so the client can immediately authenticate
        return new LoginResponseDto
        {
            Token = CreateToken(user),
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName
        };
    }

    /// <inheritdoc />
    public async Task<LoginResponseDto> LoginAsync(LoginDto request)
    {
        var normalizedEmail = request.Email.Trim().ToLowerInvariant();

        // Find the user by normalized email
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == normalizedEmail);

        // Verify the user exists and the password matches the stored hash
        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            throw new UnauthorizedAccessException("Invalid email or password.");

        return new LoginResponseDto
        {
            Token = CreateToken(user),
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName
        };
    }

    /// <summary>
    /// Generates a JWT token containing user claims.
    /// Token is signed with HMAC-SHA512 and expires after 7 days.
    /// </summary>
    /// <param name="user">The authenticated user entity.</param>
    /// <returns>A signed JWT token string.</returns>
    private string CreateToken(User user)
    {
        // Build claims that will be embedded in the JWT payload
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new(ClaimTypes.Email, user.Email),
            new(ClaimTypes.GivenName, user.FirstName),
            new(ClaimTypes.Surname, user.LastName),
        };

        var keyString = _configuration["Jwt:Key"]
            ?? throw new InvalidOperationException("JWT Key not found in configuration.");

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyString));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials = creds,
            Issuer = _configuration["Jwt:Issuer"],
            Audience = _configuration["Jwt:Audience"]
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var token = tokenHandler.CreateToken(tokenDescriptor);

        return tokenHandler.WriteToken(token);
    }
}
