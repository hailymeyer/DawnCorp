# DawnCorp: A Week in the Life

A Jackbox-style party game. Open the site on the TV and tap **Host on the TV**. Everyone else opens it on their phone, taps **Join on your phone**, enters the room code and picks a character. Whoever picks Dawn gets the controls; everyone else gets the manual.

Live play uses a Firebase Realtime Database (config at the top of the LIVE section in `index.html`). Cut scenes are in `cut/`.

## Test mode (play alone with bots)

Open the TV page with `?test=1` (https://hailymeyer.github.io/DawnCorp/?test=1) in a browser and join from one phone.
Three bots join a moment after you. The sprite you pick decides your side:

- **Pick Dawn:** the bots are three readers. A panel on the right of the TV shows each bot's rule cards for the stage
  (what they'd read out loud), plus their gate-change math. You play Dawn's phone as usual.
- **Pick anyone else:** one bot is Dawn and two are readers. Bot Dawn plays on her own and knows what the bot readers
  would tell her (she slips now and then). Your phone gets a **Tell Dawn** box to tap what you'd say for your own cards,
  interruptions and gate step, and a button to move the game on (Start the week, Go!, Next stage). The TV panel shows
  what Bot Dawn has done and what she's waiting on from you.

To switch sides, tap Leave game in the lobby: the bots leave too and join again after you pick. Bots are saved in the
room like phones, so Refresh QR Code and Play again delete them with the room. The plain TV page never adds bots.
