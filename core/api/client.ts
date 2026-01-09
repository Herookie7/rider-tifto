import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import * as SecureStore from 'expo-secure-store';
import { Config } from '@/constants/Config';

const httpLink = createHttpLink({
    uri: Config.GRAPHQL_URL,
});

const authLink = setContext(async (_, { headers }) => {
    const token = await SecureStore.getItemAsync('token');
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : '',
        },
    };
});

export const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
});
