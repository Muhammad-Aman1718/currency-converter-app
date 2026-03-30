import React from 'react';
import { xmls } from '../utils/xmls';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Platform,
  useWindowDimensions,
} from 'react-native';
import Home from '../screens/home/Index';
import Withdraw from '../screens/Withdraw';
import Lists from '../screens/Lists';
import Users from '../screens/Users';
import SvgIcon from '../assets/svgs/SvgIcon';
import Conversion from '../screens/Conversion';
import CustomTabBarButton from '../components/CustomTabBarButton/CustomTabBarButton';
import { Screenstypes } from '../types/type';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FILL_ICONS, ICONS } from '../utils/ConstantData';
import { theme } from '../utils/useTheme';
import { moderateScale } from '../utils/Responsive';

const BottomNavigation = () => {
  const Tab = createBottomTabNavigator();
  const { width, height } = useWindowDimensions();

  return (
    <View
      style={{
        width,
        height,
      }}
    >
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabBarStyle,
          animation: 'none',
          tabBarLabel: () => null,
          tabBarIconStyle: {
            flex: 1,
          },
          tabBarIcon: ({ focused }) => {
            return (
              <SvgIcon
                xmlPath={
                  focused
                    ? FILL_ICONS[route.name as keyof Screenstypes]
                    : ICONS[route.name as keyof Screenstypes]
                }
                // color={
                //   focused
                //     ? theme.lightColor.iconActiveColor
                //     : theme.lightColor.iconInActiveColor
                // }
              />
            );
          },
        })}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Withdraw" component={Withdraw} />

        <Tab.Screen
          name="Conversion"
          component={Conversion}
          options={{
            tabBarLabel: 'Conversion',
            tabBarIconStyle: {
              flex: 0,
            },
            tabBarLabelStyle: {
              color: theme.lightColor.settingTextColor,
              fontSize: moderateScale(8),
              top: -5,
              fontFamily: theme.fontFamily.PoppinsMedium,
            },
            tabBarButton: props => <CustomTabBarButton {...props} />,
          }}
        />

        <Tab.Screen name="Users" component={Users} />
        <Tab.Screen name="Lists" component={Lists} />
      </Tab.Navigator>
    </View>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({
  tabBarStyle: {
    height: 88,
    backgroundColor: theme.lightColor.secondary,
  },
});
