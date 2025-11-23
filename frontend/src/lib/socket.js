import { io } from 'socket.io-client'
import { wsBase } from './env'

let socket
export function getSocket(){
  if (!socket) socket = io(wsBase(), { withCredentials: true })
  return socket
}
