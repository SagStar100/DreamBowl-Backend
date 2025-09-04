import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { signUp, signIn } from '../services/authService';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [favoriteTeam, setFavoriteTeam] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async () => {
    try {
      if (isLogin) {
        await signIn(email, password);
        Alert.alert('Success', 'Logged in!');
      } else {
        await signUp(email, password, { name, email, favoriteTeam });
        Alert.alert('Success', 'User created!');
      }
    } catch (err: any) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', gap: 12 }}>
      {!isLogin && (
        <>
          <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8 }} />
          <TextInput placeholder="Favorite Team" value={favoriteTeam} onChangeText={setFavoriteTeam} style={{ borderWidth: 1, padding: 8 }} />
        </>
      )}
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Password" value={password} secureTextEntry onChangeText={setPassword} style={{ borderWidth: 1, padding: 8 }} />
      <Button title={isLogin ? 'Login' : 'Sign Up'} onPress={handleAuth} />
      <Button title={isLogin ? 'Switch to Sign Up' : 'Switch to Login'} onPress={() => setIsLogin(!isLogin)} />
    </View>
  );
}
