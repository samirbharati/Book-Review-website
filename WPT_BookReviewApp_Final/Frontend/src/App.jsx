import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { NavigationBar } from "./components/NavigationBar";
import { RegistrationForm } from "./components/RegistrationForm";
import { Dashboard } from "./components/Dashboard";
import { Books } from "./components/Books";
import { Reviews } from "./components/Reviews";
import { AboutUs } from "./components/AboutUs";
import { AddBooks } from "./components/AddBooks";
import { Login } from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { EditBook } from "./components/EditBook";
import { AddReview } from "./components/AddReview";
import { BookReview } from "./components/BookReview";
import { ContactUs } from "./components/ContactUs";
import { RegisterAdmin } from "./components/AdminRegistration";
import { Author } from "./components/Author";
import { Publisher } from "./components/Publisher";
import { EditReview } from "./components/EditReview";


function App() {
  const location = useLocation();
  return (
   
      <div>
        {location.pathname !== "/" ? <NavigationBar /> : null}
        {/* Main Content */}
        <div className="mt-0">
          <Routes>
             <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/books" element={<Books />} />
            <Route path="/add-books" element={<AddBooks />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/add-review" element={<AddReview />} />
            <Route path="/book-reviews/:Book_Id" element={<BookReview />} />
            <Route path="/edit-book/:Book_id" element={<EditBook />} />
            <Route path="/authors" element={<Author />} />
            <Route path="/publishers" element={<Publisher/>}/>
             <Route path="/edit-review/:Review_Id" element={<EditReview/>} />


            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegistrationForm />} />

            {/* Only for Superadmin */}
            <Route path="/register-admin" element={<RegisterAdmin />} />
          </Routes>
        </div>

        {/* Toast Notifications */}
        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
  );
}

export default App;


