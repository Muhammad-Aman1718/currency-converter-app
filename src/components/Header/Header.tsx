import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import SvgIcon from '../../assets/svgs/SvgIcon';
import { xmls } from '../../utils/xmls';
import { useNavigation } from '@react-navigation/native';
// import { useAppNavigation } from '../hooks/useAppNavigation';
import type { RootStackParamList } from '../../types/type';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../../utils/useTheme';
import { styles } from './style';

const Header = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={styles.headerContainer}>
      <View style={styles.logoWrapper}>
        <SvgIcon xmlPath={xmls.LogoIcon} />
        <View style={{ marginLeft: 8 }}>
          <SvgIcon xmlPath={xmls.LogoTextIcon} />
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.profileCircle}
        onPress={() => navigation.navigate('Setting')}
      >
        <Text style={styles.profileText}>KN</Text>
        <View style={styles.notificationBadge} />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
