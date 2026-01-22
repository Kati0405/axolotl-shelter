export const getHrefForPage = (page: string) => {
    if (page === 'Home') return '/';
    return `/${page.toLowerCase()}`;
};
