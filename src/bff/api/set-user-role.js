import { getCRUDAPI } from '../CRUDAPI';

const UsersAPI = getCRUDAPI('users');

export const setUserRole = async (userId, roleId) => {
	await UsersAPI.update({ id: userId, role_id: roleId });
};
