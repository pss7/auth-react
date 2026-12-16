import { http, HttpResponse } from "msw";

const users = [];

export const handlers = [

  /* 회원가입 API */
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

  }),

  /* 로그인 API */
  http.post("/api/auth/login", async function ({ request }) {

    const data = await request.json();

    const user = users.find(function (item) {
      return (
        item.email === data.email &&
        item.password === data.password
      );
    });

    if (!user) {
      return HttpResponse.json(
        {
          message: "이메일 또는 비밀번호가 일치하지 않습니다."
        },
        {
          status: 401
        }
      );
    }

    return HttpResponse.json(
      {
        message: "로그인 완료",
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      },
      {
        status: 200
      }
    );

  }),

  /* 아이디 찾기 API */
  http.post("/api/auth/find-id", async function ({ request }) {
    const data = await request.json();

    const user = users.find(function (item) {
      return (
        item.name === data.name &&
        item.email === data.email
      );
    });

    if (!user) {
      return HttpResponse.json(
        {
          message: "일치하는 회원 정보가 없습니다."
        },
        {
          status: 404
        }
      );
    }

    return HttpResponse.json(
      {
        message: "아이디 찾기 완료",
        userId: user.userId
      },
      {
        status: 200
      }
    );
  }),

  /* 비밀번호 찾기 API */
  http.post("/api/auth/find-password", async function ({ request }) {

    const data = await request.json();

    const user = users.find(function (item) {
      return (
        item.userId === data.userId &&
        item.email === data.email
      );
    });

    if (!user) {
      return HttpResponse.json(
        {
          message: "일치하는 회원 정보가 없습니다."
        },
        {
          status: 404
        }
      );
    }

    return HttpResponse.json(
      {
        message: "회원 확인 완료",
        userId: user.userId
      },
      {
        status: 200
      }
    );

  }),

  /* 비밀번호 재설정 API */
  http.post("/api/auth/reset-password", async function ({ request }) {

    const data = await request.json();

    const user = users.find(function (item) {
      return item.userId === data.userId;
    });

    if (!user) {
      return HttpResponse.json(
        {
          message: "회원 정보를 찾을 수 없습니다."
        },
        {
          status: 404
        }
      );
    }

    /* 비밀번호 변경 */
    user.password = data.password;

    return HttpResponse.json(
      {
        message: "비밀번호가 변경되었습니다."
      },
      {
        status: 200
      }
    );

  })

];