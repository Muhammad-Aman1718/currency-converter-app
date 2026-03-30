import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(18),
    paddingVertical: verticalScale(12),
    backgroundColor: theme.lightColor.primary,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileCircle: {
    width: horizontalScale(45),
    height: verticalScale(45),
    borderRadius: moderateScale(22.5),
    backgroundColor: theme.lightColor.profileCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  profileText: {
    color: theme.lightColor.iconInActiveColor,
    fontSize: moderateScale(16),
    fontFamily: theme.fontFamily.PoppinsBold,
    letterSpacing: 0.5,
  },
  notificationBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: horizontalScale(10),
    height: verticalScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: theme.lightColor.notificationCountBg,
  },
});
