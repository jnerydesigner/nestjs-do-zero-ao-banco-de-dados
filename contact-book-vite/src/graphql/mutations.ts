/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from "@tanstack/react-query";
import { fetchGraphQL } from "./graphqlClient";

const CREATE_CONTACT_BOOK = `
  mutation CreateContactBook($emailPrincipal: String!, $emailContactBook: String!) {
    createContactBook(contactBookInput: {emailPrincipal: $emailPrincipal, emailContactBook: $emailContactBook}) {
      id
      name
      email
      contacts{
        id
        name
        email
      }
    }
  }
`;

export type InputContactBook = {
  emailPrincipal: string;
  emailContactBook: string;
};

export const useCreateContactBook = () =>
  useMutation<any, Error, InputContactBook>({
    mutationFn: ({ emailPrincipal, emailContactBook }: InputContactBook) =>
      fetchGraphQL(CREATE_CONTACT_BOOK, { emailPrincipal, emailContactBook }),
  });
