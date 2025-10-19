import React, {useState} from 'react';
import classes  from './NoteItem.module.css'


// const [isCompleted, setIsCompleted] = useState(false);
function completeNote(){
	// className={classes.completed};
}

function deleteNote(){

}

const NoteItem = (props) => {
	return (
		<div className={classes.note}>
			<input type='checkbox' className={classes.checkbox} onClick={completeNote}/>
			<div className={classes.noteContent}>
				<strong>{props.number}. {props.note.title}</strong>
			</div>
			<div className='note__btns'>
				<button className={classes.deleteBtn} onClick={deleteNote}>x</button>
			</div>
		</div>
	);
};

export default NoteItem;