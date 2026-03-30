import React from 'react';
import DropdownList from '../DropdownList/DropdownList';
import { Text, View, TextInput } from 'react-native';
import { theme } from '../../utils/useTheme';
import { PropsTypes } from '../../types/type';
import { styles } from './style';

const CardPayment: React.FC<PropsTypes> = ({
  isTop,
  label,
  currency,
  totalAmount,
  setCurrency,
  setChangeAmount,
}) => {
  console.log('this is card payment screen  ');

  return (
    <View
      style={[
        styles.mainContainer,
        isTop ? styles.topBorder : styles.bottomBorder,
      ]}
    >
      <View style={styles.dropDownContainer}>
        <DropdownList
          currency={currency}
          setCurrency={val => setCurrency(val)}
        />
      </View>

      <View style={styles.amountWrapper}>
        <Text style={styles.payText}>{label}</Text>
        {label === 'You pay' ? (
          <TextInput
            style={styles.inputField}
            placeholder="00.00"
            placeholderTextColor={theme.lightColor.black}
            keyboardType="numeric"
            maxLength={20}
            onChangeText={setChangeAmount}
          ></TextInput>
        ) : (
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
            style={styles.amount}
          >
            {!isNaN(Number(totalAmount)) && totalAmount !== ''
              ? totalAmount
              : '00.00'}
          </Text>
        )}{' '}
      </View>
    </View>
  );
};
export default CardPayment;
