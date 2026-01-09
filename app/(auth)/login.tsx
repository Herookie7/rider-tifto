import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useAuth } from '@/core/auth/AuthContext';
import { useRouter } from 'expo-router';
import { gql, useMutation } from '@apollo/client';

const LOGIN_RIDER = gql`
  mutation RiderLogin($username: String!, $password: String!, $notificationToken: String, $timeZone: String!) {
    riderLogin(username: $username, password: $password, notificationToken: $notificationToken, timeZone: $timeZone) {
      token
      userId
    }
  }
`;

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { signIn } = useAuth();
    const router = useRouter();

    const [loginRider, { loading }] = useMutation(LOGIN_RIDER, {
        onCompleted: async (data) => {
            if (data?.riderLogin?.token) {
                await signIn(data.riderLogin.token);
            } else {
                Alert.alert('Login Failed', 'Invalid credentials');
            }
        },
        onError: (error) => {
            Alert.alert('Login Error', error.message);
        },
    });

    const handleLogin = () => {
        if (!username || !password) {
            Alert.alert('Validation Error', 'Please enter username and password');
            return;
        }
        // TODO: Get notification token
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
        loginRider({ variables: { username: username.toLowerCase(), password, notificationToken: '', timeZone } });
    };

    return (
        <View className="flex-1 justify-center items-center bg-white p-4">
            <Text className="text-2xl font-bold mb-8">Rider Login</Text>

            <TextInput
                className="w-full bg-gray-100 p-4 rounded-lg mb-4"
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
            />

            <TextInput
                className="w-full bg-gray-100 p-4 rounded-lg mb-6"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity
                className="w-full bg-orange-500 p-4 rounded-lg items-center"
                onPress={handleLogin}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text className="text-white font-bold text-lg">Login</Text>
                )}
            </TouchableOpacity>
        </View>
    );
}
