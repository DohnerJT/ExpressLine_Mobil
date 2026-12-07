import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import LoginModal from "./componets/login";
import OppWizardModal from "./componets/oppWizardModal";


// External Styles
import { struct } from "./styles/struct";

// TODO: Start Opp Selection
//    *Get List of Launchecd Operations
//    *Presetn List Of launched Operations
//    *Request to Join Operation
// TODO Set Opp Role
// TODO Set Opp Group

export default function Index() {

  const [socket, setSocket] = useState(null);
  const [status, setStatus] = useState("Disconnected");

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const [logedIn, setLoggedIn] = useState(false);
  const [loginVisible, setLoginVisible] = useState(true); //If not logedin modal is visable
  const [loginError, setLoginError] = useState("");

  const [OppWizardVisible, setOppWizardVisible] = useState(false); //If logedin modal is visable
  const [oppState, setOppState] = useState(""); //Current State of the Operation Wizard
  const [oppData, setOppData] = useState({}); //Data for the Operation Wizard

  const [userData, setUserData] = useState({
    logedIn: true,
    ready: false,
    empNum: "",
    ope: null,
    opeGroup: null,
    uName: ""
  });


  const [uBarVisable, setUBarVisible] = useState(true); //If logedin user bar is visable

  let IP = "192.168.224.151";
  let port = "8080";

  // WebSocket Connection Setup and handaling
  useEffect(() => { const ws = new WebSocket(`ws://${IP}:${port}`);
    // conection made
    ws.onopen = () => {
      setStatus("Connected");
      console.log("WebSocket connection established.");

    };

    // Bessage Incoming from server side
    ws.onmessage = (event) => {
      const receivedMessage = event.data;
      let msg = JSON.parse(receivedMessage);
      console.log("Message Received: \n\t" + msg);

      switch (msg.action) {
        // Login Handaling
        case "login":
          // New User Loged In
          if(msg.data.action == "login_success") {
            setUserData({
              logedIn: true,
              ready: false,
              empNum: msg.data.user.EmpNum,
              ope: msg.data.user.ope,
              opeGroup: msg.data.user.opeGroup,
              uName: msg.data.user.uName
            });

            // Hide Login Modal and set user data
            setLoginVisible(false);
            // Show User Bar
            setUBarVisible(true);                
          }

          // Login Error
          else if(msg.data.action == "error") {
            console.log("Login error:", msg.data.err_msg);
            setLoginError(msg.data.err_msg);
          }
          break;

        //Opperation Setting
        case "opp":
          if(msg.data.action == "error") {}
          else{
            OppWizardHandler(msg.data.action, msg.data);
          }
        break;
      }

      
     
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onclose = (event) => {
      setStatus("Disconnected");
      console.log("WebSocket connection closed.");
    };

    setSocket(ws);

    return () => {
      ws.close();
    };

  }, []);

   // Login and operation handaling
    useEffect(() => {
      if (userData.logedIn == true && userData.ready == false) {
        // User is not part of an operation, show the operation Wizard selection modal
        setOppWizardVisible(true);
        sendMessage("getOpp", { action: "get_opp" });
      }
    },[userData]);

 


    //Send messages to server side
  function sendMessage(action, data) {
   
    const msgJSON = {
      action: action,
      data: data
    }

    let msg = JSON.stringify(msgJSON);
    console.log("Message Prepared: \n\t" + msg);

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(msg);
    }
  }

  // Opp Wizard incoming message Handaling
  function OppWizardHandler(action, data) {

    switch (action) {

      case "opp_list":
        // Handle the list of launched operations received from the server
        console.log("Received list of launched operations:", data);
        setOppData(data);
        setOppState("Active Operations");
        break;
      case "opp_set":
        // Acnoledges that opperation has been set, request list of roles for set opp
        console.log("Received operation setting:", data);
        sendMessage("getOpp", { action: "get_roles", oppCode: data.opeCode });
        break;
      case "role_list":
        // Handle the list of roles received from the server
        console.log("Received list of roles:", data);
        break;
      case "group_list":
        // Handle the list of groups received from the server
        console.log("Received list of groups:", data);
        break;
    }
  }


  return (
     // Main Body Container
    <View style={struct.mainContainer}>
      
      {/* Main Body Header */}
      <View style = {struct.mainHeader}>
        <View style={struct.mainHeaderContaner}>

          {/* Logo Container */}
          <View style={struct.mainHeaderLogo}>
            <Text style={[struct.mainHeaderLogoText, { color: "#CCCCCC" }]}>
              Express
              </Text>
            <Text style={[struct.mainHeaderLogoText, { color:"#FF6200"}]}>
              Line
              </Text>
          {/* Spacer Element with no Contents */}
          </View>
          <View style={struct.mainHeaderSpacer}></View>

          {/* Time Block */}
          <View style={struct.mainHeaderTimeBlock}>
            <Text style ={struct.mainHeaderTimeText}>12:00 Z</Text>
            <Text style ={struct.mainHeaderTimeText}>12:00 L</Text>
          </View>


        </View>
      </View>

      {/* User Bar */}
      {uBarVisable && (
        <View style={struct.userBar}>
          <View style={struct.userBarOpe}>
            <Text style={struct.userBarOpeName}>{userData.ope}</Text>
            <Text style={struct.userBarOpeGroup}>{userData.opeGroup}</Text>
          </View>

          <View style={struct.userBarSpacer}></View>

          <View style={struct.userBarUser}>
            <Text style={struct.userBarUserUName}>{userData.uName}</Text>
            <Text style={struct.userBarUserENum}>({userData.empNum})</Text>
          </View>
        </View>
      )}

      {/* Main Body Content */}
      <View style={struct.contentBody}>
          
       

      </View>
      
      {/* Main Body Footer */}
      <View style={struct.mainFooter}></View>

      {loginVisible && (
        <LoginModal 
          visible={loginVisible}
          tryLogin={sendMessage}
          serverError={loginError} />)}

      {OppWizardVisible && (
        <OppWizardModal 
          visible={OppWizardVisible}
          tryJoin={sendMessage}
          // oppState={oppState}
          oppState={"Active Operations"}
          oppData={oppData}

           />)}
    </View>
  );
}

