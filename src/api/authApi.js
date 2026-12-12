/* 회원가입 */
export async function signup(data){

  const response = await fetch('/api/auth/signup',{
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      data: data.name.trim(),
      email: data.email.trim(),
      password: data.password
    })
  })

  const result = await response.json();

  if(!response.ok){
    throw new Error(result.message || "회원가입 실패");
  }

  return result;

}