import React from 'react';
import { TextInput, View } from 'react-native';

import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
    pass: string,
}

export function BatTextInput(props: BatTextInputProps) {
  return (
   
        <TextInput
            style={styles.inputer}
            placeholder='pass'
            value={props.pass}
            editable={true}
        >

        </TextInput>
    
  );
}