import { useEffect, useState } from "react"
import { LogoText } from "../../Constants/Home.constant";
import { User } from "../../services/UserSVG";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [ isScrolled , setScrolled ] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [])
  return (
    <div className={`flex justify-center items-center w-full h-16 fixed top-0 left-0 transition-all ease-in-out duration-300 z-10 text-white ${isScrolled ? "bg-black" : "bg-blue-700"}`}>

      {/* Wrapper Container */}
      <div className="container mx-auto h-full flex justify-between items-center">
          
        {/* Logo Container */}
        <div className="text-2xl font-semibold">
          {LogoText}
        </div>

        {/* Account (Sign up / Login) Button */}
        <Link to={"/sign-up"} className="">
          <User />
        </Link>
      </div>
    </div>
  )
}

export default Navbar