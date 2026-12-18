import { joinRoom } from 'trystero/torrent' // or 'trystero/nostr'

const room = joinRoom({ appId: 'adir-voice', password: 'our-secret' }, 'friends')

const mic = await navigator.mediaDevices.getUserMedia({ audio: true })
room.addStream(mic)
room.onPeerJoin(id => room.addStream(mic, id)) // send mic to latecomers

room.onPeerStream((stream, peerId) => {
  const audio = new Audio()
  audio.srcObject = stream
  audio.autoplay = true
  audio.dataset.peer = peerId
  document.body.append(audio)
})

room.onPeerLeave(id => document.querySelector(`[data-peer="${id}"]`)?.remove())
