import { useState } from 'preact/hooks'
import './app.css'

type ComponentChoice = keyof typeof components;

const components = {
	A: ComponentA,
	B: ComponentB,
	C: ComponentC,
};

export function App () {
	const [choice, setChoice] = useState<ComponentChoice>('A');
	const handleChange = (event: Event) => {
		const target = event.target as HTMLSelectElement;

		setChoice(target.value as ComponentChoice);
	};

	const Component = components[choice];

	return (
		<div class="app">
			<h1>Component Switcher</h1>

			<select value={choice} onChange={handleChange}>
				<option value="A">Component A</option>
				<option value="B">Component B</option>
				<option value="C">Component C</option>
			</select>

			<Component />
		</div>
	)
}

function ComponentA () {
	return <div>Component A</div>
}

function ComponentB () {
	return <div>Component B</div>
}

function ComponentC () {
	return <div>Component C</div>
}
