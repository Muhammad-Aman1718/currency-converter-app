import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../types/type';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const useAppNavigation = () => {
  return useNavigation<NativeStackNavigationProp<RootStackParamList>>();
};
