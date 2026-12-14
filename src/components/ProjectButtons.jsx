import React from 'react'

const ProjectButtons = props => {
	if (props.link && props.activo === false) {
		return (
			<span className="btn-details btn-details--inactivo noSelect" aria-disabled="true">
				{props.text}
				<div className={`icon-btn-details ${props.css}`}></div>
			</span>
		)
	}
	if (props.link) {
		return (
			<a
				className="btn-details noSelect"
				href={props.link}
				target="_blank"
				rel="noopener noreferrer"
			>
				{props.text}
				<div className={`icon-btn-details ${props.css}`}></div>
			</a>
		)
	}
	return ''
}

export default ProjectButtons