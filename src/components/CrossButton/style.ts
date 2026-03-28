import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-end',
  },
  closeButton: {
    backgroundColor: theme.lightColor.crossButtonBg,
    width: 48,
    height: 48,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.lightColor.settingBorderBottomColor,
  },
});
