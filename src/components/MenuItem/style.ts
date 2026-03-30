import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(18),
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
    width: horizontalScale(25),
    alignItems: 'center',
    marginRight: 24,
  },
  labelText: {
    fontSize: moderateScale(16),
    color: theme.lightColor.settingTextColor,
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
  countBadge: {
    backgroundColor: theme.lightColor.notificationCountBg,
    borderRadius: moderateScale(12),
    minWidth: 20,
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },
  countText: {
    color: theme.lightColor.white,
    fontSize: moderateScale(12),
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
  rewardsBadge: {
    backgroundColor: theme.lightColor.rewardsBadgeBg,
    borderRadius: moderateScale(16),
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
  },
  rewardsText: {
    color: theme.lightColor.rewardTextColor,
    fontSize: moderateScale(12),
    fontFamily: theme.fontFamily.PoppinsRegular,
  },
});
