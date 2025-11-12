import { Outlet, useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
const API_BASE = "http://localhost:3000/api";
function Posts(){
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    fetch(`${API_BASE}/posts/count`)
    .then((res)=>res.json())
    .then((data)=>{
      setCount(data.count);
      setLoading(false);
    })
    .catch((err)=>{
      console.error("Error fetching post count.",err);
      setLoading(false);
    })
  },[]);
  if(loading) return <p>Loading ...</p>
  return(
    <div style={{padding:20}}>
      <h2>Blog</h2>
      <p><strong>Number of blog posts: {count}</strong></p>
      <Outlet />
    </div>
  )
}
function CreatePost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create post');
      }

      const newPost = await response.json();
      
      // Redirect về trang post vừa tạo
      navigate(`/posts/${newPost.slug}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Create New Post</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 15 }}>
          <label>
            Title:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ 
                display: 'block', 
                width: '100%', 
                padding: 8, 
                marginTop: 5 
              }}
            />
          </label>
        </div>

        <div style={{ marginBottom: 15 }}>
          <label>
            Description:
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={5}
              style={{ 
                display: 'block', 
                width: '100%', 
                padding: 8, 
                marginTop: 5 
              }}
            />
          </label>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            cursor: loading ? 'not-allowed' : 'pointer' 
          }}
        >
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  );
}
function PostLists(){
  const [posts, setPosts]=useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  
  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/search?q=${query}`) 
      .then((res) => res.json())
      .then((data) => {
        setPosts(data); 
        setLoading(false); 
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setLoading(false);
      });
  }, [query]);
  
  return (
    <div>
      <input 
        type="text" 
        value={query} 
        onChange={(e)=>setQuery(e.target.value)}
        placeholder="Search posts..."
        style={{width:"200px", padding:"8px", boxSizing:"border-box", margin:"10px 0"}}
      />
      <Link to="/create-post">
        <button style={{ marginBottom: 10, padding: '8px 16px' }}>
          + Create New Post
        </button>
      </Link>
      <hr />
      {loading && <p>Loading...</p>}
      {!loading && (
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link to={`/posts/${post.slug}`}>
                <h3>{post.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!loading && posts.length === 0 && <p>No posts found.</p>}
    </div>
  )
}

function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching post:", err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </div>
  );
}

export { PostLists, Posts, Post , CreatePost};
