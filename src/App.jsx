import React, {useEffect} from 'react';
import Header from "./components/Header.jsx";

function App() {

useEffect(()=>{
    console.log("render");
},[])



    return (
        <div>
            <Header />
            <h1>Salut, lume!</h1>
        </div>
    );
}

export default App;
