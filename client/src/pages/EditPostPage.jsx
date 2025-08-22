import EditPostForm from "../components/EditPostForm";
import { useNavigate, useParams } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function EditPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { posts, isLoading, isError } = useBlogPosts();

  // Find the post by ID
  const post = posts.find(p => p.id === parseInt(id));

  const handleBackToHome = () => {
    navigate("/");
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading posts</div>;
  }

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div>
      <h1>Edit Post Page</h1>
      <EditPostForm post={post} />
      <button onClick={handleBackToHome}>Back to Home</button>
    </div>
  );
}

export default EditPostPage;
