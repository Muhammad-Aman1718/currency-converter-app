import { createTheming } from '@callstack/react-theme-provider';
import BottomTabsScreen from 'react-native-screens';

export const theme = {
  lightColor: {
    white: '#FFFFFF',
    primary: '#F5F5F5',
    secondary: '#EEEEEE',
    black: '#000000',
    textColor: '#FFFFF0',
    greyBG: '#72716d',
    inputBg: '#111112',
    profilePicBg: '#EDEDEE',
    green: '#008767',
    feesTextColor: '#00261D',
    settingTextColor: '#141414',
    useIdColor: '#4C4C4C',
    settingBorderBottomColor: '#DEE0E0',
    notificationCountBg: '#E23A4A',
    rewardsBadgeBg: '#0062FF12',
    rewardTextColor: '#0062FF',
    usdRateBadgeBg: '#E8F1F8',
    usdRateTextColor: '#186CB0',
    iconInActiveColor: '#616161',
    iconActiveColor: '#FFC300',
    cardPaymantBorderBottom: '#CCCCCC',
    inputTextColor: '#333333',
    currencyText: '#A5A7A6',
    crossButtonBg: '#F3F4F6',
    customButtonBg: '#FFCC00',
    homeHeaderBg: '#FCFCFC',
    profileCircleBg: '#E1E1E1',
    avatarTextColor: '#6B7280',
  },
  darkColor: {},
  fontFamily: {
    PoppinsThin: 'Poppins-Thin',
    PoppinsLight: 'Poppins-Light',
    PoppinsExtraLight: 'Poppins-ExtraLight',
    PoppinsRegular: 'Poppins-Regular',
    PoppinsMedium: 'Poppins-Medium',
    PoppinsSemiBold: 'Poppins-SemiBold',
    PoppinsBold: 'Poppins-Bold',
    PoppinsExtraBold: 'Poppins-ExtraBold',
    PoppinsBlack: 'Poppins-Black',
    PoppinsThinItalic: 'Poppins-ThinItalic',
    PoppinsLightItalic: 'Poppins-LightItalic',
    PoppinsExtraLightItalic: 'Poppins-ExtraLightItalic',
    PoppinsItalic: 'Poppins-Italic',
    PoppinsMediumItalic: 'Poppins-MediumItalic',
    PoppinsSemiBoldItalic: 'Poppins-SemiBoldItalic',
    PoppinsBoldItalic: 'Poppins-BoldItalic',
    PoppinsExtraBoldItalic: 'Poppins-ExtraBoldItalic',
    PoppinsBlackItalic: 'Poppins-BlackItalic',
  },
  animation: {
    scale: 1.0,
  },
};

const { ThemeProvider, withTheme, useTheme } = createTheming(theme);

export { ThemeProvider, withTheme, useTheme };
