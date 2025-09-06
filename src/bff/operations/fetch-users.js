import { sessions } from '../sessions';
import { ROLE } from '../constants';
import { getUsers } from '../api';

export const fetchUsers = async (userSession) => {
	const accsesRoles = [ROLE.ADMIN];

	if (!sessions.accses(userSession, accsesRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const users = await getUsers();
	return {
		error: null,
		res: users,
	};
};
