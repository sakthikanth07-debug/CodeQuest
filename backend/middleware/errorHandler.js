const errorHandler = (error, req, res, next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: error.message
    })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid problem ID'
    })
  }

  if (error.name === 'MulterError') {
    return res.status(400).json({
      message:
        error.code === 'LIMIT_FILE_SIZE'
          ? 'Image size must not exceed 5MB.'
          : error.message
    })
  }

  if (error.message === 'Invalid image file type') {
    return res.status(400).json({
      message: 'Invalid image file type'
    })
  }

  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({
      message: 'CORS origin not allowed'
    })
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: 'A student with this email already exists.'
    })
  }

  console.error(error)

  res.status(500).json({
    message: 'Internal Server Error'
  })
}

export default errorHandler
