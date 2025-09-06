import { getCRUDAPI } from '../CRUDAPI';

const UsersAPI = getCRUDAPI('users');

export const deleteUser = async (userId) => {
	await UsersAPI.delete(userId);
};
