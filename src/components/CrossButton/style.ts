import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-end',
  },
  closeButton: {
    backgroundColor: theme.lightColor.crossButtonBg,
    width: horizontalScale(48),
    height: verticalScale(48),
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.lightColor.settingBorderBottomColor,
  },
});
