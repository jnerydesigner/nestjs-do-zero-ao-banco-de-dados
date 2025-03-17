import { useQuery } from "@tanstack/react-query";
import { fetchGraphQL } from "./graphqlClient";

export type LoginType = {
  login: {
    id: number;
    name: string;
    email: string;
  };
};

export type UsersQuery = {
  users: UserQuery[];
};

export type UserQuery = {
  id: number;
  name: string;
  email: string;
  numberContacts: NumberContactQuery[];
};

export type NumberContactQuery = {
  id: number;
  phone: string;
};

export type ContactBook = {
  findContactBook: {
    id: number;
    name: string;
    email: string;
    contacts: UserQuery[];
  };
};

const QUERY_LOGIN = `
    query Login($email: String!){
        login(email:$email){
            id
            name
            email
        }
    }
`;

const QUERY_USERS = `
  query Users{
    users{
      id
      name
      email
		  numberContacts{
			  id
			  phone
		  }
    }
  }

`;

const QUERY_CONTACT_BOOK = `
    query ContactBook($email: String!){
      findContactBook(email:$email){
          id
          name
          email
		
		      contacts{
			      id
			      name
			      email
			      numberContacts{
			        id
			        phone
		        }
		      }      
      }
    
    }

`;
type UseQueryLoginType = {
  email: string;
  enabled?: boolean;
};

export const useLogin = ({ email, enabled }: UseQueryLoginType) => {
  const { data, error, refetch } = useQuery<LoginType>({
    queryKey: ["login", email],
    queryFn: () => fetchGraphQL(QUERY_LOGIN, { email }),
    enabled: enabled,
  });

  if (error) {
    return { data, error, refetch };
  }

  console.log("Return", data);

  return { data, refetch };
};

export const useQueryUsers = () => {
  const { data, error, refetch } = useQuery<UsersQuery>({
    queryKey: ["find-users"],
    queryFn: () => fetchGraphQL(QUERY_USERS, {}),
  });

  if (error) {
    return { data, error, refetch };
  }

  console.log("Return", data);

  return { data, refetch };
};

export const useContactBook = ({ email, enabled }: UseQueryLoginType) => {
  const { data, error, refetch, isLoading } = useQuery<ContactBook>({
    queryKey: ["contact-book", email],
    queryFn: () => fetchGraphQL(QUERY_CONTACT_BOOK, { email }),
    enabled: enabled,
  });

  if (error) {
    return { data, error, refetch };
  }

  console.log("Return", data);

  return { data, refetch, isLoading };
};
