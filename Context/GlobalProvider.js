import { createContext, useState, useContext, useEffect } from "react";
import { getCurrUser } from "../lib/appwrite";

const GlobalContext = createContext();

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isloading, setLoading] = useState(true);

  useEffect(() => {
    getCurrUser()
      .then((res) => {
        if (res) {
          setIsLoggedIn(true);
          setUser(res);
        } else {
          setIsLoggedIn(false);
          setUser(null);
        }
      })
      .catch((err) => {
        console.log("Inside GlobalProvider useEffect");
        console.log("Error fetching current user", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <GlobalContext.Provider  value ={{
        isLoggedIn,
        setIsLoggedIn,
        setLoading,
        user,setUser,
        isloading,

      }} >
      {children}
    </GlobalContext.Provider>
  );
};
