import React from 'react';

function addingNote(){
	console.log('pivo');
}

const Menu = () => {
	return (
		<div>
			<h1>To do list </h1>
			<input 
				type='text'
				placeholder='Add a new task'
			/>
			<button onClick={addingNote}>Add</button>
		</div>
	);
};

export default Menu;