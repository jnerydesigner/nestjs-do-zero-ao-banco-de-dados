import { useState } from "react";
import { useLogin } from "@/graphql/querys";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useForm, SubmitHandler } from "react-hook-form";
import { useCookies } from "react-cookie";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router";

interface Input {
  email: string;
}

export const FormLogin = () => {
  const [, setCookie, removeCookie] = useCookies(["loginCookie"]);
  const [email, setEmail] = useState("");
  const { register, handleSubmit } = useForm<Input>();

  const { refetch } = useLogin({
    email,
    enabled: false,
  });

  const onChangeCookie = (newLogin: string) => {
    console.log("New Login", newLogin);
    setCookie("loginCookie", newLogin);
  };

  const navigate = useNavigate();

  const onSubmit: SubmitHandler<Input> = async (data) => {
    setEmail(data.email);

    let response = await refetch();
    if (response.status === "pending") {
      response = await refetch();
      const loginStringify = JSON.stringify(response?.data?.login);
      onChangeCookie(loginStringify);
      navigate("/home");
    }

    if (response.status === "error") {
      removeCookie("loginCookie");
      toast.error("Usuário não existe");
      navigate("/");
    }

    if (response.status === "success") {
      const loginStringify = JSON.stringify(response?.data?.login);
      onChangeCookie(loginStringify);
      toast.success("Login Efetuado com Sucesso");
      navigate("/home");
    }
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center items-center flex-col w-[70%] h-full p-3 gap-3"
      >
        <Input
          type="text"
          placeholder="Digite seu Email"
          {...register("email")}
        />
        <Button type="submit" className="w-[70%] cursor-pointer">
          Logar
        </Button>
      </form>
      <Toaster />
    </div>
  );
};
