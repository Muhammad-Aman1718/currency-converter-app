import { StyleSheet } from "react-native";
import { theme } from "../../utils/useTheme";

export const styles = StyleSheet.create({
  customButtonContainer: {
    top: -40,
    justifyContent: 'center',
    alignItems: 'center',
    // ...Platform.select({
    //   ios: {
    //     shadowColor: '#000',
    //     shadowOffset: { width: 0, height: 4 },
    //     shadowOpacity: 0.3,
    //     shadowRadius: 4,
    //   },
    //   android: {
    //     elevation: 8,
    //   },
    // }),
  },
  customButton: {
    width: 75,
    height: 75,
    borderRadius: 50,
    backgroundColor: theme.lightColor.customButtonBg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 8,
    borderColor: theme.lightColor.white,
  },
});

