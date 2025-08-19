import { getCRUDAPI } from './CRUDAPI';

const UsersAPI = getCRUDAPI('users');
export const addUser = async (login, password) => {
	return UsersAPI.create({
		login,
		password,
		registered_at: new Date(),
		role_id: '2',
	});
};
