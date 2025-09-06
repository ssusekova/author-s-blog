import { sessions } from '../sessions';
import { getUser } from '../api';

export const authorise = async (login, password) => {
	const user = await getUser(login);

	if (!user) {
		return {
			error: 'Пользователь не найден',
			res: null,
		};
	}

	const { id, roleId } = user;
	console.log('user', user);

	if (password !== user.password) {
		return {
			error: 'Неверный пароль',
			res: null,
		};
	}

	return {
		error: null,
		res: {
			id,
			login,
			roleId,
			session: sessions.create(user),
		},
	};
};
