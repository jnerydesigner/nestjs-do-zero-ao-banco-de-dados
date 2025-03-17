import { FormLogin } from "@/components/formLogin";

export default function Login() {
  return (
    <div className="bg-midnight-blue h-[100vh] flex justify-center items-center">
      <div className="h-[55vh] w-5xl bg-amber-400 p-2 shadow-2xl flex justify-center items-center">
        <div className="w-[50%] h-full bg-amber-100">
          <img
            src="/code.jpg"
            alt="Imagem de Fundo"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-[50%] h-full bg-amber-100 flex justify-center items-center">
          <FormLogin />
        </div>
      </div>
    </div>
  );
}
