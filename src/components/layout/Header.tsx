import { LogOutIcon } from "lucide-react";
import useNavigateTo from "../../hooks/useNavigate";
import { useModal } from "../../context/hooks/ModalContextProvider";
import ButtonComponent from "../UI/ButtonComponent";
// import { UseUser } from "../../context/UserContext";

const Header = () => {
  const { goTo } = useNavigateTo();
  const { openModal , closeModal } = useModal()
  //   const { user  } = UseUser();

const logout = () => {
localStorage.clear();
goTo("/auth/login")
closeModal()
}

const LogoutModal =
 <div className="flex gap-4 flex-col">
<span className="text-2xl font-semibold text-center" >Are you sure you want logout?</span>
<div className="flex justify-end w-full">
<ButtonComponent label="Logout" onClick={logout } />
</div>
</div>



  const handleLogout = () => {
    openModal(
      LogoutModal,
      "top"
    )

  };

  return (
    <div className=" flex items-center justify-center h-16 px-6 bg-white rounded-lg md:justify-between shadow-lg">
      <span className="flex items-center gap-4">
        {/* {
  user?.avatar && (
    <img src={user?.avatar} alt=""   className="w-10 h-10 rounded-full shadow-2xl"/>
  )
} */}
        <h2 className="font-semibold text-xl text-center w-full">Welcome to Sobha!</h2>
      </span>
      <div className="theme-bg-dark-100 shadow p-2 rounded hidden lg:block "  onClick={handleLogout} >
        <LogOutIcon color="#fff" size={18}/>
      </div>
    </div>
  );
};

export default Header;
