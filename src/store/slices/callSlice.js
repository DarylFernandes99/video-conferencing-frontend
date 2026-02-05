import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isInRoom: false,
    roomId: null,
    peers: [], // List of peer IDs
    micEnabled: true,
    camEnabled: true,
};

export const callSlice = createSlice({
    name: 'call',
    initialState,
    reducers: {
        setRoomId: (state, action) => {
            state.roomId = action.payload;
        },
        joinRoomSuccess: (state, action) => {
            state.isInRoom = true;
            state.peers = action.payload || [];
        },
        leaveRoom: (state) => {
            state.isInRoom = false;
            state.roomId = null;
            state.peers = [];
        },
        addPeer: (state, action) => {
            if (!state.peers.includes(action.payload)) {
                state.peers.push(action.payload);
            }
        },
        removePeer: (state, action) => {
            state.peers = state.peers.filter(id => id !== action.payload);
        },
        toggleMic: (state) => {
            state.micEnabled = !state.micEnabled;
        },
        toggleCam: (state) => {
            state.camEnabled = !state.camEnabled;
        }
    },
});

export const { setRoomId, joinRoomSuccess, leaveRoom, addPeer, removePeer, toggleMic, toggleCam } = callSlice.actions;

export default callSlice.reducer;
