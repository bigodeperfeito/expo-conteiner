import React from "react";
import { ScrollView } from "react-native"
import Titulo from "./componentes/Titulo";
import Saudacao from "./componentes/Saudacao";
import FotoPerfil from './componentes/Fotoperfil';
import CartaoUsuario from "./componentes/CartaoUsuario";

export default function App (){
  return<ScrollView>
    <Titulo /> 
    <Saudacao nome='Bigode'/>
    <FotoPerfil />

    <CartaoUsuario 
    nome='Gustavo'
    descricao='Programador Mobile'
    img= 'perfil00'
    />

    <CartaoUsuario 
    nome='Marinha'
    descricao='Departemento de TI'
    img= 'perfil02'
    />


     <CartaoUsuario 
    nome='Plk'
    descricao='front-end'
    img= 'perfil01'
    />


    <CartaoUsuario
    nome='Marinho'
    descricao='Ciencias da Computação'
    img= 'perfil03'
    />

    <CartaoUsuario
    nome='Stipp'
    descricao='Banco de Dados'
    img= 'perfil04'
    />

    <CartaoUsuario 
    nome='Vinicius'
    descricao='Engenharia da Computação'
    img= 'perfil05'
    />





      


      </ScrollView>

  
}