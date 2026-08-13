import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Breadcrumb from "./components/common/Breadcrumb";


function App() {
  return (
    <div className="font-sans antialiased selection:bg-[#0F4C81] selection:text-white">
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );


  
}

export default App;