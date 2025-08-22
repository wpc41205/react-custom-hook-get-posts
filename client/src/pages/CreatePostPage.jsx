import CreatePostForm from "../components/CreatePostForm";
import { useNavigate } from "react-router-dom";

function CreatePostPage() {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>Create Post Page</h1>
      <CreatePostForm />
      <button onClick={handleBackToHome}>Back to Home</button>
    </div>
  );
}

export default CreatePostPage;
