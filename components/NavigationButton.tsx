// components/NavigationButton.tsx

import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";

interface NavigationButtonProps {
    title: string;
    onPress: () => void;
    variant?: "primary" | "secondary";
    style?: ViewStyle;
}

export const NavigationButton: React.FC<NavigationButtonProps> = ({
    title,
    onPress,
    variant = "primary",
    style,
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.button,
                variant === "secondary" ? styles.secondary : styles.primary,
                style,
            ]}
        >
            <Text
                style={[
                    styles.buttonText,
                    variant === "secondary" && styles.secondaryText,
                ]}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },
    primary: {
        backgroundColor: "#3498db",
    },
    secondary: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#3498db",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    secondaryText: {
        color: "#3498db",
    },
});
