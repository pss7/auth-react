/* 회원가입 */
export async function signup(data) {

  const response = await fetch("/api/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: data.name.trim(),
      userId: data.userId.trim(),
      email: data.email.trim(),
      password: data.password
    })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}

/* 로그인 */
export async function login(data) {

  const response = await fetch('/api/auth/login', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: data.email.trim(),
      password: data.password
    })
  })

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}

/* 아이디 찾기 */
export async function findId(data) {

  const response = await fetch('/api/auth/find-id', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: data.name.trim(),
      email: data.email.trim()
    })
  })

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}

/* 비밀번호 찾기 */
export async function findPassword(data) {

  const response = await fetch('/api/auth/find-password', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: data.userId.trim(),
      email: data.email.trim()
    })
  })

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}

/* 비밀번호 재설정 */
export async function resetPassword(data) {

  const response = await fetch('/api/auth/reset-password', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: data.userId,
      password: data.password
    })
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}