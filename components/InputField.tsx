// components/InputField.tsx
import React from "react";
import { View, Text, TextInput, StyleSheet, TextInputProps } from "react-native";

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  helperText,
  style,
  multiline,
  ...props
}) => {
  const hasError = Boolean(error);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[
          styles.input,
          multiline && { height: 100, textAlignVertical: "top" },
          hasError && styles.inputError,
          style,
        ]}
        placeholderTextColor="#aaa"
        {...props}
      />

      {helperText && !hasError && <Text style={styles.helper}>{helperText}</Text>}
      {hasError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#2c3e50", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  inputError: { borderColor: "#e74c3c" },
  helper: { marginTop: 6, fontSize: 12, color: "#7f8c8d" },
  error: { marginTop: 6, fontSize: 12, color: "#e74c3c", fontWeight: "600" },
});
