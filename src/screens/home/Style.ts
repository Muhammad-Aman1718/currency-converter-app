import { StyleSheet } from 'react-native';
import { theme } from '../../utils/useTheme';

export const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: theme.lightColor.white },
  content: { paddingHorizontal: 20, paddingTop: 20 },
  rateWrapper: { alignItems: 'flex-end', marginBottom: 15 },
  usdRateBadge: {
    backgroundColor: theme.lightColor.usdRateBadgeBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  usdRateText: {
    color: theme.lightColor.usdRateTextColor,
    fontSize: 12,
    // fontWeight: '600',
    fontFamily: theme.fontFamily.PoppinsSemiBold,
  },
  cardWrapper: {
    borderRadius: 24,
    backgroundColor: theme.lightColor.secondary,
    marginBottom: 25,
    zIndex: 1,
    position: 'relative',
    overflow: 'visible',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 20,
  },
  infoLabel: {
    color: theme.lightColor.black,
    fontSize: 13,
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
  },
  infoValue: {
    color: theme.lightColor.feesTextColor,
    fontSize: 16,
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
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: theme.lightColor.feesTextColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  savingsWrapper: { paddingHorizontal: 4 },
  savingsText: {
    color: theme.lightColor.green,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Poppins-Regular',
  },
});
