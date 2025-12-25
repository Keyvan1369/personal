import { createBrowserRouter } from 'react-router';
import { LoginPage } from "../features/auth/pages/LoginPage";
import { SignUpPage } from "../features/auth/pages/SignUpPage";
import { HomePage } from '../pages/HomePage';

export const router = createBrowserRouter([
  { path: "/home", element: <HomePage /> },
 
  { path: "/login", element: <LoginPage /> },
  
{ path: "/signup", element: <SignUpPage/> },
]);
