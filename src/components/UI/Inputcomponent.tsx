type InputComponentProps = {
  label?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  name: string;
  disabled?: boolean;
  error?: string | string[];
  placeholder?: string;
  className?:string;
};

const InputComponent = ({
  label,
  disabled,
  value,
  onChange,
  error,
  type = "text",
  name,
  placeholder,
  className
}: InputComponentProps) => {
  const errorMessages = Array.isArray(error) ? error : error ? [error] : [];
  return (
    <div className={`mb-4 flex flex-col gap-1  ${className} `}>
      {label && (
        <label
          className="block text-sm font-medium text-gray-700 mb-1"
          htmlFor={name}
        >
          {label}
        </label>
      )}
      <input
        disabled={disabled}
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:ring-[#222121] 
    ${disabled ? 'bg-gray-200 border-gray-300 cursor-not-allowed' : 'bg-white border-gray-300'}`}
      />
      {error && 
        
        errorMessages?.map((item)=>{
          return <p className="text-red-500 text-xs font-semibold"> *{item}  </p>
        })
        }
      
        

    </div>
  );
};

export default InputComponent;
