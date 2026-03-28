import { Text, View, FlatList, Image } from 'react-native';
import CrossButton from '../../components/CrossButton/CrossButton';
import MenuItem from '../../components/MenuItem/MenuItem';
import React, { useState } from 'react';
import { useAppNavigation } from '../../hooks/useAppNavigation';
import { MENU_ITEMS } from '../../utils/ConstantData';
import { styles } from './Style';
import { IMAGES } from '../../utils/Images';

const Setting = () => {
  const [notificationCount, setNotificationCount] = useState(2);
  const [image, setImage] = useState(true);

  return (
    <View style={styles.mainContainer}>
      <CrossButton />

      <View style={styles.profileArea}>
        <View style={styles.avatarCircle}>
          {image ? (
            <Image style={styles.ProfilePic} source={IMAGES.ProfilePic} />
          ) : (
            <Text style={styles.avatarText}>JB</Text>
          )}
        </View>
        <Text style={styles.userName}>John Bonham</Text>
        <Text style={styles.userId}>#182ASD</Text>
      </View>

      <FlatList
        data={MENU_ITEMS}
        renderItem={({ item }) => (
          <MenuItem
            icon={item.icon}
            label={item.label}
            count={
              item.count == 'notificationCount' ? notificationCount : undefined
            }
            badgeText={item.badgeText}
          />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default Setting;
