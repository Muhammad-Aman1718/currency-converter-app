import { StyleSheet, Text, View } from 'react-native';
import type { ItemTypes } from '../../types/type';
import { styles } from './style';
import { horizontalScale, moderateScale } from '../../utils/Responsive';

const RenderDropdownItem = (item: ItemTypes) => {
  return (
    <View style={styles.itemRow}>
      <Text style={{ fontSize: moderateScale(20), marginRight: horizontalScale(4) }}>{item.flag}</Text>
      <Text style={styles.itemText}>{item.label}</Text>
      {/* {item.label ? <Text style={styles.itemText}>{item.label}</Text> : null} */}
    </View>
  );
};
export default RenderDropdownItem;
