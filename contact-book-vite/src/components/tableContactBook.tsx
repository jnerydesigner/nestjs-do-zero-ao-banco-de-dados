import { useContactBook } from "@/graphql/querys";
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "./ui/table";
import { useCookies } from "react-cookie";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export const TableContactBook = () => {
  const navigate = useNavigate();
  const [cookies, ,] = useCookies(["loginCookie"]);
  useEffect(() => {
    if (!cookies.loginCookie || !cookies.loginCookie.email) {
      navigate("/");
    }
  }, [cookies.loginCookie, navigate]);

  const {
    data: dataResponse,
    isLoading,
    refetch,
  } = useContactBook({
    email: cookies.loginCookie.email,
    enabled: false,
  });

  refetch();

  if (isLoading) return <p>Carregando...</p>;

  return (
    <Table>
      <TableCaption>
        Lista de Usuários de Contatos de {cookies.loginCookie.name}.
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dataResponse &&
          dataResponse.findContactBook.contacts.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.numberContacts[0].phone}</TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};
