class ApiError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
  }

  static BadRequest(msg = "Bad Request") {
    return new ApiError(msg, 400);
  }

  static Unauthorized(msg = "Unauthorized") {
    return new ApiError(msg, 401);
  }

  static NotFound(msg = "Not Found") {
    return new ApiError(msg, 404);
  }

  static Conflict(msg = "Conflict") {
    return new ApiError(msg, 409);
  }
}

export default ApiError;
