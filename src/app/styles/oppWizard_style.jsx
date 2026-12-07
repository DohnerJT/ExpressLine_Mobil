import { StyleSheet } from "react-native";

export const oppWizardStyle = StyleSheet.create({
    modal:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    wizzardContainer:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.75)",

        height: "100%",
        width: "100%",

    },
    wizWindow:{
        alineItems: "center",
        height: 400,
        width: 300,
        backgroundColor: "#CCCCCC",
        borderRadius: 10,
    },
    wizWindowHeding:{
        marginTop: 20,
        marginLeft: 20,
        fontSize: 20,
        fontWeight: "bold",
    },
    // Item list for selection
    itemListContainer:{
       
        // justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: 300,
        
        // backgroundColor: "pink"
    },
    itemList:{
        marginTop: 20,
        width: 250,
        height: 280,
        backgroundColor: "#FFFFFF",
    },
    itemListItem:{
        width: "100%",
        height: 30,
        borderWidth: 1,
        marginBottom: 5,
    },
    itemListItemText:{
        fontSize: 18,
    }
})