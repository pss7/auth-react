
import { Link } from "react-router-dom";

export default function Header() {

  return (
    <header>
      <div className="box">
        <Link to="/auth/login">로그인</Link>
        <Link to="/auth/signup">회원가입</Link>
      </div>
    </header>
  );

}
