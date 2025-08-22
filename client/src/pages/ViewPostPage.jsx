import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { posts, isLoading, isError } = useBlogPosts();
  
  const [currentPost, setCurrentPost] = useState(null);
  const [currentPostLoading, setCurrentPostLoading] = useState(true);
  const [currentPostError, setCurrentPostError] = useState(false);

  useEffect(() => {
    const fetchCurrentPost = async () => {
      try {
        setCurrentPostLoading(true);
        setCurrentPostError(false);
        const response = await axios(`http://localhost:4000/posts/${id}`);
        setCurrentPost(response.data.data);
        setCurrentPostLoading(false);
      } catch (error) {
        setCurrentPostError(true);
        setCurrentPostLoading(false);
      }
    };

    if (id) {
      fetchCurrentPost();
    }
  }, [id]);

  return (
    <div className="view-post-page">
      <h1>View Post Page</h1>
      <div className="view-post-container">
        {currentPostLoading ? (
          <h2>Loading post...</h2>
        ) : currentPostError ? (
          <h2>Error loading post</h2>
        ) : currentPost ? (
          <>
            <h2>{currentPost.title}</h2>
            <p>{currentPost.content}</p>
          </>
        ) : (
          <h2>Post not found</h2>
        )}
      </div>

      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button
                  className="view-button"
                  onClick={() => navigate(`/post/view/${post.id}`)}
                >
                  View post
                </button>
                <button
                  className="edit-button"
                  onClick={() => navigate(`/post/edit/${post.id}`)}
                >
                  Edit post
                </button>
              </div>
            </div>
          );
        })}
        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button className="back-to-home-button" onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
