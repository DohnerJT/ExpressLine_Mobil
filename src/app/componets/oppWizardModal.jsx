import { FlatList, Modal, Pressable, Text, View } from "react-native";

import { oppWizardStyle } from "../styles/oppWizard_style";


export default function OppWizardModal({ visible, tryJoin, oppState, oppData = {} }) {

    const testData = [
        {opeName: "Operation 1", opeCode: "op1"},
        {opeName: "Operation 2", opeCode: "op2"},
        {opeName: "Operation 3", opeCode: "op3"},
        {opeName: "Operation 4", opeCode: "op4"},
    ]


    // useEffect(() => {

    // }, [oppState]);

    function ListItem({ item }) {
        let action
        switch (oppState) {
            case "Active Operations":
                action = "set_ope"
                break;
            case "Operation Role":
                action = "set_role"
                break;
            case "Operation Group":
                action = "set_group"
                break;
        }

        return (
        <Pressable
        style={oppWizardStyle.itemListItem}
        onPress={() => prepMsg(action, item.opeCode)}>
            <Text  style={oppWizardStyle.itemListItemText}>{item.opeName}</Text>
        </Pressable>
        )
    }

    function prepMsg(action, data) {
        let msgData = {
            action: action,
            data: data
        }
        console.log("Opp Wizard Modal: " + JSON.stringify(msgData));
    }

    return(
<Modal 
    visible = {visible}
    animationType="slide"
    transparent={true}>

    <View style = {oppWizardStyle.wizzardContainer}>

        <View style = {oppWizardStyle.wizWindow}>
            <Text style = {oppWizardStyle.wizWindowHeding}>{oppState}</Text>
            <View style = {oppWizardStyle.itemListContainer}>
                <FlatList
                    data={testData}
                    renderItem={ListItem}
                    contentContainerStyle={oppWizardStyle.itemList}
                />
            </View>
        </View>

    </View>

</Modal>
    )
}