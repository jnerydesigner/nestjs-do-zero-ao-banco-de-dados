import { useQueryUsers } from "@/graphql/querys";
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "./ui/table";
import { ButtonAddContact } from "./buttonAddContact";

export const TableUsers = () => {
  const { data } = useQueryUsers();
  console.log(data);
  return (
    <Table>
      <TableCaption>Lista de Usuários de Contatos.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead className="text-right">Add</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data &&
          data.users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.numberContacts[0].phone}</TableCell>
              <TableCell className="text-right">
                <ButtonAddContact emailContactBook={user.email} />
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};
