import { useSelector } from 'react-redux';


export const getUser = () => useSelector(state => state.user);

export const getUserMail = () => useSelector(state => state.user.mail);

export const getUserLocale = () => useSelector(state => state.user.locale);
