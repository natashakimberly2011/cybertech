import { ClerkProvider, useAuth } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { AppErrorBoundary } from '@/components/app-error-boundary';
import { ConfigErrorScreen } from '@/components/config-error-screen';

// Keep the splash screen up until the app decides it's ready to render,
// instead of letting it auto-hide as soon as the first frame draws.
SplashScreen.preventAutoHideAsync().catch(() => {});

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

function MissingConfigScreen({ variableName }: { variableName: string }) {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return <ConfigErrorScreen missingVariable={variableName} />;
}

// Renders nothing (keeping the splash screen up) until Clerk has finished
// restoring the session, then hides the splash screen and shows the app.
function ReadyGate({ children }: { children: ReactNode }) {
  const { isLoaded } = useAuth();

  useEffect(() => {
    if (isLoaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isLoaded]);

  if (!isLoaded) return null;

  return <>{children}</>;
}

export default function RootLayout() {
  if (!publishableKey) {
    return <MissingConfigScreen variableName="EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY" />;
  }

  return (
    <AppErrorBoundary>
      <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
        <ReadyGate>
          <Slot />
        </ReadyGate>
      </ClerkProvider>
    </AppErrorBoundary>
  );
}
