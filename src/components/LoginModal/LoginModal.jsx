import { useEffect, useState } from 'react';
import Modal from '../Modal/Modal.jsx';
import HoverText from '../HoverText/HoverText.jsx';
import { validateLogin } from '../../utils/validateLogin.js';
import { login } from '../../services/authService.js';
import './LoginModal.css';

const INITIAL = { id: '', password: '' };

function EyeIcon({ off }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}

export default function LoginModal({ open, onClose }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');

  // 닫힐 때 상태 초기화
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setValues(INITIAL);
        setErrors({});
        setShowPw(false);
        setNotice('');
      }, 260);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    setNotice('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setPending(true);
    try {
      await login(values); // 실제 인증은 authService에서 추후 연결
    } catch (err) {
      setNotice(err.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="login-title">
      <h2 id="login-title" className="modal__title">
        LOGIN
      </h2>

      <form className="login-form" onSubmit={onSubmit} noValidate>
        <label className={`login-field ${errors.id ? 'has-error' : ''}`}>
          <span className="login-field__label">ID / EMAIL</span>
          <input
            name="id"
            type="text"
            autoComplete="username"
            value={values.id}
            onChange={onChange}
            aria-invalid={Boolean(errors.id)}
            aria-describedby={errors.id ? 'login-id-error' : undefined}
          />
          {errors.id && (
            <span id="login-id-error" className="login-field__error" role="alert">
              {errors.id}
            </span>
          )}
        </label>

        <label className={`login-field ${errors.password ? 'has-error' : ''}`}>
          <span className="login-field__label">PASSWORD</span>
          <span className="login-field__row">
            <input
              name="password"
              type={showPw ? 'text' : 'password'}
              autoComplete="current-password"
              value={values.password}
              onChange={onChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'login-pw-error' : undefined}
            />
            <button
              type="button"
              className="login-field__toggle"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? '비밀번호 숨기기' : '비밀번호 보기'}
              aria-pressed={showPw}
            >
              <EyeIcon off={!showPw} />
            </button>
          </span>
          {errors.password && (
            <span id="login-pw-error" className="login-field__error" role="alert">
              {errors.password}
            </span>
          )}
        </label>

        {notice && (
          <p className="login-form__notice" role="status">
            {notice}
          </p>
        )}

        <button type="submit" className="login-form__submit hover-target" disabled={pending}>
          <HoverText text={pending ? '...' : 'LOGIN'} className="hover-text--center" />
        </button>
      </form>
    </Modal>
  );
}
