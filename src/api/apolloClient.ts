
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client'; // 👈 SIN /core

//const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql'; 
//export const apolloClient = new ApolloClient({
  //uri: GRAPHQL_ENDPOINT,
  //cache: new InMemoryCache(),
//});

const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql',
});

export const apolloClient = new ApolloClient({
  // Usamos 'link' en lugar de 'uri' para cumplir con los estándares modernos de Apollo
  link: httpLink, 
  cache: new InMemoryCache(),
});




