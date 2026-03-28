import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: theme.lightColor.primary,
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  profileArea: {
    alignItems: 'center',
    marginVertical: 40,
  },
  avatarCircle: {
    backgroundColor: theme.lightColor.profilePicBg,
    width: 40,
    height: 40,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.lightColor.settingBorderBottomColor,
    marginBottom: 15,
    overflow: 'hidden',
  },
  avatarText: {
    fontSize: 16,
    fontFamily: theme.fontFamily.PoppinsMedium,
    color: theme.lightColor.avatarTextColor,
  },
  userName: {
    fontSize: 21,
    marginBottom: 4,
    color: theme.lightColor.settingTextColor,
    fontFamily: theme.fontFamily.PoppinsBold,
  },
  userId: {
    fontSize: 12,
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
    fontWeight: '400',
  },
  countBadge: {
    backgroundColor: theme.lightColor.notificationCountBg,
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  countText: {
    color: theme.lightColor.white,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: -2,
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
    fontWeight: '400',
  },
  ProfilePic: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
