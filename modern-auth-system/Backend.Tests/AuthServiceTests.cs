using Backend.Data;
using Backend.Models;
using Backend.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Xunit;
using Moq;

namespace Backend.Tests;

public class AuthServiceTests
{
    private AppDbContext GetDbContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    private IConfiguration GetConfig()
    {
        var config = new Dictionary<string, string>
        {
            {"Jwt:Key", "SuperSecretKeyForTestingPurposesOnly123!"},
            {"Jwt:Issuer", "TestIssuer"},
            {"Jwt:Audience", "TestAudience"}
        };
        return new ConfigurationBuilder().AddInMemoryCollection(config!).Build();
    }

    [Fact]
    public async Task RegisterAsync_ShouldCreateUser_WhenEmailIsUnique()
    {
        // Arrange
        var context = GetDbContext();
        var service = new AuthService(context, GetConfig());
        var dto = new RegisterDto { FirstName = "John", LastName = "Doe", Email = "john@example.com", Password = "password123" };

        // Act
        var result = await service.RegisterAsync(dto);

        // Assert
        Assert.NotNull(result);
        Assert.Equal("john@example.com", result.Email);
        var user = await context.Users.FirstOrDefaultAsync(u => u.Email == "john@example.com");
        Assert.NotNull(user);
        Assert.True(BCrypt.Net.BCrypt.Verify("password123", user.PasswordHash));
    }

    [Fact]
    public async Task RegisterAsync_ShouldThrow_WhenEmailExists()
    {
        // Arrange
        var context = GetDbContext();
        var service = new AuthService(context, GetConfig());
        var dto = new RegisterDto { FirstName = "John", LastName = "Doe", Email = "john@example.com", Password = "password123" };
        await service.RegisterAsync(dto);

        // Act & Assert
        await Assert.ThrowsAsync<InvalidOperationException>(() => service.RegisterAsync(dto));
    }

    [Fact]
    public async Task LoginAsync_ShouldReturnToken_WhenCredentialsAreValid()
    {
        // Arrange
        var context = GetDbContext();
        var service = new AuthService(context, GetConfig());
        var regDto = new RegisterDto { FirstName = "John", LastName = "Doe", Email = "john@example.com", Password = "password123" };
        await service.RegisterAsync(regDto);

        var loginDto = new LoginDto { Email = "john@example.com", Password = "password123" };

        // Act
        var result = await service.LoginAsync(loginDto);

        // Assert
        Assert.NotNull(result.Token);
        Assert.Equal("John", result.FirstName);
    }

    [Fact]
    public async Task LoginAsync_ShouldThrow_WhenPasswordIsWrong()
    {
        // Arrange
        var context = GetDbContext();
        var service = new AuthService(context, GetConfig());
        var regDto = new RegisterDto { FirstName = "John", LastName = "Doe", Email = "john@example.com", Password = "password123" };
        await service.RegisterAsync(regDto);

        var loginDto = new LoginDto { Email = "john@example.com", Password = "wrongpassword" };

        // Act & Assert
        await Assert.ThrowsAsync<UnauthorizedAccessException>(() => service.LoginAsync(loginDto));
    }
}
