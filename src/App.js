import logo from './logo.svg';
import './App.css';
import React from 'react';
import ReactDOM from 'react-dom/client'

function App() {
  const heading = React.createElement('h1',{},'Hi sujithkumar My React');
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(heading)

  const nested = React.createElement('div',{id:'parent'},React.createElement('div',{id:'child'},
    React.createElement('h1',{id:'h1'},"I am the H1 tag")))
  const roots = ReactDOM.createRoot(document.getElementById('root'));
  roots.render(nested)
  return (
    <div id="root">
      
    </div>
  );
}

export default App;
