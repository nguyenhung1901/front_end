import { Outlet, useParams, Link } from "react-router-dom";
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
      <input type="text" value={query} onChange={(e)=>setQuery(e.target.value)}
      placeholder="Search posts..."
      style={{width:"180px", padding:"5px", boxSizing:"border-box", margin:"5px 0"}}
      />
      <hr />
      {loading&&<p>Loading...</p>}
      {!loading&&(
        <ul>
          {posts.map((post)=>(
            <li key={post.slug}>
              <Link to={`/posts/${post.slug}`}>
              <h3>{post.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!loading&&posts.length===0&&<p>No posts found.</p>}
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

export { PostLists, Posts, Post };
