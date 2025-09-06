export const sessions = {
	list: {},
	create(user) {
		const hash = Math.random().toFixed(50);
		this.list[hash] = user;
		console.log('list', this.list);
		return hash;
	},
	remove(hash) {
		delete this.list[hash];
	},
	accses(hash, accsesRoles) {
		const user = this.list[hash];

		return !!user && accsesRoles.includes(user.roleId);
	},
};
