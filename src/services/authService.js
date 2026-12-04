/**
 * 인증 서비스 (분리된 연결 지점)
 * ---------------------------------------------------------
 * 아직 회원 인증 서버가 없으므로 실제 인증/로그인 성공 처리를 하지 않습니다.
 * 서버가 준비되면 login() 내부만 API 호출로 교체하세요.
 *
 *   export async function login({ id, password }) {
 *     const res = await fetch('/api/auth/login', { method: 'POST', ... });
 *     ...
 *   }
 */

export class AuthNotConnectedError extends Error {
  constructor() {
    super('인증 서버가 아직 연결되지 않았습니다.');
    this.name = 'AuthNotConnectedError';
  }
}

export async function login(/* { id, password } */) {
  throw new AuthNotConnectedError();
}
