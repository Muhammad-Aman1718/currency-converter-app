import React, { useState } from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { CURRENCY_DATA, CURRENCY_DATA_OBJ } from '../../utils/ConstantData';
import { PropsTypes } from '../../types/type';
import RenderDropdownItem from '../RenderDropdownItem/RenderDropdownItem';
import { styles } from './style';

const DropdownList: React.FC<PropsTypes> = ({ currency, setCurrency }) => {
  console.log('this is dropDown Component');
  return (
    <View style={styles.dropDownContainer}>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        containerStyle={styles.listContainer}
        data={CURRENCY_DATA}
        labelField="label"
        valueField="value"
        autoScroll={false}
        value={currency}
        onChange={item => {
          console.log('this is item value   : ', item.value);
          setCurrency(item.value);
        }}
        search
        renderItem={RenderDropdownItem}
        maxHeight={200}
        searchField="name"
        searchPlaceholder="Search..."
        renderLeftIcon={() => (
          <Text style={{ fontSize: 17, marginRight: 4 }}>
            {CURRENCY_DATA_OBJ[currency].flag}
          </Text>
        )}
      />
    </View>
  );
};

export default DropdownList;
