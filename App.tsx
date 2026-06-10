import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import AppNavigator from './src/navigation/AppNavigator';
import AuthNavigator from './src/navigation/AuthNavigator';
import { AppDispatch, RootState, hydrateReports, loadAuthUser, loadReports, loadUsers, persistAuthUser, persistReports, setUser, setUsers, store } from './src/store/store';

function AppShell() {
  const dispatch = useDispatch<AppDispatch>();
  const reports = useSelector((state: RootState) => state.reports.reports);
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      const saved = await loadReports();
      if (saved) {
        dispatch(hydrateReports(saved));
      }

      const savedUsers = await loadUsers();
      if (savedUsers.length) {
        dispatch(setUsers(savedUsers));
      }

      const savedUser = await loadAuthUser();
      if (savedUser) {
        dispatch(setUser(savedUser));
      }

      setReady(true);
    };

    bootstrap();
  }, [dispatch]);

  useEffect(() => {
    if (!ready) return;
    persistReports(reports);
  }, [ready, reports]);

  useEffect(() => {
    if (!ready) return;
    persistAuthUser(currentUser);
  }, [ready, currentUser]);

  if (!ready) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5b7cff" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      {currentUser ? <AppNavigator /> : <AuthNavigator />}
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppShell />
    </Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eff4ff',
  },
});
