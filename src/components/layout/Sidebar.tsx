
import Navlink from "./Navlink";
import shobhaImage from "../../assets/shobha.jpg";
import { LogOutIcon, X } from "lucide-react";
import { getSideNavByRole } from "../../utils/getSideNavByRole";
import { decodeToken } from "../../utils/generateJwt";
import ButtonComponent from "../UI/ButtonComponent";
import useNavigateTo from "../../hooks/useNavigate";
import { useModal } from "../../context/hooks/ModalContextProvider";

type SideBarProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};



const Sidebar = ({ isOpen, setIsOpen }: SideBarProps) => {
  const token = localStorage.getItem("token")
  const decodedValue = decodeToken(token)
  let filteredNavItems;
  if (decodedValue) {
    filteredNavItems = getSideNavByRole(decodedValue.role);
  }

  const { goTo } = useNavigateTo();
  const { openModal, closeModal } = useModal()
  //   const { user  } = UseUser();

  const logout = () => {
    localStorage.clear();
    goTo("/auth/login")
    closeModal()
  }

  const LogoutModal =
    <div className="flex gap-4 flex-col">
      <h1 className="text-xl font-medium">Are you sure you want logout?</h1>
      <div className="flex justify-end w-full">
        <ButtonComponent label="Logout" onClick={logout} />
      </div>
    </div>



  const handleLogout = () => {
    openModal(
      LogoutModal,
      "top"
    )

  };

  return (
    <div
      className={`bg-white shadow-2xl rounded-2xl z-50 fixed top-0 left-0 h-full w-64 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:relative lg:translate-x-0 lg:w-[15%] lg:rounded-2xl`}
    >
      <div className="text-xl font-bold text-center h-28 gap-2 flex flex-col justify-center items-center p-4">
        <img src={shobhaImage} alt="Logo" width={50} className="rounded-full" />
        <h2>Sobha Limited</h2>
      </div>
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-2 right-2 z-50 lg:hidden bg-white p-2 rounded-full shadow-md "
      >
        <X />
      </button>
      <nav className="space-y-2 flex flex-col gap-2 px-4">
        {filteredNavItems?.map((item, index) => (
          <Navlink
            key={index}
            label={item.label}
            Icon={item.icon}
            link={item.link}
            setIsOpen={setIsOpen}
          />
        ))}
      </nav>
      <div className=" lg:hidden absolute bottom-2  shadow   w-full p-4 py-2  text-white flex gap-2  justify-center items-baseline" onClick={handleLogout} >
        <span className="flex justify-center items-center gap-2 theme-bg-dark-100 w-full rounded py-1  ">
          <LogOutIcon color="#fff" size={18} /> Logout
        </span>
      </div>
    </div>
  );
};

export default Sidebar;
