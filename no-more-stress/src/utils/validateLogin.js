/** 로그인 입력값 검증 — 입력 여부만 검사합니다. 결과: { id?: string, password?: string } */
export function validateLogin({ id, password }) {
  const errors = {};
  if (!id.trim()) errors.id = 'ID 또는 이메일을 입력해 주세요.';
  if (!password) errors.password = '비밀번호를 입력해 주세요.';
  return errors;
}
