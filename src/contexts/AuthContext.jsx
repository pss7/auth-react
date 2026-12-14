import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

/* 로그인 상태 관리 */
export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  /* 로그인 */
  function setLogin(userData) {

    setUser(userData);

  }

  /* 로그아웃 */
  function logout() {

    setUser(null);

  }

  return (
    <AuthContext.Provider value={{ user, setLogin, logout }}>
      {children}
    </AuthContext.Provider>
  )

}

/* 로그인 상태 사용 */
export function useAuth(){
  
  return useContext(AuthContext);

}