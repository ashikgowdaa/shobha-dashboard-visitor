type ButtonProps = {
    label: string;
    onClick: (item?:any) => void;
    type?: "button" | "submit" | "reset";
    className?: string;
    disabled?:boolean
  };
  
  const ButtonComponent: React.FC<ButtonProps> = ({
    label,
    onClick,
    type = "button",
    className = "",
    disabled = false
  }) => {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`px-4 py-2 rounded-md theme-bg-dark-100 text-white transition font-semibold text-lg 
          ${disabled ? "opacity-50 cursor-not-allowed hover:bg-theme-bg-dark-100" : "hover:bg-[#222121] cursor-pointer"} 
          ${className}`}
      >
        {label}
      </button>
    );
  };
  
  export default ButtonComponent;
  