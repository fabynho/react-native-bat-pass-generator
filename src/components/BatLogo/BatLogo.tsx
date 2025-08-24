import React from 'react';
import { Image, Text, View } from 'react-native';

import { styles } from './BatLogoStyles';
import BatLogoImg from '../../../assets/bat-logo2.png';

export function BatLogo() {
  return (
    <>
        <Text style={styles.title}>
            BAT PASS GENERATOR
        </Text>
        <Image 
            source={BatLogoImg}
            style={{
                resizeMode:'contain',
                height: 180
            }}
            />
    </>
  );
}