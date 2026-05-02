import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [text, setText] = useState("");
  const [submit, setSubmit] = useState([]);

  const handleSubmit = () => {
    if (text.trim() === "") return;

    setSubmit([...submit, text]);
    setText("");
    Alert.alert("New ID added successfully !");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder="Enter ID..."
            keyboardType="numeric"
            value={text}
            onChangeText={(value) => setText(value)}
          />

          <Pressable style={styles.btn} onPress={handleSubmit}>
            <Text>Add</Text>
          </Pressable>

          <Text style={styles.title}>List ID :</Text>
          <View style={styles.list}>
            {submit.map((id, index) => (
              <Text key={index} style={styles.result}>
                ID {index + 1} : {id}
              </Text>
            ))}
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#215524",
    alignItems: "center",
    gap: 25,
    paddingTop: 30,
  },

  input: {
    backgroundColor: "#fff",
    width: "70%",
    padding: 10,
    borderRadius: 10,
  },

  btn: {
    backgroundColor: "#55d42e",
    paddingVertical: 12,
    paddingInline: 16,
    borderRadius: 6,
  },

  list: {
    width: "90%",
    alignItems: "flex-start",
    gap: 25,
  },

  title: {
    fontSize: 20,
    fontWeight: 500,
    color: "#ffcdcd",
  },

  result: {
    fontSize: 17,
    color: "#fff",
  },
});
