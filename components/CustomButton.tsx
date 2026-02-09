import {
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";

type props = {

  title: string;
  onPress: () => void;
  isLoading?: boolean;

}

const CustomButton = ({title,onPress} : props) => {
  return (
    <TouchableOpacity onPress={() => onPress()} activeOpacity={0.7} className="bg-secondary-200 px-5 py-3 w-full rounded-xl mt-10 min-h-[62px items-center justify-center]">
      <Text className="text-primary font-psemibold text-lg">{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({});
