/** @format */

import "./App.css";
import Content from "./components/Content/Content";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
import Section3 from "./components/Section3/Section3";
import Section7 from "./components/Section7/Section7";
import Topblock from "./components/Topblock/Topblock";

export function App() {
	return (
		<div className="App">
			<Topblock/>
			<Header/>
			<Content title="React" subtitle="The library for web and native user interfaces"/>
			<div className="button-container">
                <button className="btn blue-btn">Learn React</button>
                <button className="btn white-btn">API Reference</button>
            </div>
			<Section1/>
			<Section2/>
			<Section3/>
			<Section7/>
			<Content title="Welcome to the React Community" subtitle=""/>
			<div className="button-container">
                <button className="btn blue-btn">Get Started</button>
            </div>
			<Footer/>
		</div>
	);
}
