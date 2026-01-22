export function getRoleForEmail(email: string): 'admin' | 'user' {
    const raw = process.env.ADMIN_EMAILS || '';
    const adminEmails = raw.split(',').map((e) => e.trim().toLowerCase());
    return adminEmails.includes(email.toLowerCase()) ? 'admin' : 'user';
}

export function isAdminEmail(email?: string | null): boolean {
    if (!email) return false;

    const raw = process.env.ADMIN_EMAILS || '';
    const admins = raw
        .split(',')
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean);

    return admins.includes(email.toLowerCase());
}