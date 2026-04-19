import type { TextInputProps } from 'react-native';

export type RootStackParamList = {
  Profile: undefined;
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Setting: undefined;
  Notification: undefined;
};

export type Screenstypes = {
  Home: string;
  Withdraw: string;
  Conversion: string;
  Users: string;
  Lists: string;
};

export interface ItemTypes {
  value: string;
  name: string;
  label: string;
  flag: string;
}

export interface PropsTypes {
  isTop?: boolean;
  label?: string;
  currency: string;
  totalAmount?: string;
  setCurrency: (val: string) => void;
  setChangeAmount?: (val: string) => void;
}
