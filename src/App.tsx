import { useState } from 'react'
import './App.css'

type Message = {
  text: string;
  sender : 'ai' | 'user'
}

function App() {

  const [messages,setMessages] = useState<Message[]>([
    {text: "What ye be Command",sender : 'ai' },
    {text: "What did Jack say to Salazar?", sender: 'user'},
    {text: "Jack the Sparroww!!!!?", sender: 'ai'}
  ]);

  const [inputValue,setInputValue] = useState<string>("");

  function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    const newMessage: Message = {text: inputValue, sender: 'user'};
    setMessages(prevMessage => [...prevMessage, newMessage]);
    setInputValue("");
  }


  return (
    <main className='flex flex-col items-center justify-center'>
      <h1 className='text-2xl font-bold text-purple-400'>Pirate Chat Bot</h1>
      <div>
        {messages.map((message,index) => (
          <p className='mr-2 bg-[#d9dede] p-2 rounded-lg mb-2' key={index}>{message.text}</p>
        ))}
      </div>
      <form className='flex flex-1' onSubmit={handleSubmit}>
        <input 
        className='mr-2 flex-1 leading-2' type='text' 
        placeholder='Enter Message'
        value={inputValue}
        onChange={(e) => {setInputValue(e.target.value)}}
        />
        <button className='m-2 p-2 bg-purple-300 rounded-lg cursor-pointer border-2' type='submit'>Send Message</button>
      </form>
    </main>
  )
}

export default App
