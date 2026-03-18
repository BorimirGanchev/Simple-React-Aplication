import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { storeSession } from '../utils/auth';

const initialValues = {
  email: '',
  password: '',
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const from = useMemo(() => location.state?.from?.pathname || '/posts', [location.state]);

  const validate = () => {
    const nextErrors = {};

    if (!values.email.trim()) {
      nextErrors.email = 'Полето за имейл е задължително.';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      nextErrors.email = 'Въведете валиден имейл адрес.';
    }

    if (!values.password.trim()) {
      nextErrors.password = 'Полето за парола е задължително.';
    } else if (values.password.length < 6) {
      nextErrors.password = 'Паролата трябва да е поне 6 символа.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    storeSession(values.email);
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <section className="auth-card">
        <div>
          <p className="eyebrow">Login Form</p>
          <h1>Вход в системата</h1>
          <p className="muted">
            Формата е с фалшив login, но има реални валидации и след успешен вход
            пренасочва към списъка.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label>
            <span>Имейл</span>
            <input
              type="email"
              name="email"
              placeholder="student@example.com"
              value={values.email}
              onChange={handleChange}
            />
            {errors.email ? <small className="error-text">{errors.email}</small> : null}
          </label>

          <label>
            <span>Парола</span>
            <input
              type="password"
              name="password"
              placeholder="Минимум 6 символа"
              value={values.password}
              onChange={handleChange}
            />
            {errors.password ? <small className="error-text">{errors.password}</small> : null}
          </label>

          <button className="primary-button" type="submit">
            Login
          </button>
        </form>
      </section>
    </div>
  );
}
