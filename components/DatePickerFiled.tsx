// components/DatePickerField.tsx
import React, { useState } from "react";
import { Platform, View, Pressable } from "react-native";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { InputField } from "./InputField";

type Mode = "date" | "time";

interface DatePickerFieldProps {
  label: string;
  value?: string;                // texto mostrado (ej. "2025-07" o "2023")
  onChangeText: (v: string) => void;
  format: (d: Date) => string;   // formatYYYYMM / formatYYYY
  initialDate?: Date;
  minimumDate?: Date;
  maximumDate?: Date;
  placeholder?: string;
  display?: "default" | "spinner" | "inline" | "calendar";
  mode?: Mode;
}

export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  value,
  onChangeText,
  format,
  initialDate,
  minimumDate,
  maximumDate,
  placeholder,
  display = Platform.OS === "ios" ? "spinner" : "default",
  mode = "date",
}) => {
  const [show, setShow] = useState(false);
  const [temp, setTemp] = useState<Date>(initialDate || new Date());

  const onChange = (_: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === "android") setShow(false);
    if (selected) {
      setTemp(selected);
      onChangeText(format(selected));
    }
  };

  return (
    <View>
      {/* Hacemos todo el campo “clickeable” via Pressable */}
      <Pressable onPress={() => setShow(true)}>
        {/* Bloqueamos interacción del TextInput para que no aparezca teclado */}
        <View pointerEvents="none">
          <InputField
            label={label}
            value={value}
            placeholder={placeholder}
            editable={false}
            selectTextOnFocus={false}
            caretHidden
          />
        </View>
      </Pressable>

      {show && (
        <DateTimePicker
          value={temp}
          mode={mode}
          display={display}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={onChange}
          // en iOS dejaremos visible hasta que el usuario cambie o cierre
          // en Android se cierra automáticamente al seleccionar
        />
      )}
    </View>
  );
};