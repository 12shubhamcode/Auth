import { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContent } from "../context/AppContext";

const Header = () => {
const {userData}=useContext(AppContent);

  return (
    <header className="flex flex-col items-center mt-20 px-4 text-center text-gray-800 ">
      <img
        src={assets.header_img}
        alt=""
        className="w-36 h-36 rounded-full mb-6"
      />
      <h1 className="flex items-center gap-2 text-xl sm:text-3xl mb-6 font-medium">
        Hey {userData?userData.name:"devloper"} 
        <img src={assets.hand_wave} alt="" className="w-8 aspect-square" />
      </h1>
      <h2 className="text-3xl sm:text-5xl font-semibold mb-4 text-gray-800">
        welcome to our app
      </h2>
      <p className="mb-8 text-gray-500 tracking-tighter ">
        Let's start with a quick product tour and we will have you up and
        running in no time!
      </p>
      <button className=" rounded-full border border-gray-500 px-6 py-2 text-gray-800 hover:bg-gray-100 hover:scale-105 transition-all duration-300 text-x">
        Get Started
      </button>
    </header>
  );
};

export default Header;
