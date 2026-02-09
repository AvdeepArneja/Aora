import { StyleSheet, Text, TextInput, View,TouchableOpacity,Image } from 'react-native'
import React, { useState } from 'react'
import icons from '../constants/icons'

type props ={
    title: string,
    value:string,
    handleChangeText: (text: string) => void,
    placeholder: string
}


const FormField = ({title,value,handleChangeText,placeholder} : props) => {

    const [showPassword,setShowPassword] = useState(false);
  return (
    <View className='space-y-2 mt-5'>
      <Text className='text-base text-gray-100 font-pmedium' > {title} </Text>
      <View className="w-96 h-20 rounded-md bg-black-100 flex-row">
        <TextInput secureTextEntry={ title === "Password" && !showPassword} value={value} placeholder={placeholder} onChangeText={handleChangeText} className='w-full h-full px-3 text-base focus:border-secondary-200 rounded-2xl font-semibold flex-1 text-white font-pregular'/>
           {title=== "Password" && (
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="absolute right-3 top-7">
               <Image className='w-5 h-5' resizeMode='contain' source={showPassword ? icons.eye : icons.eyeHide} />
            </TouchableOpacity>
           )}
      </View>
    </View>
  )
}

export default FormField

const styles = StyleSheet.create({})