import { getCRUDAPI } from '../CRUDAPI';
import { transformUser } from '../transformers/transorm-user';

const UsersAPI = getCRUDAPI('users');

export const getUsers = async () => {
	const users = await UsersAPI.fetchAll();

	return users.map(transformUser);
};
