import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout.jsx';
import { Home, About, Profile, Credentials, Assessment, Pathways, Employers, Contact } from './pages/Pages.jsx';
export default function App(){return <><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/profile" element={<Profile/>}/><Route path="/credentials" element={<Credentials/>}/><Route path="/assessment" element={<Assessment/>}/><Route path="/pathways" element={<Pathways/>}/><Route path="/employers" element={<Employers/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<div className="container page-shell"><h1>Page not found</h1></div>}/></Routes></main><Footer/></>}
