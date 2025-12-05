import chefClaudeLogo from "../assets/images/chef-claude-icon.png";

function Header() {
  return (
    <header className="bg-chef-white flex items-center justify-center gap-4 py-6 shadow-sm">
      <img src={chefClaudeLogo} alt="Chef Claude Logo" className="h-13" />
      <h1 className="text-chef-sharkNight text-[2rem]">Chef Claude</h1>
    </header>
  );
}

export default Header;
