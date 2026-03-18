import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">404</p>
        <h1>Страницата не е намерена</h1>
        <Link className="primary-button" to="/login">
          Към login
        </Link>
      </section>
    </div>
  );
}
