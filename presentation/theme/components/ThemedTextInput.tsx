import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import { StyleSheet, TextInputProps, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { useThemeColor } from '../hooks/useThemeColor';

interface Props extends TextInputProps {
    icon?: keyof typeof Ionicons.glyphMap
    rightIcon?: keyof typeof Ionicons.glyphMap
    onRightIconPress?: () => void;
}

const ThemedTextInput = ({ icon, style, rightIcon, onRightIconPress, ...props }: Props) => {
    const primaryColor = useThemeColor({}, 'primary');
    const textColor = useThemeColor({}, 'text');
    const [isActive, setIsActive] = useState(false)
    const inputRef = useRef(null)

    return (
        <View
            style={[
                {
                    ...styles.border,
                    borderColor: isActive ? primaryColor : "#ccc",
                },
                style,
            ]}
            onTouchStart={() => inputRef.current?.focus()}
        >
            {icon && <Ionicons name={icon} size={24} color={textColor} style={{ marginRight: 10 }} />}
            <TextInput
                ref={inputRef}
                placeholderTextColor="#5c5c5c"
                onFocus={() => setIsActive(true)}
                onBlur={() => setIsActive(false)}
                style={{ flex: 1, color: textColor, marginRight: 10 }}
                {...props} />
            {rightIcon && (
                <TouchableOpacity onPress={onRightIconPress}>
                    <Ionicons name={rightIcon} size={24} color={textColor} />
                </TouchableOpacity>
            )}
        </View>
    )
}

export default ThemedTextInput


const styles = StyleSheet.create({
    border: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center'
    }
})