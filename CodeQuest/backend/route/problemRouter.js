import express from 'express'

import {
  getProblems,
  addProblem,
  getProblem,
  updateProblem,
  deleteProblem,
  getUsers,
  addUser,
  updateUser,
  deleteUser,
  getTasks,
  addTask,
  updateTask,
  deleteTask
} from '../controller/problemController.js'

import validateSchema from '../middleware/validateSchema.js'

const router = express.Router()

// User routes
router.get('/users', getUsers)
router.post('/users', addUser)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

// Task routes
router.get('/tasks', getTasks)
router.post('/tasks', addTask)
router.put('/tasks/:id', updateTask)
router.delete('/tasks/:id', deleteTask)

// Problem routes
router.get('/', getProblems)
router.post('/', validateSchema, addProblem)
router.get('/:id', getProblem)
router.put('/:id', validateSchema, updateProblem)
router.delete('/:id', deleteProblem)

export default router