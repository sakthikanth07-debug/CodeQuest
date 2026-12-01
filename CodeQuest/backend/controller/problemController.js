
import Problem, { User, Task } from '../model/Problem.js'

// ================= PROBLEM CRUD =================

// Get all problems
const getProblems = async (req, res, next) => {
  try {
    const problems = await Problem.find()
    res.status(200).json(problems)
  } catch (error) {
    next(error)
  }
}

// Get problem by ID
const getProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findById(req.params.id)

    if (!problem) {
      return res.status(404).json({
        message: 'Problem not found'
      })
    }

    res.status(200).json(problem)
  } catch (error) {
    next(error)
  }
}

// Add a new problem
const addProblem = async (req, res, next) => {
  try {
    const { title, topic, description, difficulty } = req.body

    const problem = await Problem.create({
      title,
      topic,
      description,
      difficulty
    })

    res.status(201).json(problem)
  } catch (error) {
    next(error)
  }
}

// Update a problem
const updateProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )

    if (!problem) {
      return res.status(404).json({
        message: 'Problem not found'
      })
    }

    res.status(200).json(problem)
  } catch (error) {
    next(error)
  }
}

// Delete a problem
const deleteProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndDelete(req.params.id)

    if (!problem) {
      return res.status(404).json({
        message: 'Problem not found'
      })
    }

    res.status(200).json({
      message: 'Problem deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}


// ================= USER CRUD =================

// Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password')
    res.status(200).json(users)
  } catch (error) {
    next(error)
  }
}

// Add a new user
const addUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body

    const user = await User.create({
      name,
      email,
      password
    })

    res.status(201).json({
      message: 'User created successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    next(error)
  }
}

// Update a user
const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    res.status(200).json(user)
  } catch (error) {
    next(error)
  }
}

// Delete a user
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    res.status(200).json({
      message: 'User deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}


// ================= TASK CRUD =================

// Get all tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().populate('user', 'name email')
    res.status(200).json(tasks)
  } catch (error) {
    next(error)
  }
}

// Add a new task
const addTask = async (req, res, next) => {
  try {
    const { title, description, status, user } = req.body

    const task = await Task.create({
      title,
      description,
      status,
      user
    })

    res.status(201).json(task)
  } catch (error) {
    next(error)
  }
}

// Update a task
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.status(200).json(task)
  } catch (error) {
    next(error)
  }
}

// Delete a task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.status(200).json({
      message: 'Task deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}


// ================= EXPORTS =================

export {
  // Problem
  getProblems,
  getProblem,
  addProblem,
  updateProblem,
  deleteProblem,

  // User
  getUsers,
  addUser,
  updateUser,
  deleteUser,

  // Task
  getTasks,
  addTask,
  updateTask,
  deleteTask
}
