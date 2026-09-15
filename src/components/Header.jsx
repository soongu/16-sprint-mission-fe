function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">판다마켓</div>

        <nav className="nav">
          <a href="#">자유게시판</a>
          <a href="#">중고마켓</a>
        </nav>

        <button className="login-button">로그인</button>
      </div>
    </header>
  );
}

export default Header;