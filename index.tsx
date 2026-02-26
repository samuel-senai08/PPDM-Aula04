import { Button, Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image style={styles.foto}
        source={{uri: "https://love.doghero.com.br/wp-content/uploads/2018/03/shutterstock_203453326-e1541429203101.jpg"}}
      />
      <Text style={styles.texto}>
       Haven Bonifacio Rodrigues
        </Text>

        <Button
        title="Clique aqui"
        onPress={() =>  {
          alert("Olá Reven!!");
        }}
        />
        
    </View>
  );
}
const styles = StyleSheet.create({
  container:  {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgb(204, 255, 0)",

    borderWidth: 10,
    borderColor: "green",
    borderRadius: 30},


    foto: {
      width: 200,
      height: 200,
      resizeMode: "contain",
    },
    texto: {
        color: "blue",


    }
      
    





      

    }

);

