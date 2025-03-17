import { FaArrowRight } from "react-icons/fa";
import { Button } from "./ui/button";
import { useCookies } from "react-cookie";
import { InputContactBook, useCreateContactBook } from "@/graphql/mutations";
import { useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import React from "react";

export interface UserContact {
  id: number;
  name: string;
  email: string;
  numberContacts: NumberContacts[];
}

interface NumberContacts {
  id: string;
  phone?: string;
}

interface Props {
  emailContactBook: string;
}

export const ButtonAddContact: React.FC<Props> = ({ emailContactBook }) => {
  console.log("emailContactBook", emailContactBook);
  const [cookies, ,] = useCookies(["loginCookie"]);
  const createContactBook = useCreateContactBook();
  const navigate = useNavigate();
  const handleUser = () => {
    const emailPrincipal = cookies.loginCookie.email;
    if (emailContactBook && emailPrincipal) {
      const contactBookInput: InputContactBook = {
        emailPrincipal,
        emailContactBook,
      };
      createContactBook.mutate(contactBookInput, {
        onSuccess: () => {
          toast.success(
            `Contato ${cookies.loginCookie.name} adicionado com sucesso`
          );
          navigate("/home");
        },
        onError: () => toast.error("Já existe um contato associado"),
      });
    }
  };

  return (
    <>
      <Button
        variant="secondary"
        className="cursor-pointer"
        onClick={handleUser}
      >
        <FaArrowRight /> Adicionar
      </Button>
      <Toaster />
    </>
  );
};
