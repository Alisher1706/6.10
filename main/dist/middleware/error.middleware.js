export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}
export const errorMiddleware = (err, req, res, next) => {
    let statusCode = 500;
    let message = "Internal Server Error";
    let errors = [];
    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    else if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation Error";
    }
    else if (err.name === "SequelizeUniqueConstraintError") {
        statusCode = 409;
        message = "Duplicate Entry";
    }
    else if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid token";
    }
    else if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Token expired";
    }
    // Log error (console ga)
    console.error(`[${new Date().toISOString()}] ${statusCode} ${message}`, {
        path: req.path,
        method: req.method,
        ip: req.ip,
        error: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    });
    res.status(statusCode).json({
        success: false,
        message,
        errors: errors.length > 0 ? errors : undefined,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
        timestamp: new Date().toISOString()
    });
};
//# sourceMappingURL=error.middleware.js.map