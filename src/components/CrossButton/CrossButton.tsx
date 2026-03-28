import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import SvgIcon from '../../assets/svgs/SvgIcon';
import { useNavigation } from '@react-navigation/native';
import { xmls } from '../../utils/xmls';
import { theme } from '../../utils/useTheme';
import { styles } from './style';

const CrossButton = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
      >
        <SvgIcon xmlPath={xmls.CrossIcon} />
      </TouchableOpacity>
    </View>
  );
};

export default CrossButton;
