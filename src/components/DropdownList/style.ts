import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  dropDownContainer: {
    backgroundColor: '#EEEEEE',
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
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: '#333',
  },
  selectedTextStyle: {
    fontSize: 14,
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: '#616161',
    marginLeft: 8,
  },
  inputSearchStyle: {
    height: 35,
    fontSize: 12,
    borderRadius: 8,
  },
});
