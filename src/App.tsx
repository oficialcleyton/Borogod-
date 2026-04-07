/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged, 
  doc, setDoc, getDoc, User 
} from './firebase';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Analysis from './components/Analysis';
import Settings from './components/Settings';
import Login from './components/Login';
import ErrorBoundary from './components/ErrorBoundary';
import { Loader2 } from 'lucide-react';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [privacyMode, setPrivacyMode] = React.useState(false);
  const [remoteConfig, setRemoteConfig] = React.useState({
    theme: 'Borogodó Dark',
    features: {
      aiAnalysis: true,
      exportData: true,
      privacyMode: true,
      realTimeUpdates: true
    }
  });

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Sync user profile to Firestore
        const userRef = doc(db, 'users', currentUser.uid);
        try {
          const userDoc = await getDoc(userRef);
          if (!userDoc.exists()) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName,
              photoURL: currentUser.photoURL,
              privacyMode: false,
              theme: 'dark',
              createdAt: new Date().toISOString()
            });
          } else {
            setPrivacyMode(userDoc.data().privacyMode || false);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `users/${currentUser.uid}`);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const handleRefreshConfig = () => {
    // Simulate fetching Remote Config
    const themes = ['Borogodó Dark', 'Minimalist Glass', 'Neumorph Premium'];
    setRemoteConfig(prev => ({
      ...prev,
      theme: themes[Math.floor(Math.random() * themes.length)]
    }));
  };

  const togglePrivacyMode = async (mode: boolean) => {
    setPrivacyMode(mode);
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      try {
        await setDoc(userRef, { privacyMode: mode }, { merge: true });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-borogodo-dark">
        <Loader2 className="animate-spin text-borogodo-orange" size={48} />
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} loading={loading} />;
  }

  return (
    <ErrorBoundary>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        onLogout={handleLogout}
      >
        {activeTab === 'dashboard' && (
          <Dashboard privacyMode={privacyMode} />
        )}
        {activeTab === 'analysis' && (
          <Analysis />
        )}
        {activeTab === 'settings' && (
          <Settings 
            privacyMode={privacyMode} 
            setPrivacyMode={togglePrivacyMode} 
            remoteConfig={remoteConfig}
            onRefreshConfig={handleRefreshConfig}
          />
        )}
      </Layout>
    </ErrorBoundary>
  );
}
