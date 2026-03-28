import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { theme } from '../../utils/useTheme';
import { styles } from './style';

const CustomTabBarButton = ({ children, onPress }: any) => (
  <TouchableOpacity
    style={styles.customButtonContainer}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <View style={styles.customButton}>{children}</View>
  </TouchableOpacity>
);

export default CustomTabBarButton;
