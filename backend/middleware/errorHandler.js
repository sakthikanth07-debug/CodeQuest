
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
