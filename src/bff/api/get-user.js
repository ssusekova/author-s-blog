import { getCRUDAPI } from '../CRUDAPI';
import { transformUser } from '../transformers';

const UsersAPI = getCRUDAPI('users');

export const getUser = async (login) => {
	const users = await UsersAPI.fetchAll({ login });

	const user = users[0];

	if (!user) {
		return null;
	}

	return transformUser(user);
};
