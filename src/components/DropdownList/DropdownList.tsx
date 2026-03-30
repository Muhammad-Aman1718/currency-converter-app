import React from 'react';
import RenderDropdownItem from '../RenderDropdownItem/RenderDropdownItem';
import { View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { CURRENCY_DATA, CURRENCY_DATA_OBJ } from '../../utils/ConstantData';
import { PropsTypes } from '../../types/type';
import { styles } from './style';
import { horizontalScale, moderateScale } from '../../utils/Responsive';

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
          setCurrency(item.value);
        }}
        search
        renderItem={RenderDropdownItem}
        maxHeight={200}
        searchField="name"
        searchPlaceholder="Search..."
        renderLeftIcon={() => (
          <Text
            style={{
              fontSize: moderateScale(17),
              marginRight: horizontalScale(4),
            }}
          >
            {CURRENCY_DATA_OBJ[currency].flag}
          </Text>
        )}
      />
    </View>
  );
};

export default DropdownList;
