res.on('close', () => {
  clearInterval(ka);
  const cur = rooms.get(room);
  if (cur && cur.get(peer) && cur.get(peer).res === res) {
    cur.delete(peer);
    if (cur.size === 0) rooms.delete(room);
    else broadcast(cur, 'peers', snapshot(cur));
  }
});