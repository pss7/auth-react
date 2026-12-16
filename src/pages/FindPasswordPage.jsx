import { Link, useNavigate } from "react-router-dom";
import Main from "../components/layout/Main";
import { useState } from "react";
import { findPassword } from "../api/authApi";

export default function FindPasswordPage() {

  /* 페이지 이동 */
  const navigate = useNavigate();

  /* 상태관리 */
  const [formData, setFormData] = useState({
    userId: "",
    email: ""
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /* 유효성 검사 */
  function validateForm(data) {

    const newErrors = {};

    if (!data.userId.trim()) {
      newErrors.userId = "아이디를 입력해주세요.";
    }

    if (!data.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
    }

    return newErrors;
  }

  /* 입력값 변경 */
  function handleChange(e) {

    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value
    };

    setFormData(updatedData);

    if (Object.hasOwn(errors, name)) {

      const newErrors = validateForm(updatedData);

      setErrors(function (prev) {
        return {
          ...prev,
          [name]: newErrors[name] || ""
        };
      });

    }

  }

  /* 포커스 해제 시 유효성 검사 */
  function handleBlur(e) {

    const { name } = e.target;

    const newErrors = validateForm(formData);

    setErrors(function (prev) {
      return {
        ...prev,
        [name]: newErrors[name] || ""
      };
    });

  }

  /* 비밀번호 찾기 */
  async function handleSubmit(e) {

    e.preventDefault();

    if (submitting) return;

    const newErrors = validateForm(formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {

      setSubmitting(true);

      const result = await findPassword({
        userId: formData.userId,
        email: formData.email
      });

      alert(result.message);

      navigate("/auth/reset-password", {
        state: {
          userId: result.userId
        }
      });

    } catch (error) {

      alert(error.message);

    } finally {

      setSubmitting(false);

    }

  }

  return (
    <Main>
      <div className="contentBox">
        <div className="authWrap">
          <div className="authBox">

            <h1>비밀번호 찾기</h1>

            <p className="authDescription">
              가입 시 입력한 아이디와 이메일을 입력해주세요.
            </p>

            <form className="authForm" onSubmit={handleSubmit}>

              {/* 아이디 */}
              <div className="formItem">
                <label htmlFor="userId">아이디</label>
                <input
                  type="text"
                  id="userId"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="아이디를 입력해주세요."
                />

                {errors.userId && (
                  <p className="errorMessage">{errors.userId}</p>
                )}
              </div>

              {/* 이메일 */}
              <div className="formItem">
                <label htmlFor="email">이메일</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="이메일을 입력해주세요."
                />

                {errors.email && (
                  <p className="errorMessage">{errors.email}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn authSubmitBtn"
                disabled={submitting}
              >
                {submitting ? "확인 중" : "비밀번호 찾기"}
              </button>

            </form>

            <div className="authBottomBox">
              <Link to="/auth/login">로그인</Link>
              <Link to="/auth/signup">회원가입</Link>
            </div>

          </div>
        </div>
      </div>
    </Main>
  );

}