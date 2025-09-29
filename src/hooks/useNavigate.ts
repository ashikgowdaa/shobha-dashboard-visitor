import { useNavigate } from "react-router";

const useNavigateTo = () => {
  const navigate = useNavigate();

  const goTo = (path: string, options?: { replace?: boolean }) => {
    navigate(path, options);
  };

  const goBack = () => {
    navigate(-1);
  };

  const goForward = () => {
    navigate(1);
  };

  return {
    goTo,
    goBack,
    goForward,
  };
};

export default useNavigateTo;
