import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function DetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadDetails() {
      try {
        setLoading(true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!response.ok) {
          throw new Error('Неуспешно зареждане на детайлите.');
        }

        const data = await response.json();

        if (active) {
          setPost(data);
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

    loadDetails();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Page 3</p>
          <h2>Детайлен екран</h2>
        </div>
        <Link className="ghost-button small-button" to="/posts">
          Назад към списъка
        </Link>
      </div>

      {loading ? <p className="status-box">Зареждане...</p> : null}
      {error ? <p className="status-box error-box">{error}</p> : null}

      {!loading && !error && post ? (
        <article className="details-card">
          <span className="post-id">Post #{post.id}</span>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <dl className="details-list">
            <div>
              <dt>User ID</dt>
              <dd>{post.userId}</dd>
            </div>
            <div>
              <dt>Record ID</dt>
              <dd>{post.id}</dd>
            </div>
          </dl>
        </article>
      ) : null}
    </section>
  );
}
