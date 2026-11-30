import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import problemschema from '../lib/problemschema'

function AddProblem() {
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(problemschema),
    defaultValues: {
      title: '',
      topic: '',
      description: '',
      difficulty: ''
    }
  })

  const submit = (data) => {
    const existingProblems = JSON.parse(
      localStorage.getItem('codequestProblems') || '[]'
    )

    const newProblem = {
      id: Date.now(),
      ...data
    }

    localStorage.setItem(
      'codequestProblems',
      JSON.stringify([...existingProblems, newProblem])
    )

    setSuccess(true)
    reset()
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Add Practice Problem</h1>

      <p className="text-gray-600 mb-6">
        Add a new coding problem to your practice collection.
      </p>

      <form
        onSubmit={handleSubmit(submit)}
        onChange={() => setSuccess(false)}
        className="bg-white p-6 rounded-xl shadow space-y-5"
      >
        <div>
          <label className="block font-medium mb-2">
            Problem Title
          </label>

          <input
            {...register('title')}
            placeholder="Enter problem title"
            className="w-full border rounded-lg p-3"
          />

          <p className="text-red-500 text-sm">
            {errors.title?.message}
          </p>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Topic
          </label>

          <input
            {...register('topic')}
            placeholder="Example: Arrays, Strings, Trees"
            className="w-full border rounded-lg p-3"
          />

          <p className="text-red-500 text-sm">
            {errors.topic?.message}
          </p>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Difficulty
          </label>

          <select
            {...register('difficulty')}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <p className="text-red-500 text-sm">
            {errors.difficulty?.message}
          </p>
        </div>

        <div>
          <label className="block font-medium mb-2">
            Description
          </label>

          <textarea
            {...register('description')}
            rows="4"
            placeholder="Describe the coding problem"
            className="w-full border rounded-lg p-3"
          />

          <p className="text-red-500 text-sm">
            {errors.description?.message}
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Submit Problem
        </button>

        {success && (
          <p className="bg-green-100 text-green-700 p-3 rounded-lg">
            Problem submitted successfully!
          </p>
        )}
      </form>
    </div>
  )
}

export default AddProblem