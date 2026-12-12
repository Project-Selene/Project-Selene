import classes from './Character.module.scss';

import React from 'react';

export function Character() {
	return (
		<>
			<picture>
				<source srcSet="static/images/juno.avif" type="image/avif" />
				<img src="static/images/juno.png" className={classes.character}></img>
			</picture>
			<picture>
				<source srcSet="static/images/halo.avif" type="image/avif" />
				<img src="static/images/halo.png" className={classes.halo}></img>
			</picture>
		</>
	);
}
