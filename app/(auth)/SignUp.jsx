import { StyleSheet, Text, View , ScrollView, Image, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import images from '../../constants/images'
import FormField from '@/components/FormField'
import CustomButton from '@/components/CustomButton'
import { Link, router } from 'expo-router'
import { createUser } from '../../lib/appwrite'
import { useGlobalContext } from "@/Context/GlobalProvider";


const SignUp = () => {
  const [form,setForm] = useState({ username: "" , email:"", password:"" })
  const { setUser, setIsLoggedIn } = useGlobalContext();
  const[isSubmitting,setIsSubmitting] = useState(false);

  const handlePress = async() => {

    console.log("Sign Up Pressed");
    if(!form.email || !form.password || !form.username) return alert("Please fill all the fields");

    setIsSubmitting(true);
    
    try {
      const result = await createUser(form.email,form.password,form.username);
      setUser(result);
      setIsLoggedIn(true);
      router.replace("/(tabs)/home");
    } catch (error) {
       Alert.alert("Error",error.message || "Something went wrong while creating account");
    }finally{
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView className="bg-primary text-white flex-1">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className='w-full px-4 my-6 justify-center items-center min-h-[85vh]'>
          <Image source={images.logo} resizeMode='contain' className='w-[115px] h-[35px]'/>
          <Text className='text-white text-2xl font-semibold mt-10'>Login To Aora</Text>
          <FormField
            placeholder='Enter your username'
            title="Username"
            value={form.username}
            handleChangeText={(e) => setForm({ ...form, username: e })}
          />

          <FormField
            placeholder='Enter your email'
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
          />
          <FormField
            placeholder='Enter your password'
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
          />

          <CustomButton title='Sign Up' onPress={handlePress} isLoading={isSubmitting}  />

          <View className='mt-6 w-full items-center justify-center flex-row gap-2'>
            <Text className='text-semibold text-gray-100'>Already have an account?</Text>
            <Link href={"/(auth)/SignIn"} className='text-yellow-300 font-bold'>SignIn</Link>
            </View>            
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignUp

