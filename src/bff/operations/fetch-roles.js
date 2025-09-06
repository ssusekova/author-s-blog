import { sessions } from '../sessions';
import { ROLE } from '../constants';
import { getRoles } from '../api';

export const fetchRoles = async (userSession) => {
	const accsesRoles = [ROLE.ADMIN];

	if (!sessions.accses(userSession, accsesRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const roles = await getRoles();
	return {
		error: null,
		res: roles,
	};
};
