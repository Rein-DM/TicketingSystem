import Navbar from "./components/navbar";
import Login from "../app/auth/login";
import Resister from "../app/auth/register";
export default function Home() {
  return (
    <div>
      <Navbar />
      <Login />
      <Resister />
    </div>
  );
}
