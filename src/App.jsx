import { Toaster as HotToast } from "react-hot-toast";
import { AppRouter } from "./routes/app-router";
import { RouterProvider } from "react-router-dom";

const App = () => {
  return (
    <div>
      <HotToast position="top-right" richColors />
      <RouterProvider router={AppRouter} />
    </div>
  )
}

export default App