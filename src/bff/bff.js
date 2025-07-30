import { getUser } from './get-user';
import { addUser } from './add-user';
import { createSession } from './create-session';

export const server = {
	async authorise(login, password) {
		const user = getUser(login);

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
			res: createSession(user.role_id),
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
			res: createSession(user.role_id),
		};
	},
};
