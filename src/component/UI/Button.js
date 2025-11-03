import { Pressable, View, Text , StyleSheet } from "react-native";



export default function Button({children, onPress, mode, style}){
    return(
        <View style={style}>
            <Pressable onPress={onPress} style={({pressed}) => pressed && styles.pressed}>
            <View style={[styles.button, mode === 'flat' && styles.flat, style]}>
                <Text style={[styles.buttonText, mode === 'flat' && styles.flatText]}>
                    {children}
                </Text>
            </View>
        </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    button:{
        borderRadius: 4,
        padding: 8,
        backgroundColor: 'yellow',
    },
    flat:{
        backgroundColor: 'transparent',
    }, 
    buttonText:{
        color: 'white',
        textAlign: 'center'
    },
    flatText:{
        color:'white',
    },
    pressed:{
        opacity: 0.75,
        backgroundColor:'#c6affc',
        borderRadius: 4
    },
}) 