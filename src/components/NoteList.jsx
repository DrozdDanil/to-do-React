import React from 'react';
import NoteItem from './NoteItem';

const NoteList = ({notes}) => {
	return (
		<div>
			<h1 style={{textAlign: 'center'}}>Список заметок</h1>
			{notes.map((note, index) => 
			<NoteItem number={index + 1} note={note} key={note.id}/>
			)}
		</div>
	);
};

export default NoteList;