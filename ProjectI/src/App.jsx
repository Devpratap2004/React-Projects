import { useState, useCallback, useEffect, useRef, use } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [Password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const generatePassword = useCallback( () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) {
      str += "0123456789";
    }
    if (characterAllowed) {
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, characterAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 50)
    window.navigator.clipboard.writeText(Password);
  }, [Password]);
  

useEffect(() => {}, [length, numberAllowed, characterAllowed, generatePassword , setPassword]);

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, characterAllowed, generatePassword]);
  return (
    
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-yellow-200"><h1 className="text-black text-center my-2 ">Password generator</h1>
        <div className="flex-shadow rounded-lg overflow-hidden mb-4"><input 
        type="text"
        value={Password}
        className="w-full py-1 px-3 outline-none"
        placeholder="Password"
        readOnly
        ref={passwordRef} />
        
        <button
        onClick={copyPasswordToClipboard}
        className="bg-blue-500 outline-none text-white py-1 px-3 rounded shrink-0" >Copy</button>
        </div>
        
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center">
            <input 
            type="range" 
            min="8" 
            max="50" 
            value={length} 
            onChange={(e) => setLength(e.target.value)} 
            className="cursor-pointer"
            />
            <label>Length:{length}</label>
            
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox" 
            defaultChecked={numberAllowed} 
            id="numberInput"
            onChange={() => setNumberAllowed(prev => !prev)} 
            
            />
           <label htmlFor="numberInput">Numbers</label>

            
          </div>

          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox" 
            defaultChecked={characterAllowed} 
            id="characterInput"
            onChange={() => setCharacterAllowed(prev => !prev)} 
            />
           <label htmlFor="characterInput">Characters</label>
        </div>
        
      </div>
      </div>
    
  );
}

export default App;
