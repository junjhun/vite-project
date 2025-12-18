import {useEffect, useState, createContext, useRef} from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import {About, About2} from './pages/about';
import Contact from './components/Contact';

const Home = () => <h2>🏡 Home Page</h2>;

function UserProfile() {
	return <h2>👤 User Profile</h2>;
}

function App () {
	return (
		<>
			<Contact/>
			{/*rfs*/}
		{/*	this is a test */}
		</>
	)
}

export default App;
//
// this is a test for teh craete login branch