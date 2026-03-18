import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12');

        if (!response.ok) {
          throw new Error('Неуспешно зареждане на данните.');
        }

        const data = await response.json();

        if (active) {
          setPosts(data);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || 'Възникна грешка.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      active = false;
    };
  }, []);

  const handleDelete = (postId) => {
    const confirmed = window.confirm('Искате ли да изтриете този запис?');

    if (!confirmed) {
      return;
    }

    setPosts((current) => current.filter((post) => post.id !== postId));
  };

  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Page 2</p>
          <h2>Списък със записи</h2>
        </div>
        <p className="muted">Данните идват от публичното API JSONPlaceholder.</p>
      </div>

      {loading ? <p className="status-box">Зареждане...</p> : null}
      {error ? <p className="status-box error-box">{error}</p> : null}

      {!loading && !error ? (
        <div className="cards-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <span className="post-id">Post #{post.id}</span>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <div className="card-actions">
                <Link className="primary-button small-button" to={`/posts/${post.id}`}>
                  Детайли
                </Link>
                <button
                  className="ghost-button small-button"
                  onClick={() => handleDelete(post.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
