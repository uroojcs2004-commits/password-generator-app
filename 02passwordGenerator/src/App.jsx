import { useState, useCallback, useEffect, useRef, use } from 'react'
import './App.css'

function App() {
  //useState: to manage the state of the password length, whether numbers and special characters are allowed, and the generated password itself.
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef: to create a reference to the password input field, which can be used to copy the generated password to the clipboard when the "Copy" button is clicked.
  const passwordRef = useRef(null);

  // password generator use --> usecallback: to memoize the function and prevent unnecessary re-renders:
  //syntax: useCallback(() => {}, [dependencies])

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) {
      str += "0123456789";
    }

    if(charAllowed) {
      str += "!@#$%^&*()_+";
    }

    for(let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);

  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    //highlight the password input field
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 9999); // For mobile devices
    window.navigator.clipboard.writeText(password);
  }, [password])


  //useEffect: to call the password generator function whenever the length, numberAllowed, or charAllowed state variables change, ensuring that the generated password is always up to date with the user's preferences.
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-yellow-500 bg-gray-600 flex justify-center flex-col'>
      <h1 className='text-white text-center mt-8 py-3 text-xl font-semibold'>Password Generator</h1>

      <div className='flex shadow rounded-xl overflow-hidden mt-4 mb-4'>
        <input type="text"
        value = {password}
        className='outline-none w-full py-1 px-3 bg-white'
        placeholder='Password'
        readOnly
        ref={passwordRef}
         />

        <button
        onClick = {copyPasswordToClipboard}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
          Copy
        </button>
      </div>

      <div className='flex text-sm gap-x-2 pb-4'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
          min = {6}
          max = {50}
          value = {length} 
          className='cursor-pointer text-sm accent-blue-700'
          onChange={(e) => {setLength(e.target.value)}}
          />
          <label>Length: {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked = {numberAllowed}
          id = "numberInput"
          onChange={() => {
            setNumberAllowed((prev) => !prev);
          }} />
          <label htmlFor='numberInput'>Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked = {charAllowed}
          id = "charInput"
          onChange={() => {
            setCharAllowed((prev) => !prev);
          }} />
          <label htmlFor='charInput'>Characters</label>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
