import { BrowserRouter } from "react-router-dom";
import Navbar from "./layouts/navbar";
import Routing from "./routes/routing";
import Footer from "./layouts/footer";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <BrowserRouter>
        <Navbar />
        <main className="min-h-[calc(100vh-8rem)] pb-10">
          <Routing />
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
