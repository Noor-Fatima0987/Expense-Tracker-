import { View, Text, TextInput, StyleSheet } from "react-native";


export default function Input({ label, textInputConfig , style}) {

    return (
        <View style={[styles.inputContainer, style]}>
            <Text style={styles.label}>{label}</Text>
            <TextInput style={[styles.input, textInputConfig.multiline && styles.inputMultiline]} {...textInputConfig} />
        </View>

    )
}


const styles = StyleSheet.create({ 
 inputContainer: {
marginHorizontal: 4,
marginVertical: 8,


 },
 label: {
    fontSize: 12,
    color: "#FFFFFF",
    marginBottom: 4,
 },
 input:{
    backgroundColor:'#c6affc',
    color: '#2d0689',
    borderRadius: 6,
    padding: 6,
    fontSize: 18,
 },
 inputMultiline: {
    minHeight: 100,
    textAlignVertical: "top",
 }
})