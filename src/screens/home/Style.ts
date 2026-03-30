import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from '../../utils/Responsive';

export const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: theme.lightColor.primary },
  content: {
    paddingHorizontal: horizontalScale(20),
    paddingTop: verticalScale(20),
  },
  rateWrapper: { alignItems: 'flex-end', marginBottom: 15 },
  usdRateBadge: {
    backgroundColor: theme.lightColor.usdRateBadgeBg,
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  usdRateText: {
    color: theme.lightColor.usdRateTextColor,
    fontSize: moderateScale(12),
    fontFamily: theme.fontFamily.PoppinsSemiBold,
  },
  cardWrapper: {
    borderRadius: moderateScale(24),
    backgroundColor: theme.lightColor.secondary,
    marginBottom: verticalScale(25),
    zIndex: 1,
    position: 'relative',
    overflow: 'visible',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(4),
    marginBottom: verticalScale(20),
  },
  infoLabel: {
    color: theme.lightColor.black,
    fontSize: moderateScale(13),
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
  },
  infoValue: {
    color: theme.lightColor.feesTextColor,
    fontSize: moderateScale(16),
    lineHeight: 22,
    fontFamily: 'Poppins-SemiBold',
  },

  downArrowContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],

    zIndex: 10,
  },

  arrowCircle: {
    width: horizontalScale(32),
    height: verticalScale(32),
    borderRadius: moderateScale(20),
    backgroundColor: theme.lightColor.feesTextColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  savingsWrapper: { paddingHorizontal: 4 },
  savingsText: {
    color: theme.lightColor.green,
    fontSize: moderateScale(14),
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
  },
});
