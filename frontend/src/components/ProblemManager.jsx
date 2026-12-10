import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FolderKanban,
  PlusCircle,
  Pencil,
  Trash2,
  Upload,
  Search,
  Image as ImageIcon,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Hash,
  FileText,
  AlignLeft,
  AlertTriangle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  getProblems,
  addProblem,
  updateProblem,
  deleteProblem,
  getProfile
} from '../services/ProblemApi.jsx';

function ProblemManager() {
  const [problems, setProblems] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteProblem, setConfirmDeleteProblem] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [attachmentFilter, setAttachmentFilter] = useState('All');

  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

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
    setLoadingList(true);
    try {
      const data = await getProblems();
      setProblems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching problems:', error);
      setStatusMessage({
        type: 'error',
        text: error.message || 'Unable to load problems.'
      });
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    let active = true;
    const initFetch = async () => {
      setLoadingList(true);
      try {
        const [data, profileRes] = await Promise.all([
          getProblems(),
          getProfile().catch(() => null)
        ]);
        if (active) {
          setProblems(Array.isArray(data) ? data : []);
          setCurrentUser(
            profileRes ? profileRes.student || profileRes.user || profileRes : null
          );
        }
      } catch (error) {
        console.error('Error fetching problems:', error);
        if (active) {
          setStatusMessage({
            type: 'error',
            text: error.message || 'Unable to load problems.'
          });
        }
      } finally {
        if (active) {
          setLoadingList(false);
          setAuthChecked(true);
        }
      }
    };
    initFetch();
    return () => {
      active = false;
    };
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/bmp',
      'image/tiff',
      'image/avif'
    ];

    if (!allowedTypes.includes(file.type)) {
      setStatusMessage({
        type: 'error',
        text: 'Please select a valid image file (JPEG, PNG, GIF, WEBP, BMP, TIFF, AVIF).'
      });
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setStatusMessage({
        type: 'error',
        text: 'Image size must not exceed 5MB.'
      });
      e.target.value = '';
      return;
    }

    if (image && preview) {
      URL.revokeObjectURL(preview);
    }

    setStatusMessage({ type: '', text: '' });
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const clearSelectedImage = () => {
    if (image && preview) {
      URL.revokeObjectURL(preview);
    }
    setImage(null);
    setPreview(null);
    if (fileRef.current) {
      fileRef.current.value = '';
    }
  };

  // POST and PUT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ type: '', text: '' });
    setSubmitting(true);

    try {
      const problemData = new FormData();

      problemData.append('title', formData.title);
      problemData.append('body', formData.body);
      problemData.append('userId', formData.userId);

      if (image) {
        problemData.append('image', image);
      }

      if (editId) {
        await updateProblem(editId, problemData);
        setStatusMessage({
          type: 'success',
          text: 'Problem updated successfully.'
        });
      } else {
        await addProblem(problemData);
        setStatusMessage({
          type: 'success',
          text: 'Problem added successfully.'
        });
      }

      handleCancel(false);
      await fetchProblems();
    } catch (error) {
      console.error('Error:', error.response?.data || error);
      setStatusMessage({
        type: 'error',
        text:
          error.response?.data?.message ||
          error.message ||
          'Something went wrong'
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Edit problem
  const handleEdit = (problem) => {
    if (image && preview) {
      URL.revokeObjectURL(preview);
    }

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
      fileRef.current.value = '';
    }

    setStatusMessage({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // DELETE - Delete problem
  const executeDelete = async (id) => {
    setDeletingId(id);
    setStatusMessage({ type: '', text: '' });

    try {
      await deleteProblem(id);
      setStatusMessage({
        type: 'success',
        text: 'Problem deleted successfully.'
      });
      setConfirmDeleteProblem(null);
      await fetchProblems();
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text:
          error.response?.data?.message ||
          error.message ||
          'Error deleting problem'
      });
    } finally {
      setDeletingId(null);
    }
  };

  // Cancel edit / Reset form
  const handleCancel = (clearFeedback = true) => {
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
      fileRef.current.value = '';
    }

    if (clearFeedback) {
      setStatusMessage({ type: '', text: '' });
    }
  };

  const filteredProblems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return problems.filter((problem) => {
      const matchesFilter =
        attachmentFilter === 'All' ||
        (attachmentFilter === 'With Image' && Boolean(problem.attachmentUrl)) ||
        (attachmentFilter === 'Text Only' && !problem.attachmentUrl);

      const matchesQuery =
        !query ||
        problem.title?.toLowerCase().includes(query) ||
        problem.body?.toLowerCase().includes(query) ||
        String(problem.userId ?? '').includes(query);

      return matchesFilter && matchesQuery;
    });
  }, [problems, searchQuery, attachmentFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            <FolderKanban className="h-3.5 w-3.5" />
            <span>Admin CRUD Console</span>
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Problem Management System
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Create, edit, attach reference diagrams, and manage backend problems.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2 text-xs font-medium text-slate-300 self-start sm:self-auto tabular-nums">
          <span>Total Problems:</span>
          <strong className="text-white">{problems.length}</strong>
        </div>
      </div>

      {authChecked && (!currentUser || currentUser.role !== 'admin') && (
        <div className="flex flex-col gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              {!currentUser
                ? 'Sign in with an admin account to create, edit, or delete backend problems.'
                : `Signed in as "${currentUser.role}". Creating, editing, or deleting backend problems requires an admin role.`}
            </span>
          </div>
          {!currentUser && (
            <Link
              to="/login"
              className="font-semibold text-amber-300 underline underline-offset-4 hover:text-white shrink-0"
            >
              Sign in →
            </Link>
          )}
        </div>
      )}

      {/* Status Alert */}
      {statusMessage.text && (
        <div
          role={statusMessage.type === 'error' ? 'alert' : 'status'}
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
            statusMessage.type === 'error'
              ? 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusMessage.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage({ type: '', text: '' })}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Add / Update Problem Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 p-6 shadow-xl space-y-5"
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            {editId ? (
              <>
                <Pencil className="h-4 w-4 text-amber-400" />
                Update Problem
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4 text-blue-400" />
                Add Problem
              </>
            )}
          </h2>

          {editId && (
            <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
              Editing Mode
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="pm-title"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200"
            >
              <FileText className="h-4 w-4 text-blue-400" />
              Title
            </label>
            <input
              id="pm-title"
              type="text"
              name="title"
              placeholder="Enter problem title"
              value={formData.title}
              onChange={handleChange}
              required
              minLength="3"
              maxLength="100"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
          </div>

          <div>
            <label
              htmlFor="pm-userid"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200"
            >
              <Hash className="h-4 w-4 text-violet-400" />
              User ID
            </label>
            <input
              id="pm-userid"
              type="number"
              name="userId"
              placeholder="Enter user ID"
              value={formData.userId}
              onChange={handleChange}
              min="1"
              required
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="pm-body"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200"
            >
              <AlignLeft className="h-4 w-4 text-cyan-400" />
              Description
            </label>
            <textarea
              id="pm-body"
              name="body"
              placeholder="Enter problem description"
              value={formData.body}
              onChange={handleChange}
              required
              minLength="5"
              maxLength="1000"
              rows={4}
              className="w-full resize-y rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
          </div>

          {/* Image Upload Area */}
          <div className="md:col-span-2">
            <label
              htmlFor="pm-image"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200"
            >
              <ImageIcon className="h-4 w-4 text-emerald-400" />
              Attach Problem Image (Optional)
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-4">
              <div className="flex-1">
                <label
                  htmlFor="pm-image"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-blue-500/50 hover:bg-slate-800 transition-colors"
                >
                  <Upload className="h-4 w-4 text-blue-400" />
                  <span>{image ? 'Change Image' : 'Choose Image File'}</span>
                </label>
                <input
                  id="pm-image"
                  type="file"
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleImageChange}
                  className="sr-only"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Supports JPEG, PNG, GIF, WEBP, AVIF up to 5MB.
                </p>
              </div>

              {preview && (
                <div className="relative inline-flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/90 p-2.5">
                  <img
                    src={preview}
                    alt="Problem attachment preview"
                    className="h-20 w-20 rounded-lg object-cover border border-slate-800"
                  />
                  <div className="pr-6">
                    <p className="text-xs font-semibold text-slate-200">
                      Image Preview
                    </p>
                    <p className="text-[11px] text-slate-500 truncate max-w-[140px]">
                      {image ? image.name : 'Current attachment'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearSelectedImage}
                    aria-label="Remove image preview"
                    className="absolute right-2 top-2 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-violet-500 transition-all disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {editId ? 'Updating...' : 'Adding...'}
              </>
            ) : (
              <>
                {editId ? <Pencil className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
                {editId ? 'Update Problem' : 'Add Problem'}
              </>
            )}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => handleCancel(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Problems List Toolbar & Table */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0b1120]/90 shadow-xl overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Problems List</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Search, filter, update, or remove stored problems.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, description, user..."
                aria-label="Search managed problems"
                className="w-full sm:w-64 rounded-xl border border-slate-800 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1">
              {['All', 'With Image', 'Text Only'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setAttachmentFilter(filter)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    attachmentFilter === filter
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingList ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-blue-400" />
            Loading problems...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="p-4 font-semibold">Title</th>
                  <th className="p-4 font-semibold">Description</th>
                  <th className="p-4 font-semibold">User ID</th>
                  <th className="p-4 font-semibold">Attachment</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800/80">
                {filteredProblems.map((problem) => (
                  <tr
                    key={problem._id}
                    className="hover:bg-slate-900/60 transition-colors"
                  >
                    <td className="p-4 font-semibold text-white min-w-[160px]">
                      {problem.title}
                    </td>

                    <td className="p-4 text-slate-400 max-w-sm">
                      <p className="line-clamp-2">{problem.body}</p>
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <span className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 tabular-nums">
                        #{problem.userId}
                      </span>
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      {problem.attachmentUrl ? (
                        <div className="flex items-center gap-2">
                          <img
                            src={problem.attachmentUrl}
                            alt="Problem attachment"
                            className="h-14 w-14 rounded-lg border border-slate-800 object-cover"
                          />
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            Attached
                          </span>
                        </div>
                      ) : (
                        <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-500">
                          No attachment
                        </span>
                      )}
                    </td>

                    <td className="p-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(problem)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300 hover:bg-blue-500/20 transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteProblem(problem)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredProblems.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-slate-400">
                      No problems found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {confirmDeleteProblem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 id="delete-dialog-title" className="text-lg font-bold text-white">
                  Delete Problem?
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Are you sure you want to delete{' '}
                  <span className="font-semibold text-slate-200">
                    &quot;{confirmDeleteProblem.title}&quot;
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteProblem(null)}
                disabled={Boolean(deletingId)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => executeDelete(confirmDeleteProblem._id)}
                disabled={Boolean(deletingId)}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500 transition-colors disabled:opacity-60"
              >
                {deletingId ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProblemManager;
