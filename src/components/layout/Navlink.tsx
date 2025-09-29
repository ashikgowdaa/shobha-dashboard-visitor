import { NavLink } from "react-router";

type NavProps = {
  label: string;
  Icon: React.ElementType;
  link: string;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navlink: React.FC<NavProps> = ({ label, Icon: Icon, link  ,setIsOpen}) => {
  return (
    <NavLink to={link} onClick={() =>setIsOpen(false)}>
      {({ isActive }) => (
        <div
          className={`flex items-center gap-3 px-4 py-2 rounded hover:bg-[#e1bd7f1d] hover:text ${
            isActive ? "theme-bg-dark-50  font-semibold text-white" : ""
          }`}
        >
          {Icon && (
            <Icon className="w-5 h-5" color={isActive ? "#fff" : "#000"} />
          )}
          <span className="text-xs">{label}</span>
        </div>
      )}
    </NavLink>
  );
};

export default Navlink;
