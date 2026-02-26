using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using UserService.Data;
using UserService.Models;
using Microsoft.EntityFrameworkCore;

namespace UserService.Controllers;

[Route("api/[controller]")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly UserDbContext _context;

    public UserController(UserDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Retrieves the profile of the currently authenticated user.
    /// URL: GET /api/user/me
    /// </summary>
    [HttpGet("me"), Authorize]
    [ProducesResponseType(typeof(ApiResponse<UserDetailsDto>), 200)]
    [ProducesResponseType(401)]
    public async Task<IActionResult> GetMe()
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
        {
            return Unauthorized(ApiResponse<object>.Fail("Invalid user identity."));
        }

        var user = await _context.Users.FindAsync(userId);
        if (user == null)
        {
            return NotFound(ApiResponse<object>.Fail("User not found."));
        }

        var details = new UserDetailsDto
        {
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            CreatedAt = user.CreatedAt
        };

        return Ok(ApiResponse<UserDetailsDto>.Ok(details, "User profile retrieved successfully."));
    }
}
