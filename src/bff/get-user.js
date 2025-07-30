import { getCRUDAPI } from './CRUDAPI';

const UsersAPI = getCRUDAPI('users');

export const getUser = async (login) => {
	const users = await UsersAPI.fetchAll();
	return users.find((user) => user.login === login);
};
