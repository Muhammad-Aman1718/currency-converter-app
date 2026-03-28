import React, { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header/Header';
import SvgIcon from '../../assets/svgs/SvgIcon';
import CardPayment from '../../components/cardPayment/CardPayment';
import useHome from '../../hooks/useHome';
import { Text, View, TouchableOpacity } from 'react-native';
import { xmls } from '../../utils/xmls';
import { styles } from './Style';
import { theme } from '../../utils/useTheme';

const Home = () => {
  const {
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
  } = useHome();

  return (
    <View style={[styles.mainContainer, { paddingTop: insets.top }]}>
      <Header />
      <View style={styles.content}>
        <View style={styles.rateWrapper}>
          <View style={styles.usdRateBadge}>
            <Text style={styles.usdRateText}>
              1 USD = {allrates[payAmountLabel]} {payAmountLabel}
            </Text>
          </View>
        </View>
        <Text> </Text>
        <View style={[styles.cardWrapper]}>
          <CardPayment
            isTop={true}
            label="You pay"
            currency={payAmount}
            setCurrency={setPayAmount}
            setChangeAmount={val => setChangeAmount(val)}
          />

          <TouchableOpacity
            style={[styles.downArrowContainer]}
            onPress={handleSwap}
            activeOpacity={0.8}
          >
            <View style={styles.arrowCircle}>
              <SvgIcon xmlPath={xmls.DownArrowIcon} />
            </View>
          </TouchableOpacity>

          <CardPayment
            isTop={false}
            label="You get"
            currency={getAmount}
            setCurrency={setGetAmount}
            totalAmount={result}
          />
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fees</Text>
          <Text style={styles.infoValue}>
            {+taxAmount || '0.00'} {payAmountLabel}
          </Text>
        </View>

        <View style={styles.savingsWrapper}>
          <Text style={styles.savingsText}>
            <Text
              style={{
                fontWeight: '700',
                color: theme.lightColor.green,
                fontFamily: 'Poppins-Regular',
              }}
            >
              70 {getAmountLabel} saved
            </Text>{' '}
            instead of exchanging with your bank
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Home;
