import { deleteUser } from '../api';
import { sessions } from '../sessions';
import { ROLE } from '../constants';

export const removeUser = async (userSession, userId) => {
	const accsesRoles = [ROLE.ADMIN];

	if (!sessions.accses(userSession, accsesRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	deleteUser(userId);

	return {
		error: null,
		res: true,
	};
};
