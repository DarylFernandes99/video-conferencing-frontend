import { io } from 'socket.io-client';

// In production, this URL should come from env vars
// For local docker-compose, we access backend via localhost:8000
const SOCKET_URL = 'http://localhost:8000';

class SocketService {
    socket = null;

    connect() {
        if (!this.socket) {
            this.socket = io(SOCKET_URL, {
                transports: ['websocket'],
                autoConnect: true
            });

            this.socket.on('connect', () => {
                console.log('Socket connected:', this.socket.id);
            });

            this.socket.on('disconnect', () => {
                console.log('Socket disconnected');
            });
        }
        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    // Helper to request room join
    joinRoom(roomId) {
        if (this.socket) {
            return new Promise((resolve) => {
                this.socket.emit('join_room', { roomId }, (peers) => {
                    resolve(peers);
                });
            });
        }
    }
}

export const socketService = new SocketService();
