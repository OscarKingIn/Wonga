namespace Backend.Models;

/// <summary>
/// Generic wrapper for all API responses to ensure consistent response format.
/// </summary>
/// <typeparam name="T">The type of the data payload.</typeparam>
public class ApiResponse<T>
{
    /// <summary>Whether the request was successful.</summary>
    public bool Success { get; set; }

    /// <summary>The response data payload (null on failure).</summary>
    public T? Data { get; set; }

    /// <summary>A human-readable message (used for errors or success confirmation).</summary>
    public string Message { get; set; } = string.Empty;

    /// <summary>Creates a successful response with data.</summary>
    public static ApiResponse<T> Ok(T data, string message = "Success")
        => new() { Success = true, Data = data, Message = message };

    /// <summary>Creates a failure response with an error message.</summary>
    public static ApiResponse<T> Fail(string message)
        => new() { Success = false, Data = default, Message = message };
}
