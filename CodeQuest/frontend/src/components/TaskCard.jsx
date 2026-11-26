
import { Button } from './ui/button'

function TaskCard({ title, difficulty, status, onToggle }) {

  return (
    <div className="bg-white p-5 rounded-lg shadow">

      <h3 className="text-lg font-bold">
        {title}
      </h3>

      <div className="flex justify-between items-center mt-3">

        <span className="text-sm text-gray-600">
          {difficulty}
        </span>

        <span className={`text-sm font-medium ${
          status === 'Solved'
            ? 'text-green-600'
            : 'text-orange-500'
        }`}>
          {status}
        </span>

      </div>

      <Button
        className="mt-4"
        onClick={onToggle}
        variant="outline"
      >
        Change Status
      </Button>

    </div>
  )
}

export default TaskCard
