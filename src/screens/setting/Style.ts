import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: theme.lightColor.primary,
    paddingHorizontal: horizontalScale(16),
    paddingTop: 10,
  },

  profileArea: {
    alignItems: 'center',
    marginVertical: verticalScale(40),
  },
  avatarCircle: {
    backgroundColor: theme.lightColor.profilePicBg,
    width: horizontalScale(40),
    height: verticalScale(40),
    borderRadius: moderateScale(35),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.lightColor.settingBorderBottomColor,
    marginBottom: verticalScale(15),
    overflow: 'hidden',
  },
  avatarText: {
    fontSize: moderateScale(16),
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: theme.lightColor.avatarTextColor,
  },
  userName: {
    fontSize: moderateScale(21),
    marginBottom: verticalScale(4),
    color: theme.lightColor.settingTextColor,
    fontFamily: theme.fontFamily.PoppinsBold,
  },
  userId: {
    fontSize: moderateScale(12),
    color: theme.lightColor.useIdColor,

    fontFamily: theme.fontFamily.PoppinsRegular,
  },
  menuList: {
    paddingBottom: 30,
  },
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
    marginRight: horizontalScale(24),
  },
  labelText: {
    fontSize: moderateScale(16),
    color: theme.lightColor.settingTextColor,
    fontWeight: '400',
  },
  countBadge: {
    backgroundColor: theme.lightColor.notificationCountBg,
    borderRadius: moderateScale(12),
    minWidth: 20,
    height: verticalScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(5),
  },
  countText: {
    color: theme.lightColor.white,
    fontSize: moderateScale(12),
    fontWeight: '400',
    letterSpacing: -2,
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
    fontWeight: '400',
  },
  ProfilePic: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
