import { getUser } from './get-user';
import { addUser } from './add-user';
import { sessions } from './sessions';

export const server = {
	async logout(session) {
		sessions.remove(session);
	},

	async authorise(login, password) {
		const user = await getUser(login);
		console.log('user', user);

		if (!user) {
			return {
				error: 'Пользователь не найден',
				res: null,
			};
		}

		if (password !== user.password) {
			return {
				error: 'Неверный пароль',
				res: null,
			};
		}

		return {
			error: null,
			res: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		};
	},

	async register(login, password) {
		const user = getUser(login);

		if (!user) {
			return {
				error: 'Такой логин уже занят',
				res: null,
			};
		}

		await addUser(login, password);
		return {
			error: null,
			res: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.add(user),
			},
		};

		// return {
		// 	error: null,
		// 	res: createSession(user.role_id),
		// };
	},
};
