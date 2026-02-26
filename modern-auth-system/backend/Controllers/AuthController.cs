using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Backend.Controllers;

/// <summary>
/// Authentication API controller.
/// Provides endpoints for user registration, login, and retrieving authenticated user details.
/// All endpoints return a consistent <see cref="ApiResponse{T}"/> wrapper.
/// </summary>
[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    /// <summary>
    /// Registers a new user account.
    /// </summary>
    /// <param name="request">Registration details: first name, last name, email, and password.</param>
    /// <returns>A JWT token and user details on success; error message on failure.</returns>
    /// <response code="200">User registered successfully.</response>
    /// <response code="400">Validation error or email already in use.</response>
    [HttpPost("register")]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), 200)]
    [ProducesResponseType(typeof(ApiResponse<object>), 400)]
    public async Task<IActionResult> Register([FromBody] RegisterDto request)
    {
        try
        {
            var result = await _authService.RegisterAsync(request);
            return Ok(ApiResponse<LoginResponseDto>.Ok(result, "Registration successful."));
        }
        catch (InvalidOperationException ex)
        {
            // Duplicate email – return 400 with clear error message
            return BadRequest(ApiResponse<object>.Fail(ex.Message));
        }
    }

    /// <summary>
    /// Authenticates a user with email and password.
    /// </summary>
    /// <param name="request">Login credentials: email and password.</param>
    /// <returns>A JWT token and user details on success; error message on failure.</returns>
    /// <response code="200">Login successful.</response>
    /// <response code="401">Invalid email or password.</response>
    [HttpPost("login")]
    [ProducesResponseType(typeof(ApiResponse<LoginResponseDto>), 200)]
    [ProducesResponseType(typeof(ApiResponse<object>), 401)]
    public async Task<IActionResult> Login([FromBody] LoginDto request)
    {
        try
        {
            var result = await _authService.LoginAsync(request);
            return Ok(ApiResponse<LoginResponseDto>.Ok(result, "Login successful."));
        }
        catch (UnauthorizedAccessException ex)
        {
            // Invalid credentials – return 401
            return Unauthorized(ApiResponse<object>.Fail(ex.Message));
        }
    }

    /// <summary>
    /// Returns the authenticated user's profile details.
    /// Requires a valid JWT Bearer token in the Authorization header.
    /// </summary>
    /// <returns>User details (first name, last name, email).</returns>
    /// <response code="200">User details retrieved successfully.</response>
    /// <response code="401">Not authenticated – missing or invalid JWT token.</response>
    [HttpGet("me"), Authorize]
    [ProducesResponseType(typeof(ApiResponse<object>), 200)]
    [ProducesResponseType(401)]
    public IActionResult GetCurrentUser()
    {
        // Extract user claims from the validated JWT token
        var email = User.FindFirstValue(ClaimTypes.Email);
        var firstName = User.FindFirstValue(ClaimTypes.GivenName);
        var lastName = User.FindFirstValue(ClaimTypes.Surname);

        var userDetails = new
        {
            email,
            firstName,
            lastName
        };

        return Ok(ApiResponse<object>.Ok(userDetails, "User details retrieved."));
    }
}
