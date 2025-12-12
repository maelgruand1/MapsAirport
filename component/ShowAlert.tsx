// useCustomAlert.tsx
import React, { useState } from "react";
import { Modal, View, Text, TouchableOpacity } from "react-native";

export function useCustomAlert() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  const showAlert = (msg: string) => {
    setMessage(msg);
    setVisible(true);
  };

  const hideAlert = () => {
    setVisible(false);
  };

  const AlertComponent = () => (
    <Modal transparent visible={visible} animationType="fade">
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      >
        <View
          style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 12,
            width: "80%",
          }}
        >
          <Text style={{ fontSize: 18, marginBottom: 20 }}>{message}</Text>

          <TouchableOpacity
            onPress={hideAlert}
            style={{
              backgroundColor: "#007bff",
              padding: 12,
              borderRadius: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return { showAlert, AlertComponent };
}
