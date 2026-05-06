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
  const redirectUri = AuthSession.makeRedirectUri({ useProxy: true });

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
      fetchKakaoUser(code, redirectUri)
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

async function fetchKakaoUser(code: string, redirectUri: string): Promise<KakaoUser> {
  const tokenRes = await fetch('https://kauth.kakao.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: KAKAO_REST_API_KEY,
      redirect_uri: redirectUri,
      code,
    }).toString(),
  });
  const tokenData = await tokenRes.json();

  const profileRes = await fetch('https://kapi.kakao.com/v2/user/me', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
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
