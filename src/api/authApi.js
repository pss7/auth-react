/* 회원가입 */
export async function signup(data) {

  const response = await fetch('/api/auth/signup', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password
    })
  })

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "회원가입 실패");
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
    throw new Error(result.message || "로그인 실패");
  }

  return result;

}