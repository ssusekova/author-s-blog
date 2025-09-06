import { setUserRole } from '../api';
import { sessions } from '../sessions';
import { ROLE } from '../constants';

export const updateUserRole = async (userSession, userId, newUserRoleId) => {
	const accsesRoles = [ROLE.ADMIN];

	if (!sessions.accses(userSession, accsesRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	setUserRole(userId, newUserRoleId);
	return {
		error: null,
		res: true,
	};
};
