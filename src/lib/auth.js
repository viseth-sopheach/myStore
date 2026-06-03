export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

export function isAdmin(user) {
  return user?.role === ROLES.ADMIN || user?.is_admin === true;
}

export function isUser(user) {
  return Boolean(user) && !isAdmin(user);
}

export function roleLabel(user) {
  return isAdmin(user) ? 'Administrator' : 'Reader';
}
