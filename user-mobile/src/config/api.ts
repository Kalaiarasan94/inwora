import { Platform } from 'react-native';
const LOCAL_HOST_IP = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';
export const API_ENDPOINTS = {
  RATES: `${LOCAL_HOST_IP}/api/admin/rates`,
  SHOPS: `${LOCAL_HOST_IP}/api/admin/users`,
};
