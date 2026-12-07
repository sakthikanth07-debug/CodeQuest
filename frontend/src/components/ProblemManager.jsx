
import React, { useEffect, useState, useRef } from 'react';

import {
  getProblem,
  addProblem,
  updateProblem,
  deleteProblem
} from '../services/ProblemApi.jsx';

function ProblemManager() {

  const [problems, setProblems] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: ''
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const fileRef = useRef(null);

  const [editId, setEditId] = useState(null);

  // GET - Fetch problems
  const fetchProblems = async () => {
    try {
      const data = await getProblems();
      setProblems(data);
    } catch (error) {
      console.error("Error fetching problems:", error);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/bmp",
      "image/tiff",
      "image/avif"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a valid image file");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must not exceed 5MB");
      e.target.value = "";
      return;
    }

    // Remove previous preview URL
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // POST and PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const problemData = new FormData();

      problemData.append("title", formData.title);
      problemData.append("body", formData.body);
      problemData.append("userId", formData.userId);

      if (image) {
        problemData.append("image", image);
      }

      if (editId) {
        await updateProblem(editId, problemData);
        alert("Problem updated successfully");
      } else {
        await addProblem(problemData);
        alert("Problem added successfully");
      }

      handleCancel();
      await fetchProblems();

    } catch (error) {
      console.error("Error:", error.response?.data || error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  // Edit problem
  const handleEdit = (problem) => {

    setFormData({
      title: problem.title,
      body: problem.body,
      userId: problem.userId
    });

    setEditId(problem._id);

    // Show existing Cloudinary image
    setImage(null);
    setPreview(problem.attachmentUrl || null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  // DELETE - Delete problem
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) {
      return;
    }

    try {
      await deleteProblem(id);

      alert("Problem deleted successfully");

      await fetchProblems();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Error deleting problem"
      );
    }
  };

  // Cancel edit / Reset form
  const handleCancel = () => {

    // Revoke only locally created preview URLs
    if (image && preview) {
      URL.revokeObjectURL(preview);
    }

    setEditId(null);

    setFormData({
      title: '',
      body: '',
      userId: ''
    });

    setImage(null);
    setPreview(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  };

  return (
    <div className="container mx-auto p-4">

      <h1 className="text-2xl font-bold">
        Problem Management System
      </h1>

      <h2 className="text-xl font-bold mt-4">
        {editId ? "Update Problem" : "Add Problem"}
      </h2>

      <form onSubmit={handleSubmit} className="mb-4">

        <input
          type="text"
          name="title"
          placeholder="Enter problem title"
          value={formData.title}
          onChange={handleChange}
          required
          minLength="3"
          maxLength="100"
          className="border p-2 m-2"
        />

        <br /><br />

        <textarea
          name="body"
          placeholder="Enter problem description"
          value={formData.body}
          onChange={handleChange}
          required
          minLength="5"
          maxLength="1000"
          className="border p-2 m-2"
        />

        <br /><br />

        <input
          type="number"
          name="userId"
          placeholder="Enter user ID"
          value={formData.userId}
          onChange={handleChange}
          min="1"
          required
          className="border p-2 m-2"
        />

        <br /><br />

        <label className="font-bold m-2">
          Attach Problem Image (Optional)
        </label>

        <br />

        <input
          type="file"
          accept="image/*"
          ref={fileRef}
          onChange={handleImageChange}
          className="border p-2 m-2"
        />

        {preview && (
          <div className="m-2">
            <p className="font-bold">Image Preview:</p>

            <img
              src={preview}
              alt="Problem attachment preview"
              className="w-48 h-48 object-contain border rounded"
            />
          </div>
        )}

        <br />

        <button
          type="submit"
          className="font-bold p-2 border m-2"
        >
          {editId ? "Update Problem" : "Add Problem"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={handleCancel}
            className="font-bold p-2 border m-2"
          >
            Cancel
          </button>
        )}

      </form>

      <hr />

      <h2 className="text-xl font-bold mt-4">
        Problems List
      </h2>

      <table
        className="table-auto border-collapse border-gray-400"
        border="1"
        cellPadding="10"
      >

        <thead>
          <tr>
            <th className="border p-2">Title</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">User ID</th>
            <th className="border p-2">Attachment</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>

          {problems.map((problem) => (

            <tr key={problem._id}>

              <td className="border p-2">
                {problem.title}
              </td>

              <td className="border p-2">
                {problem.body}
              </td>

              <td className="border p-2">
                {problem.userId}
              </td>

              <td className="border p-2">

                {problem.attachmentUrl ? (
                  <img
                    src={problem.attachmentUrl}
                    alt="Problem attachment"
                    className="w-24 h-24 object-contain"
                  />
                ) : (
                  "No attachment"
                )}

              </td>

              <td className="border p-2">

                <button
                  type="button"
                  onClick={() => handleEdit(problem)}
                  className="font-bold p-2 border m-2"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(problem._id)}
                  className="font-bold p-2 border m-2"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

          {problems.length === 0 && (
            <tr>
              <td colSpan="5" className="border p-2 text-center">
                No problems found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default ProblemManager;
