import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: theme.lightColor.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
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

  flagText: { fontSize: 18, marginRight: 8 },
  currency: {
    color: theme.lightColor.iconInActiveColor,
    fontSize: 14,
    fontWeight: '600',
  },
  amountWrapper: { flexDirection: 'row', alignItems: 'center' },
  payText: {
    color: theme.lightColor.currencyText,
    fontWeight: '500',
    fontSize: 13,
    marginRight: 8,
    fontFamily: theme.fontFamily.PoppinsMedium,
  },
  amount: {
    color: 'black',
    fontSize: 20,
    maxWidth: 100,
    fontFamily: theme.fontFamily.PoppinsBold,
  },
  inputField: {
    color: 'black',
    fontSize: 20,
    maxWidth: 100,
    fontFamily: theme.fontFamily.PoppinsBold,
  },

  dropDownContainer: {
    backgroundColor: theme.lightColor.secondary,
  },
  dropdown: {
    width: 100,
    height: 45,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  listContainer: {
    borderRadius: 12,
    marginTop: 5,
  },
  imageStyle: {
    width: 20,
    height: 16,
    borderRadius: 2,
  },
  placeholderStyle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.lightColor.inputTextColor,
  },
  selectedTextStyle: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.lightColor.iconInActiveColor,
    marginLeft: 8,
  },
  inputSearchStyle: {
    height: 35,
    fontSize: 12,
    borderRadius: 8,
  },
  itemRow: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  itemText: {
    marginLeft: 10,
    fontSize: 14,
    color: theme.lightColor.inputTextColor,
  },
});
