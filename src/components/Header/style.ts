import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: theme.lightColor.homeHeaderBg,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: theme.lightColor.profileCircleBg,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  profileText: {
    color: theme.lightColor.iconInActiveColor,
    fontSize: 16,
    fontFamily: theme.fontFamily.PoppinsBold,
    letterSpacing: 0.5,
  },
  notificationBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.lightColor.notificationCountBg,
  },
});
