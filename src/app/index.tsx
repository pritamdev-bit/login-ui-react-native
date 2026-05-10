import { useState } from "react";
import { Text, View, StyleSheet, Image, TextInput, Button, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("@/assets/images/logo.png")}
        style={{
          width: 100,
          height: 100
        }}
      />
      <Text style={styles.heading}>
        Sign In
      </Text>
      <Text style={styles.subheading}>
        Let's experience the joy of telecare AI.
      </Text>
      <Text style={styles.label}>Email Address</Text>
      <View style={styles.inputBox}>
        <Image
          style={{
            width: 20,
            height: 20
          }}
          source={require("@/assets/images/message.png")}
        />
        <TextInput
          placeholder="Enter your email..."
          placeholderTextColor={"#717471"}
          value={email}
          onChangeText={setEmail}
          style={styles.textInput}

        />
      </View>
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputBox1}>
        <View style={{
          flexDirection: "row",
          alignItems: "center"
        }}>
          <Image
            style={{
              width: 20,
              height: 20
            }}
            source={require("@/assets/images/lock-keyhole.png")}
          />
          <TextInput
            placeholder="Enter your password..."
            placeholderTextColor={"#717471"}
            secureTextEntry={true}
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
            style={styles.textInput}

          />
        </View>
        <Image
          style={{
            width: 20,
            height: 20,
            opacity: 0.5
          }}
          source={require("@/assets/images/eye-off.png")}
        />
      </View>

      <Pressable style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: "100%",
        elevation: 2,
        backgroundColor: "#85CC17",
        borderRadius: 15,
        padding: 15,
        marginTop: 20
      }}>
        <Text style={[styles.textInput, {color: "#fff"}]}>Sign In</Text>
        <Image 
          style={{
            width: 20,
            height: 20,
          }}
          source={require("@/assets/images/move-right.png")}
        />
      </Pressable>

      <Image
        style={{
          marginTop: 20
        }} 
        source={require("@/assets/images/social_icons.png")}
      />

      <View>
        <Text style={{
          marginTop: 20,
          fontWeight: "bold",
          fontSize: 16,
          marginBottom: 10
        }}>Don't have an account? <Text style={{color: "#85CC17", textDecorationLine: "underline"}}>Sign Up</Text></Text>
      </View>
      <Text style={{color: "#85CC17", textDecorationLine: "underline", fontSize: 16}}>Forgot your password?</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F6F6F6",
    padding: 30
  },
  heading: {
    fontWeight: "bold",
    fontSize: 40,
    marginTop: 20
  },
  subheading: {
    fontSize: 18,
    color: "#717471"
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    width: "100%",
    elevation: 2,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10
  },
  inputBox1: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    elevation: 2,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10
  },
  label: {
    alignSelf: "flex-start",
    marginTop: 30,
    marginBottom: 5,
    fontSize: 18,
    fontWeight: "bold"
  },
  textInput: {
    fontWeight: "bold",
    fontSize: 18,

  }
});
