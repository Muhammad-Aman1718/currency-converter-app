import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';

const Api = () => {
  const [allrates, setAllRates] = useState<Record<string, number>>({});

  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        console.log(
          'fetchExchangeRate btn was clicked  =================================> ',
        );
        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/8c7fad5168527e2215a3c25d/latest/USD`,
        );
        console.log("this is ------------------")
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        console.log('this is reponse', response);
        const json = await response.json();
        if (json.result === 'success') {
          console.log('this is conversion_rates ,  ', json.conversion_rates);
          setAllRates(json.conversion_rates);
        }
      } catch (error) {
        console.error('Data is not fetched due to some error:', error);
      }
    };
    fetchExchangeRate();
  }, []);

  return {
    allrates,
    setAllRates,
  };
};

export default Api;

const styles = StyleSheet.create({});
