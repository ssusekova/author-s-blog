import { ACTION_TYPE } from './action-type';
import { server, sessions } from '../bff';

export const logout = (session) => {
	server.logout(session);
	return {
		type: ACTION_TYPE.LOGOUT,
	};
};
