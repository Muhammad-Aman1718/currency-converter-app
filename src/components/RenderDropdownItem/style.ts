import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import { moderateScale } from '../../utils/Responsive';

export const styles = StyleSheet.create({
  itemRow: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  itemText: {
    marginLeft: 10,
    fontSize: moderateScale(14),
    color: '#333',
    fontFamily: theme.fontFamily.PoppinsMedium,
  },
});
