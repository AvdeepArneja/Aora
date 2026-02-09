import { useEffect, useState } from "react";
import { Alert } from "react-native";

type UseAppwriteProps <T> = {
  fn: () => Promise<T[]>;
};

const useAppwrite = <T> ({fn} : UseAppwriteProps<T>) => {

  const [data, setData] = useState<T[]>([]);
  const [isLoading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await fn();
      setData(response);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  
  const refetch = () => fetchData()
  return { data, isLoading,refetch };
};

export default useAppwrite;
