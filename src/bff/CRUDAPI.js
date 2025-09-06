import config from '../../config.json';

const BASE_URL = config.BASE_URL;

const fetchServer = async (
	resource,
	method = 'GET',
	{ id, ...payload } = {},
	customOptions = {},
) => {
	let url = BASE_URL + resource + '/';
	if (id !== undefined) {
		url += id;
	}

	if (
		(method === 'GET' || method === 'DELETE') &&
		payload &&
		Object.keys(payload).length > 0
	) {
		const search = new URLSearchParams(payload).toString();
		url += (url.includes('?') ? '&' : '?') + search;
	}

	const init = {
		method: method,
		headers: { 'Content-Type': 'application/json;charset=utf-8' },
		...customOptions,
	};

	if (method === 'POST' || method === 'PATCH') {
		init.body = JSON.stringify(payload);
	}

	const rawResponse = await fetch(url, init);
	const response = await rawResponse.json();
	return response;
};

export function getCRUDAPI(resource) {
	return {
		fetchAll: async (params = {}, options = {}) =>
			await fetchServer(resource, 'GET', params, options),
		fetchItemById: async (id, params = {}, options = {}) =>
			await fetchServer(resource, 'GET', { id, ...params }, options),
		create: async (data = {}, options = {}) =>
			await fetchServer(resource, 'POST', data, options),
		update: async (data = {}, options = {}) =>
			await fetchServer(resource, 'PATCH', data, options),
		replace: async (data = {}, options = {}) =>
			await fetchServer(resource, 'PUT', data, options),
		delete: async (id, params = {}, options = {}) =>
			await fetchServer(resource, 'DELETE', { id, ...params }, options),
	};
}
