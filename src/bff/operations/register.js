import { sessions } from '../sessions';
import { addUser, getUser } from '../api';

export const register = async (login, password) => {
	const existedUser = await getUser(login);

	if (existedUser) {
		return {
			error: 'Такой логин уже занят',
			res: null,
		};
	}

	const user = await addUser(login, password);

	return {
		error: null,
		res: {
			id: user.id,
			login: user.login,
			roleId: user.role_id,
			session: sessions.create(user),
		},
	};
};
