    import * as React from 'react';
    import AppNavigator from "./src/navigation/AppNavigator";
    import MediaProvider from "./src/context/MediaContext";
    import {AuthProvider} from "./src/context/AuthContext";

     export default function App(){
         return (
             <AuthProvider>
                 <MediaProvider>
                     <AppNavigator/>
                 </MediaProvider>
             </AuthProvider>
         );
     }
