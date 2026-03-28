import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import SvgIcon from '../../assets/svgs/SvgIcon';
import { theme } from '../../utils/useTheme';
import { styles } from './style';

interface MenuItemProps {
  icon: string;
  label: string;
  count?: number; // Notification number ke liye (optional)
  badgeText?: string; // "Earn rewards" ke liye (optional)
  onPress?: () => void;
  showBorder?: boolean; // Last item par border na dikhane ke liye
}

const MenuItem = ({
  icon,
  label,
  count,
  badgeText,
  onPress,
  showBorder = true,
}: MenuItemProps) => {
  return (
    <TouchableOpacity
      style={[styles.container, showBorder && styles.borderBottom]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftContent}>
        <View style={styles.iconWrapper}>
          <SvgIcon xmlPath={icon} />
        </View>
        <Text style={styles.labelText}>{label}</Text>
      </View>

      {count !== undefined && count > 0 && (
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      )}

      {badgeText && (
        <View style={styles.rewardsBadge}>
          <Text style={styles.rewardsText}>{badgeText}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default MenuItem;
