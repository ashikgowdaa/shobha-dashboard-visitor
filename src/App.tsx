import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "./routes/AppRouter";
import { VisitorFormProvider } from "./context/VisitorFormContext";
import { ToastProvider } from "./context/ToastContext";
import { ModalProvider } from "./context/ModalContext";

function App() {
  return (
    <>
      <ToastProvider>
        <ModalProvider>
          <VisitorFormProvider>
            <RouterProvider router={router} />
          </VisitorFormProvider>
        </ModalProvider>
      </ToastProvider>
    </>
  );
}

export default App;
