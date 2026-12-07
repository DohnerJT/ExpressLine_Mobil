import { useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";

import { loginStyle } from "../styles/login_style";

export default function LoginModal({ visible, tryLogin, serverError = "" }) {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [errorText, setError] = useState("");

    useEffect(() => {
        setError(serverError);
        console.log("Login Modal Error: " + serverError);
    }, [serverError]);

    function prepareLogin() {
        if(!userName || !password) {
            setError("Please enter both username and password.");
        } else {
            setError("");
            let data = {
                action: "logon",
                user:{
                    username: userName,
                    password: password
                }       
            }

            tryLogin("login", data);
        }
    }

    return(

        <Modal 
            visible = {visible} 
            animationType="slide" 
            transparent={true}>

            <View style = {loginStyle.modal}>
                <View style = {loginStyle.modalContent}>
                    <View style = {loginStyle.LoginContainer}>

                        {/* Login Header */}
                        <Text style = {loginStyle.loginHeader}>Login</Text>

                        {/* User Name Input Box */}
                        <View style = {loginStyle.loginField}>

                            <Text style = {loginStyle.loginLabel}>User Name</Text>

                            <TextInput
                            style = {loginStyle.loginInput}
                            placeholder="Username"
                            value={userName}
                            onChangeText={setUserName}/>

                        </View>

                        {/* Password Input Box */}
                        <View style = {loginStyle.loginField}>
                            <Text style = {loginStyle.loginLabel}>Password</Text>

                            <TextInput
                            style = {loginStyle.loginInput}
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}/>
                        </View>

                        {/* Login Error Field */}
                        <View style = {loginStyle.loginErrField}>
                            <Text style = {loginStyle.loginErrText}>
                                {errorText}
                            </Text>
                        </View>

                        <Pressable
                            style = {loginStyle.loginButton}
                            onPress={prepareLogin}>
                            <Text style = {loginStyle.loginButtonText}>Login</Text>
                        </Pressable>

                    </View>
                </View>
            </View>
        </Modal>
    )
}