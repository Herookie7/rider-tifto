export const Config = {
    GRAPHQL_URL: process.env.EXPO_PUBLIC_GRAPHQL_URL || 'https://ftifto-backend.onrender.com/graphql',
    WS_GRAPHQL_URL: process.env.EXPO_PUBLIC_WS_GRAPHQL_URL || 'wss://ftifto-backend.onrender.com/graphql',
    REST_BASE_URL: process.env.EXPO_PUBLIC_SERVER_REST_URL || 'https://ftifto-backend.onrender.com/api/v1',
};
