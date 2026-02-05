import { useEffect, useState } from 'react'
import { Container, Typography, Box, Button, TextField, List, ListItem, ListItemText, Chip } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { socketService } from './services/socket'
import { setRoomId, joinRoomSuccess, addPeer, removePeer } from './store/slices/callSlice'

function App() {
    const dispatch = useDispatch()
    const { isInRoom, roomId, peers } = useSelector((state) => state.call)
    const [inputRoomId, setInputRoomId] = useState('test-room')
    const [status, setStatus] = useState('Disconnected')
    const [socketId, setSocketId] = useState('')

    useEffect(() => {
        const socket = socketService.connect()

        socket.on('connect', () => {
            setStatus('Connected')
            setSocketId(socket.id)
        })

        socket.on('disconnect', () => {
            setStatus('Disconnected')
        })

        socket.on('user-connected', (userId) => {
            console.log('User connected:', userId)
            dispatch(addPeer(userId))
        })

        socket.on('user-disconnected', (userId) => {
            console.log('User disconnected:', userId)
            dispatch(removePeer(userId))
        })

        return () => {
            socket.off('connect')
            socket.off('disconnect')
            socket.off('user-connected')
            socket.off('user-disconnected')
        }
    }, [dispatch])

    const handleJoin = async () => {
        if (!inputRoomId) return
        const peersInRoom = await socketService.joinRoom(inputRoomId)
        dispatch(setRoomId(inputRoomId))
        dispatch(joinRoomSuccess(peersInRoom))
    }

    return (
        <Container maxWidth="md">
            <Box sx={{ my: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                    Meet Clone - Phase 2 Test
                </Typography>

                <Box sx={{ mb: 2 }}>
                    <Chip label={`Status: ${status}`} color={status === 'Connected' ? 'success' : 'error'} sx={{ mr: 1 }} />
                    <Chip label={`Socket ID: ${socketId}`} variant="outlined" />
                </Box>

                {!isInRoom ? (
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <TextField
                            label="Room ID"
                            value={inputRoomId}
                            onChange={(e) => setInputRoomId(e.target.value)}
                            size="small"
                        />
                        <Button variant="contained" onClick={handleJoin} disabled={status !== 'Connected'}>
                            Join Room
                        </Button>
                    </Box>
                ) : (
                    <Box>
                        <Typography variant="h6">Room: {roomId}</Typography>
                        <Typography variant="subtitle1">Peers in room:</Typography>
                        <List>
                            {peers.length === 0 && <ListItem><ListItemText primary="No other peers joined yet" /></ListItem>}
                            {peers.map(peerId => (
                                <ListItem key={peerId}>
                                    <ListItemText primary={`User: ${peerId}`} />
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                )}
            </Box>
        </Container>
    )
}

export default App
