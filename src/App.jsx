/** @format */

import "./App.css";
import Content from "./components/Content/Content";
import Header from "./components/Header/Header";
import Topblock from "./components/Topblock/Topblock";

export function App() {
	return (
		<div className="App">
			<Topblock/>
			<Header/>
			<Content />
		</div>
	);
}
