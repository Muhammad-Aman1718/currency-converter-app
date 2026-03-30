import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  dropDownContainer: {
    backgroundColor: theme.lightColor.secondary,
  },
  dropdown: {
    width: horizontalScale(110),
    height: verticalScale(45),
    borderRadius: moderateScale(8),
    paddingHorizontal: horizontalScale(8),
  },
  listContainer: {
    borderRadius: moderateScale(12),
    marginTop: verticalScale(5),
  },
  imageStyle: {
    width: horizontalScale(20),
    height: verticalScale(16),
    borderRadius: moderateScale(2),
  },
  placeholderStyle: {
    fontSize: moderateScale(16),
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: theme.lightColor.inputTextColor,
  },
  selectedTextStyle: {
    fontSize: moderateScale(14),
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: theme.lightColor.iconInActiveColor,
    marginLeft: horizontalScale(8),
  },
  inputSearchStyle: {
    height: verticalScale(35),
    fontSize: moderateScale(12),
    borderRadius: moderateScale(8),
  },
});
