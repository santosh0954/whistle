import style from "./header.module.css"

function Header() {
  return (
    <header className={style.header}>
      <div className="container">
        <img src="logo.png" alt="Logo" />
        <a href="tel:+" className={style.callBtn}>
          <img src="h-call-icon.svg" alt="Logo" width="18" />
        </a>
      </div>
    </header>
  )
}
export default Header