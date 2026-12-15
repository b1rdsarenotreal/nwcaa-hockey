# NWCAA Ice Hockey

A commissioner-style college ice hockey dynasty for the **NWCAA**, the National
Women's Collegiate Athletic Association. It's 2030: women's athletic
departments have formed their own association, for fair resources and
treatment. This dynasty covers the **13 founding schools with ice hockey** in the
NWCAA's conferences, through the **NWCAA National Tournament** and its
Frozen Four.

It's built on the owner's AAU Hockey engine and works the same way, with
one league (every NWCAA sport is women's; the men's side is gone). NWCAA
Dynasty (the hub at `../nwcaa-dynasty/`) reads this dynasty's save from the
browser for the all-sports calendar, record book and All-Sports Cup.

Open `index.html` through any static web server (GitHub Pages works: Settings
→ Pages → Deploy from a branch → `main`, `/ (root)`). The dynasty saves in the
browser; **Settings → Download backup** keeps a copy or moves it to another
device.

## The founding league

| Conference | Schools |
|---|---|
| Big Ten | Minnesota, Ohio State, Penn State, Wisconsin |
| Big East | Boston College, UConn |
| Northeast Conference | Colgate, Delaware, Harvard, Long Island, Northeastern, Princeton |
| Conference-USA | Minnesota Duluth |

Pac-10, Big 12, SEC, ACC, WAC have no ice hockey teams.

Changes made on NWCAA Dynasty's **Membership** page (schools moved, added or
taken out, new conferences, colors) carry into a new dynasty here, and into
one whose first season hasn't started yet. After that, realign on the hub's
Realignment page and apply it on this app's Offseason page.

Ratings are OFF, MID and DEF (OVR = 40/30/30). The six schools that were in AAU Hockey keep its women's ratings (Wisconsin, the 2026 champion, on top); the other seven are estimates: Minnesota Duluth 86, Colgate 84, UConn 78, Northeastern 72, Boston College 68, Long Island 55, Delaware (a new program) 45. Delaware's and Long Island's coaching jobs start open. With only 13 teams (and Minnesota Duluth alone in Conference-USA), non-conference series fill the schedule, so some teams meet a non-conference opponent more than once. Only the Big Ten and the Northeast Conference (4 or more teams) get automatic bids.

The rest works as in AAU Hockey (its women's side):

## Games

- **Three 20-minute periods**, minute by minute: about 3 goals and 30 shots
  on goal a team.
- **Regular season:** a game tied after 60 minutes plays a **5-minute
  sudden-death overtime**; still tied, it's a **tie**.
- **Postseason:** 20-minute sudden-death overtimes until someone scores.
- **Standings are points:** 3 for a win, 1 for a tie.
- Box scores show goals by period and overtime, shots on goal and penalty
  minutes.

## The season

Weekends from early October to early March, games Friday and Saturday, with
a holiday break in late December. **Every pair of teams meets:**

- **Men's:** a home-and-home with each conference opponent (Friday at one
  rink, Saturday at the other) and **one game against every team in the
  other conference** (23–24 games).
- **Women's:** two two-game series with each conference opponent, one at
  each rink, and a two-game series against every other team (28–34 games).

Non-conference games come early in the season, conference games later.

## The postseason

1. **Conference tournaments:** the top 4 of each conference with 4 or more
   teams, for the automatic bid.
2. **NWCAA National Tournament: 8 teams**, the quarterfinals at the higher
   seed's rink.
3. **The Frozen Four:** men's at Xcel Energy Center, St. Paul (semifinals
   Thursday, final Saturday); women's at Ridder Arena, Minneapolis (Friday
   and Sunday). Venues and the format are in Settings.

## Development

Plain ES modules, no build step. Before every commit:

```
python3 tools/stamp.py
sh tools/check.sh
node tests/logic.test.mjs
python3 tests/ui_test.py
```
