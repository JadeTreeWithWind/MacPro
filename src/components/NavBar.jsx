import { NAV_LINKS } from "../constants";

const NavBar = () => {
  return (
    <header>
      <nav>
        <img src="/logo.svg" alt="Apple Logo" />

        <ul>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="flex-center gap-3">
          <button type="button" aria-label="搜尋">
            <img src="/search.svg" alt="" aria-hidden="true" />
          </button>
          <button type="button" aria-label="購物車">
            <img src="/cart.svg" alt="" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
