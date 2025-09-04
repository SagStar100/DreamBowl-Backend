import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, Text, View } from 'react-native';
import { auth, db } from '../firebase';
import { signOut } from '../services/authService';

type UserDoc = {
  name: string;
  email: string;
  favoriteTeam: string;
  role?: 'fan' | 'vendor' | 'sponsor' | 'admin';
};

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [userDoc, setUserDoc] = useState<UserDoc | null>(null);

  useEffect(() => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    (async () => {
      try {
        const snap = await getDoc(doc(db, 'Users', uid));
        setUserDoc(snap.exists() ? (snap.data() as UserDoc) : null);
      } catch (e: any) {
        Alert.alert('Error', e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Loading profile…</Text>
      </View>
    );
  }

  if (!userDoc) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>No profile found.</Text>
        <Text style={{ opacity: 0.7, marginVertical: 8 }}>Try signing out and signing up again.</Text>
        <Button title="Sign out" onPress={signOut} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>Welcome, {userDoc.name} 👋</Text>
      <Text>Email: {userDoc.email}</Text>
      <Text>Favorite team: {userDoc.favoriteTeam}</Text>
      <Text>Role: {userDoc.role ?? 'fan'}</Text>
      <View style={{ height: 12 }} />
      <Button title="Sign out" onPress={signOut} />
    </View>
  );
}
