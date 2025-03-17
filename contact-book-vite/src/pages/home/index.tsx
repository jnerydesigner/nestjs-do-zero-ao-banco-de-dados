import LogoutButton from "@/components/logoutButton";
import { TableContactBook } from "@/components/tableContactBook";
import { TableUsers } from "@/components/tableUsers";
import { useEffect } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";

export default function Home() {
  const [cookies] = useCookies(["loginCookie"]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!cookies.loginCookie || !cookies.loginCookie.email) {
      console.log("Cookie ", cookies.loginCookie.email);
      navigate("/");
    }
  }, [cookies, navigate]);

  return (
    <div className="bg-back h-screen relative">
      <header className="fixed top-0 left-0 w-full h-[50px] bg-amber-400 flex items-center justify-between px-4 z-10">
        <h2 className="text-white font-medium">{cookies.loginCookie.name}</h2>
        <LogoutButton />
      </header>

      <main className="mt-[50px] h-[calc(100vh-50px)] grid grid-cols-2 gap-4 px-10 py-4">
        <section className="bg-amber-100 shadow-2xl overflow-y-auto p-3.5">
          <TableUsers />
        </section>
        <section className="bg-amber-100 shadow-2xl overflow-y-auto p-3.5">
          <TableContactBook />
        </section>
      </main>
    </div>
  );
}
