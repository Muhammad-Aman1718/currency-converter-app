import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    backgroundColor: theme.lightColor.primary,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: theme.lightColor.settingBorderBottomColor,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 25,
    alignItems: 'center',
    marginRight: 24,
  },
  labelText: {
    fontSize: 16,
    color: theme.lightColor.settingTextColor,
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
  countBadge: {
    backgroundColor: theme.lightColor.notificationCountBg,
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countText: {
    color: theme.lightColor.white,
    fontSize: 12,
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
  rewardsBadge: {
    backgroundColor: theme.lightColor.rewardsBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  rewardsText: {
    color: theme.lightColor.rewardTextColor,
    fontSize: 12,
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
});
