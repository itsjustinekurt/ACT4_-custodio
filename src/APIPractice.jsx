import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ApiPractice() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newPost, setNewPost] = useState({ title: '', body: '' });
  const [submitting, setSubmitting] = useState(false);
  const [editPostId, setEditPostId] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  const API_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_ENDPOINT);
        setPosts(response.data);
      } catch (e) {
        setError('Error fetching data.');
        console.error("Fetch error:", e);  // Log the error for debugging
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.post(API_ENDPOINT, newPost);
      setPosts([response.data, ...posts]);
      setNewPost({ title: '', body: '' }); // Clear the form
    } catch (e) {
      setError('Error submitting data.');
      console.error("Post error:", e);  // Log the error for debugging
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (post) => {
    setEditPostId(post.id);
    setNewPost({ title: post.title, body: post.body });
  };

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      await axios.put(`${API_ENDPOINT}/${editPostId}`, newPost);
      setPosts(
        posts.map((post) =>
          post.id === editPostId ? { ...post, title: newPost.title, body: newPost.body } : post
        )
      );
      setEditPostId(null);
      setNewPost({ title: '', body: '' });
    } catch (e) {
      setError('Error updating data.');
      console.error("Update error:", e);  // Log the error for debugging
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await axios.delete(`${API_ENDPOINT}/${id}`);
      setPosts(posts.filter((post) => post.id !== id));
    } catch (e) {
      setError('Error deleting data.');
      console.error("Delete error:", e);  // Log the error for debugging
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>API Practice</h2>

      {/* Post Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newPost.title}
          onChange={handleInputChange}
        />
        <textarea
          name="body"
          placeholder="Body"
          value={newPost.body}
          onChange={handleInputChange}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {/* Display Posts */}
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                {editPostId === post.id ? (
                  <>
                    <button disabled={updating} onClick={handleUpdate}>
                      {updating ? 'Updating...' : 'Update'}
                    </button>
                    <button onClick={() => setEditPostId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(post)}>Edit</button>
                    <button disabled={deletingId === post.id} onClick={() => handleDelete(post.id)}>
                      {deletingId === post.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApiPractice;