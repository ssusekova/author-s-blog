import { getCRUDAPI } from '../CRUDAPI';

const RolesAPI = getCRUDAPI('roles');

export const getRoles = async () => {
	const roles = await RolesAPI.fetchAll();
	return roles;
	// return Array.isArray(roles) ? users[0] || null : null;
};
