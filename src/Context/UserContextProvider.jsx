import React from "react";
import UserContext from "./UserContext";
const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(null);
    
    return (
        <UserContext.Provider value={{ user, setUser }}>
        {children}
        </UserContext.Provider>
    );
    }
export default UserContextProvider;
// This code defines a UserContextProvider component that uses React's Context API to provide user state management.
// It initializes a user state with null and provides a context value containing the user and a function