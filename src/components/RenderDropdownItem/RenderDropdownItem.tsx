import { StyleSheet, Text, View } from 'react-native';
import type { ItemTypes } from '../../types/type';
import { styles } from './style';

const RenderDropdownItem = (item: ItemTypes) => (
  <View style={styles.itemRow}>
    <Text style={{ fontSize: 20, marginRight: 4 }}>{item.flag}</Text>
    {item.label && <Text style={styles.itemText}>{item.label}</Text>}
  </View>
);
export default RenderDropdownItem;
