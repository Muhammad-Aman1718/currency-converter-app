import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CURRENCY_DATA_OBJ } from '../utils/ConstantData';
import Api from '../utils/Api';

const useHome = () => {
  const insets = useSafeAreaInsets();
  const { allrates } = Api();
  const [payAmount, setPayAmount] = useState('1');
  const [getAmount, setGetAmount] = useState('2');
  const [changeAmount, setChangeAmount] = useState<string | undefined>();

  const handleSwap = () => {
    const temp = payAmount;
    setPayAmount(getAmount);
    setGetAmount(temp);
  };
  console.log('this is useHome hook');
  const payAmountLabel = CURRENCY_DATA_OBJ[payAmount].label;
  const getAmountLabel = CURRENCY_DATA_OBJ[getAmount].label;
  const taxAmount = (parseFloat(changeAmount || '00.00') * 0.05).toFixed(2);
  const exchangeAmount = parseFloat(changeAmount || '00.00') - +taxAmount;
  const result = (
    (exchangeAmount / allrates[payAmountLabel]) *
    allrates[getAmountLabel]
  ).toFixed(2);

  return {
    insets,
    result,
    payAmountLabel,
    getAmountLabel,
    taxAmount,
    allrates,
    payAmount,
    setPayAmount,
    getAmount,
    setGetAmount,
    changeAmount,
    setChangeAmount,
    handleSwap,
  };
};

export default useHome;
