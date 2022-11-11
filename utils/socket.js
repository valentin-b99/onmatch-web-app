import Socket from 'socket.io-client';

// eslint-disable-next-line import/prefer-default-export
export const socket = Socket(process.env.NEXT_PUBLIC_API_URL);