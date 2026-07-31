import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Breadcrumb from "./components/common/Breadcrumb";


function App() {

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );

}

export default App;