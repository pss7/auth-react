
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import Main from "../components/layout/Main";
import { useState } from "react";
import { resetPassword } from "../api/authApi";

export default function ResetPasswordPage() {

  /* 페이지 이동 */
  const navigate = useNavigate();

  /* 이전 페이지에서 전달받은 회원 정보 */
  const location = useLocation();
  const member = location.state;

  /* 회원 정보가 없으면 비밀번호 찾기로 이동 */
  if (!member?.memberId) {
    return <Navigate to="/auth/find-password" replace />;
  }

  /* 상태관리 */
  const [formData, setFormData] = useState({
    password: "",
    passwordCheck: ""
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /* 유효성 검사 */
  function validateForm(formData) {

    const newErrors = {};

    if (!formData.password.trim()) {
      newErrors.password = "새 비밀번호를 입력해주세요.";
    } else if (formData.password.length < 8) {
      newErrors.password = "비밀번호는 8자 이상 입력해주세요.";
    }

    if (!formData.passwordCheck.trim()) {
      newErrors.passwordCheck = "비밀번호를 다시 입력해주세요.";
    } else if (formData.password !== formData.passwordCheck) {
      newErrors.passwordCheck = "비밀번호가 일치하지 않습니다.";
    }

    return newErrors;

  }

  /* 입력값 변경 및 실시간 유효성 검사 */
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

  /* 비밀번호 변경 */
  async function handleSubmit(e) {

    e.preventDefault();

    if (submitting) {
      return;
    }

    const newErrors = validateForm(formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {

      setSubmitting(true);

      await resetPassword({
        id: member.memberId,
        password: formData.password
      });

      alert("비밀번호가 변경되었습니다.");

      navigate("/auth/login");

    } catch (error) {

      console.error(error);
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

            <h1>비밀번호 재설정</h1>

            <p className="authDescription">
              새로운 비밀번호를 입력해주세요.
            </p>

            {/* 비밀번호 재설정 폼 */}
            <form className="authForm" onSubmit={handleSubmit}>

              {/* 확인된 이메일 */}
              <div className="formItem">
                <label htmlFor="email">이메일</label>
                <input
                  type="email"
                  id="email"
                  value={member.email}
                  readOnly
                />
              </div>

              {/* 새 비밀번호 */}
              <div className="formItem">
                <label htmlFor="password">새 비밀번호</label>

                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="새 비밀번호를 입력해주세요."
                />

                {errors.password && (
                  <p className="errorMessage">{errors.password}</p>
                )}

              </div>

              {/* 새 비밀번호 확인 */}
              <div className="formItem">
                <label htmlFor="passwordCheck">새 비밀번호 확인</label>

                <input
                  type="password"
                  id="passwordCheck"
                  name="passwordCheck"
                  value={formData.passwordCheck}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="새 비밀번호를 다시 입력해주세요."
                />

                {errors.passwordCheck && (
                  <p className="errorMessage">{errors.passwordCheck}</p>
                )}

              </div>

              <button
                type="submit"
                className="btn authSubmitBtn"
                disabled={submitting}
              >
                {submitting ? "변경중" : "비밀번호 변경"}
              </button>

            </form>

            <div className="authBottomBox">
              <Link to="/auth/login">
                로그인으로 돌아가기
              </Link>
            </div>

          </div>
        </div>
      </div>
    </Main>
  );

}
