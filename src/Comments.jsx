import Comment from "./Comment";
import useFetch from "./useFetch";

const Comments = () => {
    const comments = useFetch("https://jsonplaceholder.typicode.com/comments")

    
  return (
    <div
      style={{
        border: "1px solid red",
        borderRadius: "20px",
      }}
    >
      <h1>Comment: {comments.length} but showed {comments.slice(50,55).length}</h1>
      {
        comments.slice(50,55).map(comment=>(<Comment key={comment.id} comment={comment}/>))
      }
    </div>
  );
};

export default Comments;
