const errorMiddleware = (err, req, res, next) => {
  try {
    let error = [...err];
    err.message = err.message;

    console.error(err);

    // Error: Mongoose bad ObjectID
    if (err.name === "CastError") {
      const message = "Resource not found";
      const error = new Error(message);
      error.statusCode = 404;
    }

    // Error:Mongoose duplicate Id
    if (err.code === 11000) {
      const message = "duplicate key value entered";
      const error = new Error(message);
      error.statusCode = 400;
    }

    // Error:mongoose validation error
    if (err.name === "ValidationError") {
      const message = Object.values(err.error).map((val) => val.message);
      const error = new Error(message.join(", "));
      error.statusCode = 400;
    }

    res
      .status(err.statusCode || 500)
      .json({ success: false, error: error.message || "Server not found" });
  } catch (error) {
    next(error);
  }
};

export default errorMiddleware
