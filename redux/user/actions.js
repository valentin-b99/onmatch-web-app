export const LOAD = 'USER/LOAD';
export const load = () => ({ type: LOAD });

export const SET = 'USER/SET';
export const set = user => ({ type: SET, payload: user });

export const UPDATE = 'USER/UPDATE';
export const update = user => ({ type: UPDATE, payload: user });

export const RESET = 'USER/RESET';
export const reset = () => ({ type: RESET, payload: null });

export const SET_DATA = 'USER/SET_DATA';
export const setData = data => ({ type: SET_DATA, payload: data });

export const UPDATE_DATA = 'USER/UPDATE_DATA';
export const updateData = data => ({ type: UPDATE_DATA, payload: data });

export const SET_TOKEN = 'USER/SET_TOKEN';
export const setToken = token => ({ type: SET_TOKEN, payload: token });

export const RESET_TOKEN = 'USER/RESET_TOKEN';
export const resetToken = () => ({ type: RESET_TOKEN, payload: null });
