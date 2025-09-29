import { useState } from "react";
import shobhaImage from "../../assets/shobha.jpg";
import InputComponent from "../../components/UI/Inputcomponent";
import ButtonComponent from "../../components/UI/ButtonComponent";
import { loginUser } from "../../api/auth/loginUser";
import { useToast } from "../../context/hooks/ToastContextProvider";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { showToast } = useToast();
  const navigate = useNavigate()
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleLogin = async () => {
    try {
      const email = loginData.email
      const response = await loginUser({ email });
      if (response) {
        showToast(response.message, "success")
        localStorage.setItem("token", response.token)
        navigate("/")
      }
    } catch (error: any) {
      showToast(error?.response?.data?.message || "Login Unsuccessful", "error")
    }
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen theme-bg-dark">
      <div className="w-full md:w-1/2 lg:w-[70%] flex flex-col gap-4 justify-center items-center gradient-theme p-6">
        <img
          src={shobhaImage}
          alt="Logo"
          width={120}
          className="rounded-full"
        />
        <h1 className="text-2xl sm:text-3xl lg:w-[30%] md:text-3xl font-bold text-center text-white">
          Visitor Dashboard
        </h1>
      </div>

      <div className="w-full md:w-1/2 flex justify-center items-center bg-white p-6 ">
        <div className="w-full max-w-lg  flex flex-col gap-4 p-2  rounded">
          <InputComponent
            placeholder="Enter Email"
            label="Email"
            value={loginData.email}
            onChange={handleChange}
            name={"email"}
          />
          {/* <InputComponent
            label="Password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={handleChange}
            name={"password"}
          /> */}

          <ButtonComponent
            label={"Login"}
            onClick={handleLogin}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
