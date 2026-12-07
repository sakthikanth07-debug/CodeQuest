import React from 'react'

const students = [
  { rank: 1, name: 'Arun', points: 3200 },
  { rank: 2, name: 'Rahul', points: 2900 },
  { rank: 3, name: 'Priya', points: 2750 },
  { rank: 4, name: 'Student', points: 2450 },
  { rank: 5, name: 'Karthik', points: 2200 }
]

function Leaderboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Leaderboard</h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-4">Rank</th>
              <th className="p-4">Student</th>
              <th className="p-4">Points</th>
            </tr>
          </thead>

          <tbody>
            {students.map(student => (
              <tr key={student.rank} className="border-t">
                <td className="p-4">{student.rank}</td>
                <td className="p-4">{student.name}</td>
                <td className="p-4 font-bold text-blue-600">
                  {student.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Leaderboard