import React from 'react';
import UserContext from '../context/UserContext';


function Profile() {
    const {setUser} = useContext(UserContext);
    if (!user) return <div>Please Login</div>;
    return <div>Welcome {user.username}</div>
    

}

export default Profile