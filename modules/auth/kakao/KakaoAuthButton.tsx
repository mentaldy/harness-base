import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

export type KakaoUser = {
  id: string;
  email: string | null;
  nickname: string | null;
  profileImage: string | null;
};

type Props = {
  onSuccess: (user: KakaoUser) => void;
  onError?: (error: Error) => void;
};

const KAKAO_REST_API_KEY = process.env.EXPO_PUBLIC_KAKAO_REST_API_KEY ?? '';

const discovery = {
  authorizationEndpoint: 'https://kauth.kakao.com/oauth/authorize',
  tokenEndpoint: 'https://kauth.kakao.com/oauth/token',
};

export function KakaoAuthButton({ onSuccess, onError }: Props) {
  // Use native deep link scheme (defined as "harnessbase" in app.json)
  // Replace "harnessbase" with your app's scheme when using this template
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'harnessbase',
    path: 'auth/kakao/callback',
  });

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: KAKAO_REST_API_KEY,
      redirectUri,
      scopes: ['profile_nickname', 'account_email', 'profile_image'],
    },
    discovery
  );

  useEffect(() => {
    if (response?.type === 'success') {
      const { code } = response.params;
      exchangeAndFetchUser(code, redirectUri, request?.codeVerifier ?? '')
        .then(onSuccess)
        .catch(onError ?? ((err: Error) => Alert.alert('Login Error', err.message)));
    } else if (response?.type === 'error') {
      const err = new Error(response.error?.message ?? 'Kakao login failed');
      if (onError) onError(err);
      else Alert.alert('Login Error', err.message);
    }
  }, [response]);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => promptAsync()}
      disabled={!request}
    >
      <Text style={styles.label}>카카오로 로그인</Text>
    </TouchableOpacity>
  );
}

async function exchangeAndFetchUser(
  code: string,
  redirectUri: string,
  codeVerifier: string
): Promise<KakaoUser> {
  // Exchange code for token using PKCE (includes code_verifier)
  const tokenResult = await AuthSession.exchangeCodeAsync(
    {
      clientId: KAKAO_REST_API_KEY,
      code,
      redirectUri,
      extraParams: { code_verifier: codeVerifier },
    },
    discovery
  );

  if (!tokenResult.accessToken) {
    throw new Error('No access token returned from Kakao');
  }

  // Fetch user profile
  const profileRes = await fetch('https://kapi.kakao.com/v2/user/me', {
    headers: { Authorization: `Bearer ${tokenResult.accessToken}` },
  });

  if (!profileRes.ok) {
    const body = await profileRes.text();
    throw new Error(`Kakao profile request failed (${profileRes.status}): ${body}`);
  }

  const profileData = await profileRes.json();

  return {
    id: String(profileData.id),
    email: profileData.kakao_account?.email ?? null,
    nickname: profileData.kakao_account?.profile?.nickname ?? null,
    profileImage: profileData.kakao_account?.profile?.profile_image_url ?? null,
  };
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FEE500',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  label: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
});
