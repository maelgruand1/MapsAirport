import React from "react";
import { View, Text, Button } from "react-native";
import { useCustomAlert } from "../ShowAlert";

interface HeaderProps {
    title: string,
}

function Header({ title }: HeaderProps) {
    const { showAlert, AlertComponent } = useCustomAlert();

    return (
        <View>
            <Text> {title} </Text>
            <Button title="Show alert" onPress={() => showAlert("Yo! Ton alert custom 👌")} />

        </View>
    )
}


export default Header
