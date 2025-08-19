import { getCRUDAPI } from './CRUDAPI';

const UsersAPI = getCRUDAPI('users');

export const getUser = async (login) => {
	const users = await UsersAPI.fetchAll({ login });
	return Array.isArray(users) ? users[0] || null : null;
};
