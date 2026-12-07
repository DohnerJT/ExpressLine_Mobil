import { StyleSheet } from 'react-native';

export const loginStyle = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    padding: 20,
    borderRadius: 10,
    height: "100%",
    width: "100%",
  },
//   Login Contaner And its Components
    LoginContainer: {
        alignItems: "center",
        height: 400,
        width: 300,
        backgroundColor: "#CCCCCC",
        borderRadius: 10,
    },
    loginHeader: {
        marginTop: 20,
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20,
    },
    // Login Fields and there Components
    loginField: {
        width: "80%",
        marginBottom: 20,
    },
    loginLabel: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
    },
    loginInput: {
        height: 40,
        borderColor: "black",
        backgroundColor: "white",
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
    },//End Of Login Fields*******

    //Login Error Field and there Components
    loginErrField: {
        width: "80%",
        marginBottom: 20,
    },
    loginErrText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "red",
    }, //End Of Login Error Fields*******

    //Login Button and its Components
    loginButton: {
        width: "60%",
        height: 45,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        borderColor: "black",
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
    }, 
    //End Of Login Button******
    loginButtonText: {
        fontSize: 16,
        fontWeight: "bold",
    },
});