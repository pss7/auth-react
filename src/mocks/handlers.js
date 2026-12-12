import { http, HttpResponse } from "msw";

/* 회원가입 API */
export const handlers = [

  http.post("/api/auth/signup", async function ({ request }) {

    const data = await request.json();

    return HttpResponse.json(
      {
        message: "회원가입 완료",
        user: {
          id: 1,
          name: data.name,
          email: data.email
        }
      },
      {
        status: 201
      }
    );

  })

];