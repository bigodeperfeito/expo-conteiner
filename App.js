import React from "react";
import { ScrollView } from "react-native"
import Titulo from "./componentes/Titulo";
import Saudacao from "./componentes/Saudacao";

export default function App (){
  return(
    <scrollView style={{ padding:20}}>
      <Titulo />
      <Saudacao nome="Bigode"/>


    </scrollView>

  )
}