import react from "react";
import { Image } from "react-native";

export default function FotoPerfil({url}){
    return(
        <Image
            source={{url:url}}
            style={{width:100,height:100, borderRadius:50, marginBottom}}
        />
    );
}