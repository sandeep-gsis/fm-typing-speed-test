import Image from "next/image";
import logoMobile from "@/public/images/logo-small.svg";
import logoDesktop from "@/public/images/logo-large.svg";
import PersonalBest from "@/components/PersonalBest";

const Header = () => {
  return (
    <header className="flex justify-between h-40 items-center">
      {/* Mobile Logo: visible on small screens, hidden on medium screens and up */}
      <div className="block md:hidden relative h-8 w-28">
        <Image
          src={logoMobile}
          alt="Typing logo mobile"
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Desktop Logo: hidden on small screens, visible on medium screens and up */}
      <div className="hidden md:block relative h-20 w-72">
        <Image
          src={logoDesktop}
          alt="Company Logo Desktop"
          fill
          priority
          className="object-contain"
        />
      </div>

      <PersonalBest />
    </header>
  );
};

export default Header;
