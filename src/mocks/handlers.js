import { http, HttpResponse } from "msw";

const users = [];

/* 회원가입 API */
export const handlers = [

  http.post("/api/auth/signup", async function ({ request }) {

    const data = await request.json();

    /* 아이디 중복 검사 */
    const existingUser = users.find(function (item) {
      return item.userId === data.userId;
    });

    if (existingUser) {
      return HttpResponse.json(
        {
          message: "이미 사용 중인 아이디입니다."
        },
        {
          status: 409
        }
      );
    }

    const user = {
      id: users.length + 1,
      name: data.name,
      userId: data.userId,
      email: data.email,
      password: data.password
    };

    users.push(user);

    return HttpResponse.json(
      {
        message: "회원가입 완료",
        user: {
          id: user.id,
          name: user.name,
          userId: user.userId,
          email: user.email
        }
      },
      {
        status: 201
      }
    );

  })

];