import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: theme.lightColor.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(14),
    paddingHorizontal: horizontalScale(16),
  },
  topBorder: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.lightColor.cardPaymantBorderBottom,
  },
  bottomBorder: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  flagText: { fontSize: moderateScale(18), marginRight: horizontalScale(8) },
  currency: {
    color: theme.lightColor.iconInActiveColor,
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  amountWrapper: { flexDirection: 'row', alignItems: 'center' },
  payText: {
    color: theme.lightColor.currencyText,
    fontWeight: '500',
    fontSize: moderateScale(13),
    marginRight: horizontalScale(8),
    fontFamily: theme.fontFamily.PoppinsMedium,
  },
  amount: {
    color: 'black',
    fontSize: moderateScale(20),
    maxWidth: 100,
    fontFamily: theme.fontFamily.PoppinsBold,
  },
  inputField: {
    color: 'black',
    fontSize: moderateScale(20),
    maxWidth: 100,
    fontFamily: theme.fontFamily.PoppinsBold,
  },

  dropDownContainer: {
    backgroundColor: theme.lightColor.secondary,
  },
  dropdown: {
    width: horizontalScale(100),
    height: verticalScale(45),
    borderRadius: moderateScale(8),
    paddingHorizontal: horizontalScale(8),
  },
  listContainer: {
    borderRadius: moderateScale(12),
    marginTop: 5,
  },
  imageStyle: {
    width: horizontalScale(20),
    height: verticalScale(16),
    borderRadius: moderateScale(2),
  },
  placeholderStyle: {
    fontSize: moderateScale(16),
    fontWeight: '500',
    color: theme.lightColor.inputTextColor,
  },
  selectedTextStyle: {
    fontSize: moderateScale(14),
    fontWeight: '500',
    color: theme.lightColor.iconInActiveColor,
    marginLeft: 8,
  },
  inputSearchStyle: {
    height: verticalScale(35),
    fontSize: moderateScale(12),
    borderRadius: moderateScale(8),
  },
  itemRow: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  itemText: {
    marginLeft: 10,
    fontSize: moderateScale(14),
    color: theme.lightColor.inputTextColor,
  },
});
