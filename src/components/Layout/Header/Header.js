import { Link } from "react-router-dom";
import { ICLogo } from "../../../assets/icons/ICLogo";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";

function Header() {
  return (
    <header className="flex justify-center items-center h-[60px] w-full bg-gradient-to-b from-[#003FA4] to-[#002868] fixed z-30">
      <div className="flex justify-between items-center w-[1240px] mx-20">
        <Link to="/" className="flex flex-row">
          <ICLogo />
        </Link>
        <SearchBox />
        <UserMenu />
      </div>
    </header>
  );
}

export default Header;
